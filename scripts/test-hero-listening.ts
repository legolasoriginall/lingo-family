import { test } from "node:test";
import assert from "node:assert/strict";
import { HERO_LESSONS } from "../src/lib/hero-course";
import { HERO_LISTENING, lessonListening, logListeningMiss, recordListeningUnderstanding } from "../src/lib/hero-listening";
import { upsertErrors } from "../src/lib/error-log";

type FakeLS = {
  getItem: (k: string) => string | null;
  setItem: (k: string, v: string | null) => void;
  removeItem: (k: string) => void;
  clear: () => void;
  key: () => string[];
  length: number;
  getKV: () => Map<string, string | null>;
};
// eslint-disable-next-line @typescript-eslint/explicit-function-return-type
function makeFakeLS() {
  const kv = new Map<string, string | null>();
  return {
    getItem: (k: string) => kv.get(k) ?? null,
    setItem: (k: string, v: string | null) => kv.set(k, v),
    removeItem: (k: string) => kv.delete(k),
    clear: () => kv.clear(),
    key: () => [],
    length: 0,
    getKV: () => kv,
  } as unknown as FakeLS;
}

function withFakeLS(fn: (ls: FakeLS) => void) {
  const ls = makeFakeLS();
  const prev = globalThis.localStorage;
  // @ts-ignore - test harness only
  globalThis.localStorage = ls;
  try {
    fn(ls);
  } finally {
    // @ts-ignore
    globalThis.localStorage = prev;
  }
}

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

test("logListeningMiss logs one entry for a listening miss", () => {
  withFakeLS((ls) => {
    const item = HERO_LISTENING["a1-hello"];
    assert.ok(item, "listening item exists for the chosen lesson");
    logListeningMiss("a1-hello", item, "Hello Lesson");

    const raw = ls.getItem("lf_error_log");
    assert.ok(raw, "lf_error_log key is set");
    const entries = JSON.parse(raw) as unknown[];
    assert.ok(Array.isArray(entries), "lf_error_log is an array");
    assert.equal(entries.length, 1, "one entry was added");

    const e = entries[0] as { wrong: string; right: string; note: string; cat: string };
    assert.ok(e.wrong.startsWith("شنیداری:"), "wrong field starts with شنیداری marker");
    assert.equal(e.right.trim(), item.en.trim(), "right field equals the English sentence");
    assert.ok(e.note.includes(item.fa), "note includes the Persian translation");
    assert.equal(e.cat, "دورهٔ صفر تا صد", "category is the course category");
  });
});

test("logListeningMiss does not add an entry when understood is true", () => {
  withFakeLS((ls) => {
    const item = HERO_LISTENING["a1-hello"];
    assert.ok(item, "listening item exists for the chosen lesson");

    recordListeningUnderstanding("a1-hello", true, item, "Hello Lesson");
    const raw = ls.getItem("lf_error_log");
    assert.equal(raw, null, "lf_error_log is not set after understood=true");

    recordListeningUnderstanding("a1-hello", false, item, "Hello Lesson");
    const after = ls.getItem("lf_error_log");
    assert.ok(after, "lf_error_log is set after understood=false");
    const entries = JSON.parse(after) as unknown[];
    assert.equal(entries.length, 1, "only one entry exists even after a true call first");
  });
});

test("logListeningMiss does not touch lesson completion state", () => {
  withFakeLS((ls) => {
    const item = HERO_LISTENING["a1-hello"];
    assert.ok(item, "listening item exists for the chosen lesson");

    ls.setItem("lf-hero-course-v1", JSON.stringify({ "a1-hello": true, "a1-alphabet": false }));
    logListeningMiss("a1-hello", item, "Hello Lesson");

    const course = JSON.parse(ls.getItem("lf-hero-course-v1") ?? "{}");
    assert.equal(course["a1-hello"], true, "completed lesson stays completed");
    assert.equal(course["a1-alphabet"], false, "uncompleted lesson stays uncompleted");

    ls.setItem("lf-hero-course-v1", JSON.stringify({}));
    logListeningMiss("a1-alphabet", item, "Alphabet Lesson");
    const course2 = JSON.parse(ls.getItem("lf-hero-course-v1") ?? "{}");
    assert.equal(Object.keys(course2).length, 0, "no completion keys were added");
  });
});

test("logListeningMiss uses existing error log and does not replace it", () => {
  withFakeLS((ls) => {
    const item = HERO_LISTENING["a2-routine"];
    assert.ok(item, "listening item exists for the chosen lesson");

    const existing = upsertErrors([], [{ wrong: "old error", right: "old right", note: "old note", cat: "old cat" }]);
    ls.setItem("lf_error_log", JSON.stringify(existing));

    logListeningMiss("a2-routine", item, "Routine Lesson");

    const raw = ls.getItem("lf_error_log") ?? "null";
    const entries = JSON.parse(raw) as unknown[];
    assert.equal(entries.length, 2, "two entries exist after append");
    assert.equal((entries[1] as { cat: string }).cat, "دورهٔ صفر تا صد", "new entry has the listening category");
  });
});
