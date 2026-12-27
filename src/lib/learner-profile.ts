import { faNum } from "./stats";
import type { TutorQuizQ, TutorReplyFull } from "./tutor";
import {
  phrasalQuiz, confusingQuiz, tenseQuiz, irregularQuiz, mistakesQuiz, collocationQuiz,
  prepositionQuiz, linkingQuiz, verbPatternQuiz, sentenceQuiz, wordFormQuiz,
  spellingQuiz, minimalPairQuiz, writingTemplateQuiz, readingQuiz, mixedQuiz,
} from "./quiz-more";
import { usUkQuiz } from "./us-vs-uk";
import { academicQuiz } from "./academic-words";
import { connectedQuiz } from "./connected-speech";

export type SkillKey =
  | "vocab" | "grammar" | "spelling" | "pronunciation" | "listening"
  | "reading" | "writing" | "usUk" | "academic" | "connected";

export const SKILL_META: Record<SkillKey, { label: string; link: string; gen: (n?: number) => TutorQuizQ[] }> = {
  vocab: { label: "واژگان و فعل‌های عبارتی", link: "/phrasal-verbs", gen: phrasalQuiz },
  grammar: { label: "گرامر و ساختار جمله", link: "/sentence-builders", gen: sentenceQuiz },
  spelling: { label: "املای دشوار", link: "/spelling", gen: spellingQuiz },
  pronunciation: { label: "تلفظ و جفت صداها", link: "/minimal-pairs", gen: minimalPairQuiz },
  listening: { label: "شنیداری و هم‌نشینی", link: "/listening", gen: collocationQuiz },
  reading: { label: "درک مطلب", link: "/reading", gen: readingQuiz },
  writing: { label: "نوشتار و الگوها", link: "/writing-templates", gen: writingTemplateQuiz },
  usUk: { label: "تفاوت آمریکایی/بریتانیایی", link: "/us-vs-uk", gen: usUkQuiz },
  academic: { label: "واژگان آکادمیک", link: "/academic-words", gen: academicQuiz },
  connected: { label: "گفتار پیوسته و آهنگ", link: "/connected-speech", gen: connectedQuiz },
};

export const SKILL_KEYS = Object.keys(SKILL_META) as SkillKey[];

export type SkillStat = { total: number; correct: number; lastAt: string };
export type Profile = {
  skills: Partial<Record<SkillKey, SkillStat>>;
  quizzes: number;
  translations: number;
  dictations: number;
  recent: { date: string; skill: SkillKey; correct: number; total: number }[];
};

const KEY = "lf_learner_profile";

export function loadProfile(): Profile {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const p = JSON.parse(raw);
      if (p && typeof p === "object") return { skills: p.skills || {}, quizzes: p.quizzes || 0, translations: p.translations || 0, dictations: p.dictations || 0, recent: p.recent || [] };
    }
  } catch {}
  return { skills: {}, quizzes: 0, translations: 0, dictations: 0, recent: [] };
}

function save(p: Profile) {
  try { localStorage.setItem(KEY, JSON.stringify(p)); } catch {}
}

export function recordQuiz(skill: SkillKey, correct: number, total: number): Profile {
  const p = loadProfile();
  const prev = p.skills[skill] ?? { total: 0, correct: 0, lastAt: "" };
  p.skills[skill] = { total: prev.total + total, correct: prev.correct + correct, lastAt: new Date().toISOString() };
  p.quizzes += 1;
  p.recent = [...p.recent, { date: new Date().toISOString().slice(0, 10), skill, correct, total }].slice(-20);
  save(p);
  return p;
}

export function recordTranslation(ok: boolean): Profile {
  const p = loadProfile();
  p.translations += 1;
  p.skills.grammar = p.skills.grammar ?? { total: 0, correct: 0, lastAt: "" };
  p.skills.grammar.total += 1;
  p.skills.grammar.correct += ok ? 1 : 0;
  p.skills.grammar.lastAt = new Date().toISOString();
  save(p);
  return p;
}

export function recordDictation(ok: boolean): Profile {
  const p = loadProfile();
  p.dictations += 1;
  p.skills.listening = p.skills.listening ?? { total: 0, correct: 0, lastAt: "" };
  p.skills.listening.total += 1;
  p.skills.listening.correct += ok ? 1 : 0;
  p.skills.listening.lastAt = new Date().toISOString();
  save(p);
  return p;
}

