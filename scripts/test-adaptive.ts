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

import { getAdaptiveLevel, recordAdaptiveScore, adaptiveQuestionCount, difficultyLabel } from "../src/lib/adaptive";
import { buildExam } from "../src/lib/mock-exams";
import { SEED_BOOKS } from "../src/lib/family-data";

describe("adaptive difficulty", () => {
  beforeEach(() => {
    for (const k of Object.keys(store)) delete store[k];
  });

  test("defaults to normal and reads recent lf_done scores", () => {
    assert.equal(getAdaptiveLevel(), "normal");
    localStorage.setItem("lf_done", JSON.stringify({
      "1": { score: 9, total: 10 }, "2": { score: 8, total: 10 },
    }));
    assert.equal(getAdaptiveLevel(), "hard");
    assert.equal(difficultyLabel("hard"), "سخت");

    localStorage.setItem("lf_done", JSON.stringify({
      "1": { score: 2, total: 10 }, "2": { score: 3, total: 10 },
    }));
    assert.equal(getAdaptiveLevel(), "easy");
  });

  test("recordAdaptiveScore feeds later levels from daily or mock scores", () => {
    localStorage.setItem("lf_done", JSON.stringify({ "1": { score: 10, total: 10 } }));
    assert.equal(getAdaptiveLevel(), "hard");
    for (let i = 0; i < 4; i++) recordAdaptiveScore(1, 5);
    assert.equal(getAdaptiveLevel(), "easy");
    for (let i = 0; i < 10; i++) recordAdaptiveScore(5, 5);
    assert.equal(getAdaptiveLevel(), "hard");
  });

  test("question count grows with level", () => {
    assert.equal(adaptiveQuestionCount(5, "easy"), 3);
    assert.equal(adaptiveQuestionCount(5, "normal"), 5);
    assert.equal(adaptiveQuestionCount(5, "hard"), 7);
    assert.equal(adaptiveQuestionCount(20, "easy"), 12);
    assert.equal(adaptiveQuestionCount(20, "normal"), 20);
    assert.equal(adaptiveQuestionCount(20, "hard"), 28);
  });

  test("mock exam builds the requested adaptive count", () => {
    assert.equal(buildExam("A1", SEED_BOOKS, 12, "easy").length, 12);
    assert.equal(buildExam("A1", SEED_BOOKS, 28, "hard").length, 28);
  });
});
