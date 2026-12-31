import { test } from "node:test";
import assert from "node:assert/strict";
import { HERO_LESSONS } from "../src/lib/hero-course";
import { keyWordsOfLesson, addLessonWordsToReview, removeLessonWordsFromReview, readHeroReviewWords, heroKey } from "../src/lib/hero-review";

// localStorage ساده برای تست بدون مرورگر.
const mem = new Map<string, string>();
const ls = {
  getItem: (k: string) => (mem.has(k) ? mem.get(k)! : null),
  setItem: (k: string, v: string) => { mem.set(k, String(v)); },
  removeItem: (k: string) => { mem.delete(k); },
  clear: () => { mem.clear(); },
  key: (i: number) => Array.from(mem.keys())[i] ?? null,
  get length() { return mem.size; },
};
(globalThis as unknown as { window: unknown }).window = { localStorage: ls };
(globalThis as unknown as { localStorage: unknown }).localStorage = ls;

test("every hero lesson has at least 3 key words with Persian meaning", () => {
  for (const l of HERO_LESSONS) {
    const w = keyWordsOfLesson(l);
    assert.ok(w.length >= 3, `${l.id} has only ${w.length} key words`);
    for (const x of w) {
      assert.ok(x.en && x.fa, `${l.id} word missing en/fa`);
      assert.ok(x.exEn, `${l.id} word ${x.en} has no example`);
    }
  }
});

test("finishing a lesson adds key words to leitner once, and undo removes them", () => {
  mem.clear();
  const lesson = HERO_LESSONS[0];
  const added = addLessonWordsToReview(lesson);
  assert.ok(added > 0);
  const stored = readHeroReviewWords();
  assert.equal(Object.keys(stored).length, added);
  const leit = JSON.parse(ls.getItem("lf_leitner") || "{}");
  for (const w of keyWordsOfLesson(lesson)) {
    assert.ok(stored[heroKey(w.en)], `missing card for ${w.en}`);
    assert.ok(leit[heroKey(w.en)], `missing schedule for ${w.en}`);
  }
  // دوباره اضافه نمی‌شود.
  assert.equal(addLessonWordsToReview(lesson), 0);
  removeLessonWordsFromReview(lesson);
  assert.equal(Object.keys(readHeroReviewWords()).length, 0);
});
