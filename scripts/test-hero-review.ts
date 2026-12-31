import { test } from "node:test";
import assert from "node:assert/strict";
import { HERO_LESSONS } from "../src/lib/hero-course";
import { keyWordsOfLesson, addLessonWordsToReview, removeLessonWordsFromReview, readHeroReviewWords, heroWordCards, heroKey } from "../src/lib/hero-review";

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

test("auto review-card add and remove flow keeps other lessons' cards", () => {
  mem.clear();
  const l1 = HERO_LESSONS[0];
  const l2 = HERO_LESSONS.find((l) => l.id === "a2-routine")!;
  const w1 = keyWordsOfLesson(l1);
  const w2 = keyWordsOfLesson(l2);
  assert.equal(
    new Set([...w1, ...w2].map((w) => w.en)).size,
    w1.length + w2.length,
    "the two test lessons must not share key words",
  );

  // تکمیل دو درس: کارت‌های هر دو اضافه می‌شوند.
  assert.equal(addLessonWordsToReview(l1), w1.length);
  assert.equal(addLessonWordsToReview(l2), w2.length);
  assert.equal(heroWordCards().length, w1.length + w2.length);
  assert.equal(Object.keys(JSON.parse(ls.getItem("lf_leitner") || "{}")).length, w1.length + w2.length);

  // لغو تکمیل درس اول: فقط کارت‌های همان درس حذف می‌شوند.
  removeLessonWordsFromReview(l1);
  let cards = heroWordCards();
  assert.equal(cards.length, w2.length);
  for (const w of w2) assert.ok(cards.some((c) => c.key === heroKey(w.en)), `card for ${w.en} must stay`);
  for (const w of w1) assert.ok(!cards.some((c) => c.key === heroKey(w.en)), `card for ${w.en} must be removed`);
  let leit = JSON.parse(ls.getItem("lf_leitner") || "{}");
  assert.equal(Object.keys(leit).length, w2.length);
  for (const w of w1) assert.ok(!leit[heroKey(w.en)], `schedule for ${w.en} must be removed`);

  // تکمیل دوبارهٔ درس اول: کارت‌هایش برمی‌گردند و تکراری نمی‌شوند.
  assert.equal(addLessonWordsToReview(l1), w1.length);
  cards = heroWordCards();
  assert.equal(cards.length, w1.length + w2.length);
  assert.equal(new Set(cards.map((c) => c.key)).size, cards.length);

  // لغو تکمیل هر دو درس: همهٔ کارت‌ها و زمان‌بندی‌ها پاک می‌شوند.
  removeLessonWordsFromReview(l1);
  removeLessonWordsFromReview(l2);
  assert.equal(Object.keys(readHeroReviewWords()).length, 0);
  leit = JSON.parse(ls.getItem("lf_leitner") || "{}");
  assert.equal(Object.keys(leit).length, 0);
});
