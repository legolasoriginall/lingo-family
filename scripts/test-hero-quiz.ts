import { test } from "node:test";
import assert from "node:assert/strict";
import { HERO_LESSONS } from "../src/lib/hero-course";
import { HERO_QUIZ_EXTRAS, adaptiveLessonQuiz, quizMode } from "../src/lib/hero-quiz";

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
