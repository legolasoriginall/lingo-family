import { test } from "node:test";
import assert from "node:assert/strict";
import { HERO_LESSONS } from "../src/lib/hero-course";
import { HERO_QUIZ_EXTRAS, adaptiveLessonQuiz, allLessonQuestions, quizMode, readHeroAsked, recordHeroAsked } from "../src/lib/hero-quiz";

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
