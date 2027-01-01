import { test, describe, beforeEach } from "node:test";
import assert from "node:assert/strict";

const store: Record<string, string> = {};
let failSet: ((key: string, value: string) => boolean) | null = null;
let failRemove: ((key: string) => boolean) | null = null;

(globalThis as any).localStorage = {
  getItem: (k: string) => (k in store ? store[k] : null),
  setItem: (k: string, v: string) => {
    if (failSet?.(k, v)) throw new Error("storage write failed");
    store[k] = String(v);
  },
  removeItem: (k: string) => {
    if (failRemove?.(k)) throw new Error("storage remove failed");
    delete store[k];
  },
  clear: () => { for (const k of Object.keys(store)) delete store[k]; },
  key: (i: number) => Object.keys(store)[i] || null,
  get length() { return Object.keys(store).length; },
};

import {
  ensureProfileInit, listProfiles, activeProfileId, createProfile, switchProfile,
  deleteProfile, undoLastProfileSwitch,
} from "../src/lib/profiles";

function seedDefault() {
  localStorage.setItem("lf_core_known", JSON.stringify(["alpha"]));
  localStorage.setItem("lf_profile", JSON.stringify({ name: "Alpha", xp: 10, streak: 1, lastDay: "Mon Jan 01 2027" }));
  ensureProfileInit();
  return activeProfileId();
}

function setChild(mark: string, xp: number) {
  localStorage.setItem("lf_core_known", JSON.stringify([mark]));
  localStorage.setItem("lf_profile", JSON.stringify({ name: mark, xp, streak: 2, lastDay: "Tue Jan 02 2027" }));
}

describe("profile snapshots", () => {
  beforeEach(() => {
    for (const k of Object.keys(store)) delete store[k];
    failSet = null;
    failRemove = null;
  });

  test("switching profiles saves the current child and can switch back without loss", () => {
    const a = seedDefault();
    const b = createProfile("Beta");
    assert.ok(b);
    setChild("beta", 20);
    assert.equal(switchProfile(a), true);
    assert.equal(activeProfileId(), a);
    assert.deepEqual(JSON.parse(localStorage.getItem("lf_core_known")!), ["alpha"]);
    assert.equal(JSON.parse(localStorage.getItem("lf_profile")!).xp, 10);

    assert.equal(switchProfile(b!.id), true);
    assert.equal(activeProfileId(), b!.id);
    assert.deepEqual(JSON.parse(localStorage.getItem("lf_core_known")!), ["beta"]);
    assert.equal(JSON.parse(localStorage.getItem("lf_profile")!).xp, 20);
  });

  test("a failed partial restore rolls back the live data and active profile", () => {
    const a = seedDefault();
    const b = createProfile("Beta")!;
    setChild("beta", 20);
    assert.equal(switchProfile(a), true);

    // Fail when the target writes its lf_profile value, after other target keys may be written.
    failSet = (k, v) => k === "lf_profile" && v.includes("beta");
    assert.equal(switchProfile(b.id), false);
    assert.equal(activeProfileId(), a);
    assert.deepEqual(JSON.parse(localStorage.getItem("lf_core_known")!), ["alpha"]);
    assert.equal(JSON.parse(localStorage.getItem("lf_profile")!).xp, 10);
    // Both child snapshots are still intact.
    assert.ok(localStorage.getItem(`lf_profile_${a}`));
    assert.ok(localStorage.getItem(`lf_profile_${b.id}`));

    failSet = null;
    assert.equal(switchProfile(b.id), true);
    assert.deepEqual(JSON.parse(localStorage.getItem("lf_core_known")!), ["beta"]);
  });

  test("a failed backup write aborts the switch before touching live data", () => {
    const a = seedDefault();
    const b = createProfile("Beta")!;
    setChild("beta", 20);
    assert.equal(switchProfile(a), true);

    failSet = (k) => k === "lf_profiles_backup";
    assert.equal(switchProfile(b.id), false);
    assert.equal(activeProfileId(), a);
    assert.deepEqual(JSON.parse(localStorage.getItem("lf_core_known")!), ["alpha"]);
    assert.equal(JSON.parse(localStorage.getItem("lf_profile")!).xp, 10);
  });

  test("a missing or corrupt target snapshot does not clear the current child", () => {
    const a = seedDefault();
    const b = createProfile("Beta")!;
    setChild("beta", 20);
    assert.equal(switchProfile(a), true);

    localStorage.removeItem(`lf_profile_${b.id}`);
    assert.equal(switchProfile(b.id), false);
    assert.equal(activeProfileId(), a);
    assert.deepEqual(JSON.parse(localStorage.getItem("lf_core_known")!), ["alpha"]);

    localStorage.setItem(`lf_profile_${b.id}`, "{broken");
    assert.equal(switchProfile(b.id), false);
    assert.deepEqual(JSON.parse(localStorage.getItem("lf_core_known")!), ["alpha"]);
  });

  test("undoLastProfileSwitch restores the previous child and keeps the newer child's data", () => {
    const a = seedDefault();
    const b = createProfile("Beta")!;
    setChild("beta", 20);
    assert.equal(switchProfile(a), true);
    assert.equal(activeProfileId(), a);

    assert.equal(undoLastProfileSwitch(), true);
    assert.equal(activeProfileId(), b.id);
    assert.deepEqual(JSON.parse(localStorage.getItem("lf_core_known")!), ["beta"]);
    assert.equal(JSON.parse(localStorage.getItem("lf_profile")!).xp, 20);

    assert.equal(switchProfile(a), true);
    assert.deepEqual(JSON.parse(localStorage.getItem("lf_core_known")!), ["alpha"]);
  });

  test("failed createProfile writes leave the current child untouched", () => {
    const a = seedDefault();
    failSet = (k) => k === "lf_profiles";
    const bad = createProfile("Beta");
    assert.equal(bad, null);
    assert.equal(activeProfileId(), a);
    assert.equal(listProfiles().length, 1);
    assert.deepEqual(JSON.parse(localStorage.getItem("lf_core_known")!), ["alpha"]);
    assert.equal(JSON.parse(localStorage.getItem("lf_profile")!).xp, 10);
  });

  test("failed deleteProfile list save keeps the profile and its snapshot", () => {
    const a = seedDefault();
    const b = createProfile("Beta")!;
    setChild("beta", 20);
    assert.equal(switchProfile(a), true);

    failSet = (k) => k === "lf_profiles";
    assert.equal(deleteProfile(b.id), false);
    assert.equal(listProfiles().some((p) => p.id === b.id), true);
    assert.ok(localStorage.getItem(`lf_profile_${b.id}`));
    assert.equal(activeProfileId(), a);
    assert.deepEqual(JSON.parse(localStorage.getItem("lf_core_known")!), ["alpha"]);
  });

  test("profile backups never travel inside child data snapshots", () => {
    const a = seedDefault();
    createProfile("Beta")!;
    const snap = JSON.parse(localStorage.getItem(`lf_profile_${a}`)!);
    assert.ok(!("lf_profiles_backup" in snap));
    assert.ok(!("lf_profiles" in snap));
    assert.ok(!("lf_active_profile" in snap));
  });
});
