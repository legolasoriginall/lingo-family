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

test("a word already in the review cards is not added again, and a second completion adds nothing", () => {
  mem.clear();
  const firstLesson = HERO_LESSONS[0];
  const secondLesson = HERO_LESSONS.find((l) => l.id === "a1-alphabet")!;
  const firstWords = keyWordsOfLesson(firstLesson);
  const secondWords = keyWordsOfLesson(secondLesson);
  const shared = secondWords.filter((w) => firstWords.some((x) => x.en === w.en));
  assert.ok(shared.length > 0, "lessons must share at least one key word for this test");

  const firstAdded = addLessonWordsToReview(firstLesson);
  assert.equal(firstAdded, firstWords.length);
  const afterFirst = Object.keys(readHeroReviewWords()).length;
  assert.equal(afterFirst, firstWords.length);

  const secondAdded = addLessonWordsToReview(secondLesson);
  assert.equal(secondAdded, secondWords.length - shared.length, "shared words must not be added twice");
  const stored = readHeroReviewWords();
  assert.equal(Object.keys(stored).length, afterFirst + secondAdded);
  for (const w of shared) {
    assert.ok(stored[heroKey(w.en)], `shared word ${w.en} must stay in the cards`);
    assert.equal(stored[heroKey(w.en)].lessonId, firstLesson.id, "shared word must keep its first lesson");
  }
  for (const w of secondWords) assert.ok(stored[heroKey(w.en)]);
  const leit = JSON.parse(ls.getItem("lf_leitner") || "{}");
  assert.equal(Object.keys(leit).length, Object.keys(stored).length);

  // تکمیل دوبارهٔ همان درس چیزی اضافه نمی‌کند.
  const beforeCards = ls.getItem("lf_hero_review_words");
  const beforeLeit = ls.getItem("lf_leitner");
  assert.equal(addLessonWordsToReview(firstLesson), 0);
  assert.equal(addLessonWordsToReview(secondLesson), 0);
  assert.equal(ls.getItem("lf_hero_review_words"), beforeCards);
  assert.equal(ls.getItem("lf_leitner"), beforeLeit);
});
