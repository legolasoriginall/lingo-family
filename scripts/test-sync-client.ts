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
});