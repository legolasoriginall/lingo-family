import test from "node:test";
import assert from "node:assert/strict";

import { tutorRound44 } from "../src/lib/tutor-round44";

test("tutor round 44 covers zero-to-hero starter intents", () => {
  const cases: [string, string][] = [
    ["از صفر شروع کن", "شروع از صفر"],
    ["اولین مکالمه ام را تمرین بده", "اولین مکالمه"],
    ["چه چیزی را اول یاد بگیرم؟", "اولویت یادگیری"],
    ["هر روز چقدر وقت بذارم؟", "زمان تمرین"],
    ["گوش دادن را چطور تقویت کنم؟", "تقویت گوش دادن"],
    ["خواندن را چطور تقویت کنم؟", "تقویت خواندن"],
    ["نوشتن را چطور تقویت کنم؟", "تقویت نوشتن"],
    ["چطور صحبت کنم؟", "تمرین صحبت"],
    ["قدم بعدی من چیه؟", "قدم بعدی"],
    ["چطور اشتباه نکنم؟", "اشتباه نکردن"],
  ];

  for (const [q, expected] of cases) {
    const r = tutorRound44(q, {});
    assert.ok(r, `expected answer for: ${q}`);
    assert.match(r!.text, new RegExp(expected));
  }
});

test("tutor round 44 returns null for unrelated input", () => {
  assert.equal(tutorRound44("apple یعنی چی؟", {}), null);
});
