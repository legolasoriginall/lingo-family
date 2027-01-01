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
  setSyncConfig, setSyncUid, isSyncConfigured,
  pushProgress, pullProgress, collectSnapshot, mergeSnapshot,
  hasSyncConfigChoice,
} from "../src/lib/sync";

describe("sync client", () => {
  beforeEach(() => {
    (globalThis as any).localStorage.clear();
    try { Object.defineProperty(globalThis, "navigator", { value: { onLine: false }, writable: true, configurable: true }); } catch { (globalThis as any).navigator = { onLine: false }; }
  });

  test("offline fallback: push returns false when offline", async () => {
    setSyncConfig("http://localhost/api/sync", "");
    setSyncUid("u1");
    const ok = await pushProgress();
    assert.equal(ok, false);
  });

  test("offline fallback: pull returns false when offline", async () => {
    setSyncConfig("http://localhost/api/sync", "");
    setSyncUid("u1");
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

  test("mergeSnapshot unions lf_core_known", () => {
    localStorage.setItem("lf_core_known", JSON.stringify(["apple"]));
    const snap: any = { app: "lingo-family", v: 2, at: new Date().toISOString(), store: { "lf_core_known": JSON.stringify(["banana"]) } };
    const ok = mergeSnapshot(snap);
    assert.equal(ok, true);
    const merged = JSON.parse(localStorage.getItem("lf_core_known")!);
    assert.deepEqual(merged.sort(), ["apple", "banana"]);
  });
});