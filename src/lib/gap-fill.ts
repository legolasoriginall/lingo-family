import type { PracticeSentence } from "./practice-utils";

export type GapFillData = { practice: PracticeSentence[]; translate: PracticeSentence[] };
import { READING_PASSAGES } from "./reading-passages";

export type GapSource = "practice" | "translate" | "reading" | "all";
export type GapLevel = "all" | "base" | "mid" | "high";

export type GapQ = {
  id: string;
  before: string;
  after: string;
  answer: string;
  options: string[];
  hint: string;
  fa: string;
  source: string;
  level: string;
};

type Row = { en: string; fa: string; source: string; level: number; tag: string };

const STOP = new Set([
  "that", "this", "with", "from", "have", "has", "had", "were", "been", "being", "will",
  "would", "could", "should", "there", "their", "they", "them", "your", "about", "which",
  "when", "where", "what", "while", "after", "before", "because", "through", "between",
  "into", "over", "under", "then", "than", "also", "just", "very", "much", "many", "some",
  "more", "most", "only", "other", "such", "these", "those", "here", "well", "even", "back",
]);

function rowsFor(source: GapSource, data: GapFillData): Row[] {
  const fromPractice = (list: PracticeSentence[], tag: string): Row[] =>
    list.map((s, i) => ({ en: s.en, fa: s.fa, source: s.source, level: s.level, tag: `${tag}-${i}` }));
  const fromReading = (): Row[] =>
    READING_PASSAGES.map((p) => ({
      en: p.text,
      fa: p.textFa,
      source: `متن ${p.level} • ${p.titleFa}`,
      level: ["A1", "A2", "B1", "B2", "C1", "C2"].indexOf(p.level),
      tag: p.id,
    }));
  if (source === "practice") return fromPractice(data.practice, "p");
  if (source === "translate") return fromPractice(data.translate, "t");
  if (source === "reading") return fromReading();
  return [...fromPractice(data.practice, "p"), ...fromReading()];
}

function matchesLevel(level: number, band: GapLevel): boolean {
  if (band === "all") return true;
  if (band === "base") return level <= 1;
  if (band === "mid") return level >= 2 && level <= 3;
  return level >= 4;
}

/** واژهٔ مناسب برای جای خالی در یک جمله. */
function pickTarget(en: string, seed: number): { word: string; start: number; end: number } | null {
  const matches = [...en.matchAll(/[A-Za-z][A-Za-z'-]*/g)];
  const pool = matches
    .map((m, i) => ({ word: m[0], start: m.index ?? 0, end: (m.index ?? 0) + m[0].length, i }))
    .filter((x) => x.i > 0 && x.word.length >= 4 && !STOP.has(x.word.toLowerCase()) && !/^[A-Z]/.test(x.word));
  if (!pool.length) return null;
  // برای خواندنِ متن بلند، جملهٔ کوتاه‌تر و واضح‌تر را پیشنهاد بده
  const chosen = pool[seed % pool.length];
  return { word: chosen.word, start: chosen.start, end: chosen.end };
}

function shuffle<T>(arr: T[], seed: number): T[] {
  const a = [...arr];
  let s = seed || 1;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    const j = s % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** بانک واژگان برای گزینه‌های نادرست (هم‌طول و هم‌جنس با پاسخ). */
function buildPool(rows: Row[]): string[] {
  const set = new Set<string>();
  for (const r of rows.slice(0, 600)) {
    for (const m of r.en.matchAll(/\b[A-Za-z]{4,12}\b/g)) {
      const w = m[0].toLowerCase();
      if (!STOP.has(w)) set.add(w);
    }
  }
  return [...set];
}

export function buildGapQuestions(source: GapSource, band: GapLevel, count: number, offset: number, data: GapFillData): GapQ[] {
  const all = rowsFor(source, data);
  const filtered = all.filter((r) => matchesLevel(r.level, band));
  const rows = filtered.length >= count ? filtered : all;
  const pool = buildPool(rows);
  const out: GapQ[] = [];
  const used = new Set<string>();

  for (let i = 0; i < rows.length && out.length < count; i++) {
    const r = rows[(i + offset) % rows.length];
    if (used.has(r.tag)) continue;
    const target = pickTarget(r.en, i + offset);
    if (!target) continue;
    // برای متن‌های بلند، فقط همان جمله‌ای که جای خالی در آن است نشان داده می‌شود
    const left = Math.max(r.en.lastIndexOf(". ", target.start), r.en.lastIndexOf("? ", target.start));
    const sStart = left >= 0 ? left + 2 : 0;
    const rightHit = r.en.indexOf(". ", target.end);
    const qHit = r.en.indexOf("? ", target.end);
    const sEnd = Math.min(
      rightHit >= 0 ? rightHit + 1 : r.en.length,
      qHit >= 0 ? qHit + 1 : r.en.length,
    );
    const sentence = r.en.slice(sStart, sEnd);
    const answer = target.word.toLowerCase();
    const sentLower = sentence.toLowerCase();
    const near = pool.filter((w) => w !== answer && Math.abs(w.length - answer.length) <= 2 && !sentLower.includes(w));
    const distractors = shuffle(near, i * 31 + offset + 7).slice(0, 3);
    if (distractors.length < 3) continue;
    used.add(r.tag);
    const options = shuffle([answer, ...distractors], i * 17 + offset + 3);
    out.push({
      id: `${r.tag}-${target.start}`,
      before: sentence.slice(0, target.start - sStart),
      after: sentence.slice(target.end - sStart),
      answer,
      options,
      hint: answer.slice(0, 2) + "…" + (answer.length > 4 ? " (" + answer.length + " حرف)" : ""),
      fa: r.fa.length > 180 ? r.fa.slice(0, 177) + "…" : r.fa,
      source: r.source,
      level: ["A1", "A2", "B1", "B2", "C1", "C2"][r.level] ?? "A1",
    });
  }
  return out;
}

export const GAP_SOURCE_LABEL: Record<GapSource, string> = {
  practice: "جمله‌های کاربردی",
  translate: "جمله‌های ترجمه",
  reading: "متن‌های خواندنی",
  all: "همهٔ منابع",
};

export const GAP_LEVEL_LABEL: Record<GapLevel, string> = {
  all: "همهٔ سطوح",
  base: "پایه (A1–A2)",
  mid: "متوسط (B1–B2)",
  high: "پیشرفته (C1–C2)",
};
