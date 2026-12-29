import { SEED_BOOKS } from "./family-data";
import { seededPick, dailySeed, getLeitner, levenshtein } from "./advanced";
import { randomTip, STUDY_TIPS } from "./study-tips";
import { ESSENTIAL_PHRASES } from "./essential-phrases";
import { IDIOMS } from "./idioms";
import { ALL_PACK_WORDS, WORD_PACKS } from "./word-packs";
import { SITUATIONS, findSituation, situationOfDay } from "./situations";
import { WRITING_PROMPTS } from "./writing";
import { tutorExtra6 } from "./tutor-extra6";
import { universalSearch } from "./tutor-search";

export type TutorQuizQ = {
  qEn: string; qFa: string; options: string[];
  answer: number; explainFa: string;
  bookFa: string; unitFa: string; level: number; pos: number;
};

export type TutorLink = { href: string; label: string };
export type TutorReply = {
  text: string; speakEn?: string; link?: TutorLink; chips: string[];
  startQuiz?: TutorQuizQ[];
  noMatch?: boolean;
};

const FA_DIGITS2: Record<string, string> = {
  "۰": "0", "۱": "1", "۲": "2", "۳": "3", "۴": "4",
  "۵": "5", "۶": "6", "۷": "7", "۸": "8", "۹": "9",
};

/** Persian + Arabic-Indic digits → ASCII. */
export function faToEnDigits(s: string): string {
  return s
    .replace(/[۰-۹]/g, (d) => FA_DIGITS2[d] ?? d)
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));
}

/** Understands "درس ۵ کتاب ۲", "سطح ۲ درس ۵", "استارتر درس ۳", "level 2 unit 5". */
export function parseLessonRef(raw: string): { level: number; pos: number } | null {
  const q = faToEnDigits(raw);
  let level: number | null = null;
  const mLv = q.match(/(?:سطح|کتاب|level|book)\s*(\d{1,2})/i);
  if (mLv) level = Math.min(5, Math.max(0, parseInt(mLv[1], 10)));
  else if (/استارتر|starter/i.test(q)) level = 0;
  if (level === null) return null;
  const mU = q.match(/(?:درس|unit|lesson|u)\s*(\d{1,2})/i);
  if (!mU) return null;
  return { level, pos: Math.min(15, Math.max(1, parseInt(mU[1], 10))) };
}

/** Typo-tolerant English lookup (aple -> apple). */
export function fuzzyWord(q: string) {
  const latin = (q.toLowerCase().match(/[a-z][a-z' -]*[a-z]/g) || [])
    .map((s) => s.trim()).filter(Boolean);
  if (!latin.length) return null;
  const words = allWords();
  let best: { w: (typeof words)[number]; d: number } | null = null;
  for (const t of latin) {
    if (t.length < 3) continue;
    for (const w of words) {
      const en = w.en.toLowerCase();
      if (Math.abs(en.length - t.length) > 2) continue;
      const d = levenshtein(t, en);
      const lim = en.length > 5 ? 2 : 1;
      if (d > 0 && d <= lim && (!best || d < best.d)) best = { w, d };
    }
  }
  return best ? best.w : null;
}

export function unitQuiz(level: number, pos: number, n = 5): TutorQuizQ[] {
  const found = getUnitData(level, pos);
  if (!found) return [];
  const list = found.u.questions.map((q) => ({
    ...q, bookFa: found.b.titleFa, unitFa: found.u.titleFa, level: found.b.level, pos: found.u.position,
  }));
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, n);
}

/** Quiz built from the learner's own saved mistakes (localStorage lf_miss_*). */
export function getMissedQuiz(n = 5): TutorQuizQ[] {
  try {
    if (typeof window === "undefined" || !window.localStorage) return [];
    const wanted = new Set<string>();
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i) || "";
      if (!k.startsWith("lf_miss_")) continue;
      try {
        const arr = JSON.parse(window.localStorage.getItem(k) || "[]") as { qEn?: string }[];
        arr.forEach((x) => { if (x && x.qEn) wanted.add(x.qEn); });
      } catch { /* ignore one bad entry */ }
    }
    if (!wanted.size) return [];
    const pool: TutorQuizQ[] = [];
    SEED_BOOKS.forEach((b) => b.units.forEach((u) => u.questions.forEach((q) => {
      if (wanted.has(q.qEn)) pool.push({ ...q, bookFa: b.titleFa, unitFa: u.titleFa, level: b.level, pos: u.position });
    })));
    const a = [...pool];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a.slice(0, n);
  } catch {
    return [];
  }
}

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

export type TutorOpts = {
  done?: Record<string, unknown>;
  cefr?: string;
  ctx?: TutorCtx;
  stats?: { done: number; streak: number };
  name?: string;
};

export type TutorReplyFull = TutorReply & { ctx: TutorCtx };

/** "apple" -> "a-p-p-l-e" for spelling aloud. */
export function spellOut(en: string): string {
  return en.toLowerCase().replace(/[^a-z]/g, "").split("").join("-");
}

/** Extract two candidate words from "فرق X و Y" style questions. */
export function extractPair(q: string): [string, string] | null {
  const m = q.match(/فرق\s+(.+?)\s+(?:و|با|از)\s+(.+?)[؟?]*$/);
  if (!m) return null;
  const clean = (s: string) => s.replace(/^(کلمه‌ی?|کلمه|یعنی|بین)\s+/g, "").trim();
  const a = clean(m[1]), b = clean(m[2]);
  return a && b ? [a, b] : null;
}

/** Other words from the same unit (related vocabulary). */
export function relatedWords(en: string, n = 4): { en: string; fa: string }[] {
  for (const b of SEED_BOOKS) for (const u of b.units) {
    if (u.vocab.some((v) => v.en.toLowerCase() === en.toLowerCase())) {
      return u.vocab.filter((v) => v.en.toLowerCase() !== en.toLowerCase()).slice(0, n).map((v) => ({ en: v.en, fa: v.fa }));
    }
  }
  return [];
}

/** First incomplete unit; brand-new learners with a known CEFR start at their own book. */
export function recommendLesson(done: Record<string, unknown>, cefr?: string): LessonPick {
  if (Object.keys(done).length === 0 && cefr) {
    const lv = cefr === "B2" || cefr === "B1+" ? 6 : cefr === "B1" ? 5 : cefr === "A2+" ? 4 : cefr === "A2" ? 3 : cefr === "A1+" ? 2 : cefr === "A1" ? 1 : 0;
    const sb = SEED_BOOKS.find((x) => x.level === lv) ?? SEED_BOOKS[0];
    const su = sb.units[0];
    return { slug: sb.slug, level: sb.level, pos: su.position, titleFa: su.titleFa, titleEn: su.titleEn, bookFa: sb.titleFa, review: false };
  }
  for (const b of SEED_BOOKS) {
    for (const u of b.units) {
      const id = b.level * 100 + u.position;
      if (!done[String(id)]) {
        return { slug: b.slug, level: b.level, pos: u.position, titleFa: u.titleFa, titleEn: u.titleEn, bookFa: b.titleFa, review: false };
      }
    }
  }
  const b = SEED_BOOKS[0];
  const u = b.units[0];
  return { slug: b.slug, level: b.level, pos: u.position, titleFa: u.titleFa, titleEn: u.titleEn, bookFa: b.titleFa, review: true };
}

export function getUnitData(level: number, pos: number) {
  for (const b of SEED_BOOKS) {
    if (b.level !== level) continue;
    const u = b.units.find((x) => x.position === pos);
    if (u) return { b, u };
  }
  return null;
}

type VW = {
  en: string; fa: string; ph: string; exEn: string; exFa: string; emoji: string;
  bookFa: string; unitFa: string; slug: string; level: number; pos: number;
};

const PACK_LEVEL_NUM: Record<string, number> = { "پایه": 0, "متوسط": 3, "پیشرفته": 5 };

function allWords(): VW[] {
  const out: VW[] = [];
  SEED_BOOKS.forEach((b) => b.units.forEach((u) => u.vocab.forEach((v) =>
    out.push({ ...v, bookFa: b.titleFa, unitFa: u.titleFa, slug: b.slug, level: b.level, pos: u.position })
  )));
  ALL_PACK_WORDS.forEach((w) => out.push({
    en: w.en, fa: w.fa, ph: w.ph, exEn: w.exEn, exFa: w.exFa, emoji: w.emoji,
    bookFa: "واژه‌نامهٔ موضوعی", unitFa: w.packFa, slug: `pack-${w.pack}`,
    level: PACK_LEVEL_NUM[w.level] ?? 2, pos: 0,
  }));
  return out;
}

function wordLink(w: VW): TutorLink {
  if (w.slug.startsWith("pack-")) {
    return { href: `/vocabulary`, label: `دیدن بستهٔ «${w.unitFa}» 🗂️` };
  }
  return { href: `/learn/${w.level * 100 + w.pos}`, label: `رفتن به درس «${w.unitFa}» 📖` };
}

function wordSource(w: VW): string {
  return w.slug.startsWith("pack-")
    ? `📚 از واژه‌نامهٔ موضوعی «${w.unitFa}»`
    : `📚 از درس «${w.unitFa}» کتاب ${w.bookFa}`;
}

