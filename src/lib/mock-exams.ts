import type { SeedBook } from "./family-types";
import { READING_PASSAGES, type ReadingLevel } from "./reading-passages";
import { GRAMMAR_CARDS } from "./grammar-plus";
import { CORE_WORDS } from "./core-words";
import type { Difficulty } from "./adaptive";

export type ExamLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
export type ExamSkill = "vocab" | "grammar" | "reading";

export type ExamQ = {
  id: string;
  skill: ExamSkill;
  qEn: string;
  qFa: string;
  options: string[];
  answer: number;
  explainFa: string;
  source: string;
};

export type ExamLevelInfo = {
  id: ExamLevel;
  titleFa: string;
  descFa: string;
  bookLevels: number[];
  readingLevels: ReadingLevel[];
  /** ترکیب سؤال‌ها: چند واژه، چند گرامر، چند درک مطلب */
  mix: { vocab: number; grammar: number; reading: number };
};

export const EXAM_LEVELS: ExamLevelInfo[] = [
  { id: "A1", titleFa: "A1 — شروع", descFa: "کلمات پایه، فعل‌های ساده و جمله‌های اولیه", bookLevels: [0, 1], readingLevels: ["A1"], mix: { vocab: 8, grammar: 7, reading: 5 } },
  { id: "A2", titleFa: "A2 — روزمره", descFa: "زمان گذشته، برنامهٔ روز، خرید و موقعیت‌های ساده", bookLevels: [2, 3], readingLevels: ["A2"], mix: { vocab: 8, grammar: 7, reading: 5 } },
  { id: "B1", titleFa: "B1 — گفت‌وگو", descFa: "حال کامل، شرطی‌ها، نظر دادن و متن‌های بلندتر", bookLevels: [4, 5], readingLevels: ["B1"], mix: { vocab: 8, grammar: 7, reading: 5 } },
  { id: "B2", titleFa: "B2 — روانی", descFa: "درک متن‌های بلند، واژه‌های دقیق‌تر و ساختارهای پیچیده", bookLevels: [], readingLevels: ["B2"], mix: { vocab: 6, grammar: 6, reading: 8 } },
  { id: "C1", titleFa: "C1 — پیشرفته", descFa: "متون انتزاعی، لحن رسمی و واژه‌های سطح بالا", bookLevels: [], readingLevels: ["C1"], mix: { vocab: 6, grammar: 6, reading: 8 } },
  { id: "C2", titleFa: "C2 — تسلط", descFa: "معماری زبان، ظرافت‌های سبک، واژه‌های دقیق و متون عمیق", bookLevels: [], readingLevels: ["C2"], mix: { vocab: 6, grammar: 6, reading: 8 } },
];

export const EXAM_QUESTION_COUNT = 20;
export const EXAM_PASS_SCORE = 60;

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function sample<T>(arr: T[], n: number): T[] {
  return shuffle(arr).slice(0, Math.max(0, n));
}

/* ---------------- بانک‌های سؤال ---------------- */

function bookQuestions(levels: number[], books: SeedBook[]): ExamQ[] {
  const out: ExamQ[] = [];
  for (const b of books) {
    if (!levels.includes(b.level)) continue;
    for (const u of b.units) {
      u.questions.forEach((q, qi) => {
        if (q.kind === "listening") return;
        const skill: ExamSkill = q.kind === "grammar" ? "grammar" : q.kind === "reading" ? "reading" : "vocab";
        out.push({
          id: `${b.slug}-u${u.position}-q${qi}`,
          skill,
          qEn: q.qEn,
          qFa: q.qFa,
          options: q.options,
          answer: q.answer,
          explainFa: q.explainFa,
          source: `${b.titleFa} • درس ${u.position}: ${u.titleFa}`,
        });
      });
    }
  }
  return out;
}

type WordEntry = { en: string; fa: string; source: string };

function bookWords(levels: number[], books: SeedBook[]): WordEntry[] {
  const out: WordEntry[] = [];
  for (const b of books) {
    if (!levels.includes(b.level)) continue;
    for (const u of b.units) {
      for (const v of u.vocab) out.push({ en: v.en, fa: v.fa, source: `${b.titleFa} • درس ${u.position}` });
    }
  }
  return out;
}

