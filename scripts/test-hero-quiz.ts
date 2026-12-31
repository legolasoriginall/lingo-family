import { test } from "node:test";
import assert from "node:assert/strict";
import { HERO_LESSONS } from "../src/lib/hero-course";
import { HERO_QUIZ_EXTRAS, adaptiveLessonQuiz, allLessonQuestions, quizAverage, quizMode, readHeroAsked, recordHeroAsked, recordQuizStat } from "../src/lib/hero-quiz";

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

test("every lesson has 2 easy and 2 hard extra questions", () => {
  for (const l of HERO_LESSONS) {
    const ex = HERO_QUIZ_EXTRAS[l.id];
    assert.ok(ex, `missing extras for ${l.id}`);
    assert.ok(ex.easy.length >= 2, `${l.id} has only ${ex.easy.length} easy questions`);
    assert.ok(ex.hard.length >= 2, `${l.id} has only ${ex.hard.length} hard questions`);
    const seen = new Set(l.quiz.map((q) => q.q));
    for (const q of [...ex.easy, ...ex.hard]) {
      assert.ok(q.q && q.explain, `${l.id}: question or explain is empty`);
      assert.ok(!seen.has(q.q), `${l.id}: duplicate question "${q.q}"`);
      seen.add(q.q);
      assert.equal(q.options.length, 4, `${l.id}: "${q.q}" must have 4 options`);
      assert.equal(new Set(q.options).size, 4, `${l.id}: "${q.q}" has duplicate options`);
      assert.ok(q.answer >= 0 && q.answer < q.options.length, `${l.id}: "${q.q}" has bad answer index`);
    }
  }
});

test("weak lessons get easier review questions, strong lessons get harder ones", () => {
  const l = HERO_LESSONS[0];
  const base = l.quiz;
  assert.deepEqual(adaptiveLessonQuiz(l), base);
  assert.deepEqual(adaptiveLessonQuiz(l, { correct: 2, total: 3 }), base);

  const weak = adaptiveLessonQuiz(l, { correct: 0, total: 2 });
  assert.equal(weak.length, 3);
  for (const q of HERO_QUIZ_EXTRAS[l.id].easy) assert.ok(weak.includes(q), "weak quiz must include easy questions");
  assert.ok(weak.includes(base[0]), "weak quiz must still include one base question");

  const strong = adaptiveLessonQuiz(l, { correct: 2, total: 2 });
  assert.equal(strong.length, 4);
  for (const q of base) assert.ok(strong.includes(q), "strong quiz must keep base questions");
  for (const q of HERO_QUIZ_EXTRAS[l.id].hard) assert.ok(strong.includes(q), "strong quiz must include hard questions");

  assert.equal(quizMode(), "none");
  assert.equal(quizMode({ correct: 0, total: 3 }), "weak");
  assert.equal(quizMode({ correct: 2, total: 3 }), "normal");
  assert.equal(quizMode({ correct: 4, total: 4 }), "strong");
});

test("quiz mode uses the whole record, not only the last attempt", () => {
  const strong = { correct: 1, total: 4, at: 4, history: [
    { correct: 4, total: 4, at: 1 }, { correct: 4, total: 4, at: 2 }, { correct: 4, total: 4, at: 3 }, { correct: 1, total: 4, at: 4 },
  ] };
  assert.equal(quizMode(strong), "strong", "one bad attempt must not hide a strong record");
  const weak = { correct: 4, total: 4, at: 4, history: [
    { correct: 1, total: 4, at: 1 }, { correct: 1, total: 4, at: 2 }, { correct: 1, total: 4, at: 3 }, { correct: 4, total: 4, at: 4 },
  ] };
  assert.equal(quizMode(weak), "weak", "one lucky pass must not hide a weak record");
  const l = HERO_LESSONS[0];
  assert.deepEqual(adaptiveLessonQuiz(l, weak).slice(0, 2), HERO_QUIZ_EXTRAS[l.id].easy);
  assert.deepEqual(adaptiveLessonQuiz(l, strong).slice(0, 2), HERO_QUIZ_EXTRAS[l.id].hard);
});

test("new attempts change the mode over time and the record is capped", () => {
  let s = recordQuizStat(undefined, 1, 4, 1);
  assert.equal(quizMode(s), "weak");
  s = recordQuizStat(s, 1, 4, 2);
  s = recordQuizStat(s, 4, 4, 3);
  assert.equal(quizMode(s), "weak", "one lucky pass after two bad attempts stays weak");
  s = recordQuizStat(s, 4, 4, 4);
  s = recordQuizStat(s, 4, 4, 5);
  s = recordQuizStat(s, 4, 4, 6);
  let stat: typeof s | undefined = s;
  for (let i = 0; i < 10; i += 1) stat = recordQuizStat(stat, 4, 4, 10 + i);
  assert.equal(stat!.history!.length, 8, "history keeps only the last 8 attempts");
  assert.equal(stat!.correct, 4);
  assert.equal(stat!.total, 4);
  const avg = quizAverage(stat);
  assert.ok(avg !== null && avg >= 0.85, `recent strong work must lift the average, got ${avg}`);
  assert.equal(quizMode(stat), "strong");
});

test("legacy stats without history still work and become history after one attempt", () => {
  const legacy = { correct: 4, total: 4, at: 1 };
  assert.equal(quizMode(legacy), "strong");
  const next = recordQuizStat(legacy, 0, 4, 2);
  assert.equal(next.history?.length, 2);
  assert.equal(next.history?.[0].correct, 4);
  assert.equal(next.correct, 0);
  assert.equal(quizMode(next), "weak", "one good and one bad attempt average to 50 percent");
});

