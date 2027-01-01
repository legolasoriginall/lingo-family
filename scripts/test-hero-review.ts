import { test } from "node:test";
import assert from "node:assert/strict";
import { HERO_LESSONS } from "../src/lib/hero-course";
import { keyWordsOfLesson, addLessonWordsToReview, removeLessonWordsFromReview, readHeroReviewWords, heroWordCards, heroKey } from "../src/lib/hero-review";
import { SEED_BOOKS } from "../src/lib/family-data";
import { ALL_PACK_WORDS } from "../src/lib/word-packs";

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

const seededWords: string[] = [];
for (const b of SEED_BOOKS) {
  for (const u of b.units) {
    for (const v of u.vocab) seededWords.push(`book:${v.en.toLowerCase()}`);
  }
}
for (const w of ALL_PACK_WORDS) seededWords.push(`pack:${w.en.toLowerCase()}`);

test("every hero lesson with key words has Persian meaning and examples", () => {
  for (const l of HERO_LESSONS) {
    const w = keyWordsOfLesson(l);
    if (w.length === 0) continue; // some advanced lessons have no words in seed data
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
  const firstLesson = HERO_LESSONS.find((l) => l.id === "a1-hello")!;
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

test("undoing a shared review word keeps the card while another completed lesson still needs it", () => {
  mem.clear();
  const l1 = HERO_LESSONS.find((l) => l.id === "a1-hello")!;
  const l2 = HERO_LESSONS.find((l) => l.id === "a1-alphabet")!;
  const shared = keyWordsOfLesson(l2).filter((w) => keyWordsOfLesson(l1).some((x) => x.en === w.en));
  assert.ok(shared.length > 0, "lessons must share at least one key word");
  // هر دو درس کامل شده‌اند.
  ls.setItem("lf-hero-course-v1", JSON.stringify({ [l1.id]: true, [l2.id]: true }));
  addLessonWordsToReview(l1);
  addLessonWordsToReview(l2);
  const cardBefore = readHeroReviewWords()[heroKey(shared[0].en)];
  assert.ok(cardBefore, "shared card must exist after both lessons");

  // لغو تکمیل درس اول: کارت باید بماند چون درس دوم هنوز به آن نیاز دارد.
  removeLessonWordsFromReview(l1);
  const cardAfter = readHeroReviewWords()[heroKey(shared[0].en)];
  assert.ok(cardAfter, "shared card must stay while another completed lesson needs it");
  assert.deepEqual(cardAfter.lessonIds, [l2.id]);

  // وقتی هیچ درس کامل دیگری به واژه نیاز ندارد، کارت حذف می‌شود.
  ls.setItem("lf-hero-course-v1", JSON.stringify({}));
  removeLessonWordsFromReview(l2);
  assert.equal(readHeroReviewWords()[heroKey(shared[0].en)], undefined);
});

test("a course word already existing in a seed deck reuses the original leitner key, and undo does not create a new schedule", () => {
  mem.clear();
  // pick a course word that already exists in a seed book or pack so the path by
  // existingKeyByWord is exercised; a second completion must not sprout a separate key
  const lesson = HERO_LESSONS.find((l) => l.id === "a2-routine")!;
  assert.ok(lesson, "there must be a hero lesson whose key words already exist in a seed deck");

  const words = keyWordsOfLesson(lesson);
  const existingKeys = Array.from(seededWords);
  let firstKey: string | undefined;
  for (const w of words) {
    const low = w.en.toLowerCase();
    const match = existingKeys.find((k) => k.endsWith(low));
    if (match) { firstKey = match; break; }
  }
  assert.ok(firstKey, "there must be a course word whose lower-case form matches a seed key");

  // seed one deck entry out of band so the add path needs to reuse an existing leitner key
  const seedKey = firstKey!;
  const seedVal = JSON.parse(ls.getItem("lf_leitner") || "{}");
  ls.setItem("lf_leitner", JSON.stringify({ ...seedVal, [seedKey]: { box: 2, next: 1 } }));

  const added = addLessonWordsToReview(lesson);
  assert.ok(added > 0, "finishing the lesson must add its course key words once");
  const stored = readHeroReviewWords();
  const card = stored[heroKey(words[0].en)];
  assert.ok(card, "the hero card must exist after finishing the lesson");
  assert.equal(card.leitnerKey, seedKey, "the card must reuse the existing leitner key, not create a new one");
  const leitAfter = JSON.parse(ls.getItem("lf_leitner") || "{}");
  assert.equal(Object.keys(leitAfter).length, words.length, "each course word gets its own leitner entry");
  assert.equal(leitAfter[seedKey].box, 2, "the original schedule must survive");
  assert.equal(leitAfter[seedKey].next, 1, "the original schedule must survive");
  assert.ok(!leitAfter[heroKey(words[0].en)], "no duplicate hero card key should be created for the seeded word");

  // a repeated completion adds nothing and does not touch the schedule
  const beforeLeit = ls.getItem("lf_leitner");
  assert.equal(addLessonWordsToReview(lesson), 0);
  assert.equal(ls.getItem("lf_leitner"), beforeLeit, "a repeated completion must not change the schedule");

  // undo removes the hero card but leaves the seed schedule intact
  removeLessonWordsFromReview(lesson);
  const after = readHeroReviewWords();
  assert.equal(after[heroKey(words[0].en)], undefined, "the hero card must be removed on undo");
  const leitAfterUndo = JSON.parse(ls.getItem("lf_leitner") || "{}");
  assert.equal(Object.keys(leitAfterUndo).length, 1, "undo must leave the seed schedule intact");
  assert.equal(leitAfterUndo[seedKey].box, 2, "the original schedule must still exist after undo");
  assert.equal(leitAfterUndo[seedKey].next, 1, "the original schedule must still exist after undo");
});