function vocabQuestions(words: WordEntry[], n: number): ExamQ[] {
  const picked = sample(words, n);
  const faPool = Array.from(new Set(words.map((w) => w.fa)));
  return picked.map((w, i) => {
    const wrong = sample(faPool.filter((fa) => fa !== w.fa), 3);
    const options = shuffle([w.fa, ...wrong]);
    return {
      id: `vocab-${i}-${w.en}`,
      skill: "vocab" as ExamSkill,
      qEn: `What does "${w.en}" mean?`,
      qFa: `«${w.en}» یعنی چه؟`,
      options,
      answer: options.indexOf(w.fa),
      explainFa: `${w.en} = ${w.fa} — منبع: ${w.source}`,
      source: w.source,
    };
  });
}

function readingQuestions(levels: ReadingLevel[]): ExamQ[] {
  const out: ExamQ[] = [];
  for (const p of READING_PASSAGES) {
    if (!levels.includes(p.level)) continue;
    p.questions.forEach((q, qi) => {
      out.push({
        id: `${p.id}-q${qi}`,
        skill: "reading",
        qEn: q.qEn,
        qFa: q.qFa,
        options: q.options,
        answer: q.answer,
        explainFa: q.explainFa,
        source: `متن ${p.level} • ${p.titleFa}`,
      });
    });
  }
  return out;
}

function glossWords(levels: ReadingLevel[]): WordEntry[] {
  const out: WordEntry[] = [];
  for (const p of READING_PASSAGES) {
    if (!levels.includes(p.level)) continue;
    for (const g of p.gloss) out.push({ en: g.en, fa: g.fa, source: `متن ${p.level} • ${p.titleFa}` });
  }
  return out;
}

function glossVocabQuestions(levels: ReadingLevel[], n: number): ExamQ[] {
  const words = glossWords(levels);
  const picked = sample(words, n);
  const faPool = Array.from(new Set(words.map((w) => w.fa)));
  return picked.map((w, i) => {
    const wrong = sample(faPool.filter((fa) => fa !== w.fa), 3);
    const options = shuffle([w.fa, ...wrong]);
    return {
      id: `gloss-${i}-${w.en}`,
      skill: "vocab" as ExamSkill,
      qEn: `What does "${w.en}" mean?`,
      qFa: `«${w.en}» یعنی چه؟`,
      options,
      answer: options.indexOf(w.fa),
      explainFa: `${w.en} = ${w.fa} — منبع: ${w.source}`,
      source: w.source,
    };
  });
}

/** سؤال واژگان از باندهای پیشرفتهٔ «واژه‌های طلایی» (باند ۴ قدرت + باند ۵ روانی). */
function coreVocabQuestions(bands: number[], n: number): ExamQ[] {
  const label = bands.includes(5) ? "باند ۴ قدرت + باند ۵ روانی" : "۱۰۰ واژهٔ قدرت (باند ۴)";
  const words = CORE_WORDS.filter((w) => bands.includes(w.band)).map((w) => ({ en: w.en, fa: w.fa, source: label }));
  const picked = sample(words, n);
  const faPool = Array.from(new Set(words.map((w) => w.fa)));
  return picked.map((w, i) => {
    const wrong = sample(faPool.filter((fa) => fa !== w.fa), 3);
    const options = shuffle([w.fa, ...wrong]);
    return {
      id: `core${bands.join("")}-${i}-${w.en}`,
      skill: "vocab" as ExamSkill,
      qEn: `What does "${w.en}" mean?`,
      qFa: `«${w.en}» یعنی چه؟`,
      options,
      answer: options.indexOf(w.fa),
      explainFa: `${w.en} = ${w.fa} — منبع: ${w.source}`,
      source: w.source,
    };
  });
}

