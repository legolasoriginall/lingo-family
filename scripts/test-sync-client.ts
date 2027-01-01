import { test, describe, beforeEach } from "node:test";
import assert from "node:assert/strict";

const store: Record<string, string> = {};
(globalThis as any).localStorage = {
  getItem: (k: string) => (k in store ? store[k] : null),
  setItem: (k: string, v: string) => { store[k] = String(v); },
  removeItem: (k: string) => { delete store[k]; },
  clear: () => { for (const k of Object.keys(store)) delete store[k]; },
  key: (i: number) => Object.keys(store)[i] || null,
  get length() { return Object.keys(store).length; },
};

// offline by default for fallback tests; individual tests override
try { Object.defineProperty(globalThis, "navigator", { value: { onLine: false }, writable: true, configurable: true }); } catch { (globalThis as any).navigator = { onLine: false }; }

import {
  setSyncConfig, isSyncConfigured,
  pushProgress, pullProgress, collectSnapshot, mergeSnapshot, syncNow,
  hasSyncConfigChoice, getSyncUid, getSyncCode, linkWithSyncCode, regenerateSyncUid,
  deriveSyncUid, normalizeSyncCode, isValidSyncCode, getSyncAuthToken,
} from "../src/lib/sync";

describe("sync client", () => {
  beforeEach(() => {
    (globalThis as any).localStorage.clear();
    try { Object.defineProperty(globalThis, "navigator", { value: { onLine: false }, writable: true, configurable: true }); } catch { (globalThis as any).navigator = { onLine: false }; }
  });

  test("offline fallback: push returns false when offline", async () => {
    setSyncConfig("http://localhost/api/sync", "");
    const ok = await pushProgress();
    assert.equal(ok, false);
  });

  test("offline fallback: pull returns false when offline", async () => {
    setSyncConfig("http://localhost/api/sync", "");
    const ok = await pullProgress();
    assert.equal(ok, false);
  });

  test("not configured: push/pull return false without endpoint", async () => {
    try { Object.defineProperty(globalThis, "navigator", { value: { onLine: true }, writable: true, configurable: true }); } catch { (globalThis as any).navigator = { onLine: true }; }
    assert.equal(isSyncConfigured(), false);
    assert.equal(await pushProgress(), false);
    assert.equal(await pullProgress(), false);
  });

  test("disable persists: choice stays set after endpoint is cleared", () => {
    assert.equal(hasSyncConfigChoice(), false);
    setSyncConfig("http://localhost/api/sync", "");
    assert.equal(hasSyncConfigChoice(), true);
    setSyncConfig("", "");
    assert.equal(hasSyncConfigChoice(), true);
    assert.equal(isSyncConfigured(), false);
  });

  test("collectSnapshot excludes sync bookkeeping keys", () => {
    localStorage.setItem("lf_core_known", JSON.stringify(["apple"]));
    localStorage.setItem("lf_sync_endpoint", "http://x");
    localStorage.setItem("lf_sync_uid", "u1");
    const snap = collectSnapshot();
    assert.ok(!("lf_sync_endpoint" in snap.store));
    assert.ok(!("lf_sync_uid" in snap.store));
    assert.equal(snap.store["lf_core_known"], JSON.stringify(["apple"]));
  });

  test("sync code: deterministic id, same code after storage clear", () => {
    assert.equal(deriveSyncUid("ali-home"), deriveSyncUid("  ALI-Home "));
    assert.equal(normalizeSyncCode(" Ali - Home "), "alihome");
    assert.equal(normalizeSyncCode("۱۲۳۴"), "1234");
    assert.notEqual(deriveSyncUid("ali-home"), deriveSyncUid("sara-home"));
    assert.ok(deriveSyncUid("ali-home").length <= 64);
  });

  test("sync code: invalid codes are rejected", () => {
    assert.equal(isValidSyncCode("abc"), false);
    assert.equal(isValidSyncCode("    "), false);
    assert.equal(isValidSyncCode("abcd"), true);
    const r = linkWithSyncCode("ab");
    assert.equal(r.ok, false);
    assert.ok(r.error);
  });

  test("sync code: link recovers same uid after storage is cleared", () => {
    const r1 = linkWithSyncCode("Family-2027");
    assert.equal(r1.ok, true);
    assert.equal(getSyncUid(), r1.uid);
    assert.equal(getSyncCode(), "family2027");

    localStorage.clear();
    const fresh = getSyncUid();
    assert.notEqual(fresh, r1.uid); // clearing storage starts a new random bucket

    const r2 = linkWithSyncCode("family2027");
    assert.equal(r2.ok, true);
    assert.equal(getSyncUid(), r1.uid); // entering the code restores the old bucket
  });

  test("sync code: regenerate gives a new uid and forgets the code", () => {
    linkWithSyncCode("my-code");
    const old = getSyncUid();
    const uid = regenerateSyncUid();
    assert.notEqual(uid, old);
    assert.equal(getSyncUid(), uid);
    assert.equal(getSyncCode(), "");
  });

  test("collectSnapshot/mergeSnapshot never carry the sync code key", () => {
    linkWithSyncCode("my-code");
    localStorage.setItem("lf_core_known", JSON.stringify(["apple"]));
    const snap = collectSnapshot();
    assert.ok(!("lf_sync_code" in snap.store));
    mergeSnapshot({ app: "lingo-family", v: 2, at: new Date().toISOString(), store: { lf_sync_code: "evil", lf_sync_uid: "evil" } });
    assert.equal(getSyncCode(), "mycode");
    assert.equal(getSyncUid(), deriveSyncUid("mycode"));
  });

  test("auth token: explicit token wins, then sync code, then a stable device secret", () => {
    const first = getSyncAuthToken();
    assert.ok(first.length >= 8);
    assert.equal(getSyncAuthToken(), first); // stable per device

    linkWithSyncCode("Family-2027");
    assert.equal(getSyncAuthToken(), "family2027"); // same code → same token on every device

    setSyncConfig("http://localhost/api/sync", "my-token");
    assert.equal(getSyncAuthToken(), "my-token");
  });

  test("device secret is never included in snapshots", () => {
    getSyncAuthToken();
    const snap = collectSnapshot();
    assert.ok(!("lf_sync_secret" in snap.store));
    assert.ok(localStorage.getItem("lf_sync_secret"));
  });

  test("mergeSnapshot: newer Leitner review wins, even when the box is lower", () => {
    localStorage.setItem("lf_leitner", JSON.stringify({ "book:apple": { box: 0, next: 1000, at: 200 } }));
    const snap: any = {
      app: "lingo-family", v: 2, at: new Date().toISOString(),
      store: { lf_leitner: JSON.stringify({ "book:apple": { box: 3, next: 999999, at: 100 } }) },
    };
    assert.equal(mergeSnapshot(snap), true);
    const merged = JSON.parse(localStorage.getItem("lf_leitner")!);
    assert.equal(merged["book:apple"].box, 0); // the recent mistake is kept

    // A newer remote review replaces the older local one.
    const snap2: any = {
      app: "lingo-family", v: 2, at: new Date(Date.now() + 1000).toISOString(),
      store: { lf_leitner: JSON.stringify({ "book:apple": { box: 1, next: 5000, at: 300 } }) },
    };
    mergeSnapshot(snap2);
    assert.equal(JSON.parse(localStorage.getItem("lf_leitner")!)["book:apple"].box, 1);
  });

  test("syncNow pulls before it pushes, so remote progress is not wiped", async () => {
    try { Object.defineProperty(globalThis, "navigator", { value: { onLine: true }, writable: true, configurable: true }); } catch { (globalThis as any).navigator = { onLine: true }; }
    setSyncConfig("http://localhost/api/sync", "tok");
    localStorage.setItem("lf_core_known", JSON.stringify(["local"]));
    const remote = { app: "lingo-family", v: 2, at: new Date().toISOString(), store: { lf_core_known: JSON.stringify(["remote"]) } };
    const calls: { method: string; body?: string }[] = [];
    const fakeFetch = async (_url: string, init?: RequestInit) => {
      calls.push({ method: init?.method || "GET", body: typeof init?.body === "string" ? init.body : undefined });
      if (!init?.method || init.method === "GET") {
        return new Response(JSON.stringify({ snapshot: remote }), { status: 200 });
      }
      return new Response(JSON.stringify({ ok: true }), { status: 200 });
    };
    const prevFetch = globalThis.fetch;
    globalThis.fetch = fakeFetch as typeof fetch;
    try {
      const r = await syncNow();
      assert.deepEqual(r, { pulled: true, pushed: true });
      assert.equal(calls[0].method, "GET");
      assert.equal(calls[1].method, "PUT");
      const pushed = JSON.parse(calls[1].body!);
      const merged = JSON.parse(pushed.store.lf_core_known);
      assert.deepEqual(merged.sort(), ["local", "remote"]); // push carries both sides
    } finally {
      globalThis.fetch = prevFetch;
    }
  });

  test("mergeSnapshot unions lf_core_known", () => {
    localStorage.setItem("lf_core_known", JSON.stringify(["apple"]));
    const snap: any = { app: "lingo-family", v: 2, at: new Date().toISOString(), store: { "lf_core_known": JSON.stringify(["banana"]) } };
    const ok = mergeSnapshot(snap);
    assert.equal(ok, true);
    const merged = JSON.parse(localStorage.getItem("lf_core_known")!);
    assert.deepEqual(merged.sort(), ["apple", "banana"]);
  });

  test("three-way merge keeps edits made on different keys on two devices", () => {
    localStorage.setItem("lf_sync_base", JSON.stringify({ lf_theme: "light", lf_accent: "en-US" }));
    localStorage.setItem("lf_theme", "dark");
    localStorage.setItem("lf_accent", "en-US");
    const snap: any = {
      app: "lingo-family", v: 2, at: new Date().toISOString(),
      store: { lf_theme: "light", lf_accent: "en-GB" },
    };
    mergeSnapshot(snap);
    assert.equal(localStorage.getItem("lf_theme"), "dark");
    assert.equal(localStorage.getItem("lf_accent"), "en-GB");
  });

  test("three-way merge applies a remote delete only when local did not change", () => {
    localStorage.setItem("lf_sync_base", JSON.stringify({ lf_a: "1", lf_b: "2" }));
    localStorage.setItem("lf_a", "1");
    localStorage.setItem("lf_b", "changed");
    mergeSnapshot({ app: "lingo-family", v: 2, at: new Date().toISOString(), store: {} });
    assert.equal(localStorage.getItem("lf_a"), null);
    assert.equal(localStorage.getItem("lf_b"), "changed");
  });

  test("mergeSnapshot adds daily XP and profile XP growth from both devices over the base", () => {
    localStorage.setItem("lf_sync_base", JSON.stringify({
      lf_daily: JSON.stringify({ "2027-01-01": 10 }),
      lf_profile: JSON.stringify({ name: "Ali", emoji: "🦊", xp: 100, streak: 3, lastDay: "2027-01-01" }),
    }));
    localStorage.setItem("lf_daily", JSON.stringify({ "2027-01-01": 15 }));
    localStorage.setItem("lf_profile", JSON.stringify({ name: "Reza", emoji: "🦊", xp: 110, streak: 4, lastDay: "2027-01-02" }));
    const snap: any = {
      app: "lingo-family", v: 2, at: new Date().toISOString(),
      store: {
        lf_daily: JSON.stringify({ "2027-01-01": 12 }),
        lf_profile: JSON.stringify({ name: "Ali", emoji: "🦊", xp: 105, streak: 5, lastDay: "2027-01-03" }),
      },
    };
    mergeSnapshot(snap);
    assert.equal(JSON.parse(localStorage.getItem("lf_daily")!)["2027-01-01"], 17);
    const profile = JSON.parse(localStorage.getItem("lf_profile")!);
    assert.equal(profile.xp, 115);
    assert.equal(profile.name, "Reza");
    assert.equal(profile.streak, 5);
    assert.equal(profile.lastDay, "2027-01-03");
  });

  test("mergeSnapshot merges done scores, missions, learner counters and error logs", () => {
    const base = {
      lf_done: JSON.stringify({ "101": { score: 3, total: 5 } }),
      lf_missions: JSON.stringify({ m1: true }),
      lf_mission_checks: JSON.stringify({ m1: [0] }),
      lf_learner_profile: JSON.stringify({ skills: { vocab: { total: 10, correct: 7, lastAt: "2027-01-01" } }, quizzes: 2, translations: 1, dictations: 0, recent: [] }),
      lf_error_log: JSON.stringify([{ id: "e1", wrong: "a", right: "b", note: "", cat: "", created: 1, due: 1, box: 0, reviews: 1, mastered: false }]),
    };
    localStorage.setItem("lf_sync_base", JSON.stringify(base));
    localStorage.setItem("lf_done", JSON.stringify({ "101": { score: 4, total: 5 }, "102": { score: 2, total: 5 } }));
    localStorage.setItem("lf_missions", JSON.stringify({ m1: false, m2: true }));
    localStorage.setItem("lf_mission_checks", JSON.stringify({ m1: [0, 1] }));
    localStorage.setItem("lf_learner_profile", JSON.stringify({ skills: { vocab: { total: 13, correct: 9, lastAt: "2027-01-02" } }, quizzes: 3, translations: 1, dictations: 1, recent: [{ date: "2027-01-02", skill: "vocab", correct: 2, total: 3 }] }));
    localStorage.setItem("lf_error_log", JSON.stringify([{ id: "e1", wrong: "a", right: "b", note: "", cat: "", created: 1, due: 1, box: 1, reviews: 2, mastered: false }]));
    const snap: any = {
      app: "lingo-family", v: 2, at: new Date().toISOString(),
      store: {
        lf_done: JSON.stringify({ "101": { score: 5, total: 5 }, "103": { score: 1, total: 5 } }),
        lf_missions: JSON.stringify({ m1: true, m3: true }),
        lf_mission_checks: JSON.stringify({ m1: [0], m2: [0] }),
        lf_learner_profile: JSON.stringify({ skills: { vocab: { total: 11, correct: 8, lastAt: "2027-01-03" } }, quizzes: 3, translations: 2, dictations: 0, recent: [{ date: "2027-01-03", skill: "vocab", correct: 1, total: 2 }] }),
        lf_error_log: JSON.stringify([{ id: "e2", wrong: "c", right: "d", note: "", cat: "", created: 2, due: 2, box: 0, reviews: 1, mastered: false }]),
      },
    };
    mergeSnapshot(snap);
    const done = JSON.parse(localStorage.getItem("lf_done")!);
    assert.equal(done["101"].score, 5);
    assert.equal(done["102"].score, 2);
    assert.equal(done["103"].score, 1);
    const missions = JSON.parse(localStorage.getItem("lf_missions")!);
    assert.equal(missions.m1, false); // local uncheck stays; remote only changed other missions
    assert.equal(missions.m2, true);
    assert.equal(missions.m3, true);
    const checks = JSON.parse(localStorage.getItem("lf_mission_checks")!);
    assert.deepEqual(checks.m1.sort(), [0, 1]); // local changed m1
    assert.deepEqual(checks.m2, [0]); // remote added m2
    const profile = JSON.parse(localStorage.getItem("lf_learner_profile")!);
    assert.equal(profile.quizzes, 4); // 2 base + 1 local + 1 remote
    assert.equal(profile.translations, 2);
    assert.equal(profile.dictations, 1);
    assert.equal(profile.skills.vocab.total, 14); // 10 base + 3 local + 1 remote
    assert.equal(profile.skills.vocab.correct, 10);
    assert.equal(profile.recent.length, 2);
    const errors = JSON.parse(localStorage.getItem("lf_error_log")!);
    assert.equal(errors.length, 2);
    assert.equal(errors.find((e: any) => e.id === "e1").reviews, 2);
  });

  test("syncNow saves the last synced state as the merge base", async () => {
    try { Object.defineProperty(globalThis, "navigator", { value: { onLine: true }, writable: true, configurable: true }); } catch { (globalThis as any).navigator = { onLine: true }; }
    setSyncConfig("http://localhost/api/sync", "tok");
    localStorage.setItem("lf_sync_base", JSON.stringify({ lf_theme: "light" }));
    localStorage.setItem("lf_theme", "dark");
    const remote = { app: "lingo-family", v: 2, at: new Date().toISOString(), store: { lf_theme: "light" } };
    const fakeFetch = async (_url: string, init?: RequestInit) => {
      if (!init?.method || init.method === "GET") return new Response(JSON.stringify({ snapshot: remote }), { status: 200 });
      return new Response(JSON.stringify({ ok: true }), { status: 200 });
    };
    const prevFetch = globalThis.fetch;
    globalThis.fetch = fakeFetch as typeof fetch;
    try {
      await syncNow();
      const base = JSON.parse(localStorage.getItem("lf_sync_base")!);
      assert.equal(base.lf_theme, "dark");
      assert.ok(!("lf_sync_base" in base));
      assert.ok(!("lf_sync_endpoint" in base));
    } finally {
      globalThis.fetch = prevFetch;
    }
  });
});