export function inferSkill(topic: string): SkillKey {
  if (/امل|هجی/.test(topic)) return "spelling";
  if (/تلفظ|جفت صدا/.test(topic)) return "pronunciation";
  if (/درک مطلب|خواندن/.test(topic)) return "reading";
  if (/نوشتار|الگوی نوشتاری/.test(topic)) return "writing";
  if (/US|UK|آمریکایی|بریتانیایی/.test(topic)) return "usUk";
  if (/آکادمیک/.test(topic)) return "academic";
  if (/گفتار پیوسته/.test(topic)) return "connected";
  if (/هم‌نشینی|شنیداری/.test(topic)) return "listening";
  if (/زمان|ساختار جمله|کلمات ربط|الگوی فعل|ساخت واژه|اشتباه/.test(topic)) return "grammar";
  return "vocab";
}

export type SkillRank = { key: SkillKey; label: string; pct: number; total: number; correct: number; link: string };

/** رتبه‌بندی مهارت‌ها بر اساس working accuracy، با جداسازی مهارت‌های آزمون‌نشده. */
export function skillRanks(p: Profile = loadProfile()): { tested: SkillRank[]; untested: SkillKey[]; overall: number } {
  const tested: SkillRank[] = [];
  const untested: SkillKey[] = [];
  let total = 0, correct = 0;
  for (const key of SKILL_KEYS) {
    const s = p.skills[key];
    if (!s || s.total === 0) { untested.push(key); continue; }
    total += s.total; correct += s.correct;
    tested.push({ key, label: SKILL_META[key].label, pct: Math.round((s.correct / s.total) * 100), total: s.total, correct: s.correct, link: SKILL_META[key].link });
  }
  tested.sort((a, b) => a.pct - b.pct);
  return { tested, untested, overall: total ? Math.round((correct / total) * 100) : 0 };
}

export function estimatedCefr(overall: number, quizzes: number): string {
  if (quizzes < 2) return "هنوز دادهٔ کافی برای برآورد سطح نیست";
  if (overall >= 88) return "B2–C1";
  if (overall >= 75) return "B1–B2";
  if (overall >= 60) return "A2–B1";
  return "A1–A2";
}

/** آزمون تطبیقی: سؤال‌ها را از ضعیف‌ترین مهارت‌های ثبت‌شده انتخاب می‌کند. */
export function adaptiveQuiz(n = 5, p: Profile = loadProfile()): TutorQuizQ[] {
  const { tested, untested } = skillRanks(p);
  const focus = tested.length ? tested.slice(0, 2).map((x) => x.key) : untested.slice(0, 2);
  const keys = [...focus, ...SKILL_KEYS.filter((k) => !focus.includes(k))].slice(0, Math.min(3, SKILL_KEYS.length));
  const out: TutorQuizQ[] = [];
  const seen = new Set<string>();
  const per = Math.max(1, Math.ceil(n / keys.length));
  for (const k of keys) {
    for (const q of SKILL_META[k].gen(per)) {
      if (out.length >= n) break;
      if (seen.has(q.qFa)) continue;
      seen.add(q.qFa);
      out.push(q);
    }
  }
  for (const q of mixedQuiz(n)) {
    if (out.length >= n) break;
    if (seen.has(q.qFa)) continue;
    seen.add(q.qFa);
    out.push(q);
  }
  return out.slice(0, n);
}

