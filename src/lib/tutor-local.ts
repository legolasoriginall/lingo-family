/**
 * Lightweight tutor helpers that are safe to use in client components.
 * The heavy answer logic stays in tutor.ts / tutor-smart.ts (server route or lazy import).
 */
import type { SeedBook } from "./family-types";

export type TutorLink = { href: string; label: string };

export type TutorQuizQ = {
  qEn: string; qFa: string; options: string[];
  answer: number; explainFa: string;
  bookFa: string; unitFa: string; level: number; pos: number;
};

export type LessonPick = {
  slug: string; level: number; pos: number;
  titleFa: string; titleEn: string; bookFa: string; review: boolean;
};

/** Conversation memory: what the tutor just talked about (for follow-ups). */
export type TutorCtx =
  | { kind: "word"; en: string }
  | { kind: "grammar"; level: number; pos: number }
  | { kind: "story"; level: number; pos: number }
  | {
      kind: "topic";
      label: string;
      summary: string;
      examples: string[];
      tip?: string;
      speakEn?: string;
      link?: TutorLink;
      quiz?: TutorQuizQ[];
    }
  | { kind: "transform"; id: string; sourceEn: string; promptFa: string; answerEn: string; alternatives?: string[] }
  | { kind: "error-review"; id: string; wrong: string; right: string; note: string }
  | { kind: "word-drill"; en: string; fa: string; exEn: string }
  | { kind: "leitner-review"; key: string; en: string; fa: string; exEn: string; stage: "ask" | "grade"; reviewed: number }
  | { kind: "free-talk"; turn: number; lastQ: string }
  | { kind: "spelling-bee"; en: string; fa: string; tries: number; score: number }
  | { kind: "gap-drill"; id: string; before: string; after: string; answer: string; hint: string; fa: string; tries: number; score: number; answered: number }
  | { kind: "translate-drill"; en: string; fa: string; tries: number; score: number; answered: number }
  | null;

export const TUTOR_CHIPS = [
  "📖 تدریس قدم‌به‌قدم",
  "یه کلمه یادم بده 🎲",
  "از من آزمون بگیر 📝",
  "🗣️ تو رستوران چی بگم؟",
  "💬 با من small talk تمرین کن",
  "🎭 مؤدبانه چطور بگم؟",
  "🎵 تکیهٔ کلمه‌ها را یادم بده",
  "🧠 روش یادگیری بهم بگو",
  "🗂️ واژه‌های موضوعی",
  "📅 برنامه امروز",
  "📅 برنامه هفتگی",
  "دیکته بگیر 🎧",
  "🚀 از صفر شروع کن",
  "🔤 تلفظ را یادم بده",
  "📖 خواندن را تقویت کن",
  "🧠 حافظه را تقویت کن",
  "📱 راهنمای اپ",
  "❓ سوال پرسیدن",
  "🧱 هم‌نشینی",
  "📍 حرف اضافه",
  "🔗 کلمهٔ ربط",
  "🧠 کمک می‌توانی چه کاری؟",
];

/** First incomplete unit; brand-new learners with a known CEFR start at their own book. */
export function recommendLesson(done: Record<string, unknown>, cefr: string | undefined, books: SeedBook[]): LessonPick {
  if (Object.keys(done).length === 0 && cefr) {
    const lv = cefr === "B1" ? 5 : cefr === "A2+" ? 4 : cefr === "A2" ? 3 : cefr === "A1+" ? 2 : cefr === "A1" ? 1 : 0;
    const sb = books.find((x) => x.level === lv) ?? books[0];
    const su = sb.units[0];
    return { slug: sb.slug, level: sb.level, pos: su.position, titleFa: su.titleFa, titleEn: su.titleEn, bookFa: sb.titleFa, review: false };
  }
  for (const b of books) {
    for (const u of b.units) {
      const id = b.level * 100 + u.position;
      if (!done[String(id)]) {
        return { slug: b.slug, level: b.level, pos: u.position, titleFa: u.titleFa, titleEn: u.titleEn, bookFa: b.titleFa, review: false };
      }
    }
  }
  const b = books[0];
  const u = b.units[0];
  return { slug: b.slug, level: b.level, pos: u.position, titleFa: u.titleFa, titleEn: u.titleEn, bookFa: b.titleFa, review: true };
}

export function getUnitData(level: number, pos: number, books: SeedBook[]) {
  for (const b of books) {
    if (b.level !== level) continue;
    const u = b.units.find((x) => x.position === pos);
    if (u) return { b, u };
  }
  return null;
}

/** Level-filtered quiz pool: easy (Starter-1), mid (2-3), hard (4-6). */
export function quizForLevel(q: string, books: SeedBook[], n = 5): { list: TutorQuizQ[]; label: string } | null {
  const lvls: { re: RegExp; levels: number[]; label: string }[] = [
    { re: /سخت|پیشرفته|سطح (۴|4|۵|5|۶|6)|B1|A2\+/, levels: [4, 5, 6], label: "سخت (سطح ۴ تا ۶)" },
    { re: /متوسط|سطح (۲|2|۳|3)|A1|A2/, levels: [2, 3], label: "متوسط (سطح ۲ و ۳)" },
    { re: /آسان|راحت|استارتر|سطح (۱|1)|Pre-A1/, levels: [0, 1], label: "آسان (استارتر و سطح ۱)" },
  ];
  const hit = lvls.find((l) => l.re.test(q));
  if (!hit) return null;
  const pool: TutorQuizQ[] = [];
  books.forEach((b) => {
    if (!hit.levels.includes(b.level)) return;
    b.units.forEach((u) => u.questions.forEach((qq) => pool.push({ ...qq, bookFa: b.titleFa, unitFa: u.titleFa, level: b.level, pos: u.position })));
  });
  const a = [...pool];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return { list: a.slice(0, n), label: hit.label };
}

