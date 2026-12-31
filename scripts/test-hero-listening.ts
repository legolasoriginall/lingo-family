import { test } from "node:test";
import assert from "node:assert/strict";
import { HERO_LESSONS } from "../src/lib/hero-course";
import { HERO_LISTENING, lessonListening } from "../src/lib/hero-listening";

test("every lesson has a short listening item with text and translation", () => {
  const seen = new Set<string>();
  for (const l of HERO_LESSONS) {
    const item = lessonListening(l.id);
    assert.ok(item, `missing listening item for ${l.id}`);
    assert.ok(item.en.trim().length > 0, `${l.id}: empty listening text`);
    assert.ok(item.fa.trim().length > 0, `${l.id}: empty listening translation`);
    assert.ok(/^[\x20-\x7E]+$/.test(item.en), `${l.id}: listening text must be English`);
    assert.ok(/[\u0600-\u06FF]/.test(item.fa), `${l.id}: translation must be Persian`);
    assert.ok(!seen.has(item.en), `${l.id}: duplicate listening text`);
    seen.add(item.en);
  }
  assert.equal(Object.keys(HERO_LISTENING).length, HERO_LESSONS.length, "no extra listening items");
});