test("weak quiz starts with easy questions and strong quiz starts with hard ones", () => {
  const l = HERO_LESSONS[0];
  const ex = HERO_QUIZ_EXTRAS[l.id];
  const weak = adaptiveLessonQuiz(l, { correct: 0, total: 3 });
  assert.deepEqual(weak.slice(0, 2), ex.easy);
  const strong = adaptiveLessonQuiz(l, { correct: 4, total: 4 });
  assert.deepEqual(strong.slice(0, 2), ex.hard);
});

test("quiz rounds do not repeat questions until the lesson pool is used up", () => {
  mem.clear();
  const l = HERO_LESSONS[0];
  const total = allLessonQuestions(l).length;
  const asked: string[] = [];
  const seen: string[] = [];
  let rounds = 0;
  while (seen.length < total && rounds < 10) {
    const qs = adaptiveLessonQuiz(l, { correct: 0, total: 3 }, asked);
    assert.ok(qs.length > 0, "quiz must not be empty");
    assert.equal(new Set(qs.map((q) => q.q)).size, qs.length, "no question twice in one round");
    for (const q of qs) {
      assert.ok(!asked.includes(q.q), `question repeated: ${q.q}`);
      seen.push(q.q);
      asked.push(q.q);
    }
    rounds += 1;
  }
  assert.equal(new Set(seen).size, total, "all lesson questions come once before repeating");
  // وقتی همه پرسیده شدند، دور جدید از اول شروع می‌شود.
  const next = adaptiveLessonQuiz(l, { correct: 0, total: 3 }, asked);
  assert.ok(next.length > 0);
  assert.ok(seen.includes(next[0].q));
});

test("retry after a mode change starts a full round in the right order", () => {
  const l = HERO_LESSONS[0];
  const ex = HERO_QUIZ_EXTRAS[l.id];
  // یک دور قوی، سؤال‌های سخت و اصلی را پرسیده است؛ حالا فقط دو سؤال سادهٔ تازه مانده.
  const asked = [...ex.hard, ...l.quiz].map((q) => q.q);
  const strong = adaptiveLessonQuiz(l, { correct: 4, total: 4 }, asked);
  assert.equal(strong.length, 4, "strong retry must be a full round, not a short leftover");
  assert.deepEqual(strong.slice(0, 2), ex.hard, "strong retry must start with hard questions");
  // حالت ضعیف پس از دو دور، فقط یک سؤال تازه دارد؛ دور بعد باید کامل و با سؤال ساده شروع شود.
  const asked2 = [l.quiz[0].q, l.quiz[1].q, ex.easy[0].q, ex.easy[1].q, ex.hard[0].q];
  const weak = adaptiveLessonQuiz(l, { correct: 0, total: 3 }, asked2);
  assert.equal(weak.length, 3, "weak retry must be a full round");
  assert.deepEqual(weak.slice(0, 2), ex.easy, "weak retry must start with easy questions");
});

test("asked questions persist per lesson and reset after the pool is used", () => {
  mem.clear();
  const l = HERO_LESSONS[0];
  const total = allLessonQuestions(l).length;
  for (let i = 0; i < 10; i += 1) {
    const qs = adaptiveLessonQuiz(l, { correct: 4, total: 4 }, readHeroAsked()[l.id] ?? []);
    recordHeroAsked(l, qs);
    assert.ok(qs.length > 0);
    const stored = readHeroAsked()[l.id] ?? [];
    assert.ok(stored.length <= total, "stored asked list must not grow past the pool");
  }
});

test("restart quiz does not repeat questions until the full pool is used", () => {
  mem.clear();
  const lesson = HERO_LESSONS[0];
  const total = allLessonQuestions(lesson).length;

  // Simulate a full round of quiz completion
  const firstRound = adaptiveLessonQuiz(lesson, { correct: 0, total: 3 });
  const askedAfterFirst = firstRound.map((q) => q.q);
  recordHeroAsked(lesson, firstRound);

  // Verify first round has no duplicates
  assert.equal(new Set(firstRound.map((q) => q.q)).size, firstRound.length, "first round must have no duplicates");

  // Simulate restart: get fresh questions excluding already asked ones
  const secondRound = adaptiveLessonQuiz(lesson, { correct: 0, total: 3 }, askedAfterFirst);

  // Verify second round does not include questions from first round
  for (const q of secondRound) {
    assert.ok(!askedAfterFirst.includes(q.q), `restart repeated question: ${q.q}`);
  }

  // Simulate completing all questions until pool is exhausted
  let allAsked: string[] = [...askedAfterFirst];
  let rounds = 1;
  while (allAsked.length < total && rounds < 10) {
    const round = adaptiveLessonQuiz(lesson, { correct: 0, total: 3 }, allAsked);
    for (const q of round) {
      if (!allAsked.includes(q.q)) allAsked.push(q.q);
    }
    rounds += 1;
  }

  // After pool is exhausted, next round should cycle back to start
  const afterPoolExhausted = adaptiveLessonQuiz(lesson, { correct: 0, total: 3 }, allAsked);
  assert.ok(afterPoolExhausted.length > 0, "quiz must not be empty after pool exhaustion");
  assert.ok(askedAfterFirst.includes(afterPoolExhausted[0].q), "after pool exhaustion, quiz should cycle back to first asked question");
});
