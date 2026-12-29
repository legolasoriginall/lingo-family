import { test } from "node:test";
import assert from "node:assert/strict";

import * as lg from "../src/lib/learning-guide";
import { ALL_TIPS } from "../src/lib/study-tips-all";
import { COMMON_PITFALLS, SUCCESS_TIPS, LEARN_PHASES } from "../src/lib/learn-zero";

// Collect all tip-like strings from the reference sources.
const refStrings: string[] = [];
for (const t of ALL_TIPS as any[]) {
  if (t && typeof t.t === "string") refStrings.push(t.t);
  if (t && typeof t.d === "string") refStrings.push(t.d);
}
for (const x of COMMON_PITFALLS) refStrings.push(x);
for (const x of SUCCESS_TIPS) refStrings.push(x);
for (const p of LEARN_PHASES) {
  if (typeof p.goal === "string") refStrings.push(p.goal);
  if (typeof p.milestone === "string") refStrings.push(p.milestone);
  for (const d of p.dailyTasks || []) refStrings.push(d);
}

// Learning-guide arrays to check.
const guideArrays: { name: string; items: string[] }[] = [
  { name: "LEARNING_PITFALLS", items: (lg as any).LEARNING_PITFALLS ?? [] },
  { name: "LEARNING_TIPS", items: lg.LEARNING_TIPS },
  { name: "DAILY_PLAN", items: lg.DAILY_PLAN },
  { name: "WEEKLY_PLAN", items: lg.WEEKLY_PLAN },
  { name: "PRONUNCIATION_TIPS", items: lg.PRONUNCIATION_TIPS },
  { name: "VOCAB_STRATEGY", items: lg.VOCAB_STRATEGY },
  { name: "GRAMMAR_STRATEGY", items: lg.GRAMMAR_STRATEGY },
  { name: "LISTENING_TIPS", items: (lg as any).LISTENING_TIPS ?? [] },
  { name: "SPEAKING_TIPS", items: (lg as any).SPEAKING_TIPS ?? [] },
  { name: "READING_TIPS", items: (lg as any).READING_TIPS ?? [] },
  { name: "WRITING_TIPS", items: lg.WRITING_TIPS },
  { name: "EXAM_TIPS", items: lg.EXAM_TIPS },
];

function normalize(s: string): string {
  return s.replace(/[^\p{L}\p{N}]+/gu, " ").replace(/\s+/g, " ").trim().toLowerCase();
}

function words(s: string): Set<string> {
  return new Set(normalize(s).split(" ").filter(Boolean));
}

function jaccard(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  for (const w of a) if (b.has(w)) inter++;
  const union = a.size + b.size - inter;
  return union === 0 ? 0 : inter / union;
}

const THRESHOLD = 0.7;

test("learning-guide arrays have no near-duplicates with ALL_TIPS / learn-zero", () => {
  const offenders: string[] = [];
  for (const { name, items } of guideArrays) {
    for (const item of items) {
      const na = normalize(item);
      const wa = words(item);
      for (const ref of refStrings) {
        const nr = normalize(ref);
        if (!na || !nr) continue;
        // containment (one contains the other) counts as near-duplicate
        const contains = (na.includes(nr) || nr.includes(na)) && Math.min(na.length, nr.length) >= 12 && Math.max(na.length, nr.length) / Math.min(na.length, nr.length) <= 1.2;
        const sim = jaccard(wa, words(ref));
        if (contains || sim >= THRESHOLD) {
          offenders.push(`[${name}] "${item}" ~ "${ref}" (sim=${sim.toFixed(2)}, contains=${contains})`);
          break;
        }
      }
    }
  }
  assert.deepEqual(offenders, [], `near-duplicates found:\n${offenders.join("\n")}`);
});
