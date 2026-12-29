import { SEED_BOOKS } from "./family-data";
import { ALL_PACK_WORDS, WORD_PACKS } from "./word-packs";
import { ESSENTIAL_PHRASES } from "./essential-phrases";
import { MORE_PHRASES } from "./essential-phrases-more";
import { MORE2_PHRASES } from "./essential-phrases-more2";
import { SITUATIONS } from "./situations";

/**
 * جمله‌های تمرینی مشترک برای دیکته، ترجمه و کاربرگ.
 * همه از داده‌های موجود (کتاب‌ها، واژه‌نامهٔ موضوعی، موقعیت‌ها و عبارت‌های کاربردی)
 * ساخته می‌شوند تا هیچ محتوای دست‌نویسی تکراری‌ای اضافه نشود.
 */
export type PracticeSentence = {
  en: string;
  fa: string;
  source: string;
  level: number; // 0..5 هماهنگ با سطح کتاب‌ها
};

const PACK_LEVEL: Record<string, number> = { "پایه": 0, "متوسط": 3, "پیشرفته": 5 };
const SIT_LEVEL: Record<string, number> = { "پایه": 0, "متوسط": 2, "پیشرفته": 4 };

/** یکسان‌سازی جمله برای مقایسه (حروف کوچک، حذف نقطه‌گذاری اضافه). */
export function normSentence(s: string): string {
  return (s || "")
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[^a-z0-9' ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function wordCount(s: string): number {
  const n = normSentence(s);
  return n ? n.split(" ").length : 0;
}

function cleanEn(s: string): string {
  return (s || "").replace(/\s+/g, " ").trim();
}

/** فقط جمله‌هایی که تایپ‌کردنشان با صفحه‌کلید انگلیسی ساده است (بدون ایموجی/فارسی). */
function isTypeable(s: string): boolean {
  return /^[A-Za-z][A-Za-z0-9 ,.'"!?;:\-–—()/&%$]*$/.test(s);
}

function build(): PracticeSentence[] {
  const raw: PracticeSentence[] = [];

  SEED_BOOKS.forEach((b) => b.units.forEach((u) => {
    const source = `${b.titleFa} • درس ${u.position}: ${u.titleFa}`;
    u.vocab.forEach((v) => raw.push({ en: cleanEn(v.exEn), fa: v.exFa, source, level: b.level }));
    u.phrases.forEach((p) => raw.push({ en: cleanEn(p.en), fa: p.fa, source, level: b.level }));
  }));

  ALL_PACK_WORDS.forEach((w) => raw.push({
    en: cleanEn(w.exEn), fa: w.exFa, source: `واژه‌نامه • ${w.packFa}`, level: PACK_LEVEL[w.level] ?? 2,
  }));

  SITUATIONS.forEach((s) => s.lines.forEach((l) => raw.push({
    en: cleanEn(l.en), fa: l.fa, source: `موقعیت • ${s.titleFa}`, level: SIT_LEVEL[s.level] ?? 2,
  })));

  ESSENTIAL_PHRASES.forEach((p) => raw.push({ en: cleanEn(p.en), fa: p.fa, source: "جمله‌های کاربردی", level: 1 }));
  MORE_PHRASES.forEach((p) => raw.push({ en: cleanEn(p.en), fa: p.fa, source: "جمله‌های کاربردی", level: 2 }));
  MORE2_PHRASES.forEach((p) => raw.push({ en: cleanEn(p.en), fa: p.fa, source: "جمله‌های کاربردی", level: 2 }));

  const seen = new Set<string>();
  const out: PracticeSentence[] = [];
  for (const item of raw) {
    const key = normSentence(item.en);
    if (!key || seen.has(key)) continue;
    if (item.en.length < 8 || item.en.length > 90) continue;
    if (!item.fa || item.fa.length < 2) continue;
    if (!isTypeable(item.en)) continue;
    const wc = wordCount(item.en);
    if (wc < 2 || wc > 12) continue;
    seen.add(key);
    out.push({ ...item, en: item.en.replace(/\s+/g, " ") });
  }
  return out;
}

/** همهٔ جمله‌های تمرینی یکتا. */
export const PRACTICE_SENTENCES: PracticeSentence[] = build();

/** جمله‌های مناسب دیکته: نه خیلی کوتاه، نه خیلی بلند. */
export const DICTATION_SENTENCES: PracticeSentence[] = PRACTICE_SENTENCES.filter((s) => {
  const wc = wordCount(s.en);
  return wc >= 3 && wc <= 12 && s.en.length <= 85;
});

/** جمله‌های مناسب ترجمهٔ فارسی ← انگلیسی: کوتاه‌تر تا تایپشان راحت باشد. */
export const TRANSLATE_SENTENCES: PracticeSentence[] = PRACTICE_SENTENCES.filter((s) => {
  const wc = wordCount(s.en);
  return wc >= 2 && wc <= 10 && s.en.length <= 70;
});

export type LevelBand = "all" | "easy" | "mid" | "hard";

export const LEVEL_BANDS: { id: LevelBand; label: string; test: (lv: number) => boolean }[] = [
  { id: "all", label: "همه", test: () => true },
  { id: "easy", label: "پایه (استارتر تا ۱)", test: (lv) => lv <= 1 },
  { id: "mid", label: "متوسط (۲ تا ۳)", test: (lv) => lv >= 2 && lv <= 3 },
  { id: "hard", label: "پیشرفته (۴ تا ۶)", test: (lv) => lv >= 4 },
];

/** ---------- منابع کاربرگ (هر درس کتاب یا هر بستهٔ واژه‌نامه) ---------- */

export type WorksheetWord = {
  en: string; fa: string; emoji: string; ph: string; exEn: string; exFa: string;
};

export type WorksheetSource = {
  id: string;
  /** برچسب کامل برای منوی انتخاب */
  label: string;
  /** برچسب کوتاه برای سربرگ کاربرگ */
  short: string;
  emoji: string;
  words: WorksheetWord[];
};

const toWorksheetWord = (w: { en: string; fa: string; emoji: string; ph: string; exEn: string; exFa: string }): WorksheetWord => ({
  en: w.en, fa: w.fa, emoji: w.emoji, ph: w.ph, exEn: w.exEn, exFa: w.exFa,
});

export const WORKSHEET_SOURCES: WorksheetSource[] = (() => {
  const out: WorksheetSource[] = [];
  SEED_BOOKS.forEach((b) => b.units.forEach((u) => out.push({
    id: `book-${b.slug}-${u.position}`,
    label: `${b.titleFa} — درس ${u.position}: ${u.titleFa}`,
    short: `${b.titleFa} • درس ${u.position}: ${u.titleFa}`,
    emoji: "📘",
    words: u.vocab.map(toWorksheetWord),
  })));
  WORD_PACKS.forEach((p) => out.push({
    id: `pack-${p.id}`,
    label: `واژه‌نامهٔ موضوعی — ${p.titleFa}`,
    short: `واژه‌نامه • ${p.titleFa}`,
    emoji: p.emoji,
    words: p.words.map(toWorksheetWord),
  }));
  return out;
})();

export const WORKSHEET_BOOK_SOURCES = WORKSHEET_SOURCES.filter((s) => s.id.startsWith("book-"));
export const WORKSHEET_PACK_SOURCES = WORKSHEET_SOURCES.filter((s) => s.id.startsWith("pack-"));
