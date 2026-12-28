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
import { nextBeginnerStepNumber, getBeginnerSteps } from "../src/lib/client";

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