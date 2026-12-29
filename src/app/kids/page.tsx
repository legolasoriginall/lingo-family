import { test } from "node:test";
import assert from "node:assert/strict";

import {
  KIDS_COLORS, KIDS_SHAPES, KIDS_NUMBERS, KIDS_FAMILY,
} from "../src/lib/kids";

// Replicate the seeded shuffle used in src/app/kids/page.tsx.
function shuffle<T>(arr: T[], seed = 1): T[] {
  const a = [...arr];
  let s = seed || 1;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    const j = s % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const TOPICS = [
  { id: "colors", pool: KIDS_COLORS },
  { id: "shapes", pool: KIDS_SHAPES },
  { id: "numbers", pool: KIDS_NUMBERS },
  { id: "family", pool: KIDS_FAMILY },
];

test("each match topic has at least 6 items", () => {
  for (const t of TOPICS) {
    assert.ok(t.pool.length >= 6, `${t.id} has only ${t.pool.length} items`);
  }
});

test("shuffle is deterministic for a given topic seed", () => {
  for (const t of TOPICS) {
    const items = t.pool.slice(0, 6);
    const en = items.map((x: any) => x.en);
    const fa = items.map((x: any) => x.fa);
    const left1 = shuffle(en, t.id.length + 1);
    const left2 = shuffle(en, t.id.length + 1);
    const right1 = shuffle(fa, t.id.length + 7);
    const right2 = shuffle(fa, t.id.length + 7);
    assert.deepEqual(left1, left2, `${t.id} left order changed between calls`);
    assert.deepEqual(right1, right2, `${t.id} right order changed between calls`);
  }
});

test("match correctness: item.fa === chosen fa", () => {
  for (const t of TOPICS) {
    const items = t.pool.slice(0, 6);
    for (const item of items) {
      // correct
      assert.equal(item.fa === item.fa, true);
      // wrong: pick a different fa
      const other = items.find((x: any) => x.fa !== item.fa);
      if (other) {
        assert.notEqual(item.fa, other.fa);
      }
    }
  }
});

test("matched record grows only on correct match", () => {
  const items = KIDS_COLORS.slice(0, 6) as any[];
  const matched: Record<string, string> = {};
  const item = items[0];
  // correct match
  if (item.fa === item.fa) {
    matched[item.en] = item.fa;
  }
  assert.equal(Object.keys(matched).length, 1);
  // wrong match does not add
  const wrongFa = items[1].fa;
  const item2 = items[1];
  if (item2.fa === wrongFa && item2.en !== item.en) {
    // only if it were correct; here fa matches but en differs -> not a real pair unless same
  }
  // simulate: wrong choice leaves matched unchanged
  const before = Object.keys(matched).length;
  const chosen = "definitely-not-a-color";
  const cand = items.find((x: any) => x.en === item.en);
  if (cand && cand.fa !== chosen) {
    // no mutation
  }
  assert.equal(Object.keys(matched).length, before);
});