/** سؤال تصحیح غلط از برگه‌های گرامر A1–C2 (مخصوص سطوحی که کتاب ندارند). */
function grammarCardQuestions(levels: string[], n: number): ExamQ[] {
  const re = /❌\s*(.+?)\s*→\s*✅\s*(.+?)(?:\s*\(|$)/;
  const cards = GRAMMAR_CARDS
    .filter((c) => levels.includes(c.level))
    .map((c) => {
      const m = c.mistake.match(re);
      return m ? { card: c, wrong: m[1].trim(), right: m[2].trim() } : null;
    })
    .filter((x): x is NonNullable<typeof x> => !!x);
  const allWrong = cards.map((c) => c.wrong);
  return sample(cards, n).map((x, i) => {
    const distractors = sample(allWrong.filter((w) => w !== x.wrong && w !== x.right), 2);
    const options = shuffle([x.right, x.wrong, ...distractors]);
    return {
      id: `gcard-${x.card.id}-${i}`,
      skill: "grammar" as ExamSkill,
      qEn: `Which sentence is correct? (${x.card.titleEn})`,
      qFa: `کدام جمله، شکل درست قاعدهٔ «${x.card.titleFa}» است؟`,
      options,
      answer: options.indexOf(x.right),
      explainFa: `${x.card.mistake}\n${x.card.formula}`,
      source: `برگهٔ گرامر ${x.card.level} • ${x.card.titleFa}`,
    };
  });
}

/* ---------------- آزمون ---------------- */

function adjustedMix(mix: { vocab: number; grammar: number; reading: number }, difficulty: Difficulty) {
  if (difficulty === "easy") {
    return {
      vocab: Math.max(1, Math.ceil(mix.vocab * 1.3)),
      grammar: mix.grammar,
      reading: Math.max(1, Math.floor(mix.reading * 0.5)),
    };
  }
  if (difficulty === "hard") {
    return {
      vocab: Math.max(1, Math.floor(mix.vocab * 0.7)),
      grammar: Math.ceil(mix.grammar * 1.2),
      reading: Math.ceil(mix.reading * 1.4),
    };
  }
  return mix;
}

export function buildExam(level: ExamLevel, books: SeedBook[], count = EXAM_QUESTION_COUNT, difficulty: Difficulty = "normal"): ExamQ[] {
  const info = EXAM_LEVELS.find((l) => l.id === level) ?? EXAM_LEVELS[0];
  const mix = adjustedMix(info.mix, difficulty);
  const parts: ExamQ[] = [];

  if (info.bookLevels.length) {
    const words = bookWords(info.bookLevels, books);
    const bank = bookQuestions(info.bookLevels, books);
    parts.push(...vocabQuestions(words, mix.vocab));
    parts.push(...sample(bank.filter((q) => q.skill === "grammar"), mix.grammar));
    const readFromBooks = sample(bank.filter((q) => q.skill === "reading"), 2);
    parts.push(...readFromBooks);
    parts.push(...sample(readingQuestions(info.readingLevels), Math.max(0, mix.reading - readFromBooks.length)));
  } else {
    if (info.id === "C2") {
      parts.push(...coreVocabQuestions([4, 5], mix.vocab));
      parts.push(...grammarCardQuestions(["C1", "C2"], mix.grammar));
    } else {
      parts.push(...glossVocabQuestions(info.readingLevels, mix.vocab));
      parts.push(...grammarCardQuestions(info.id === "C1" ? [...info.readingLevels, "C2"] : info.readingLevels, mix.grammar));
    }
    parts.push(...sample(readingQuestions(info.readingLevels), mix.reading));
  }

  // حذف تکراری‌ها و رساندن به تعداد نهایی
  const seen = new Set<string>();
  const uniq = parts.filter((q) => {
    if (seen.has(q.id)) return false;
    seen.add(q.id);
    return true;
  });

  if (uniq.length < count) {
    const extra = info.bookLevels.length
      ? [...bookQuestions(info.bookLevels, books), ...readingQuestions(info.readingLevels)]
      : [
        ...readingQuestions(info.readingLevels),
        ...(info.id === "C2" ? coreVocabQuestions([4, 5], 12) : glossVocabQuestions(info.readingLevels, 10)),
        ...grammarCardQuestions(info.id === "C2" ? ["C1", "C2"] : info.readingLevels, 10),
      ];
    for (const q of sample(extra, extra.length)) {
      if (uniq.length >= count) break;
      if (seen.has(q.id)) continue;
      seen.add(q.id);
      uniq.push(q);
    }
  }

  return shuffle(uniq).slice(0, count);
}

export function examVerdict(pct: number): { titleFa: string; noteFa: string; tone: "good" | "ok" | "low" } {
  if (pct >= 80) {
    return { titleFa: "آمادهٔ سطح بعد 🏆", noteFa: "پایه‌ات محکم است؛ می‌توانی سراغ سطح بالاتر بروی یا روی سرعت و دقت کار کنی.", tone: "good" };
  }
  if (pct >= EXAM_PASS_SCORE) {
    return { titleFa: "در حال تثبیت 💪", noteFa: "مبانی را می‌دانی؛ برای مسلط شدن، درس‌های همان سطح و متن‌های خواندنی را یک بار دیگر مرور کن.", tone: "ok" };
  }
  return { titleFa: "نیاز به مرور 📚", noteFa: "نگران نباش؛ از درس‌های همان سطح شروع کن و هر روز ۱۵ دقیقه تمرین کن. یک هفته بعد دوباره امتحان بده.", tone: "low" };
}

export function examSkillFa(skill: ExamSkill): string {
  if (skill === "vocab") return "واژگان";
  if (skill === "grammar") return "گرامر";
  return "درک مطلب";
}
