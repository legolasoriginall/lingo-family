/** افزودن خودکار واژه‌های کلیدی درس‌های صفر تا صد به کارت‌های مرور فاصله‌دار (لایتنر). */
import type { SeedBook } from "./family-types";
import { ALL_PACK_WORDS } from "./word-packs";
import type { HeroLesson } from "./hero-course";
import { getLeitner, setLeitner } from "./advanced";

export const HERO_REVIEW_KEY = "lf_hero_review_words";
export const HERO_KEY_PREFIX = "hero:";

export type HeroReviewWord = { en: string; fa: string; ph: string; exEn: string; emoji: string; lessonId: string; lessonIds?: string[]; leitnerKey?: string };

const STOP = new Set([
  "the", "and", "but", "for", "with", "that", "this", "have", "has", "was", "were", "are", "not",
  "you", "your", "they", "them", "she", "her", "his", "him", "its", "our", "from", "about", "into",
  "would", "could", "should", "will", "can", "one", "two", "out", "all", "too", "very", "more", "most",
]);

function wordMap(books: SeedBook[] = []) {
  const map = new Map<string, { fa: string; ph: string; exEn: string; emoji: string }>();
  for (const b of books) {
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
    key: w.leitnerKey || key, en: w.en, fa: w.fa, ph: w.ph || "", exEn: w.exEn || "", emoji: w.emoji || "⭐", label: "دورهٔ صفر تا صد",
  }));
}

/** واژه‌های کلیدی هر درس: واژه‌های مهم مثال‌ها با ترجمهٔ فارسی. */
const LESSON_KEY_WORDS: Record<string, [string, string][]> = {
  "a1-hello": [["student", "دانش‌آموز"], ["friend", "دوست"], ["teacher", "معلم"], ["name", "نام"]],
  "a1-alphabet": [["spell", "هجی کردن"], ["letter", "حرف"], ["name", "نام"], ["word", "کلمه"]],
  "a1-numbers": [["twenty", "بیست"], ["year", "سال"], ["age", "سن"], ["number", "عدد"]],
  "a1-family": [["mother", "مادر"], ["father", "پدر"], ["sister", "خواهر"], ["brother", "برادر"]],
  "a1-colors-objects": [["blue", "آبی"], ["orange", "نارنجی"], ["pencil", "مداد"], ["bag", "کیف"]],
  "a2-routine": [["usually", "معمولاً"], ["walk", "پیاده رفتن"], ["today", "امروز"], ["bus", "اتوبوس"]],
  "a2-past": [["visit", "بازدید کردن"], ["grandparents", "پدربزرگ و مادربزرگ"], ["last", "گذشته"], ["Friday", "جمعه"]],
  "a2-shopping": [["jacket", "کت"], ["price", "قیمت"], ["buy", "خریدن"], ["size", "اندازه"]],
  "a2-directions": [["station", "ایستگاه"], ["straight", "مستقیم"], ["left", "چپ"], ["bank", "بانک"]],
  "a2-weather": [["weather", "هوا"], ["windy", "بادی"], ["cold", "سرد"], ["season", "فصل"]],
  "b1-opinion": [["opinion", "نظر"], ["online", "آنلاین"], ["save", "ذخیره کردن"], ["discipline", "نظم"]],
  "b1-present-perfect": [["live", "زندگی کردن"], ["city", "شهر"], ["since", "از"], ["experience", "تجربه"]],
  "b1-future": [["plan", "برنامه"], ["move", "رفتن"], ["flat", "آپارتمان"], ["spring", "بهار"]],
  "b1-health": [["sore", "دردناک"], ["throat", "گلو"], ["doctor", "پزشک"], ["rest", "استراحت"]],
  "b1-travel": [["book", "رزرو کردن"], ["double room", "اتاق دو نفره"], ["night", "شب"], ["trip", "سفر"]],
  "b2-conditionals": [["condition", "شرط"], ["learn", "یاد گرفتن"], ["language", "زبان"], ["time", "زمان"]],
  "b2-passive": [["bridge", "پل"], ["build", "ساختن"], ["passive", "مجهول"], ["century", "قرن"]],
  "b2-formal": [["formal", "رسمی"], ["course", "دوره"], ["ask", "پرسیدن"], ["training", "آموزش"]],
  "b2-reported": [["report", "گزارش دادن"], ["say", "گفتن"], ["tired", "خسته"], ["speech", "گفتار"]],
  "b2-argument": [["public transport", "حمل‌ونقل عمومی"], ["traffic", "ترافیک"], ["reduce", "کم کردن"], ["benefit", "سود"]],
  "c1-linking": [["however", "با این حال"], ["risk", "خطر"], ["serious", "جدی"], ["plan", "برنامه"]],
  "c1-hedging": [["suggest", "نشان دادن"], ["policy", "سیاست"], ["might", "ممکن است"], ["data", "داده"]],
  "c1-phrasal": [["call off", "لغو کردن"], ["meeting", "جلسه"], ["last minute", "لحظهٔ آخر"], ["put off", "به تعویق انداختن"]],
  "c1-collocations": [["decision", "تصمیم"], ["make a decision", "تصمیم گرفتن"], ["collocation", "همنشینی واژه"], ["natural", "طبیعی"]],
  "c1-argument": [["critic", "منتقد"], ["remote work", "دورکاری"], ["overlook", "نادیده گرفتن"], ["teamwork", "کار تیمی"]],
  "c2-register": [["formal", "رسمی"], ["informal", "خودمانی"], ["postpone", "به تعویق انداختن"], ["regret", "متأسف بودن"]],
  "c2-idioms": [["idiom", "اصطلاح"], ["let the cat out of the bag", "راز را لو دادن"], ["surprise", "غافلگیری"], ["nuance", "ظرافت معنا"]],
  "c2-style": [["rhetoric", "آرایه‌های ادبی"], ["not only", "نه تنها"], ["finish", "تمام کردن"], ["style", "سبک"]],
  "c2-connotation": [["confident", "با اعتماد به نفس"], ["arrogant", "متکبر"], ["connotation", "بار معنایی"], ["humble", "فروتن"]],
  "c2-humor": [["humor", "طنز"], ["irony", "کنایه"], ["meeting", "جلسه"], ["email", "ایمیل"]],
};