export function randomQuiz(books: SeedBook[], n = 5): TutorQuizQ[] {
  const pool: TutorQuizQ[] = [];
  books.forEach((b) => b.units.forEach((u) => u.questions.forEach((q) =>
    pool.push({ ...q, bookFa: b.titleFa, unitFa: u.titleFa, level: b.level, pos: u.position })
  )));
  const a = [...pool];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, n);
}

const PAIRS = [
  ["big", "بزرگ", "small", "کوچک"], ["hot", "داغ", "cold", "سرد"],
  ["fast", "سریع", "slow", "آهسته"], ["happy", "خوشحال", "sad", "ناراحت"],
  ["up", "بالا", "down", "پایین"], ["open", "باز", "close", "بسته"],
  ["day", "روز", "night", "شب"], ["good", "خوب", "bad", "بد"],
  ["new", "نو", "old", "قدیمی"], ["tall", "بلند", "short", "کوتاه"],
  ["clean", "تمیز", "dirty", "کثیف"], ["loud", "بلند", "quiet", "آرام"],
  ["hungry", "گرسنه", "full", "سیر"], ["wet", "خیس", "dry", "خشک"],
  ["first", "اول", "last", "آخر"], ["light", "روشن", "dark", "تاریک"],
];

export function findAntonymPair(w: string): string[] | null {
  const t = w.toLowerCase().trim();
  for (const p of PAIRS) {
    if (p[0] === t || p[2] === t || p[1].includes(w.trim()) || p[3].includes(w.trim())) return p;
  }
  return null;
}

/** نام‌های exportشده برای دور ۱۴+ (متضادها). */
export const ANTONYM_PAIRS = PAIRS;

/** 5-question opposite quiz from PAIRS, fits the tutor quiz UI. */
export function antonymQuiz(n = 5): TutorQuizQ[] {
  const pool = [...PAIRS];
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  return pool.slice(0, n).map((pr) => {
    const others = Array.from(new Set(PAIRS.filter((x) => x[3] !== pr[3]).map((x) => x[3])));
    for (let i = others.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [others[i], others[j]] = [others[j], others[i]]; }
    const options = [pr[3], ...others.slice(0, 3)];
    for (let i = options.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [options[i], options[j]] = [options[j], options[i]]; }
    return { qEn: `What is the opposite of "${pr[0]}"?`, qFa: `متضاد «${pr[0]}» چیست؟`, options: Array.from(new Set(options)), answer: options.indexOf(pr[3]), explainFa: `${pr[0]} یعنی ${pr[1]} و متضادش ${pr[2]} یعنی ${pr[3]}.`, bookFa: "معلم هوشمند", unitFa: "متضادها", level: 0, pos: 0 };
  });
}

/** Time-aware greeting in Persian. */
export function timeGreeting(): string {
  const h = new Date().getHours();
  if (h >= 5 && h < 12) return "صبح بخیر";
  if (h >= 12 && h < 17) return "ظهر بخیر";
  if (h >= 17 && h < 20) return "عصر بخیر";
  return "شب بخیر";
}

export type RpTurn = { say: string; fa: string };
export type RoleplayKey = "shop" | "school" | "restaurant";

export const ROLEPLAYS: Record<RoleplayKey, { title: string; role: string; turns: RpTurn[] }> = {
  shop: {
    title: "🛍️ در فروشگاه (تو خریداری، من فروشنده‌ام)",
    role: "فروشنده",
    turns: [
      { say: "Hello! Welcome to our shop!", fa: "سلام! به مغازه ما خوش آمدی!" },
      { say: "How much is this apple?", fa: "این سیب چند است؟" },
      { say: "Here you are. Thank you!", fa: "بفرما. ممنون!" },
      { say: "Goodbye! Have a nice day!", fa: "خداحافظ! روز خوبی داشته باشی!" },
    ],
  },
  school: {
    title: "🏫 در مدرسه (تو دانش‌آموزی، من معلمم)",
    role: "معلم",
    turns: [
      { say: "Good morning, class!", fa: "صبح بخیر کلاس!" },
      { say: "Please open your books.", fa: "لطفاً کتاب‌هایتان را باز کنید." },
      { say: "Very good! Excellent!", fa: "آفرین! عالی!" },
      { say: "See you tomorrow!", fa: "فردا می‌بینمت!" },
    ],
  },
  restaurant: {
    title: "🍕 در رستوران (تو مشتری‌ای، من گارسونم)",
    role: "گارسون",
    turns: [
      { say: "Hello! A table for you?", fa: "سلام! یک میز برای شما؟" },
      { say: "Some pizza, please.", fa: "کمی پیتزا لطفاً." },
      { say: "Mmm, delicious!", fa: "ممم، خوشمزه!" },
      { say: "The bill, please. Goodbye!", fa: "صورتحساب لطفاً. خداحافظ!" },
    ],
  },
};

export function matchRoleplay(q: string): RoleplayKey | null {
  if (/بازی نقش|نقش.*بازی|roleplay/i.test(q)) {
    if (/مدرسه|school|کلاس/.test(q)) return "school";
    if (/رستوران|غذا|restaurant|pizza/.test(q)) return "restaurant";
    if (/فروشگاه|خرید|مغازه|shop|store/.test(q)) return "shop";
    return "shop";
  }
  return null;
}