function faTokens(s: string): string[] {
  return s.split(/[\s؟?!.,،:؛()«»"'-]+/).filter((w) => w.length > 1);
}

function wordExact(en: string) {
  const t = en.toLowerCase().trim();
  return allWords().find((w) => w.en.toLowerCase() === t) ?? null;
}

function closestWord(en: string, max = 2) {
  const t = en.toLowerCase().trim();
  let best: ReturnType<typeof wordExact> = null, bd = 99;
  for (const w of allWords()) {
    const d = levenshtein(t, w.en.toLowerCase());
    if (d < bd) { bd = d; best = w; }
  }
  return bd <= max ? best : null;
}

/** 5-question opposite quiz from PAIRS, fits the tutor quiz UI. */
export function antonymQuiz(n = 5): TutorQuizQ[] {
  const pool = [...PAIRS];
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  return pool.slice(0, n).map((pr) => {
    const others = PAIRS.filter((x) => x[3] !== pr[3]).map((x) => x[3]);
    for (let i = others.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [others[i], others[j]] = [others[j], others[i]]; }
    const options = [pr[3], ...others.slice(0, 3)];
    for (let i = options.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [options[i], options[j]] = [options[j], options[i]]; }
    return { qEn: `What is the opposite of "${pr[0]}"?`, qFa: `متضاد «${pr[0]}» چیست؟`, options, answer: options.indexOf(pr[3]), explainFa: `${pr[0]} یعنی ${pr[1]} و متضادش ${pr[2]} یعنی ${pr[3]}.`, bookFa: "معلم هوشمند", unitFa: "متضادها", level: 0, pos: 0 };
  });
}

export function lookupWord(q: string) {
  const words = allWords();
  const latin = (q.toLowerCase().match(/[a-z][a-z' -]*[a-z]/g) || []).map((s) => s.trim()).filter(Boolean);
  latin.sort((a, b) => b.length - a.length);
  for (const t of latin) {
    const hit = words.find((w) => w.en.toLowerCase() === t);
    if (hit) return hit;
  }
  for (const t of latin) {
    const hit = words.find((w) => w.en.toLowerCase().includes(t) && t.length >= 3);
    if (hit) return hit;
  }
  const fa = faTokens(q);
  let best: VW | null = null;
  let bestScore = 0;
  for (const w of words) {
    let sc = 0;
    for (const t of fa) { if (w.fa.includes(t) && t.length > 1) sc += t.length; }
    if (sc > bestScore) { bestScore = sc; best = w; }
  }
  return bestScore >= 2 ? best : null;
}

export function lookupGrammar(q: string) {
  const toks = [...faTokens(q), ...(q.toLowerCase().match(/[a-z']+/g) || [])];
  let bestScore = -1, bestB = 0, bestU = 0;
  SEED_BOOKS.forEach((b, bi) => b.units.forEach((u, ui) => {
    let sc = 0;
    for (const t of toks) {
      const tl = t.toLowerCase();
      if (t.length <= 2) continue;
      if (u.gFa.toLowerCase().includes(tl) || u.gEn.toLowerCase().includes(tl)) sc += t.length * 4;
      else if (u.titleFa.includes(t)) sc += t.length * 2;
      else if ((u.themeFa + " " + u.gExplain).toLowerCase().includes(tl)) sc += t.length;
    }
    if (sc > bestScore) { bestScore = sc; bestB = bi; bestU = ui; }
  }));
  if (bestScore < 3) return null;
  const b = SEED_BOOKS[bestB];
  const u = b.units[bestU];
  return { b, u };
}

export function lookupStory(q: string) {
  const toks = faTokens(q);
  let bestScore = -1, bestB = 0, bestU = 0;
  SEED_BOOKS.forEach((b, bi) => b.units.forEach((u, ui) => {
    const hay = `${u.sFaTitle} ${u.sEnTitle} ${u.titleFa} ${u.themeFa}`;
    let sc = 0;
    for (const t of toks) { if (t.length > 1 && hay.includes(t)) sc += t.length * 2; }
    if (sc > bestScore) { bestScore = sc; bestB = bi; bestU = ui; }
  }));
  if (bestScore < 2) return null;
  return { b: SEED_BOOKS[bestB], u: SEED_BOOKS[bestB].units[bestU] };
}

export function wordOfDay() {
  return seededPick(allWords(), 1, dailySeed() + "-tutor")[0];
}

export function randomWord() {
  const w = allWords();
  return w[Math.floor(Math.random() * w.length)];
}

/** Level-filtered quiz pool: easy (Starter-1), mid (2-3), hard (4-6). */
export function quizForLevel(q: string, n = 5): { list: TutorQuizQ[]; label: string } | null {
  const lvls: { re: RegExp; levels: number[]; label: string }[] = [
    { re: /سخت|پیشرفته|سطح (۴|4|۵|5|۶|6)|B1|A2\+/, levels: [4, 5, 6], label: "سخت (سطح ۴ تا ۶)" },
    { re: /متوسط|سطح (۲|2|۳|3)|A1|A2/, levels: [2, 3], label: "متوسط (سطح ۲ و ۳)" },
    { re: /آسان|راحت|استارتر|سطح (۱|1)|Pre-A1/, levels: [0, 1], label: "آسان (استارتر و سطح ۱)" },
  ];
  const hit = lvls.find((l) => l.re.test(q));
  if (!hit) return null;
  const pool: TutorQuizQ[] = [];
  SEED_BOOKS.forEach((b) => {
    if (!hit.levels.includes(b.level)) return;
    b.units.forEach((u) => u.questions.forEach((qq) => pool.push({ ...qq, bookFa: b.titleFa, unitFa: u.titleFa, level: b.level, pos: u.position })));
  });
  const a = [...pool];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return { list: a.slice(0, n), label: hit.label };
}

function reviewStatus(): { due: number; total: number } {
  let due = 0, total = 0;
  try {
    const l = getLeitner();
    SEED_BOOKS.forEach((b) => b.units.forEach((u) => u.vocab.forEach((v) => {
      total++;
      const e = l[`${b.slug}:${v.en}`];
      if (!e || Date.now() >= e.next) due++;
    })));
  } catch { total = 720; due = 720; }
  return { due, total };
}

export function randomQuiz(n = 5): TutorQuizQ[] {
  const pool: TutorQuizQ[] = [];
  SEED_BOOKS.forEach((b) => b.units.forEach((u) => u.questions.forEach((q) =>
    pool.push({ ...q, bookFa: b.titleFa, unitFa: u.titleFa, level: b.level, pos: u.position })
  )));
  const a = [...pool];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, n);
}

/** Fix common beginner English mistakes: I-capitalization, contractions, sentence case + period. */
export function correctEnglish(s: string): { text: string; notes: string[]; changed: boolean } {
  const notes: string[] = [];
  const orig = s.replace(/\s+/g, " ").trim();
  let t = orig;
  if (/\bi\b/.test(t)) { t = t.replace(/\bi\b/g, "I"); notes.push("«i» تنها همیشه بزرگ نوشته می‌شود: I"); }
  const before = t;
  t = t.replace(/\bdont\b/gi, "don't").replace(/\bcant\b/gi, "can't").replace(/\bwont\b/gi, "won't").replace(/\bim\b/gi, "I'm");
  if (t !== before) notes.push("مخفف‌ها آپاستروف می‌گیرند: don't / can't / I'm");
  if (/^[a-z]/.test(t)) { t = t[0].toUpperCase() + t.slice(1); notes.push("اول جمله با حرف بزرگ شروع می‌شود"); }
  if (!/[.?!]$/.test(t)) { t += "."; notes.push("آخر جمله نقطه (یا ؟ یا !) می‌گذاریم"); }
  return { text: t, notes, changed: t !== orig };
}

/** Time-aware greeting in Persian. */
export function timeGreeting(): string {
  const h = new Date().getHours();
  if (h >= 5 && h < 12) return "صبح بخیر";
  if (h >= 12 && h < 17) return "ظهر بخیر";
  if (h >= 17 && h < 20) return "عصر بخیر";
  return "شب بخیر";
}

const RHYMES = [
  { t: "Alphabet Song", en: "A B C D E F G, H I J K L M N O P!", fa: "آهنگ الفبا" },
  { t: "One, Two", en: "One, two, buckle my shoe. Three, four, open the door!", fa: "شعر اعداد" },
  { t: "Rain, Rain", en: "Rain, rain, go away. Come again another day!", fa: "شعر باران" },
  { t: "Twinkle Star", en: "Twinkle, twinkle, little star. How I wonder what you are!", fa: "چشمک ستاره" },
];

/** Words the learner struggles with (Leitner box 0, tried before), topped up with fresh words. */
export function hardestWords(n = 5): { en: string; fa: string }[] {
  const out: { en: string; fa: string }[] = [];
  try {
    const l = getLeitner();
    SEED_BOOKS.forEach((b) => b.units.forEach((u) => u.vocab.forEach((v) => {
      if (out.length >= n) return;
      const e = l[`${b.slug}:${v.en}`];
      if (e && (e.box ?? 0) === 0) out.push({ en: v.en, fa: v.fa });
    })));
    SEED_BOOKS.forEach((b) => b.units.forEach((u) => u.vocab.forEach((v) => {
      if (out.length >= n) return;
      const key = `${b.slug}:${v.en}`;
      if (!l[key] && !out.some((x) => x.en === v.en)) out.push({ en: v.en, fa: v.fa });
    })));
  } catch {}
  return out.slice(0, n);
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

function findPair(w: string): string[] | null {
  const t = w.toLowerCase().trim();
  for (const p of PAIRS) {
    if (p[0] === t || p[2] === t || p[1].includes(w.trim()) || p[3].includes(w.trim())) return p;
  }
  return null;
}

export { PAIRS as ANTONYM_PAIRS, findPair as findAntonymPair };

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

export function answerQuery(raw: string, opts: TutorOpts = {}): TutorReplyFull {
  const q = raw.trim();
  const ctx = opts.ctx ?? null;
  const withCtx = (r: TutorReply, c: TutorCtx): TutorReplyFull => ({ ...r, ctx: c });
  if (!q) return withCtx({ text: "یه چیزی بنویس تا کمکت کنم! 😊", chips: TUTOR_CHIPS }, ctx);

  // درخواست‌های صریح مهارت‌های تازه (تکیه/لحن/گفت‌وگوی روزمره) پیش از intentهای عمومی.
  const extra6 = tutorExtra6(q);
  if (extra6) return withCtx(extra6, ctx);

  // ---- follow-ups using conversation memory ----
  if (ctx?.kind === "word") {
    const w = lookupWord(ctx.en);
    if (w && /مثال (بیشتر|دیگه|دیگری)|مثال‌های بیشتر/.test(q)) {
      const rel = relatedWords(w.en, 3).map((r) => `• ${r.en} یعنی «${r.fa}»`).join("\n");
      return withCtx({
        text: `📚 مثال اصلی: ${w.exEn}\n(${w.exFa})\n\nکلمات هم‌درس «${w.en}» که با هم یادشان بگیری عالی می‌شود:\n${rel || "—"}`,
        speakEn: w.exEn, link: wordLink(w),
        chips: ["تلفظش 🔊", "کلمات مرتبط 🧩", "از من آزمون بگیر 📝"],
      }, ctx);
    }
    if (w && /^(تلفظ(ش)?|تلفظ کن|بخوانش|بخونش)[!！.]*$/.test(q)) {
      return withCtx({
        text: `🔊 بگو: ${w.en}\nتلفظ: ${w.ph}\nخوب گوش بده و ۳ بار بلند تکرار کن! 🗣️`,
        speakEn: w.en,
        chips: ["املاش چیه؟ ✍️", "مثال بیشتر 📚", "یه کلمه دیگه 🎲"],
      }, ctx);
    }
    if (w && /املا|هجی|اسپل/.test(q)) {
      return withCtx({
        text: `✍️ املای «${w.en}»:\n${spellOut(w.en)}\n\nحرف‌به‌حرف با من تکرار کن، بعد بدون نگاه کردن بنویسش! 💪`,
        speakEn: spellOut(w.en).replace(/-/g, " "),
        chips: ["تلفظش 🔊", "کلمات مرتبط 🧩", "از من آزمون بگیر 📝"],
      }, ctx);
    }
    if (w && /(کلمات? )?مرتبط|هم.?خانواده|هم.?درس/.test(q)) {
      const rel = relatedWords(w.en, 5).map((r) => `• ${r.en} یعنی «${r.fa}»`).join("\n");
      return withCtx({
        text: `🧩 کلمات هم‌درس «${w.en}»:\n${rel || "—"}\n\nهمه را با هم در درس «${w.unitFa}» یاد بگیر 👇`,
        link: wordLink(w),
        chips: ["از من آزمون بگیر 📝", "یه کلمه دیگه 🎲", "یه داستان بگو 📖"],
      }, ctx);
    }
  }
  if (ctx?.kind === "grammar" && /ساده‌تر|ساده تر|کودکانه|مثل بچه|خلاصه بگو/.test(q)) {
    const found = getUnitData(ctx.level, ctx.pos);
    if (found) {
      const { b, u } = found;
      const first = u.gExplain.split(".")[0] + ".";
      return withCtx({
        text: `🧠 خیلی ساده: ${first}
مثال: ${u.gEx[0]?.en} یعنی «${u.gEx[0]?.fa}»
همین یکی را ۵ بار بلند بگو، کافی است! 💪`,
        speakEn: u.gEx[0]?.en,
        link: { href: `/learn/${b.level * 100 + u.position}`, label: `تمرین در درس «${u.titleFa}» 📖` },
        chips: ["توضیح بیشتر 🧠", "از من آزمون بگیر 📝"],
      }, ctx);
    }
  }
  if (ctx?.kind === "grammar" && /توضیح بیشتر|کامل.?تر|مثال بیشتر/.test(q)) {
    const found = getUnitData(ctx.level, ctx.pos);
    if (found) {
      const { b, u } = found;
      const ex = u.gEx.map((e: { en: string; fa: string }) => `• ${e.en}\n  ${e.fa}`).join("\n");
      return withCtx({
        text: `🧠 ${u.gFa} — توضیح کامل:\n${u.gExplain}\n\nهمه مثال‌ها:\n${ex}`,
        speakEn: u.gEx[0]?.en,
        link: { href: `/learn/${b.level * 100 + u.position}`, label: `تمرین در درس «${u.titleFa}» 📖` },
        chips: ["از من آزمون بگیر 📝", "یه داستان بگو 📖"],
      }, ctx);
    }
  }
  // ---- zero-to-hero / beginner guidance ----
  if (/از صفر|نوآموز|مبتدی|beginner|شروع از|چطور (?:شروع|یاد بگیر)|چگونه (?:شروع|یاد بگیر)|از کجا باید|می‌خوام انگلیسی یاد بگیرم|میخوام انگلیسی یاد بگیرم|انگلیسی یاد بگیرم/.test(q)) {
    return withCtx({
      text: `🚀 راهنمای صفر تا صد انگلیسی (روزی ۱۵ دقیقه):
۱) 🔤 صداها: اول فونیکس — صدای حروف را بشنو و تکرار کن
۲) 🔢 اعداد ۱-۱۰ و ۵ رنگ اصلی
۳) 👋 سلام/خداحافظ و معرفی خود (My name is…)
۴) 🃏 روزی ۵ فلش‌کارت (لایتنر)
۵) 📖 هر روز یک داستان کوتاه (۴-۵ جمله)
۶) 🎧 روزی ۵ دقیقه گوش دادن
۷) 📝 هفته‌ای یک آزمون کوتاه
فرمول طلایی: واژه ← داستان ← آزمون. همین راه ساده تو را به B1 می‌رساند! 💪`,
      link: { href: "/beginner", label: "راهنمای کامل صفر تا صد 🚀" },
      chips: ["🔤 فونیکس", "🗺️ نقشه راه", "📅 برنامه امروز", "💡 یه نکته بگو"],
    }, ctx);
  }
  // ---- pronunciation / accent (guide only when no specific word is asked) ----
  if (/تلفظ|pronunciation|accent|لهجه|چطور (?:بگم|بخونم|بخوانم)|درست (?:بگم|بخونم)|صداها|چطور تلفظ/.test(q) && !(lookupWord(q) ?? fuzzyWord(q))) {
    const tip = randomTip();
    return withCtx({
      text: `🔤 راهنمای تلفظ سریع:
• 👄 صداهای w, th, p/t/k را جدا تمرین کن
• 🎵 تکیه (stress) را در هر کلمه پیدا کن: pho-TO-graph
• 🔗 کلمات را در مکالمه به هم بچسبان (linking)
• 🎧 روزی ۲ دقیقه shadowing: همزمان با گوینده تکرار کن
• 🎤 صدایت را ضبط کن و مقایسه کن
💡 نکته امروز: ${tip.t} — ${tip.d}`,
      link: { href: "/phonics", label: "فونیکس کامل 🔤" },
      chips: ["🔤 فونیکس", "🎵 یه شعر بخون", "یه کلمه یادم بده 🎲"],
    }, ctx);
  }
  // ---- introduce yourself ----
  if (/معرفی خود|خودم را معرفی|introduce myself|about me|درباره خودم|خودم را بگویم|چطور خودم را/.test(q)) {
    return withCtx({
      text: `👋 جمله‌های معرفی خود (بلند بگو!):
• My name is … (اسمم … است)
• I am … years old (… سالم است)
• I live in … (در … زندگی می‌کنم)
• I like … (… را دوست دارم)
• I can … (می‌توانم …)
• My favorite … is … (… مورد علاقه‌ام … است)
حالا همه را یک‌جا بگو: Hi! My name is Ali. I am 10. I like football. I can swim! 🏆`,
      speakEn: "Hi! My name is Ali. I am ten. I like football. I can swim!",
      link: { href: "/phrases", label: "جمله‌های کاربردی 🗣️" },
      chips: ["🗣️ جمله‌های کاربردی", "📅 برنامه امروز", "از من آزمون بگیر 📝"],
    }, ctx);
  }
  // ---- daily routine ----
  if (/روزمره|daily routine|روزت چطور|روز خود|برنامه روزانه|روزمره چی بگم/.test(q)) {
    return withCtx({
      text: `📅 جمله‌های روزمره (بلند بگو!):
• I wake up at 7. (ساعت ۷ بیدار می‌شوم)
• I eat breakfast. (صبحانه می‌خورم)
• I go to school. (به مدرسه می‌روم)
• I do homework. (مشق می‌نویسم)
• I play with friends. (با دوستان بازی می‌کنم)
• I go to bed at 9. (ساعت ۹ می‌خوابم)
الگو: I + فعل + زمان. حال ساده برای عادت‌هاست! 🔄`,
      speakEn: "I wake up at seven. I eat breakfast. I go to school.",
      link: { href: "/tenses", label: "زمان‌ها 🕰️" },
      chips: ["🗣️ جمله‌های کاربردی", "🧠 فهرست گرامر", "📅 برنامه امروز"],
    }, ctx);
  }
  // ---- study method / how to learn ----
  if (/روش|متد|method|چطور یاد بگیرم|بهترین روش|چگونه یاد بگیرم|مطالعه چطور/.test(q)) {
    return withCtx({
      text: `🧠 بهترین روش یادگیری (علمی ثابت‌شده):
۱) 🃏 لایتنر: کارت‌های سررسیده را روزی ۱۰ دقیقه مرور کن
۲) 🔁 تکرار فاصله‌دار (SRS): ۱ روز، ۳ روز، ۷ روز بعد
۳) 🦜 Shadowing: همزمان با گوینده تکرار کن
۴) ✍️ نوشتن دستی: هر کلمه را یک بار بنویس
۵) 🗣️ جمله‌سازی: با هر کلمه ۳ جمله بساز
۶) 🎧 گوش دادن فعال: چشم بسته تصویر بساز
۷) 📝 آزمون: هفته‌ای یک بار + مرور غلط‌ها
کم ولی هر روز! قطره‌قطره. 💧`,
      link: { href: "/tips", label: "همه نکته‌های طلایی 💡" },
      chips: ["💡 یه نکته بگو", "🗺️ نقشه راه", "📅 برنامه امروز"],
    }, ctx);
  }
  // ---- Leitner / SRS explanation ----
  if (/لایتنر|leitner|SRS|تکرار فاصله|فلش.?کارت چطور|چطور فلش/.test(q)) {
    return withCtx({
      text: `🃏 لایتنر چیست؟
کارت‌هایی که بلد نیستی، خودکار زودتر برمی‌گردند؛ کارت‌هایی که بلدی، دیرتر.
• جعبه ۰: هر روز
• جعبه ۱: هر ۳ روز
• جعبه ۲: هر ۷ روز
• جعبه ۳: هر ۱۴ روز
• جعبه ۴: هر ۳۰ روز (یعنی بلدی!)
نکته: فقط کارت‌های سررسیده (⏳) را مرور کن؛ ۱۰ دقیقه کافی است. 🎯`,
      link: { href: "/flashcards", label: "شروع فلش‌کارت 🃏" },
      chips: ["📅 برنامه امروز", "💡 یه نکته بگو", "🗺️ نقشه راه"],
    }, ctx);
  }
  // ---- fear / shyness speaking ----
  if (/ترس|خجالت|نمی‌تونم حرف بزنم|نمیتونم حرف بزنم|شرم|استرس حرف|می‌ترسم|میترسم/.test(q)) {
    return withCtx({
      text: `🤗 ترس از حرف زدن کاملاً طبیعی است!
• 🪞 با آینه حرف بزن — خجالت کم می‌شود
• 🧸 به عروسک یا حیوان خانگی انگلیسی بگو
• 🎤 صدایت را ضبط کن و گوش بده
• 🤝 با یک هم‌تمرین روزی ۵ دقیقه حرف بزن
• 🐢 آهسته ولی واضح بگو؛ سرعت مهم نیست
• ✅ اشتباه کردن یعنی داری یاد می‌گیری!
شروع با یک جمله: Hello! My name is … 🌟`,
      link: { href: "/beginner", label: "از صفر شروع کن 🚀" },
      chips: ["🗣️ جمله‌های کاربردی", "📅 برنامه امروز", "💡 یه نکته بگو"],
    }, ctx);
  }
  // ---- slow progress ----
  if (/پیشرفت نمی‌کنم|پیشرفت نمیکنم|پیشرفت کند|چرا پیشرفت|کند شده|نمی‌رم جلو|نمیرم جلو/.test(q)) {
    const pick = recommendLesson(opts.done ?? {}, opts.cefr);
    return withCtx({
      text: `📈 اگر پیشرفت کند شده، این ۵ نکته را چک کن:
۱) ⏰ روزی ۱۵ دقیقه واقعی (نه فقط باز کردن اپ)
۲) 🔁 مرور کارت‌های سررسیده (لایتنر)
۳) 🗣️ جمله‌سازی با کلمات جدید
۴) 🎧 گوش دادن فعال (نه پس‌زمینه‌ای)
۵) 📝 آزمون و مرور غلط‌ها
قدم بعدی پیشنهادی من: «${pick.titleFa}» از ${pick.bookFa} 👇
پیشرفت خطی نیست؛ یک جهش ناگهانی در راه است! 🚀`,
      link: { href: `/learn/${pick.level * 100 + pick.pos}`, label: `ادامه «${pick.titleFa}» 🚀` },
      chips: ["📅 برنامه امروز", "🗺️ نقشه راه", "💡 یه نکته بگو"],
    }, ctx);
  }
  // ---- listening practice suggestion ----
  if (/تمرین گوش|تمرین شنیداری بیشتر|چطور گوش|گوشم ضعیف|شنیداری ضعیف/.test(q)) {
    return withCtx({
      text: `🎧 برنامه تقویت گوش (روزی ۱۰ دقیقه):
۱) ۳ دقیقه: یک داستان آهسته گوش بده (🐢)
۲) ۳ دقیقه: همان را با سرعت عادی گوش بده
۳) ۲ دقیقه: shadowing — همزمان تکرار کن
۴) ۲ دقیقه: یک جمله را دیکته بنویس
نکته: لازم نیست همه را بفهمی؛ اول معنی کلی را بگیر. تحمل ابهام، خودش یک مهارت است! 🌟`,
      link: { href: "/listening", label: "تمرین شنیداری 🎧" },
      chips: ["🗂️ واژه‌های موضوعی", "🗣️ جمله‌های موقعیتی", "✍️ تمرین نوشتن"],
    }, ctx);
  }
  // ---- pronunciation tip of the day ----
  if (/نکته تلفظ|تلفظ امروز|یه نکته تلفظ/.test(q)) {
    const tips = STUDY_TIPS.filter((t) => t.cat === "🔤 تلفظ");
    const t = tips.length ? tips[Math.floor(Math.random() * tips.length)] : randomTip();
    return withCtx({
      text: `🔤 نکته تلفظ امروز:\n${t.e} ${t.t}\n${t.d}`,
      link: { href: "/phonics", label: "فونیکس کامل 🔤" },
      chips: ["🔤 فونیکس", "🎵 یه شعر بخون", "یه کلمه یادم بده 🎲"],
    }, ctx);
  }
  // ---- what can you do / help ----
  if (/چه کاری می‌تونی|چه کاری میتوانی|چه کار می‌کنی|تو چی کار می‌کنی|می‌تونی چیکار کنی|میتوانی چه کار|راهنما|help|کمک کن|چه کارهایی|چه کارهایی می‌کنی|تو چه کارهایی/.test(q)) {
    return withCtx({
      text: `🦉 من «استاد هوهو» هستم؛ معلم هوشمند انگلیسی تو! این کارها را می‌توانم بکنم:

📖 معنی و تلفظ هر واژه (۹۴۰ واژه)
🧠 گرامر ساده و کامل (۹۰ درس)
🗣️ جمله‌های موقعیتی (رستوران، فرودگاه، دکتر، هتل…)
📚 داستان کوتاه با معنی
📝 آزمون و تمرین (از من آزمون بگیر)
✍️ تصحیح جمله انگلیسی شما
🔤 تلفظ و فونیکس
📅 برنامه روزانه و هفتگی
💡 نکته‌های طلایی (۳۲۹ نکته)
🗺️ نقشه راه صفر تا صد
🎯 تعیین سطح CEFR

فقط بپرس! مثلاً: «برنامه امروز»، «از صفر شروع کن»، «تو رستوران چی بگم؟»`,
      link: { href: "/tutor", label: "معلم هوشمند 🦉" },
      chips: TUTOR_CHIPS,
    }, ctx);
  }
  if (/^(سلام|hi|hello|درود|hey)/i.test(q)) {
    return withCtx({
      text: "سلام عزیزم! 🦉 من «استاد هوهو» هستم؛ معلم هوشمند انگلیسی تو!\nمی‌توانم معنی و تلفظ هر واژه را بگویم، گرامر را ساده توضیح دهم، جمله‌های واقعی هر موقعیت (رستوران، فرودگاه، دکتر…) را یاد بدهم، داستان بگویم یا آزمون بگیرم. چی دوست داری؟",
      chips: TUTOR_CHIPS,
    }, ctx);
  }
  // ---- Persian → English translation ----
  const tr = q.match(/(?:ترجمه(?:ی| کن)?|چطور بگم|چجوری بگم|انگلیسیش چیه|به انگلیسی چی(?:ه| میشه)?)\s*[:：]?\s*(.+)/);
  if (tr) {
    const target = tr[1].replace(/[؟?!.]+$/, "").trim();
    const w = lookupWord(target);
    if (w) {
      return withCtx({
        text: `🌐 به انگلیسی: ${w.en}\nمعنی: «${w.fa}»\nتلفظ: ${w.ph}\nمثال: ${w.exEn}\n(${w.exFa})\n${wordSource(w)}`,
        speakEn: w.exEn, link: wordLink(w),
        chips: ["تلفظش 🔊", "مثال بیشتر 📚", "جمله بساز باهاش ✍️"],
      }, { kind: "word", en: w.en });
    }
    const sit = findSituation(target);
    if (sit) {
      const first = sit.lines.slice(0, 3).map((l) => `• ${l.en}\n  ${l.fa}`).join("\n");
      return withCtx({
        text: `🗣️ برای «${target}» این جمله‌ها را استفاده کن:\n${first}\n\nهمهٔ جمله‌های «${sit.titleFa}» 👇`,
        speakEn: sit.lines[0]?.en,
        link: { href: `/situations#${sit.id}`, label: `دیدن «${sit.titleFa}» 🗣️` },
        chips: ["🗂️ واژه‌های موضوعی", "✍️ تمرین نوشتن", "از من آزمون بگیر 📝"],
      }, ctx);
    }
    return withCtx({
      text: `🤔 برای «${target}» معادل دقیقی در واژه‌نامه پیدا نکردم. ولی می‌توانی در واژه‌نامهٔ موضوعی بگردی یا کلمهٔ انگلیسی‌اش را بنویسی تا معنیش را بگویم.`,
      link: { href: "/vocabulary", label: "جست‌وجو در واژه‌نامه 🗂️" },
      chips: ["🗂️ واژه‌های موضوعی", "یه کلمه یادم بده 🎲"],
    }, ctx);
  }
  // ---- thematic word packs ----
  if (/واژه.?نامه|واژه.?های? موضوعی|لغات موضوعی|بسته.?های? واژه|دیکشنری موضوعی|واژه.?های? تازه/.test(q)) {
    const top = WORD_PACKS.slice(0, 6).map((p) => `${p.emoji} ${p.titleFa}`).join(" • ");
    return withCtx({
      text: `🗂️ واژه‌نامهٔ موضوعی: ${ALL_PACK_WORDS.length} واژهٔ تازه در ${WORD_PACKS.length} بستهٔ موضوعی — جدا از ۷۲۰ واژهٔ کتاب‌ها!\nمثل: ${top} …\n\nهمه با تلفظ، معنی و مثال. برو ببین!`,
      link: { href: "/vocabulary", label: "باز کردن واژه‌نامهٔ موضوعی 🗂️" },
      chips: ["🗣️ جمله‌های موقعیتی", "🎧 تمرین شنیداری", "یه کلمه یادم بده 🎲"],
    }, ctx);
  }
  // ---- real-life situations ----
  if (/(رستوران|فرودگاه|هتل|تاکسی|دکتر|پزشک|بیمارستان|کتابخانه|سوپرمارکت|خرید|تولد|تلفن|پلیس|گم شدم|اضطراری|موقعیت|جمله.?های? موقعیت|چی بگم|چه بگم)/.test(q)) {
    const s = findSituation(q) ?? situationOfDay();
    const lines = s.lines.slice(0, 4).map((l) => `• ${l.en}\n  ${l.fa}`).join("\n");
    return withCtx({
      text: `🗣️ موقعیت «${s.titleFa}» — ۴ جملهٔ کلیدی:\n${lines}\n\n${s.lines.length} جملهٔ کامل با تلفظ در صفحهٔ جمله‌های موقعیتی 👇`,
      speakEn: s.lines[0]?.en,
      link: { href: `/situations#${s.id}`, label: `دیدن «${s.titleFa}» 🗣️` },
      chips: ["🗂️ واژه‌های موضوعی", "✍️ تمرین نوشتن", "از من آزمون بگیر 📝"],
    }, ctx);
  }
  // ---- writing & listening practice ----
  if (/تمرین نوشتن|writing|بنویسم|انشا|نامه بنویسم/.test(q)) {
    return withCtx({
      text: `✍️ تمرین نوشتن: ${WRITING_PROMPTS.length} موضوع از پایه تا پیشرفته — می‌نویسی، همان لحظه غلط‌ها و امتیاز را می‌گیری!\nمثلاً: «${WRITING_PROMPTS[0].titleFa}» و «${WRITING_PROMPTS[WRITING_PROMPTS.length - 1].titleFa}»`,
      link: { href: "/writing", label: "شروع تمرین نوشتن ✍️" },
      chips: ["🎧 تمرین شنیداری", "🗣️ جمله‌های موقعیتی", "از من آزمون بگیر 📝"],
    }, ctx);
  }
  if (/شنیداری|listening|گوش کنم|بشنوم|تمرین گوش/.test(q)) {
    return withCtx({
      text: `🎧 تمرین شنیداری: جمله را می‌شنوی و واژهٔ درست را انتخاب می‌کنی. سه سرعت (کند/معمولی/سریع) و سه سطح داری — با صدای بلند تکرار کن!`,
      link: { href: "/listening", label: "شروع تمرین شنیداری 🎧" },
      chips: ["🗂️ واژه‌های موضوعی", "🗣️ جمله‌های موقعیتی", "از من آزمون بگیر 📝"],
    }, ctx);
  }
  if (/برنامه هفتگی|برنامهٔ هفتگی|برنامه ۷|هفت روز|هفته چطور/.test(q)) {
    return withCtx({
      text: `📅 برنامهٔ هفتگی ۷ روزه (روزی ۱۵ دقیقه):
شنبه: 🗂️ یک بستهٔ واژه + فلش‌کارت
یکشنبه: 🧠 یک گرامر از فهرست گرامر
دوشنبه: 🎧 ۶ جملهٔ شنیداری
سه‌شنبه: 🗣️ یک موقعیت واقعی (رستوران، فرودگاه…)
چهارشنبه: ✍️ یک تمرین نوشتن
پنجشنبه: 📝 آزمون جامع
جمعه: 🔁 مرور کارت‌های سررسیده + 🎮 بازی
همین چرخه تو را از صفر به مکالمه می‌رساند! 💪`,
      link: { href: "/roadmap", label: "دیدن نقشه راه 🗺️" },
      chips: ["📅 برنامه امروز", "🗂️ واژه‌های موضوعی", "🎧 تمرین شنیداری"],
    }, ctx);
  }
  if (/(چند (?:تا )?(?:کلمه|واژه|درس|داستان|نکته)|چقدر محتوا|چه چیزهایی? داری|همه چیز داری)/.test(q)) {
    let seedWords = 0, totalLessons = 0, totalQs = 0;
    SEED_BOOKS.forEach((b) => b.units.forEach((u) => {
      seedWords += u.vocab.length; totalLessons += 1; totalQs += u.questions.length;
    }));
    const situationLines = SITUATIONS.reduce((n, s) => n + s.lines.length, 0);
    return withCtx({
      text: `📊 محتوای لینگو فمیلی:
• 🗂️ ${seedWords + ALL_PACK_WORDS.length} واژه (${seedWords} کتاب + ${ALL_PACK_WORDS.length} موضوعی)
• 📖 ${totalLessons} درس و داستان
• 📝 ${totalQs} تست درس + آزمون جامع و آزمون معلم
• 🗣️ ${ESSENTIAL_PHRASES.length} جملهٔ کاربردی + ${situationLines} جملهٔ موقعیتی در ${SITUATIONS.length} موقعیت
• 🧩 ${IDIOMS.length} اصطلاح • 💡 ${STUDY_TIPS.length} نکته • ✍️ ${WRITING_PROMPTS.length} موضوع نوشتن`,
      link: { href: "/vocabulary", label: "دیدن واژه‌نامه 🗂️" },
      chips: ["🗺️ نقشه راه", "📅 برنامه هفتگی", "از من آزمون بگیر 📝"],
    }, ctx);
  }
  if (q.includes("کلمه روز") || q.includes("کلمه امروز")) {
    const w = wordOfDay();
    return withCtx({
      text: `🌟 کلمه امروز: ${w.en} یعنی «${w.fa}»\nتلفظ: ${w.ph}\nمثال: ${w.exEn}\n(${w.exFa})`,
      speakEn: w.en, link: wordLink(w),
      chips: ["تلفظش 🔊", "مثال بیشتر 📚", "از من آزمون بگیر 📝"],
    }, { kind: "word", en: w.en });
  }
  if (/^(یه کلمه|یک کلمه|کلمه جدید|کلمه تصادفی|کلمه یادم بده|یه کلمه یادم بده)/.test(q) || q.includes("یادم بده")) {
    const w = randomWord();
    return withCtx({
      text: `🎲 کلمه شانسی: ${w.en} یعنی «${w.fa}»\nتلفظ: ${w.ph}\nمثال: ${w.exEn}\n(${w.exFa})`,
      speakEn: w.en, link: wordLink(w),
      chips: ["تلفظش 🔊", "مثال بیشتر 📚", "یه داستان بگو 📖"],
    }, { kind: "word", en: w.en });
  }
  if (q.includes("مرسی") || q.includes("ممنون") || q.includes("تشکر")) {
    return withCtx({ text: "خواهش می‌کنم عزیزم! 🌟 هر وقت سوالی داشتی من اینجام. بریم سراغ یه چیز تازه؟", chips: TUTOR_CHIPS }, ctx);
  }
  if (q.includes("تلفظ مثال") || q === "🔊") {
    return withCtx({ text: "باشه! آخرین جمله را با صدای بلند برایت می‌خوانم. خوب گوش بده و تکرار کن 👂", chips: TUTOR_CHIPS }, ctx);
  }
  // ---- smart intents: compare, sentence building, spelling, next step, level, roadmap, tips ----
  const pair = extractPair(q);
  if (pair) {
    const wa = lookupWord(pair[0]), wb = lookupWord(pair[1]);
    if (wa && wb) {
      return withCtx({
        text: `⚖️ فرق «${wa.en}» و «${wb.en}»:\n• ${wa.en} یعنی «${wa.fa}» ${wa.emoji}\n  مثال: ${wa.exEn}\n• ${wb.en} یعنی «${wb.fa}» ${wb.emoji}\n  مثال: ${wb.exEn}\n\nترفند: معنی فارسی‌شان را کنار هم بگذار و با مثال‌ها فرق را حس کن! 🧠`,
        speakEn: `${wa.en}. ${wb.en}.`,
        chips: ["جمله بساز باهاشون ✍️", "از من آزمون بگیر 📝", "یه کلمه دیگه 🎲"],
      }, { kind: "word", en: wa.en });
    }
    const one = wa ?? wb;
    const missing = wa ? pair[1] : pair[0];
    if (one) {
      return withCtx({
        text: `⚖️ «${missing}» هنوز توی ۷۲۰ واژه کتاب‌های ما نیست، ولی «${one.en}» را خوب بلدم:\n• ${one.en} یعنی «${one.fa}» ${one.emoji}\n  مثال: ${one.exEn}\n\nاگه جمله‌ای داری که توش دیده‌ش، بنویس تا با هم حدس بزنیم! 🔍`,
        speakEn: one.en,
        chips: ["یه کلمه دیگه 🎲", "از من آزمون بگیر 📝"],
      }, { kind: "word", en: one.en });
    }
  }
  if (/جمله\s*بساز|جمله\s*بگو|جمله باهاش/.test(q)) {
    const mk = q.match(/جمله\s*بساز\s*(?:با\s*)?(.+)|با\s+(.+?)\s*جمله/) ;
    const target = (mk?.[1] || mk?.[2] || "").replace(/[؟?!.]+$/, "").trim();
    const w = target ? lookupWord(target) : null;
    if (w) {
      return withCtx({
        text: `✍️ با «${w.en}» جمله بساز:\nالگو: ${w.exEn}\n(${w.exFa})\n\nحالا نوبت تو! با همین الگو یک جمله درباره خودت بگو — مثلاً به‌جای فاعل، اسم خودت را بگذار. بگو ببینم! 💪`,
        speakEn: w.exEn,
        chips: ["مثال بیشتر 📚", "تلفظش 🔊", "از من آزمون بگیر 📝"],
      }, { kind: "word", en: w.en });
    }
  }
  {
    const spM = q.match(/(?:املا|املای|هجی|اسپلینگ)(?:ی)?\s+(.+)/);
    if (spM && !ctx && !/(درسته|درست|صحیح|غلطه|غلط)\s*[؟?]?\s*$/.test(q)) {
      const w = lookupWord(spM[1]);
      if (w) {
        return withCtx({
          text: `✍️ املای «${w.en}»:\n${spellOut(w.en)}\n\nحرف‌به‌حرف با من تکرار کن و بنویسش!`,
          speakEn: spellOut(w.en).replace(/-/g, " "),
          chips: ["تلفظش 🔊", "مثال بیشتر 📚"],
        }, { kind: "word", en: w.en });
      }
    }
  }
  if (/از کجا شروع|درس بعدی|بعدی چی|ادامه بدم|چی بخونم|قدم بعدی/.test(q)) {
    const pick = recommendLesson(opts.done ?? {}, opts.cefr);
    return withCtx({
      text: `🗺️ قدم بعدی پیشنهادی من:\n«${pick.titleFa}» از ${pick.bookFa}${pick.review ? "\n(همه را تمام کرده‌ای — مرور برای قوی ماندن! 💪)" : ""}\n\nفرمول طلایی روزی ۱۵ دقیقه: واژه ← داستان ← آزمون. همین راه ساده تو را به B1 می‌رساند!`,
      link: { href: `/learn/${pick.level * 100 + pick.pos}`, label: `شروع «${pick.titleFa}» 🚀` },
      chips: ["📖 تدریس قدم‌به‌قدم", "🗺️ نقشه راه", "از من آزمون بگیر 📝"],
    }, ctx);
  }
  if (/سطح من|سطحم/.test(q)) {
    const c = opts.cefr;
    return withCtx({
      text: c ? `🎯 آخرین سطح ثبت‌شده تو ${c} است! برای تازه کردنش دوباره آزمون بده، یا از نقشه راه قدم بعدی را بردار.` : "🎯 هنوز تعیین سطح نداده‌ای! فقط ۳ دقیقه آزمون بده تا سطح CEFR و کتاب مناسب خودت را بفهمی.",
      link: { href: "/placement", label: "تعیین سطح ۳ دقیقه‌ای 🎯" },
      chips: ["🗺️ نقشه راه", "از کجا شروع کنم؟ 🗺️"],
    }, ctx);
  }
  if (/نقشه راه|نقشه|roadmap|مسیر یادگیری/.test(q)) {
    return withCtx({
      text: "🗺️ نقشه راه صفر تا صد اینجاست: ۸ مرحله از الفبا تا مکالمه، با وضعیت خودکار پیشرفت خودت + ۱۰۰ واژه اول!",
      link: { href: "/roadmap", label: "دیدن نقشه راه 🗺️" },
      chips: ["از کجا شروع کنم؟ 🗺️", "💡 یه نکته بگو", "📖 تدریس قدم‌به‌قدم"],
    }, ctx);
  }
  if (/یه نکته|یک نکته|نکته یادگیری|ترفند/.test(q)) {
    const t = randomTip();
    return withCtx({
      text: `${t.e} ${t.t}\n${t.d}`,
      link: { href: "/tips", label: `همه ${STUDY_TIPS.length} نکته 💡` },
      chips: ["یه نکته دیگه 💡", "🗺️ نقشه راه", "یه کلمه یادم بده 🎲"],
    }, ctx);
  }
  // ---- daily plan, motivation, small talk, direct pronunciation, phrases, sentence correction ----
  if (/برنامه امروز|برنامه روزانه|امروز چی بخونم|امروز چیکار کنم|برنامه بده|برنامه میخوام|برنامه می‌خوام|^برنامه$/.test(q)) {
    const pick = recommendLesson(opts.done ?? {}, opts.cefr);
    const wod = wordOfDay();
    return withCtx({
      text: `📅 برنامه امروز تو (۱۵ دقیقه):
۱) 🃏 ۵ دقیقه فلش‌کارت — اول کارت‌های سررسیده
۲) 📖 ۵ دقیقه درس «${pick.titleFa}» (${pick.bookFa})
۳) 🎮 ۵ دقیقه چالش روزانه در پارک بازی
🌟 کلمه امروزت: ${wod.en} یعنی «${wod.fa}»
بزن بریم! 💪`,
      link: { href: `/learn/${pick.level * 100 + pick.pos}`, label: `شروع «${pick.titleFa}» 🚀` },
      chips: ["📖 تدریس قدم‌به‌قدم", "🗣️ جمله‌های کاربردی", "از من آزمون بگیر 📝"],
    }, ctx);
  }
  if (/خسته|نمیتونم|نمی‌تونم|سخته|دلسرد|انگیزه ندارم|حوصله ندارم/.test(q)) {
    const t = randomTip();
    const who = opts.name && opts.name !== "زبان‌آموز" ? opts.name : "عزیزم";
    return withCtx({
      text: `🤗 اشکالی ندارد ${who}! همه قهرمان‌ها روز سخت دارند.
رازش فقط ۵ دقیقه است: همین که شروع کنی، مغزت راه می‌افتد.
💡 ${t.t}: ${t.d}
یک قدم کوچک بردار 👇`,
      link: { href: "/games", label: "یه بازی ۲ دقیقه‌ای 🎮" },
      chips: ["📅 برنامه امروز", "💡 یه نکته بگو", "یه داستان بگو 📖"],
    }, ctx);
  }
  if (/اسمت چیه|اسم تو چیه|چند سالته|کجایی|دوستت دارم|دوست دارم|عاشقتم/.test(q)) {
    return withCtx({
      text: `🦉 من «استاد هوهو» هستم؛ جغد دانای لینگو فمیلی! 🎓
همهٔ ۹۴۰ واژه (کتاب‌ها + واژه‌نامهٔ موضوعی) و ۹۰ درس را حفظم و عاشق کمک به توام.
بگو امروز چی یاد بگیریم؟`,
      chips: ["📅 برنامه امروز", "یه کلمه یادم بده 🎲", "🗣️ جمله‌های کاربردی"],
    }, ctx);
  }
  {
    const pm = q.match(/^(?:تلفظ|تلفظ کن|بخوان|بخون)(?:ش)?\s+(.+)/);
    if (pm) {
      const pw = lookupWord(pm[1]);
      if (pw) {
        return withCtx({
          text: `🔊 بگو: ${pw.en}
تلفظ: ${pw.ph}
مثال: ${pw.exEn}
خوب گوش بده و ۳ بار بلند تکرار کن! 🗣️`,
          speakEn: pw.en,
          chips: ["املاش چیه؟ ✍️", "مثال بیشتر 📚", "کلمات مرتبط 🧩"],
        }, { kind: "word", en: pw.en });
      }
    }
  }
  if (/جمله‌های کاربردی|عبارت‌های پرکاربرد|مکالمه روزمره/.test(q)) {
    return withCtx({
      text: `🗣️ کتابچه جمله‌های کاربردی اینجاست: ۶۰ جمله ضروری برای سلام، مدرسه، خانه، غذا و کمک — همه با تلفظ!`,
      link: { href: "/phrases", label: "باز کردن کتابچه 🗣️" },
      chips: ["📅 برنامه امروز", "از من آزمون بگیر 📝"],
    }, ctx);
  }
  const grammarish = /گرامر|grammar|گذشته|آینده|مجهول|شرطی|مقایسه|تفضیلی|جمع|سوال|منفی|فعل|صفت|حرف اضافه|some|any|must|will|going to|can|could|should|have to|was|were|there is/i.test(q);
  if (!grammarish && /^[^\u0600-\u06FF]*[a-zA-Z][^\u0600-\u06FF]*$/.test(q) && /\s/.test(q.trim()) && q.trim().length >= 6) {
    const fixed = correctEnglish(q.trim());
    if (fixed.changed) {
      return withCtx({
        text: `✍️ جمله‌ات را تصحیح کردم:
✅ ${fixed.text}
${fixed.notes.map((n) => `• ${n}`).join("\n")}
حالا خودت بلند بخوانش! 🗣️`,
        speakEn: fixed.text,
        chips: ["🗣️ جمله‌های کاربردی", "از من آزمون بگیر 📝"],
      }, ctx);
    }
    return withCtx({
      text: `🌟 جمله‌ات عالی است: «${q.trim()}»
حالا ۳ بار بلند بخوان و یکی شبیهش درباره خودت بساز! 💪`,
      speakEn: q.trim(),
      chips: ["🗣️ جمله‌های کاربردی", "از من آزمون بگیر 📝"],
    }, ctx);
  }
  if (/اشتباه‌های رایج|اشتباههای رایج|اشتباه رایج|غلط‌های رایج/.test(q)) {
    return withCtx({
      text: `🚫 ۸۵ اشتباه رایج ما ایرانی‌ها اینجاست: از «I am agree» تا حرف اضافه‌ها و املا — با شکل درست و توضیح فارسی!`,
      link: { href: "/mistakes", label: "دیدن اشتباه‌های رایج 🚫" },
      chips: ["از من آزمون بگیر 📝", "🗣️ جمله‌های کاربردی"],
    }, ctx);
  }
  if (/راهنمای والدین|برای والدین|پدر و مادر/.test(q)) {
    return withCtx({
      text: `👪 راهنمای والدین اینجاست: برنامه هفتگی ۱۵ دقیقه‌ای، روش تشویق درست و جواب سوال‌های پرتکرار!`,
      link: { href: "/parents", label: "راهنمای والدین 👪" },
      chips: ["🗺️ نقشه راه", "💡 یه نکته بگو"],
    }, ctx);
  }
  if (/فهرست گرامر|لیست گرامر|همه گرامر|گرامرها|نقشه گرامر/.test(q)) {
    return withCtx({
      text: `🧠 فهرست کامل گرامر ۹۰ درس اینجاست: از حال ساده تا شرطی — با لینک مستقیم هر درس!`,
      link: { href: "/grammar", label: "فهرست گرامر 🧠" },
      chips: ["از من آزمون بگیر 📝", "📖 تدریس قدم‌به‌قدم"],
    }, ctx);
  }
  if (/صفت‌ها|adjectives|دنیای صفت/.test(q) || (/صفت/.test(q) && !/تفضیلی|عالی|مقایسه|برترین/.test(q))) {
    return withCtx({
      text: `🌈 دنیای صفت‌ها اینجاست: ۳۰ صفت پرکاربرد با متضاد و تلفظ — توصیف کردن یعنی زنده حرف زدن!`,
      link: { href: "/adjectives", label: "یادگیری صفت‌ها 🌈" },
      chips: ["از من آزمون بگیر 📝", "🔗 متضادها"],
    }, ctx);
  }
  // Explicit grammar questions win over word matches («گذشته ساده» is grammar, not the word «last»).
  if (/گرامر|grammar|گذشته|آینده|مجهول|شرطی|مقایسه|تفضیلی|جمع|سوال|منفی|فعل|صفت|حرف اضافه|some|any|must|will|going to|can|could|should|have to|was|were|there is/i.test(q)) {
    const ge = lookupGrammar(q);
    if (ge) {
      const gex = ge.u.gEx.slice(0, 2).map((e: { en: string; fa: string }) => `• ${e.en}
  ${e.fa}`).join("\n");
      return withCtx({
        text: `🧠 ${ge.u.gFa} (${ge.u.gEn})
${ge.u.gExplain}

مثال‌ها:
${gex}

📚 از درس «${ge.u.titleFa}»`,
        speakEn: ge.u.gEx[0]?.en,
        link: { href: `/learn/${ge.b.level * 100 + ge.u.position}`, label: `رفتن به درس «${ge.u.titleFa}» 📖` },
        chips: ["ساده‌تر بگو 🧠", "توضیح بیشتر 🧠", "از من آزمون بگیر 📝"],
      }, { kind: "grammar", level: ge.b.level, pos: ge.u.position });
    }
  }
  if (/مرور امروز|امروز مرور|مرورم|چی رو مرور/.test(q)) {
    const rv = reviewStatus();
    const pick = recommendLesson(opts.done ?? {}, opts.cefr);
    return withCtx({
      text: `⏳ مرور امروزت: ${rv.due} کارت از ${rv.total} سررسیده!
۱) اول فلش‌کارت‌های سررسیده را بزن (۱۰ دقیقه)
۲) بعد ادامه درس «${pick.titleFa}» (${pick.bookFa})
مرور، مادر مهارت‌هاست! 🧠`,
      link: { href: "/flashcards", label: "شروع مرور 🃏" },
      chips: ["📅 برنامه امروز", "🗣️ جمله‌های کاربردی"],
    }, ctx);
  }
  if (/پیشرفتم|وضعیتم|آمارم|عملکردم|چقدر یاد گرفتم/.test(q)) {
    const st = opts.stats ?? { done: Object.keys(opts.done ?? {}).length, streak: 0 };
    const pick = recommendLesson(opts.done ?? {}, opts.cefr);
    return withCtx({
      text: `📊 وضعیت تو: ${st.done} از ۹۰ درس (${Math.round((st.done / 90) * 100)}٪) • 🔥 استریک ${st.streak} روزه
قدم بعدی: «${pick.titleFa}» از ${pick.bookFa} 👇
ادامه بده قهرمان! 💪`,
      link: { href: `/learn/${pick.level * 100 + pick.pos}`, label: `ادامه «${pick.titleFa}» 🚀` },
      chips: ["📅 برنامه امروز", "🗺️ نقشه راه"],
    }, ctx);
  }
  if (/قصه شب|لالایی|قصه خواب|داستان شب/.test(q)) {
    const b = SEED_BOOKS[Math.floor(Math.random() * 2)];
    const u = b.units[Math.floor(Math.random() * b.units.length)];
    const en = u.storyEn.split(/(?<=[.!?])\s+/).slice(0, 3).join(" ");
    const fa = u.storyFa.split(/(?<=[.!?؟])\s+/).slice(0, 2).join(" ");
    return withCtx({
      text: `🌙 قصه شب: «${u.sFaTitle}»
${en}
${fa}

شب بخیر ستاره من! ⭐ فردا ادامه‌اش را با هم می‌خوانیم.`,
      speakEn: en,
      link: { href: `/learn/${b.level * 100 + u.position}`, label: "خواندن کامل فردا 📖" },
      chips: ["یه داستان دیگه 📖", "📅 برنامه امروز"],
    }, { kind: "story", level: b.level, pos: u.position });
  }
  if (/اعداد|عددها|شماره‌ها|رنگ‌ها|روزهای هفته|ماه‌های سال|فصل‌ها/.test(q)) {
    return withCtx({
      text: `🔢 دنیای اعداد و رنگ‌ها اینجاست: ۱ تا ۱۰۰، ۱۲ رنگ، روزهای هفته، ماه‌ها و فصل‌ها — همه با تلفظ!`,
      link: { href: "/numbers", label: "باز کردن اعداد و رنگ‌ها 🔢" },
      chips: ["🗣️ جمله‌های کاربردی", "از من آزمون بگیر 📝"],
    }, ctx);
  }
  if (/فهرست داستان|همه داستان|لیست داستان|داستان‌ها|نقشه داستان/.test(q)) {
    return withCtx({
      text: `📚 فهرست هر ۹۰ داستان اینجاست: با تصویر، جست‌وجو و لینک مستقیم هر درس — بخوان و گوش بده!`,
      link: { href: "/stories", label: "فهرست داستان‌ها 📚" },
      chips: ["یه داستان بگو 📖", "📅 برنامه امروز"],
    }, ctx);
  }
  if (/کلمات سخت|کلمه‌های سخت|کدوم رو بلد نیستم|ضعیفم|نقطه ضعف/.test(q)) {
    const hw = hardestWords(5);
    if (hw.length === 0) {
      return withCtx({
        text: `🌟 هنوز چیزی ثبت نشده! چند فلش‌کارت بزن تا نقطه‌ضعف‌هایت را پیدا کنم.`,
        link: { href: "/flashcards", label: "شروع فلش‌کارت 🃏" },
        chips: ["📅 برنامه امروز"],
      }, ctx);
    }
    return withCtx({
      text: `🧠 این کلمات بیشتر اذیتت می‌کنند:\n${hw.map((w) => `• ${w.en} یعنی «${w.fa}»`).join("\n")}\n\nهمین حالا مرورش کن! 👇`,
      link: { href: "/flashcards", label: "مرور فلش‌کارت 🃏" },
      chips: ["📅 برنامه امروز", "از من آزمون بگیر 📝"],
    }, ctx);
  }
  if (/امروز چه روزی|چه روزیه|تاریخ امروز|امروز چندمه|روز هفته/.test(q)) {
    const dt = new Date();
    const faD = ["یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه", "شنبه"][dt.getDay()];
    const enD = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][dt.getDay()];
    return withCtx({
      text: `📅 امروز ${faD} است!\nبه انگلیسی: ${enD}\nحالا بلند بگو: Today is ${enD}! 🗣️`,
      speakEn: `Today is ${enD}!`,
      chips: ["🔢 اعداد و رنگ‌ها", "🗣️ جمله‌های کاربردی"],
    }, ctx);
  }
  if (/شعر بخون|یه شعر|آهنگ بخون|ترانه|rhyme|شعر کودک/.test(q)) {
    const r = RHYMES[Math.floor(Math.random() * RHYMES.length)];
    return withCtx({
      text: `🎵 ${r.t}:\n${r.en}\n(${r.fa})\n\nبا من بلند بخوان! 🎤`,
      speakEn: r.en,
      chips: ["یه شعر دیگه 🎵", "🔤 فونیکس", "یه داستان بگو 📖"],
    }, ctx);
  }
  if (/بشمار|شمارش|شمردن|اعداد انگلیسی/.test(q)) {
    return withCtx({
      text: `🔢 بشماریم: One, Two, Three, Four, Five!\nیک، دو، سه، چهار، پنج!\nدنیای کامل اعداد تا ۱۰۰ اینجاست 👇`,
      speakEn: "One, two, three, four, five!",
      link: { href: "/numbers", label: "دنیای اعداد 🔢" },
      chips: ["🗣️ جمله‌های کاربردی", "از من آزمون بگیر 📝"],
    }, ctx);
  }
  if (/زمان‌ها|زمانهای انگلیسی|tenses/.test(q)) {
    return withCtx({
      text: `🕰️ صفحه زمان‌ها اینجاست: حال ساده، گذشته ساده، آینده و حال استمراری — با فرمول، مثال و لینک درس!`,
      link: { href: "/tenses", label: "یادگیری زمان‌ها 🕰️" },
      chips: ["🧠 فهرست گرامر", "از من آزمون بگیر 📝"],
    }, ctx);
  }
  if (/مکالمه کوتاه|دیالوگ|گفتگو|گفت‌وگو|مکالمه تمرین/.test(q)) {
    return withCtx({
      text: `💬 صفحه مکالمه‌های کوتاه اینجاست: ۸ گفتگوی واقعی مدرسه، خانه و پارک — با تلفظ خط‌به‌خط!`,
      link: { href: "/dialogues", label: "تمرین مکالمه 💬" },
      chips: ["🗣️ جمله‌های کاربردی", "📅 برنامه امروز"],
    }, ctx);
  }
  if (/فونیکس|صداها|حروف الفبا|الفبای انگلیسی/.test(q)) {
    return withCtx({
      text: `🔤 صفحه فونیکس اینجاست: صدای حرف‌ها، شعر الفبا و تمرین شنیدن! اول صداها، بعد کلمات.`,
      link: { href: "/phonics", label: "رفتن به فونیکس 🔤" },
      chips: ["یه شعر بخون 🎵", "یه کلمه یادم بده 🎲"],
    }, ctx);
  }
  if (/افعال بی‌قاعده|بی‌قاعده|افعال نامنظم|جدول افعال/.test(q)) {
    return withCtx({
      text: `📕 ۱۲۲ فعل بی‌قاعده پرکاربرد اینجاست: go-went-gone با معنی، تلفظ و الگوی صرف — مهم‌ترین‌ها برای گذشته!`,
      link: { href: "/irregular", label: "جدول افعال 📕" },
      chips: ["از من آزمون بگیر 📝", "🕰️ زمان‌ها"],
    }, ctx);
  }
  {
    const m = q.match(/(?:مترادف|هم‌معنی|هم معنی|متضاد|مخالف)\s+(.+)/);
    if (m) {
      const target = m[1].replace(/[؟?!.]+$/, "").trim();
      const pr = findPair(target);
      if (pr) {
        return withCtx({
          text: `🔗 «${target}»:\n• ${pr[0]} یعنی «${pr[1]}» 🤝\n• ${pr[2]} یعنی «${pr[3]}» ⚡\n\nمتضادها را جفتی حفظ کن، دو برابر می‌ماند! 🧠`,
          speakEn: `${pr[0]}. ${pr[2]}.`,
          chips: ["از من آزمون بگیر 📝", "یه کلمه دیگه 🎲"],
        }, ctx);
      }
      const rp = PAIRS[Math.floor(Math.random() * PAIRS.length)];
      return withCtx({
        text: `🤔 برای «${target}» جفت آماده ندارم، ولی این جفت معروف را ببین:\n• ${rp[0]} یعنی «${rp[1]}» 🤝\n• ${rp[2]} یعنی «${rp[3]}» ⚡`,
        speakEn: `${rp[0]}. ${rp[2]}.`,
        chips: ["از من آزمون بگیر 📝", "یه کلمه دیگه 🎲"],
      }, ctx);
    }
  }
  if (/کلمات پرسشی|\bwh\b|who what|کلمه سوال|سوالات wh/.test(q)) {
    return withCtx({
      text: `❓ صفحه کلمات پرسشی اینجاست: who, what, where, when, why, how — با مثال و تلفظ! سوال پرسیدن یعنی مکالمه واقعی.`,
      link: { href: "/wh-questions", label: "یادگیری کلمات پرسشی ❓" },
      chips: ["از من آزمون بگیر 📝", "💬 مکالمه کوتاه"],
    }, ctx);
  }
  if (/حروف ساکت|حرف ساکت|silent|صداهای سخت/.test(q)) {
    return withCtx({
      text: `🤫 حروف ساکت یعنی حرفی که نوشته می‌شود ولی خوانده نمی‌شود! مثل k در know. همه‌شان را با مثال اینجاست 👇`,
      link: { href: "/phonics", label: "حروف ساکت در فونیکس 🔤" },
      chips: ["یه شعر بخون 🎵", "از من آزمون بگیر 📝"],
    }, ctx);
  }
  {
    const m = q.match(/(?:آیا\s+)?(?:املا|املای|هجی)\s+(.+?)\s+(?:درسته|درست|صحیحه|صحیح|غلطه|غلط)(?:\s*[؟?])?$/);
    if (m) {
      const cand = m[1].trim();
      const ex = wordExact(cand);
      if (ex) {
        return withCtx({
          text: `✅ آفرین! املای «${ex.en}» کاملاً درست است!\nیعنی «${ex.fa}» ${ex.emoji}\nمثال: ${ex.exEn}`,
          speakEn: ex.en,
          chips: ["از من آزمون بگیر 📝", "یه کلمه دیگه 🎲"],
        }, { kind: "word", en: ex.en });
      }
      const cw = closestWord(cand);
      if (cw) {
        return withCtx({
          text: `🔍 نزدیک بود! «${cand}» غلط است.\n✅ درستش: ${cw.en} یعنی «${cw.fa}»\nمثال: ${cw.exEn}`,
          speakEn: cw.en,
          chips: ["املاش چیه؟ ✍️", "از من آزمون بگیر 📝"],
        }, { kind: "word", en: cw.en });
      }
      return withCtx({
        text: `🤔 «${cand}» را در ۷۲۰ واژه پیدا نکردم. حروفش را یکی‌یکی چک کن!`,
        chips: ["یه کلمه یادم بده 🎲", "🗣️ جمله‌های کاربردی"],
      }, ctx);
    }
  }
  // ---- per-word pronunciation / how-to-say ----
  if (/تلفظ|pronounce|pronunciation|how to say|چطور.*بگویم|جمله.*بگویم/.test(q)) {
    const w0 = lookupWord(q) ?? fuzzyWord(q);
    if (w0) {
      return withCtx({
        text: `🔊 ${w0.en}\nتلفظ: ${w0.ph}\nمعنی: «${w0.fa}»\nمثال: ${w0.exEn}\n(${w0.exFa})\n\nتلفظ را بلند و واضح بگو؛ برای تمرین، جمله را در آینه بگو و با فایل اصلی مقایسه کن.`,
        speakEn: w0.en, link: wordLink(w0),
        chips: ["مثال بیشتر 📚", "از من آزمون بگیر 📝", "🔤 تلفظ کامل"],
      }, { kind: "word", en: w0.en });
    }
  }
  // ---- learning strategy / motivation / habit ----
  if (/انگیزه|motivat|چرا.*نمی.*کار|ترس.*حرف.*زدن|خجالت|ترس از/.test(q)) {
    return withCtx({
      text: `💪 دربارهٔ انگیزه و ترس:\n• ترس از صدای خودت طبیعی است؛ اول ۱ دقیقه برای خودت حرف بزن.\n• هر روز فقط ۱۵ دقیقه: کم ولی هر روز، استریک‌ساز است.\n• اشتباه = یادگیری؛ معلم تو همان من هستم، اشتباهاتت را نجات می‌دهم.\n• هدف کوچک هفتگی بگذار: ۵ کلمه یا ۲ درس.\n\n📚 از «🚀 از صفر شروع کن» بپرس تا برنامه کامل را ببینی!`,
      link: { href: "/beginner", label: "راهنمای صفر تا صد 🚀" },
      chips: ["🚀 از صفر شروع کن", "یه کلمه یادم بده 🎲", "از من آزمون بگیر 📝"],
    }, ctx);
  }
  if (/به انگلیسی فکر کنم|fluent.*think|فکر.*انگلیسی|fast|سریع.*یاد|quickly/.test(q)) {
    return withCtx({
      text: `⚡ یادگیری سریع‌تر:\n• اول گوش و تکرار (shadowing)، بعد خواندن، بعد نوشتن.\n• از جمله‌های آماده استفاده کن، نه ترجمهٔ کلمه‌به‌کلمه.\n• هر روز ۱۵ دقیقه با تکرار فاصله‌دار (لایتنر) بهترین بازده را دارد.\n• از انگلیسی فکر کن: در ذهنِ خودت، چیزهای روزانه را به انگلیسی بگو.\n\n📅 «برنامه هفتگی» را بخواه تا برنامهٔ ۷ روزه بگیر!`,
      link: { href: "/tips", label: "همهٔ نکته‌های طلایی 💡" },
      chips: ["📅 برنامه هفتگی", "یه کلمه یادم بده 🎲", "از من آزمون بگیر 📝"],
    }, ctx);
  }
  if (/کارت.*فلش|flashcard|فلش‌کارت|فلشکارت/.test(q)) {
    return withCtx({
      text: `🃏 فلش‌کارت با تکرار هوشمند (لایتنر):\n• کارت‌های سررسیده را اول مرور کن؛ کارت‌های بلد را دیرتر بگذار.\n• روزی ۵ کارت جدید + مرور قبلی کافی است.\n• هر کارت: انگلیسی در یک طرف، معنی و مثال در طرف دیگر.\n\n🃏 برو به «فلش‌کارت» و شروع کن!`,
      link: { href: "/flashcards", label: "فلش‌کارت 🃏" },
      chips: ["از من آزمون بگیر 📝", "📖 تدریس قدم‌به‌قدم", "🗂️ واژه‌های موضوعی"],
    }, ctx);
  }
  if (/تمرین.*نوشتن|نوشتن|writing|تصحیح/.test(q)) {
    return withCtx({
      text: `✍️ تمرین نوشتن:\n• هر روز ۳ جمله کوتاه بنویس (I like…, I have…, I want…).\n• تصحیح فوری را در «تمرین نوشتن» بگیر.\n• اشتباهاتت را در «اشتباه‌ها» ببین و دوباره تمرین کن.\n\n✍️ برو به «تمرین نوشتن» و یک پاراگراف کوتاه بنویس!`,
      link: { href: "/writing", label: "تمرین نوشتن ✍️" },
      chips: ["🚫 اشتباه‌های رایج", "از من آزمون بگیر 📝", "📖 تدریس قدم‌به‌قدم"],
    }, ctx);
  }
  if (/مکالمه|conversation|dialogue|داستان.*باور|شبکه/.test(q)) {
    return withCtx({
      text: `💬 مکالمه و داستان:\n• «تو رستوران چی بگم؟» یا «تو هتل چی بگم؟» بپرس تا جمله‌های موقعیتی بدهم.\n• «یه داستان بگو» بپرس تا داستان کوتاه با معنی بگیرم.\n• مکالمه را بلند تکرار کن و بعد خودت اجرا کن.\n\n🗣️ بپرس: «تو رستوران چی بگم؟»`,
      link: { href: "/dialogues", label: "مکالمه‌های کوتاه 💬" },
      chips: ["🗣️ تو رستوران چی بگم؟", "یه داستان بگو 📖", "از من آزمون بگیر 📝"],
    }, ctx);
  }
  if (/زمان‌ها|tenses|گذشت|آینده|حال/.test(q)) {
    return withCtx({
      text: `🕰️ زمان‌ها:\n• حال ساده: I work. (روزمره)\n• حال استمراری: I am working. (همین حالا)\n• گذشته ساده: I worked. (تاریخ)\n• آینده: I will work / I am going to work.\n\n🕰️ فهرست کامل زمان‌ها را در «زمان‌ها» ببین!`,
      link: { href: "/tenses", label: "زمان‌های انگلیسی 🕰️" },
      chips: ["از من آزمون بگیر 📝", "📖 تدریس قدم‌به‌قدم", "🧠 گرامر"],
    }, ctx);
  }
  // ---- reading comprehension ----
  if (/خواندن|reading|متن|پاراگراف|درک مطلب|چطور بخوانم|چطور بخونم/.test(q)) {
    return withCtx({
      text: `📖 تقویت خواندن (روزی ۱۰ دقیقه):
۱) یک داستان کوتاه انتخاب کن (۴-۵ جمله)
۲) اول کلی بخوان؛ نگران جزئیات نباش
۳) کلمات ناآشنا را حدس بزن، بعد دیکشنری
۴) ۳ کلمه جدید را یادداشت کن
۵) داستان را در ۳ جمله خلاصه کن
۶) فردا همان داستان را یک بار دیگر بخوان
هدف: فهم کلی، نه هر کلمه! تحمل ابهام، مهارت است. 🌟`,
      link: { href: "/stories", label: "فهرست داستان‌ها 📚" },
      chips: ["📖 یه داستان بگو", "🗂️ واژه‌های موضوعی", "از من آزمون بگیر 📝"],
    }, ctx);
  }
  // ---- memory techniques ----
  if (/حافظه|memory|فراموش|یادم می‌رود|یادم میرود|چطور حفظ|حفظ کنم/.test(q)) {
    return withCtx({
      text: `🧠 تکنیک‌های حافظه (علمی ثابت‌شده):
۱) 🃏 لایتنر: کارت‌های سررسیده را مرور کن
۲) 🖼️ تصویرسازی: برای هر کلمه یک تصویر ذهنی خنده‌دار بساز
۳) 🔗 اتصال: کلمه را به یک چیز آشنا وصل کن
۴) ✍️ نوشتن دستی: هر کلمه را یک بار بنویس
۵) 🗣️ جمله‌سازی: با هر کلمه ۳ جمله بساز
۶) 🔁 تکرار فاصله‌دار: ۱ روز، ۳ روز، ۷ روز بعد
۷) 😴 خواب: شب قبل مرور، مغز در خواب تثبیت می‌کند
کم ولی هر روز! قطره‌قطره. 💧`,
      link: { href: "/flashcards", label: "شروع فلش‌کارت 🃏" },
      chips: ["💡 یه نکته بگو", "🗺️ نقشه راه", "📅 برنامه امروز"],
    }, ctx);
  }
  // ---- grammar: present perfect ----
  if (/حال کامل|present perfect|خورده‌ام|تجربه/.test(q)) {
    return withCtx({
      text: `🕰️ حال کامل (Present Perfect):
فرمول: have/has + V3 (past participle)
• I have eaten. (خورده‌ام — تجربه)
• She has lived here for 5 years. (۵ سال است اینجا زندگی می‌کند)
• Have you ever been to Paris? (تا به حال پاریس رفته‌ای؟)
کلیدواژه‌ها: ever, never, already, yet, just, for, since
فرمول کوتاه: have + V3 = تجربه/نتیجه حال. 🎯`,
      link: { href: "/tenses", label: "زمان‌ها 🕰️" },
      chips: ["🧠 فهرست گرامر", "از من آزمون بگیر 📝", "📖 تدریس قدم‌به‌قدم"],
    }, ctx);
  }
  // ---- grammar: conditionals ----
  if (/شرطی|conditional|if .* would/.test(q)) {
    return withCtx({
      text: `🕰️ شرطی‌ها (Conditionals):
• نوع ۱ (واقعی): If it rains, I will stay. (اگر ببارد، می‌مانم)
• نوع ۲ (غیر واقعی حال): If I were rich, I would travel. (اگر ثروتمند بودم، سفر می‌کردم)
• نوع ۳ (غیر واقعی گذشته): If I had studied, I would have passed. (اگر درس خوانده بودم، قبول می‌شدم)
کلید: نوع ۱ = واقعی، نوع ۲ = غیر واقعی حال، نوع ۳ = غیر واقعی گذشته. 🎯`,
      link: { href: "/tenses", label: "زمان‌ها 🕰️" },
      chips: ["🧠 فهرست گرامر", "از من آزمون بگیر 📝", "📖 تدریس قدم‌به‌قدم"],
    }, ctx);
  }
  // ---- grammar: passive voice ----
  if (/مجهول|passive|معلوم/.test(q)) {
    return withCtx({
      text: `🕰️ مجهول (Passive Voice):
فرمول: be + V3 (past participle)
• The book was written by him. (کتاب توسط او نوشته شد)
• English is spoken here. (اینجا انگلیسی صحبت می‌شود)
• The car will be repaired tomorrow. (فردا ماشین تعمیر خواهد شد)
کلید: وقتی فاعل مهم نیست یا ناشناس است، از مجهول استفاده کن. 🎯`,
      link: { href: "/grammar", label: "فهرست گرامر 🧠" },
      chips: ["🧠 فهرست گرامر", "از من آزمون بگیر 📝", "📖 تدریس قدم‌به‌قدم"],
    }, ctx);
  }
  // ---- how to use the app ----
  if (/چطور از اپ|چگونه از اپ|راهنمای اپ|کمک اپ|چطور استفاده|چگونه استفاده|راهنمای استفاده/.test(q)) {
    return withCtx({
      text: `📱 راهنمای استفاده از اپ لینگو فمیلی:
۱) 🚀 «از صفر شروع کن» → راهنمای صفر تا صد
۲) 🗺️ «نقشه راه» → ۸ مرحله با وضعیت پیشرفت
۳) 📖 «کتاب‌ها» → ۹۰ درس با داستان و گرامر
۴) 🃏 «فلش‌کارت» → تکرار هوشمند (لایتنر)
۵) 🗣️ «جمله‌های کاربردی» → ۶۰ جمله ضروری
۶) 🗂️ «واژه‌نامهٔ موضوعی» → ۲۲۰ واژه تازه
۷) 🗣️ «جمله‌های موقعیتی» → ۱۶۰ جمله در ۱۶ موقعیت
۸) ✍️ «تمرین نوشتن» → تصحیح فوری
۹) 🎧 «تمرین شنیداری» → ۳ سرعت و ۳ سطح
۱۰) 🦉 «معلم هوشمند» → من! هر سوالی داری بپرس
۱۱) 📊 «پیشرفت» → داشبورد و نمودار
۱۲) 🎯 «تعیین سطح» → ۳ دقیقه، سطح CEFR
از «📅 برنامه امروز» شروع کن! 💪`,
      link: { href: "/roadmap", label: "نقشه راه 🗺️" },
      chips: ["📅 برنامه امروز", "🚀 از صفر شروع کن", "🦉 معلم هوشمند"],
    }, ctx);
  }
  // ---- kids motivation ----
  if (/کودک|بچه|فرزند|دخترم|پسرم|دانش‌آموز|دانش آموز|برای بچه/.test(q)) {
    return withCtx({
      text: `👶 برای بچه‌ها (صفر تا صد):
۱) 🎵 آهنگ الفبا را هر روز یک بار بخوانید
۲) 🎮 با بازی‌ها یاد بگیرید (سرعتی، حافظه)
۳) 🧸 به عروسک یا حیوان خانگی انگلیسی بگویید
۴) 🎨 کلمات را نقاشی کنید
۵) 📺 کارتون ساده انگلیسی ببینید
۶) 🗣️ روزی ۳ جمله کوتاه بگویید
۷) 🃏 روزی ۵ فلش‌کارت
۸) 🏆 برای هر ۷ روز پیاپی جایزه کوچک
کلید: بازی + تکرار + تشویق! 🌟`,
      link: { href: "/beginner", label: "راهنمای صفر تا صد 🚀" },
      chips: ["👨‍👩‍👧 راهنمای والدین", "🗺️ نقشه راه", "📅 برنامه امروز"],
    }, ctx);
  }
  // ---- parents guide ----
  if (/والدین|پدر و مادر|پدرمادر|برای والدین|راهنمای والدین/.test(q)) {
    return withCtx({
      text: `👪 راهنمای والدین:
۱) ⏰ روزی ۱۵ دقیقه ثابت (مثلاً بعد از صبحانه)
۲) 🎮 بازی را جدی بگیرید؛ استرس را کم می‌کند
۳) 🗣️ هفته‌ای یک بار آزمون شفاهی بگیرید
۴) 🏆 برای پیشرفت جشن بگیرید
۵) 📱 گوشی را در اتاق دیگر بگذارید موقع درس
۶) 💬 انگلیسی را در خانه طبیعی کنید (برچسب، پوستر)
۷) 🎯 هدف کوچک هفتگی: ۱۰ کلمه یا ۲ درس
۸) 💧 قطره‌قطره: روزی ۱۵ دقیقه برای یک سال = ۹۰ ساعت
فرزندتان را تشویق کنید، نه مقایسه! 🌟`,
      link: { href: "/parents", label: "راهنمای والدین 👪" },
      chips: ["🗺️ نقشه راه", "💡 یه نکته بگو", "📅 برنامه امروز"],
    }, ctx);
  }
  // ---- fast improvement ----
  if (/سریع|fast|quick|چطور سریع|چطور زود|زود یاد بگیرم/.test(q)) {
    return withCtx({
      text: `⚡ یادگیری سریع (اما پایدار):
۱) 🎧 اول گوش و تکرار (shadowing)، بعد خواندن، بعد نوشتن
۲) 🗣️ از جمله‌های آماده استفاده کن، نه ترجمهٔ کلمه‌به‌کلمه
۳) 🃏 هر روز ۱۵ دقیقه با تکرار فاصله‌دار (لایتنر)
۴) 🧠 از انگلیسی فکر کن: چیزهای روزانه را به انگلیسی بگو
۵) 🗣️ جمله‌سازی: با هر کلمه ۳ جمله بساز
۶) 📝 آزمون هفتگی + مرور غلط‌ها
۷) 😴 خواب کافی: مغز در خواب یاد می‌گیرد
هیچ میان‌بری وجود ندارد؛ ولی هر روز ۱۵ دقیقه = شگفتی! 🚀`,
      link: { href: "/tips", label: "همهٔ نکته‌های طلایی 💡" },
      chips: ["📅 برنامه هفتگی", "🚀 از صفر شروع کن", "💡 یه نکته بگو"],
    }, ctx);
  }
  // ---- daily routine advanced ----
  if (/روزمره پیشرفته|روزمره کامل|روز کامل انگلیسی/.test(q)) {
    return withCtx({
      text: `📅 یک روز کامل به انگلیسی:
🌅 صبح: I wake up at 7. I brush my teeth. I eat breakfast.
🌞 مدرسه: I go to school. I study English. I play with friends.
🍽️ ناهار: I eat lunch. I drink water.
🏡 عصر: I do homework. I read a story. I watch TV.
🌙 شب: I have dinner. I take a shower. I go to bed at 9.
هر فعالیت را به انگلیسی بگو؛ روزمره، بهترین تمرین است! 🔄`,
      link: { href: "/tenses", label: "زمان‌ها 🕰️" },
      chips: ["🗣️ جمله‌های کاربردی", "🧠 فهرست گرامر", "📅 برنامه امروز"],
    }, ctx);
  }
  // ---- how to ask questions ----
  if (/سوال پرسیدن|چطور سوال|سوال بپرسم|پرسش/.test(q)) {
    return withCtx({
      text: `❓ سوال پرسیدن (بسیار مهم!):
کلمات پرسشی: who (کی), what (چه), where (کجا), when (کی), why (چرا), how (چطور)
• Who is he? (او کیست؟)
• What is this? (این چیست؟)
• Where do you live? (کجا زندگی می‌کنی؟)
• When do you wake up? (کی بیدار می‌شوی؟)
• Why are you sad? (چرا ناراحتی؟)
• How are you? (چطوری؟)
سوال پرسیدن یعنی مکالمه واقعی! 🗣️`,
      link: { href: "/wh-questions", label: "کلمات پرسشی ❓" },
      chips: ["🗣️ جمله‌های کاربردی", "💬 مکالمه کوتاه", "از من آزمون بگیر 📝"],
    }, ctx);
  }
  // ---- common mistakes by Iranians ----
  if (/اشتباه ایرانی|غلط ایرانی|اشتباه ما ایرانی/.test(q)) {
    return withCtx({
      text: `🚫 اشتباه‌های رایج ما ایرانی‌ها:
• I am agree → I agree (agree فعل است، نه صفت)
• I have 20 years → I am 20 years old
• She is more beautiful than me → ... than I am
• I didn't went → I didn't go
• He don't like → He doesn't like
• I am living here since 2 years → I have been living here for 2 years
• Can you tell me where is he? → ... where he is
۲۰ اشتباه کامل با توضیح فارسی اینجاست 👇`,
      link: { href: "/mistakes", label: "اشتباه‌های رایج 🚫" },
      chips: ["از من آزمون بگیر 📝", "🗣️ جمله‌های کاربردی", "🧠 فهرست گرامر"],
    }, ctx);
  }
  // ---- sleep and brain ----
  if (/خواب|sleep|استراحت|مغز/.test(q)) {
    return withCtx({
      text: `😴 خواب و یادگیری:
• مغز در خواب، کلمات را تثبیت می‌کند (consolidation)
• شب قبل آزمون زود بخواب؛ مغز خسته حتی چیزهای بلد را یادش می‌رود
• مرور فلش‌کارت قبل از خواب، بسیار مؤثر است
• ۷-۸ ساعت خواب برای کودکان ضروری است
• صبح‌ها مرور کن؛ ذهن تازه، حافظه تشنه
خواب، معلم نامرئی توست! 🌙`,
      link: { href: "/tips", label: "همهٔ نکته‌های طلایی 💡" },
      chips: ["📅 برنامه امروز", "💡 یه نکته بگو", "🗺️ نقشه راه"],
    }, ctx);
  }
  // ---- numbers and colors ----
  if (/اعداد و رنگ|رنگ‌ها و اعداد|numbers and colors/.test(q)) {
    return withCtx({
      text: `🔢 اعداد و رنگ‌ها:
اعداد ۱-۱۰: one, two, three, four, five, six, seven, eight, nine, ten
رنگ‌ها: red, blue, green, yellow, black, white, orange, pink, purple, brown
• What color is this? — It's red.
• How many? — Three.
• I have two brothers.
دنیای کامل اعداد تا ۱۰۰ اینجاست 👇`,
      link: { href: "/numbers", label: "اعداد و رنگ‌ها 🔢" },
      chips: ["🗣️ جمله‌های کاربردی", "از من آزمون بگیر 📝", "🔢 اعداد و رنگ‌ها"],
    }, ctx);
  }
  // ---- days and months ----
  if (/روزهای هفته|ماه‌های سال|فصل‌ها|days of week|months/.test(q)) {
    return withCtx({
      text: `📅 روزها، ماه‌ها، فصل‌ها:
روزها: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday
ماه‌ها: January, February, March, April, May, June, July, August, September, October, November, December
فصل‌ها: spring, summer, autumn/fall, winter
• Today is Monday. (امروز دوشنبه است)
• My birthday is in May. (تولدم در اردیبهشت/مه است)
دنیای کامل اینجاست 👇`,
      link: { href: "/numbers", label: "اعداد و رنگ‌ها 🔢" },
      chips: ["🗣️ جمله‌های کاربردی", "از من آزمون بگیر 📝"],
    }, ctx);
  }
  // ---- time telling ----
  if (/ساعت چند|زمان گفتن|time telling|ساعت بگویم/.test(q)) {
    return withCtx({
      text: `⏰ زمان گفتن:
• What time is it? — It's 3 o'clock.
• It's half past 3. (ساعت ۳:۳۰)
• It's quarter to 4. (ساعت ۳:۴۵)
• It's 10 past 2. (ساعت ۲:۱۰)
• In the morning / in the afternoon / in the evening / at night
حالا بلند بگو: It's 3 o'clock! 🗣️`,
      speakEn: "It's three o'clock!",
      link: { href: "/numbers", label: "اعداد و رنگ‌ها 🔢" },
      chips: ["🗣️ جمله‌های کاربردی", "از من آزمون بگیر 📝"],
    }, ctx);
  }

  const w = lookupWord(q);
  if (w) {
    return withCtx({
      text: `📖 ${w.en}\nمعنی: «${w.fa}»\nتلفظ: ${w.ph}\nمثال: ${w.exEn}\n(${w.exFa})\n${wordSource(w)}`,
      speakEn: w.en, link: wordLink(w),
      chips: ["تلفظش 🔊", "مثال بیشتر 📚", "املاش چیه؟ ✍️"],
    }, { kind: "word", en: w.en });
  }
  if (/گرامر|grammar|گذشته|آینده|مجهول|شرطی|مقایسه|تفضیلی|جمع|سوال|منفی|فعل|صفت|حرف اضافه|some|any|must|will|going to|can|could|should|have to|was|were|there is/i.test(q)) {
    const g = lookupGrammar(q);
    if (g) {
      const ex = g.u.gEx.slice(0, 2).map((e: { en: string; fa: string }) => `• ${e.en}\n  ${e.fa}`).join("\n");
      return withCtx({
        text: `🧠 ${g.u.gFa} (${g.u.gEn})\n${g.u.gExplain}\n\nمثال‌ها:\n${ex}\n\n📚 از درس «${g.u.titleFa}»`,
        speakEn: g.u.gEx[0]?.en,
        link: { href: `/learn/${g.b.level * 100 + g.u.position}`, label: `رفتن به درس «${g.u.titleFa}» 📖` },
        chips: ["توضیح بیشتر 🧠", "از من آزمون بگیر 📝", "یه داستان بگو 📖"],
      }, { kind: "grammar", level: g.b.level, pos: g.u.position });
    }
  }
  if (q.includes("داستان") || q.includes("قصه")) {
    const s = lookupStory(q);
    if (s) {
      const first = s.u.storyEn.split(".")[0] + ".";
      return withCtx({
        text: `📖 «${s.u.sFaTitle}» (${s.u.sEnTitle})\n${first}\n${s.u.storyFa.split(".")[0]}.\n\nادامه‌اش را در درس بخوان! 👇`,
        speakEn: first, link: { href: `/learn/${s.b.level * 100 + s.u.position}`, label: `خواندن کامل داستان 📖` },
        chips: ["یه داستان دیگه 📖", "از من آزمون بگیر 📝", "یه کلمه یادم بده 🎲"],
      }, { kind: "story", level: s.b.level, pos: s.u.position });
    }
    const b = SEED_BOOKS[Math.floor(Math.random() * SEED_BOOKS.length)];
    const u = b.units[Math.floor(Math.random() * b.units.length)];
    const first = u.storyEn.split(".")[0] + ".";
    return withCtx({
      text: `📖 بذار یه داستان برات بگویم: «${u.sFaTitle}»\n${first}\n${u.storyFa.split(".")[0]}.`,
      speakEn: first, link: { href: `/learn/${b.level * 100 + u.position}`, label: `خواندن کامل داستان 📖` },
      chips: ["یه داستان دیگه 📖", "از من آزمون بگیر 📝"],
    }, { kind: "story", level: b.level, pos: u.position });
  }
  const ref = parseLessonRef(q);
  if (ref) {
    const found = getUnitData(ref.level, ref.pos);
    if (found) {
      const lid = found.b.level * 100 + found.u.position;
      const isQuiz = /آزمون|تست|کوییز|امتحان|سوال/.test(q);
      if (isQuiz) {
        const uq = unitQuiz(found.b.level, found.u.position, 5);
        if (uq.length) {
          return {
            ...withCtx({
              text: `🎯 باشه! ۵ سوال از درس «${found.u.titleFa}» (${found.b.titleFa}) می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده!`,
              chips: ["📖 تدریس قدم‌به‌قدم", "از من آزمون بگیر 📝"],
            }, ctx),
            startQuiz: uq,
          };
        }
      }
      return withCtx({
        text: `📖 درس «${found.u.titleFa}» (${found.u.titleEn}) از کتاب ${found.b.titleFa}\n🎯 موضوع: ${found.u.themeFa}\n🔤 ${found.u.vocab.length} واژه • 📝 ${found.u.questions.length} تست\n📚 داستان: «${found.u.sFaTitle}»\n🧠 گرامر: ${found.u.gFa}\n\nمی‌خواهی قدم‌به‌قدم تدریسش کنم یا آزمونش را بگیری؟`,
        link: { href: `/learn/${lid}`, label: `رفتن به درس «${found.u.titleFa}» 📖` },
        chips: ["📖 تدریس قدم‌به‌قدم", `آزمون درس ${found.u.position} کتاب ${found.b.level} 📝`, "یه کلمه یادم بده 🎲"],
      }, ctx);
    }
  }
  if (/اشتباه|غلط/.test(q) && !/املا|هجی|اسپل/.test(q)) {
    const mq = getMissedQuiz(5);
    if (!mq.length) {
      return withCtx({
        text: "هنوز هیچ اشتباهی ثبت نشده! 🎉 اول برو یک آزمون بده؛ هر سوالی را غلط بزنی، من این‌جا نگهش می‌دارم و بعد ازت می‌پرسم. 🤝",
        link: { href: "/books", label: "رفتن به کتاب‌ها 📚" },
        chips: ["از من آزمون بگیر 📝", "📖 تدریس قدم‌به‌قدم", "یه کلمه یادم بده 🎲"],
      }, ctx);
    }
    return {
      ...withCtx({
        text: `🎯 پیداشون کردم! ${mq.length} سوالی که قبلاً غلط زدی را دوباره می‌پرسم. این بار بترکون! 💪`,
        chips: ["📖 تدریس قدم‌به‌قدم", "از من آزمون بگیر 📝"],
      }, ctx),
      startQuiz: mq,
    };
  }
  // ---- improve fallback with context-aware suggestions ----
  // (handled by enhancing default fallback below)
  const fw = fuzzyWord(q);
  if (fw) {
    return withCtx({
      text: `🔍 منظورت «${fw.en}» بود؟\nمعنی: «${fw.fa}»\nتلفظ: ${fw.ph}\nمثال: ${fw.exEn}\n(${fw.exFa})\n${wordSource(fw)}`,
      speakEn: fw.en, link: wordLink(fw),
      chips: ["یه کلمه دیگه 🎲", "از من آزمون بگیر 📝", "📖 تدریس قدم‌به‌قدم"],
    }, { kind: "word", en: fw.en });
  }
  // Context-aware fallback: suggest the most useful next action based on what we were talking about.
  let suggestion = "• یه کلمه انگلیسی یا فارسی بنویس تا معنیش را بگویم (مثل apple یا سیب)\n• بپرس «به انگلیسی چی میشه ...» یا «تو رستوران چی بگم؟»\n• «برنامه هفتگی» یا «واژه‌های موضوعی» را بخواه\n• یا بگو «آزمون بگیر» تا ۵ سوال ازت بپرسم";
  if (ctx?.kind === "word") {
    suggestion = `• «تلفظش» یا «املاش چیه؟» بپرس\n• «مثال بیشتر» یا «کلمات مرتبط» بخواه\n• «یه کلمه دیگه» یا «از من آزمون بگیر» بگو`;
  } else if (ctx?.kind === "grammar") {
    suggestion = `• «ساده‌تر بگو» یا «توضیح بیشتر» بخواه\n• «از من آزمون بگیر» یا «یه داستان بگو» بگو`;
  } else if (ctx?.kind === "story") {
    suggestion = `• «ادامه داستان» یا «یه داستان دیگه» بخواه\n• «از من آزمون بگیر» یا «یه کلمه یادم بده» بگو`;
  }
  const uni = universalSearch(q);
  if (uni) return withCtx(uni, ctx);

  return withCtx({
    text: `هووم... دقیقاً متوجه نشدم 🤔 ولی نگران نباش! می‌توانی:\n${suggestion}\nیا «🚀 از صفر شروع کن» را بگو تا راهنمای کامل را ببینی!`,
    chips: [...TUTOR_CHIPS, "🚀 از صفر شروع کن", "🗺️ نقشه راه", "✍️ تمرین نوشتن", "🎧 تمرین شنیداری"],
    noMatch: true,
  }, ctx);
}
