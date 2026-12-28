import { test, describe } from "node:test";
import assert from "node:assert/strict";

// Mock localStorage for node environment
const store: Record<string, string> = {};
(globalThis as any).localStorage = {
  getItem: (k: string) => (k in store ? store[k] : null),
  setItem: (k: string, v: string) => { store[k] = String(v); },
  removeItem: (k: string) => { delete store[k]; },
  clear: () => { for (const k of Object.keys(store)) delete store[k]; },
};

import {
  KIDS_ALPHABET, KIDS_NUMBERS, KIDS_ORDINALS, KIDS_COLORS, KIDS_DAYS,
  KIDS_MONTHS, KIDS_SHAPES, KIDS_FAMILY, KIDS_PHRASES, KIDS_POEMS,
} from "../src/lib/kids";
import { STATS } from "../src/lib/stats";
import { nextBeginnerStepNumber, getBeginnerSteps, setStageProgress, setStepProgress, syncStageFromSteps, getCourseProgress } from "../src/lib/client";
import { COURSE_STEPS } from "../src/lib/course";

describe("kids content", () => {
  test("all arrays non-empty", () => {
    assert.ok(KIDS_ALPHABET.length > 0);
    assert.ok(KIDS_NUMBERS.length > 0);
    assert.ok(KIDS_ORDINALS.length > 0);
    assert.ok(KIDS_COLORS.length > 0);
    assert.ok(KIDS_DAYS.length > 0);
    assert.ok(KIDS_MONTHS.length > 0);
    assert.ok(KIDS_SHAPES.length > 0);
    assert.ok(KIDS_FAMILY.length > 0);
    assert.ok(KIDS_PHRASES.length > 0);
    assert.ok(KIDS_POEMS.length > 0);
  });

  test("letters unique", () => {
    const set = new Set(KIDS_ALPHABET.map((x) => x.letter));
    assert.equal(set.size, KIDS_ALPHABET.length);
  });

  test("numbers unique", () => {
    const set = new Set(KIDS_NUMBERS.map((x) => x.n));
    assert.equal(set.size, KIDS_NUMBERS.length);
  });

  test("every letter has sound and example", () => {
    for (const l of KIDS_ALPHABET) {
      assert.ok(l.sound && l.sound.length > 0, `missing sound for ${l.letter}`);
      assert.ok(l.exEn && l.exEn.length > 0, `missing example for ${l.letter}`);
    }
  });

  test("counts match STATS", () => {
    assert.equal(KIDS_ALPHABET.length, STATS.kidsLetters);
    assert.equal(KIDS_NUMBERS.length, STATS.kidsNumbers);
    assert.equal(KIDS_ORDINALS.length, STATS.kidsOrdinals);
    assert.equal(KIDS_COLORS.length, STATS.kidsColors);
    assert.equal(KIDS_DAYS.length, STATS.kidsDays);
    assert.equal(KIDS_MONTHS.length, STATS.kidsMonths);
    assert.equal(KIDS_SHAPES.length, STATS.kidsShapes);
    assert.equal(KIDS_FAMILY.length, STATS.kidsFamily);
    assert.equal(KIDS_PHRASES.length, STATS.kidsPhrases);
    assert.equal(KIDS_POEMS.length, STATS.kidsPoems);
  });
});

describe("beginner 12-stage ticking", () => {
  test("next step starts at 1 when empty", () => {
    localStorage.clear();
    assert.equal(nextBeginnerStepNumber(), 1);
  });

  test("ticking stage 1 advances next step to 2", () => {
    localStorage.clear();
    const done = { "1": true };
    localStorage.setItem("lf-beginner-steps-v1", JSON.stringify(done));
    assert.equal(nextBeginnerStepNumber(), 2);
    assert.deepEqual(getBeginnerSteps(), done);
  });

  test("all 12 ticked returns 12", () => {
    localStorage.clear();
    const done: Record<string, boolean> = {};
    for (let i = 1; i <= 12; i++) done[String(i)] = true;
    localStorage.setItem("lf-beginner-steps-v1", JSON.stringify(done));
    assert.equal(nextBeginnerStepNumber(), 12);
  });

  test("partial ticking skips completed", () => {
    localStorage.clear();
    const done = { "1": true, "2": true, "4": true };
    localStorage.setItem("lf-beginner-steps-v1", JSON.stringify(done));
    assert.equal(nextBeginnerStepNumber(), 3);
  });
});

describe("course progress sync", () => {
  test("setStageProgress marks all steps of a stage done", () => {
    localStorage.clear();
    setStageProgress(2, true);
    const c = getCourseProgress();
    const steps = COURSE_STEPS.filter((s) => s.stage === 2);
    assert.ok(steps.length > 0);
    for (const s of steps) assert.equal(c[s.id], true, `step ${s.id} not done`);
    assert.equal(getBeginnerSteps()["2"], true);
  });

  test("setStageProgress false removes all steps of a stage", () => {
    localStorage.clear();
    setStageProgress(3, true);
    setStageProgress(3, false);
    const c = getCourseProgress();
    const steps = COURSE_STEPS.filter((s) => s.stage === 3);
    for (const s of steps) assert.equal(c[s.id], undefined, `step ${s.id} still done`);
    assert.equal(getBeginnerSteps()["3"], undefined);
  });

  test("syncStageFromSteps unticks stage when a step is removed", () => {
    localStorage.clear();
    setStageProgress(1, true);
    assert.equal(getBeginnerSteps()["1"], true);
    setStepProgress("s1-1", false);
    syncStageFromSteps(1);
    assert.equal(getBeginnerSteps()["1"], undefined);
  });
});

describe("legacy beginner migration", () => {
  test("partial legacy ticks migrate to shared course key", () => {
    localStorage.clear();
    localStorage.setItem("lf-beginner-steps-v1", JSON.stringify({ "1": true, "3": true }));
    const c = getCourseProgress();
    const s1 = COURSE_STEPS.filter((x) => x.stage === 1);
    const s3 = COURSE_STEPS.filter((x) => x.stage === 3);
    for (const s of [...s1, ...s3]) assert.equal(c[s.id], true, `missing ${s.id}`);
    // stages not in legacy remain absent
    const s2 = COURSE_STEPS.filter((x) => x.stage === 2);
    for (const s of s2) assert.equal(c[s.id], undefined, `unexpected ${s.id}`);
  });

  test("full legacy ticks migrate all stages", () => {
    localStorage.clear();
    const all: Record<string, boolean> = {};
    for (let i = 1; i <= 12; i++) all[String(i)] = true;
    localStorage.setItem("lf-beginner-steps-v1", JSON.stringify(all));
    const c = getCourseProgress();
    for (const s of COURSE_STEPS) assert.equal(c[s.id], true, `missing ${s.id}`);
  });

  test("migration does not overwrite existing course key", () => {
    localStorage.clear();
    localStorage.setItem("lf-course-progress-v1", JSON.stringify({ "s1-1": true }));
    localStorage.setItem("lf-beginner-steps-v1", JSON.stringify({ "2": true }));
    const c = getCourseProgress();
    assert.equal(c["s1-1"], true);
    // legacy stage 2 should not be migrated because course key existed
    const s2 = COURSE_STEPS.filter((x) => x.stage === 2);
    for (const s of s2) assert.equal(c[s.id], undefined, `unexpected ${s.id}`);
  });
});