/** واژه‌های کلیدی درس: اول فهرست واژه‌های خود درس، بعد واژه‌های واژه‌نامه‌ای مثال‌ها. */
export function keyWordsOfLesson(lesson: HeroLesson, limit = 4, books: SeedBook[] = []): { en: string; fa: string; ph: string; exEn: string; emoji: string }[] {
  const map = wordMap(books);
  const found: { en: string; fa: string; ph: string; exEn: string; emoji: string }[] = [];
  const seen = new Set<string>();
  const add = (en: string, fa: string) => {
    const low = en.toLowerCase();
    if (seen.has(low)) return;
    seen.add(low);
    const hit = map.get(low);
    const exHit = lesson.examples.find((e) => e.en.toLowerCase().includes(low));
    found.push({
      en: low,
      fa,
      ph: hit?.ph ?? "",
      exEn: hit?.exEn ?? exHit?.en ?? lesson.examples[0]?.en ?? "",
      emoji: hit?.emoji ?? "⭐",
    });
  };
  for (const [en, fa] of LESSON_KEY_WORDS[lesson.id] ?? []) {
    if (found.length >= limit) break;
    add(en, fa);
  }
  for (const ex of lesson.examples) {
    if (found.length >= limit) break;
    const tokens = ex.en.match(/[A-Za-z][A-Za-z'-]*/g) ?? [];
    for (const t of tokens) {
      if (found.length >= limit) break;
      const low = t.toLowerCase();
      if (low.length < 3 || STOP.has(low) || seen.has(low)) continue;
      const hit = map.get(low);
      if (!hit) continue;
      add(low, hit.fa);
    }
  }
  return found;
}

/** وقتی کاربر درسی را کامل می‌کند: واژه‌های کلیدی به لایتنر اضافه می‌شوند؛ بدون تکرار. */
export function addLessonWordsToReview(lesson: HeroLesson, books: SeedBook[] = []): number {
  if (typeof window === "undefined") return 0;
  try {
    const words = keyWordsOfLesson(lesson, 4, books);
    if (!words.length) return 0;
    const leitner = getLeitner();
    const stored = readHeroReviewWords();
    const existingWords = new Set<string>();
    const existingKeyByWord = new Map<string, string>();
    // واژه‌هایی که از قبل در کتاب‌ها یا بسته‌ها در لایتنر هستند دوباره اضافه نمی‌شوند.
    for (const k of Object.keys(leitner)) {
      const parts = k.split(":");
      const w = (parts[parts.length - 1] || "").toLowerCase();
      if (w) {
        existingWords.add(w);
        if (!existingKeyByWord.has(w)) existingKeyByWord.set(w, k);
      }
    }
    let added = 0;
    let changed = false;
    for (const w of words) {
      const key = heroKey(w.en);
      // اگر کارت دوره برای این واژه از قبل هست، دوباره اضافه نمی‌شود؛ اما درس جدید به فهرست درس‌های نیازمند اضافه می‌گردد.
      if (stored[key]) {
        const prev = stored[key];
        const ids = Array.isArray(prev.lessonIds) && prev.lessonIds.length
          ? [...prev.lessonIds]
          : (prev.lessonId ? [prev.lessonId] : []);
        if (!ids.includes(lesson.id)) {
          ids.push(lesson.id);
          stored[key] = { ...prev, lessonIds: ids, lessonId: prev.lessonId || lesson.id };
          changed = true;
        }
        continue;
      }
      const low = w.en.toLowerCase();
      const existingKey = existingKeyByWord.get(low);
      if (existingKey) {
        // واژه از قبل در یک دستهٔ دیگر هست: کارت دوره نمایش داده می‌شود، اما ورودی تکراری در لایتنر ساخته نمی‌شود.
        stored[key] = { ...w, lessonId: lesson.id, lessonIds: [lesson.id], leitnerKey: existingKey };
        added += 1;
        changed = true;
        continue;
      }
      if (leitner[key]) {
        stored[key] = { ...w, lessonId: lesson.id, lessonIds: [lesson.id], leitnerKey: key };
        added += 1;
        changed = true;
        continue;
      }
      leitner[key] = { box: 0, next: Date.now(), at: Date.now() };
      stored[key] = { ...w, lessonId: lesson.id, lessonIds: [lesson.id], leitnerKey: key };
      existingKeyByWord.set(low, key);
      existingWords.add(low);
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
      const ids = Array.isArray(w.lessonIds) && w.lessonIds.length
        ? [...w.lessonIds]
        : (w.lessonId ? [w.lessonId] : []);
      if (!ids.includes(lesson.id)) continue;
      const newIds = ids.filter((id) => id !== lesson.id);
      if (newIds.length > 0) {
        // درس دیگری هنوز به این واژه نیاز دارد: کارت می‌ماند.
        stored[key] = { ...w, lessonIds: newIds, lessonId: newIds[0] };
        changed = true;
        continue;
      }
      const lk = w.leitnerKey || key;
      const otherUses = Object.entries(stored).some(([k, x]) => k !== key && (x.leitnerKey || k) === lk);
      delete stored[key];
      // فقط ورودی‌هایی که خود دوره ساخته است (کلید hero:) حذف می‌شوند؛ ورودی‌های کتاب/بسته دست نخورده می‌مانند.
      if (!otherUses && lk.startsWith(HERO_KEY_PREFIX)) delete leitner[lk];
      changed = true;
    }
    if (changed) {
      setLeitner(leitner);
      localStorage.setItem(HERO_REVIEW_KEY, JSON.stringify(stored));
    }
  } catch { /* ignore */ }
}
