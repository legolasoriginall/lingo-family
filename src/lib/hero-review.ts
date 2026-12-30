/** افزودن خودکار واژه‌های کلیدی درس‌های صفر تا صد به کارت‌های مرور فاصله‌دار (لایتنر). */
import { SEED_BOOKS } from "./family-data";
import { ALL_PACK_WORDS } from "./word-packs";
import type { HeroLesson } from "./hero-course";
import { getLeitner, setLeitner } from "./advanced";

export const HERO_REVIEW_KEY = "lf_hero_review_words";
export const HERO_KEY_PREFIX = "hero:";

export type HeroReviewWord = { en: string; fa: string; ph: string; exEn: string; emoji: string; lessonId: string };

const STOP = new Set([
  "the", "and", "but", "for", "with", "that", "this", "have", "has", "was", "were", "are", "not",
  "you", "your", "they", "them", "she", "her", "his", "him", "its", "our", "from", "about", "into",
  "would", "could", "should", "will", "can", "one", "two", "out", "all", "too", "very", "more", "most",
]);

function wordMap() {
  const map = new Map<string, { fa: string; ph: string; exEn: string; emoji: string }>();
  for (const b of SEED_BOOKS) {
    for (const u of b.units) {
      for (const v of u.vocab) {
        const k = v.en.toLowerCase();
        if (!map.has(k)) map.set(k, { fa: v.fa, ph: v.ph, exEn: v.exEn, emoji: v.emoji });
      }
    }
  }
  for (const w of ALL_PACK_WORDS) {
    const k = w.en.toLowerCase();
    if (!map.has(k)) map.set(k, { fa: w.fa, ph: w.ph, exEn: w.exEn, emoji: w.emoji });
  }
  return map;
}

export function heroKey(en: string): string {
  return `${HERO_KEY_PREFIX}${en.toLowerCase()}`;
}

export function readHeroReviewWords(): Record<string, HeroReviewWord> {
  try {
    const raw = typeof window !== "undefined" ? localStorage.getItem(HERO_REVIEW_KEY) : null;
    const obj = raw ? JSON.parse(raw) : {};
    return obj && typeof obj === "object" ? (obj as Record<string, HeroReviewWord>) : {};
  } catch {
    return {};
  }
}

export function heroWordCards(): { key: string; en: string; fa: string; ph: string; exEn: string; emoji: string; label: string }[] {
  const stored = readHeroReviewWords();
  return Object.entries(stored).map(([key, w]) => ({
    key, en: w.en, fa: w.fa, ph: w.ph || "", exEn: w.exEn || "", emoji: w.emoji || "⭐", label: "دورهٔ صفر تا صد",
  }));
}

/** واژه‌های کلیدی درس را از مثال‌های آن برمی‌دارد (واژه‌های موجود در واژه‌نامهٔ اپ). */
export function keyWordsOfLesson(lesson: HeroLesson, limit = 4): { en: string; fa: string; ph: string; exEn: string; emoji: string }[] {
  const map = wordMap();
  const found: { en: string; fa: string; ph: string; exEn: string; emoji: string }[] = [];
  const seen = new Set<string>();
  for (const ex of lesson.examples) {
    const tokens = ex.en.match(/[A-Za-z][A-Za-z'-]*/g) ?? [];
    for (const t of tokens) {
      const low = t.toLowerCase();
      if (low.length < 3 || STOP.has(low) || seen.has(low)) continue;
      const hit = map.get(low);
      if (!hit) continue;
      seen.add(low);
      found.push({ en: low, ...hit });
      if (found.length >= limit) return found;
    }
  }
  return found;
}

/** وقتی کاربر درسی را کامل می‌کند: واژه‌های کلیدی به لایتنر اضافه می‌شوند؛ بدون تکرار. */
export function addLessonWordsToReview(lesson: HeroLesson): number {
  if (typeof window === "undefined") return 0;
  try {
    const words = keyWordsOfLesson(lesson);
    if (!words.length) return 0;
    const leitner = getLeitner();
    const stored = readHeroReviewWords();
    const existingWords = new Set<string>();
    // واژه‌هایی که از قبل در کتاب‌ها یا بسته‌ها در لایتنر هستند دوباره اضافه نمی‌شوند.
    for (const k of Object.keys(leitner)) {
      const parts = k.split(":");
      const w = (parts[parts.length - 1] || "").toLowerCase();
      if (w) existingWords.add(w);
    }
    let added = 0;
    let changed = false;
    for (const w of words) {
      const key = heroKey(w.en);
      if (leitner[key] || existingWords.has(w.en.toLowerCase())) continue;
      leitner[key] = { box: 0, next: Date.now() };
      stored[key] = { ...w, lessonId: lesson.id };
      existingWords.add(w.en.toLowerCase());
      added += 1;
      changed = true;
    }
    if (changed) {
      setLeitner(leitner);
      localStorage.setItem(HERO_REVIEW_KEY, JSON.stringify(stored));
    }
    return added;
  } catch {
    return 0;
  }
}

/** حذف کارت‌های دوره از لایتنر وقتی کاربر درس را از حالت کامل خارج می‌کند (فقط کارت‌های همان درس). */
export function removeLessonWordsFromReview(lesson: HeroLesson): void {
  if (typeof window === "undefined") return;
  try {
    const stored = readHeroReviewWords();
    const leitner = getLeitner();
    let changed = false;
    for (const [key, w] of Object.entries(stored)) {
      if (w.lessonId !== lesson.id) continue;
      const inOtherLesson = Object.entries(stored).some(([k, x]) => k !== key && x.lessonId !== lesson.id && x.en === w.en);
      if (inOtherLesson) continue;
      delete stored[key];
      delete leitner[key];
      changed = true;
    }
    if (changed) {
      setLeitner(leitner);
      localStorage.setItem(HERO_REVIEW_KEY, JSON.stringify(stored));
    }
  } catch { /* ignore */ }
}
