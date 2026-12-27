/** دفتر اشتباهات شخصی (localStorage-free core): ذخیره، یکسان‌سازی و مرور فاصله‌دار. */

export const ERROR_LOG_KEY = "lf_error_log";

export type ErrorEntry = {
  id: string;
  wrong: string;
  right: string;
  note: string;
  cat: string;
  created: number;
  due: number;
  box: number; // 0..3 (لایتنر)
  reviews: number;
  mastered: boolean;
};

export type ErrorSeed = { wrong: string; right: string; note: string; cat: string };

const DAY = 86400000;
const INTERVALS = [DAY, 2 * DAY, 4 * DAY, 7 * DAY];

export function readErrorLog(raw: string | null): ErrorEntry[] {
  try {
    const arr = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(arr)) return [];
    return arr.filter((x): x is ErrorEntry =>
      !!x && typeof x === "object" && typeof x.wrong === "string" && typeof x.right === "string" && typeof x.id === "string",
    );
  } catch {
    return [];
  }
}

export function normalizeErrorText(s: string): string {
  return s
    .replace(/[’‘`]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[.,;:!?]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

export function entryKey(s: string): string {
  return normalizeErrorText(s);
}

export function upsertErrors(existing: ErrorEntry[], seeds: ErrorSeed[], now = Date.now()): ErrorEntry[] {
  const out = [...existing];
  const index = new Map(out.map((e, i) => [entryKey(e.wrong), i]));
  for (const s of seeds) {
    const wrong = s.wrong.trim();
    const right = s.right.trim();
    if (!wrong || !right) continue;
    const key = entryKey(wrong);
    const found = index.get(key);
    if (found !== undefined) {
      out[found] = { ...out[found], right, note: s.note || out[found].note, cat: s.cat || out[found].cat, mastered: false, due: now };
    } else {
      index.set(key, out.length);
      out.push({
        id: `err-${now}-${out.length}-${Math.random().toString(36).slice(2, 7)}`,
        wrong, right, note: s.note, cat: s.cat,
        created: now, due: now, box: 0, reviews: 0, mastered: false,
      });
    }
  }
  return out;
}

export function dueErrors(entries: ErrorEntry[], now = Date.now()): ErrorEntry[] {
  return entries.filter((e) => !e.mastered && e.due <= now).sort((a, b) => a.due - b.due);
}

export function gradeError(entry: ErrorEntry, ok: boolean, now = Date.now()): ErrorEntry {
  const box = ok ? Math.min(3, entry.box + 1) : 0;
  return {
    ...entry,
    box,
    reviews: entry.reviews + 1,
    mastered: ok && entry.box >= 3,
    due: ok ? now + INTERVALS[box] : now + DAY,
  };
}

export function errorMatches(typed: string, entry: Pick<ErrorEntry, "right">): boolean {
  const t = normalizeErrorText(typed);
  if (!t) return false;
  return normalizeErrorText(entry.right) === t;
}
