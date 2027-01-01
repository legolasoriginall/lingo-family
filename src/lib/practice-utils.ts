/** Types and pure helpers for practice sentences (safe for client bundles). */
export type PracticeSentence = {
  en: string;
  fa: string;
  source: string;
  level: number; // 0..5 هماهنگ با سطح کتاب‌ها
};

export type LevelBand = "all" | "easy" | "mid" | "hard";

export const LEVEL_BANDS: { id: LevelBand; label: string; test: (lv: number) => boolean }[] = [
  { id: "all", label: "همه", test: () => true },
  { id: "easy", label: "پایه (استارتر تا ۱)", test: (lv) => lv <= 1 },
  { id: "mid", label: "متوسط (۲ تا ۳)", test: (lv) => lv >= 2 && lv <= 3 },
  { id: "hard", label: "پیشرفته (۴ تا ۶)", test: (lv) => lv >= 4 },
];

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