/** تحلیل پروفایل به زبان فارسی برای معلم هوشمند. */
export function profileAnalysis(): { text: string; chips: string[]; link?: { href: string; label: string } } {
  const p = loadProfile();
  const { tested, untested, overall } = skillRanks(p);
  const totalQ = p.recent.reduce((n, r) => n + r.total, 0);
  if (!tested.length) {
    return {
      text: "📊 هنوز آزمونی ثبت نشده تا پروفایلت را تحلیل کنم.\nیک آزمون کوتاه بده (مثلاً «آزمون ترکیبی» یا «آزمون تطبیقی») تا از آن پس ضعیف‌ترین و قوی‌ترین مهارت‌هایت را بشناسم و برنامهٔ شخصی بسازم! 🎯",
      chips: ["آزمون تطبیقی 🎯", "آزمون ترکیبی 🎯", "برنامهٔ هفتگی"],
      link: { href: "/review", label: "آزمون جامع 📝" },
    };
  }
  const weak = tested.slice(0, 3);
  const strong = tested[tested.length - 1];
  const lines = [
    `📊 پروفایل یادگیری تو (${faNum(totalQ)} سؤال در ${faNum(p.quizzes)} آزمون، ${faNum(p.translations)} تمرین جمله و ${faNum(p.dictations)} دیکته):`,
    `• میانگین دقت: ${faNum(overall)}٪ • سطح برآوردی: ${estimatedCefr(overall, p.quizzes)}`,
    `🎯 سه نقطهٔ تمرکز بعدی:`,
    ...weak.map((w, i) => `  ${i + 1}) ${w.label}: ${faNum(w.pct)}٪ (${faNum(w.correct)}/${faNum(w.total)})`),
    `💪 قوی‌ترین مهارت ثبت‌شده: ${strong.label} (${faNum(strong.pct)}٪)`,
    ...(untested.length ? [`🧭 هنوز آزمون نشده: ${untested.slice(0, 3).map((k) => SKILL_META[k].label).join("، ")}`] : []),
    `\nپیشنهاد من: «آزمون تطبیقی بگیر» تا سؤال‌ها دقیقاً از همان ${weak[0].label} بیایند، و «برنامهٔ هفتگی» را بپرس تا زمانت را بر اساس همین عددها بچینم.`,
  ];
  return {
    text: lines.join("\n"),
    chips: ["آزمون تطبیقی 🎯", "برنامهٔ هفتگی", "ضعفم چیه؟", "آزمونش بگیر 📝"],
    link: { href: weak[0].link, label: `مرور ${weak[0].label} 📚` },
  };
}

/** پاسخ به پرسش‌های مربوط به پروفایل و آزمون تطبیقی. */
export function profileAnswer(raw: string): (TutorReplyFull & { adaptive?: boolean }) | null {
  const q = raw.trim();
  if (/آزمون تطبیقی|تست تطبیقی|آزمون ضعف|ضعیف.*آزمون|بر اساس ضعف/.test(q)) {
    return {
      text: "🎯 آزمون تطبیقی آماده است! سؤال‌ها را از مهارت‌هایی انتخاب می‌کنم که در پروفایلت ضعیف‌تر بوده‌اند (و اگر هنوز آزمونی نداشته باشی، از موضوعات گوناگون می‌آورم). بزن بریم!",
      chips: ["پروفایلم رو تحلیل کن 📊", "مرور غلط‌ها 📌", "دوباره آزمون بگیر 📝"],
      startQuiz: adaptiveQuiz(5),
      adaptive: true,
      ctx: null,
    };
  }
  if (/پروفایلم|پروفایل من|تحلیل.*یادگیری|ضعفم|نقطه.*ضعیف|پیشرفتم چطور|سطحم چیه|سطح من/.test(q)) {
    const a = profileAnalysis();
    return { text: a.text, chips: a.chips, link: a.link, ctx: null };
  }
  if (/برنامهٔ هفتگی من|برنامه شخصی من|برنامهٔ من|چی بخوانم|قدم بعدی چیه/.test(q)) {
    const p = loadProfile();
    const { tested, untested, overall } = skillRanks(p);
    const weak = tested.slice(0, 2).map((x) => x.key);
    const focus = weak.length ? weak : untested.slice(0, 2);
    const names = focus.map((k) => SKILL_META[k].label);
    return {
      text: `🗓️ برنامهٔ هفتگیِ شخصی تو (بر اساس ${faNum(p.quizzes)} آزمون و دقت ${faNum(overall)}٪):\n• شنبه و دوشنبه: ۱۰ دقیقه تمرین «${names[0] || "واژگان"}» + ۵ جملهٔ تازه\n• یکشنبه و چهارشنبه: ۱۰ دقیقه «${names[1] || "تلفظ"}» + یک آزمون ۵ سؤالی\n• سه‌شنبه: ۱ داستان کوتاه بلند بخوان و ۳ جملهاش را تکرار کن\n• پنجشنبه: «آزمون تطبیقی 🎯» تا ببینم ضعف‌ها کم شده یا نه\n• جمعه: مرور غلط‌ها + جشنِ یک هفته استمرار 🌟\nهر بار که آزمون بدهی، این برنامه خودکار با پروفایلت به‌روز می‌شود.`,
      chips: ["آزمون تطبیقی 🎯", "پروفایلم رو تحلیل کن 📊", "از من آزمون بگیر 📝"],
      link: focus[0] ? { href: SKILL_META[focus[0]].link, label: `شروع با ${SKILL_META[focus[0]].label} 🚀` } : undefined,
      ctx: null,
    };
  }
  return null;
}
