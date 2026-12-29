import { round5Answer } from "./tutor-round5";
import { round11Answer } from "./tutor-round11";
import { tutorRound12, round12Answer } from "./tutor-round12";
import { tutorRound14 } from "./tutor-round14";
import { tutorRound15 } from "./tutor-round15";
import { tutorRound16 } from "./tutor-round16";
import { tutorRound17 } from "./tutor-round17";
import { tutorRound18 } from "./tutor-round18";
import { tutorRound19 } from "./tutor-round19";
import { tutorRound20 } from "./tutor-round20";
import { tutorRound21 } from "./tutor-round21";
import { tutorRound22 } from "./tutor-round22";
import { tutorRound23 } from "./tutor-round23";
import { tutorRound24 } from "./tutor-round24";
import { tutorRound25 } from "./tutor-round25";
import { tutorRound26 } from "./tutor-round26";
import { tutorRound27 } from "./tutor-round27";
import { tutorRound28 } from "./tutor-round28";
import { tutorRound29 } from "./tutor-round29";
import { tutorRound30 } from "./tutor-round30";
import { tutorRound31 } from "./tutor-round31";
import { tutorRound32 } from "./tutor-round32";
import { tutorRound33 } from "./tutor-round33";
import { tutorRound34 } from "./tutor-round34";
import { tutorRound35 } from "./tutor-round35";
import { tutorRound36 } from "./tutor-round36";
import { tutorRound37 } from "./tutor-round37";
import { tutorRound38 } from "./tutor-round38";
import { tutorRound39 } from "./tutor-round39";
import { tutorRound40 } from "./tutor-round40";
import { tutorRound41 } from "./tutor-round41";
import { tutorRound42 } from "./tutor-round42";
import { tutorZero, nextHeroStepNumber } from "./tutor-zero";
import { LEARN_PHASES, learnZeroOverview, COMMON_PITFALLS, SUCCESS_TIPS } from "./learn-zero";
import { learningGuideOverview, LEARNING_PITFALLS, LEARNING_TIPS, DAILY_PLAN, WEEKLY_PLAN, PRONUNCIATION_TIPS, VOCAB_STRATEGY, GRAMMAR_STRATEGY, WRITING_TIPS, EXAM_TIPS } from "./learning-guide";
import { tutorExtra6 } from "./tutor-extra6";
import { lookupWord, recommendLesson, type TutorOpts, type TutorReplyFull, type TutorReply, type TutorCtx, type TutorQuizQ } from "./tutor";
import { sentenceQuiz, wordFormQuiz, phrasalQuiz, confusingQuiz, tenseQuiz, irregularQuiz, mistakesQuiz, collocationQuiz, prepositionQuiz, linkingQuiz, verbPatternQuiz, spellingQuiz, minimalPairQuiz, writingTemplateQuiz, readingQuiz } from "./quiz-more";
import { ALL_TIPS, ALL_TIP_CATS, randomTipAll } from "./study-tips-all";
import { GRAMMAR_CARDS, findGrammarCard } from "./grammar-plus";
import { JOURNEY_STAGES, THIRTY_DAYS } from "./journey";
import { SEED_BOOKS } from "./family-data";
import { ALL_PACK_WORDS } from "./word-packs";
import { SITUATIONS } from "./situations";
import { ESSENTIAL_PHRASES, PHRASE_CATS, type Phrase } from "./essential-phrases";
import { MORE_PHRASES, MORE_PHRASE_CATS } from "./essential-phrases-more";
import { MORE2_PHRASES, MORE2_PHRASE_CATS } from "./essential-phrases-more2";
import { IDIOMS } from "./idioms";
import { WRITING_PROMPTS } from "./writing";
import { PHRASAL_VERBS, findPhrasalVerb, findPhrasalByBase } from "./phrasal-verbs";
import { findConfusingPair } from "./confusing-words";
import { TENSES12, findTense, findTenses, type Tense12 } from "./tenses12";
import { IRREGULAR_VERBS, findIrregular, type IrregularVerb } from "./irregular-verbs";
import { MISTAKES } from "./mistakes";
import { STATS, faNum } from "./stats";
import { KIDS_ALPHABET, KIDS_NUMBERS, KIDS_ORDINALS, KIDS_COLORS, KIDS_DAYS, KIDS_MONTHS, KIDS_SHAPES, KIDS_FAMILY } from "./kids";
import { LINT_RULES } from "./writing-lint";
import { COLLOCATIONS, COLLOCATION_GROUPS, findCollocation, findCollocationByVerb, type Collocation } from "./collocations";
import { PREPOSITIONS, PREP_CATS, findPreposition, type PrepItem } from "./prepositions";
import { LINKING_WORDS, LINK_CATS, findLinkingWords, type LinkWord } from "./linking-words";
import { VERB_PATTERNS, PATTERN_KINDS, findVerbPattern, type VerbPattern } from "./verb-patterns";
import { SENTENCE_BUILDERS, SENTENCE_CATS, findSentenceBuilder, type SentenceBuilder } from "./sentence-builders";
import { WORD_FORMS, WORD_FORM_KINDS, findWordForm, type WordForm } from "./word-formation";
import { SPELLING_ITEMS, SPELLING_KINDS, findSpelling, type SpellingItem } from "./spelling";
import { MINIMAL_PAIRS, findMinimalPair, type MinimalPair } from "./minimal-pairs";
import { WRITING_TEMPLATES, WRITING_CATS, findTemplate, type WritingTemplate } from "./writing-templates";
import { READING_PASSAGES, READING_LEVELS, findPassage, type ReadingPassage, type ReadingLevel } from "./reading-passages";
import { tutorPlus } from "./tutor-plus";
import { tutorCoach } from "./tutor-coach";
import { TIP_A1, TIP_A2, TIP_B1, TIP_B2, TIP_C1C2, TIP_PHONICS, TIPS_LEVELS } from "./tips-levels";
import { TIPS_STRATEGIES, TIP_LISTEN, TIP_SPEAK, TIP_EXAM, TIP_VOCAB, TIP_GRAMMAR } from "./tips-strategies";
import { HOMOPHONES } from "./homophones";
import type { StudyTip } from "./study-tips";

const faD = (x: string) => x.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
const withCtx = (r: TutorReply, ctx: TutorOpts["ctx"]): TutorReplyFull => ({ ...r, text: r.text ? faD(r.text) : r.text, ctx: ctx ?? null });

/** پاسخ‌های فهرستی راهنمای یادگیری — ترتیب مهم است چون الگوها ممکن است هم‌پوشانی داشته باشند. */
const GUIDE_LISTS: {
  re: RegExp;
  items: string[];
  emoji: string;
  title: string;
  numbered: boolean;
  link: { href: string; label: string };
  chips: string[];
  speakEn?: string;
}[] = [
  {
    re: /نکتهٔ تلفظ|نکته‌های تلفظ|نکات تلفظ/i,
    items: PRONUNCIATION_TIPS, emoji: "🗣️", title: "نکتهٔ تلفظ", numbered: true,
    link: { href: "/pronunciation", label: "تمرین تلفظ 🔊" },
    chips: ["حداقل جفت‌های صدا 🎧", "از من آزمون بگیر 📝", "🃏 تمرین واژه"],
    speakEn: "Practice a little every day.",
  },
  {
    re: /نکتهٔ (?:واژه|واژگان)|نکته‌های (?:واژه|واژگان)|نکات (?:واژه|واژگان)/i,
    items: VOCAB_STRATEGY, emoji: "🃏", title: "راهبرد یادگیری واژه", numbered: true,
    link: { href: "/flashcards", label: "فلش‌کارت‌ها 🃏" },
    chips: ["یه کلمه یادم بده 🎲", "از من آزمون بگیر 📝", "🧱 ترکیب‌های کاربردی"],
  },
  {
    re: /نکتهٔ گرامر|نکته‌های گرامر|نکات گرامر/i,
    items: GRAMMAR_STRATEGY, emoji: "🧠", title: "راهبرد یادگیری گرامر", numbered: true,
    link: { href: "/grammar", label: "گرامر 🧠" },
    chips: ["🕰️ زمان‌ها", "از من آزمون بگیر 📝", "✍️ تصحیح جمله"],
  },
  {
    re: /نکتهٔ نوشتن|نکته‌های نوشتن|نکات نوشتن/i,
    items: WRITING_TIPS, emoji: "✍️", title: "نکتهٔ نوشتن", numbered: true,
    link: { href: "/writing", label: "تمرین نوشتن ✍️" },
    chips: ["قالب ایمیل رسمی ✉️", "✍️ تصحیح جمله", "از من آزمون بگیر 📝"],
  },
  {
    re: /نکتهٔ آزمون|نکته‌های آزمون|نکات آزمون/i,
    items: EXAM_TIPS, emoji: "📝", title: "نکتهٔ آزمون", numbered: true,
    link: { href: "/mock-exam", label: "آزمون آزمایشی 📋" },
    chips: ["آزمون آزمایشی", "از من آزمون بگیر 📝", "راهنمای کامل یادگیری 📘"],
  },
  {
    re: /برنامه.{0,2}روزانه.{0,5}کامل/i,
    items: DAILY_PLAN, emoji: "📅", title: "برنامهٔ کامل روزانه (روزی ۲۴ دقیقه)", numbered: false,
    link: { href: "/beginner", label: "راهنمای صفر تا صد 🚀" },
    chips: ["برنامهٔ هفتگی کامل", "📅 برنامه امروز", "از من آزمون بگیر 📝"],
  },
  {
    re: /برنامه.{0,2}هفتگی.{0,5}کامل/i,
    items: WEEKLY_PLAN, emoji: "📅", title: "برنامهٔ کامل هفتگی (روزی ۱۵ تا ۳۰ دقیقه)", numbered: false,
    link: { href: "/beginner", label: "راهنمای صفر تا صد 🚀" },
    chips: ["برنامهٔ روزانه کامل", "📅 برنامه امروز", "راهنمای کامل یادگیری 📘"],
  },
  {
    re: /اشتباهات یادگیری|اشتباهات رایج یادگیری|پیت.?فول/i,
    items: LEARNING_PITFALLS, emoji: "🚫", title: "اشتباهات رایج یادگیری", numbered: true,
    link: { href: "/mistakes", label: "اشتباهات رایج 🚫" },
    chips: ["نکتهٔ تلفظ", "برنامهٔ روزانه کامل", "راهنمای کامل یادگیری 📘"],
  },
  {
    re: /نکته.?های? یادگیری|نکات یادگیری|راهبردهای? یادگیری/i,
    items: LEARNING_TIPS, emoji: "💡", title: "نکته‌های یادگیری", numbered: true,
    link: { href: "/beginner", label: "راهنمای صفر تا صد 🚀" },
    chips: ["اشتباهات رایج یادگیری", "برنامهٔ روزانه کامل", "راهنمای کامل یادگیری 📘"],
  },
];

/** دسته‌هایی که همهٔ نکته‌هایشان در مطالعهٔ نکته‌ها/تمرین‌ها آمده؛ به همان صفحه راه می‌دهیم. */
const GUIDE_REDIRECTS: {
  re: RegExp;
  text: string;
  link: { href: string; label: string };
  chips: string[];
}[] = [
  {
    re: /رنگ.?آمیزی|نقاشی بکشم|رنگ کنم/i,
    text: "🎨 رنگ‌آمیزی جادویی اینجاست! ۸ تصویر تعاملی (خانه، گربه، ماهی، پروانه، ماشین، گل، ربات، بستنی) — رنگ انتخاب کن، روی هر قسمت بزن، واژه‌های انگلیسی‌اش را بشنو و نقاشی‌ات را دانلود کن. پیشرفتت ذخیره می‌شود!",
    link: { href: "/coloring", label: "شروع رنگ‌آمیزی 🎨" },
    chips: ["🎬 ویدیوی آموزشی", "👶 پایهٔ کودکان", "یه کلمه یادم بده 🎲"],
  },
  {
    re: /ویدیو|فیلم آموزشی|کارتون|انیمیشن/i,
    text: "🎬 ویدیوهای آموزشی متحرک: ۸ قسمت (الفبا، رنگ‌ها، اعداد، خانواده، سلام، حیوانات، بدن، میوه‌ها) با گویندگی انگلیسی، زیرنویس فارسی، کنترل سرعت و صدا — مثل کارتون‌های کتاب ولی تعاملی و آفلاین!",
    link: { href: "/video-lessons", label: "تماشای ویدیوها 🎬" },
    chips: ["🎨 رنگ‌آمیزی", "🔤 فونیکس", "از من آزمون بگیر 📝"],
  },
  {
    re: /نکتهٔ شنیداری|نکته‌های شنیداری|نکات شنیداری/i,
    text: "🎧 نکته‌های شنیداری در دستهٔ «شنیداری» صفحهٔ نکته‌ها آمده‌اند. یک تمرین کوتاه از همین‌جا شروع کن.",
    link: { href: "/listening", label: "تمرین شنیداری 🎧" },
    chips: ["از من آزمون بگیر 📝", "🎧 حداقل جفت", "راهنمای کامل یادگیری 📘"],
  },
  {
    re: /نکتهٔ گفتاری|نکته‌های گفتاری|نکات گفتاری/i,
    text: "🗣️ نکته‌های گفتاری در دستهٔ «مکالمه» صفحهٔ نکته‌ها آمده‌اند. یک تمرین کوتاه از همین‌جا شروع کن.",
    link: { href: "/speaking", label: "تمرین گفتاری 🗣️" },
    chips: ["🎭 نقش‌بازی", "✍️ تصحیح جمله", "از من آزمون بگیر 📝"],
  },
  {
    re: /نکتهٔ خواندن|نکته‌های خواندن|نکات خواندن/i,
    text: "📖 نکته‌های خواندن در دستهٔ «خواندن» صفحهٔ نکته‌ها آمده‌اند. یک متن کوتاه از همین‌جا شروع کن.",
    link: { href: "/reading", label: "متن‌های خواندنی 📖" },
    chips: ["متن A2 بخوان 📖", "از من آزمون بگیر 📝", "راهنمای کامل یادگیری 📘"],
  },
];

/** لینک واژه بر اساس منبع آن (هم‌خوان با wordLink در tutor.ts). */
const wLink = (w: { slug: string; level: number; pos: number; unitFa: string }) =>
  w.slug.startsWith("pack-")
    ? { href: "/vocabulary", label: `دیدن بستهٔ «${w.unitFa}» 🗂️` }
    : { href: `/learn/${w.level * 100 + w.pos}`, label: `رفتن به درس «${w.unitFa}» 📖` };

export type TopicCtx = Extract<TutorCtx, { kind: "topic" }>;
const withTopic = (r: TutorReply, topic: TopicCtx): TutorReplyFull => ({ ...r, ctx: topic });

/** آزمون مناسب هر موضوع برای پیگیری «آزمونش بگیر». */
function quizForTopic(label: string): TutorQuizQ[] {
  if (/هم.?نشینی/.test(label)) return collocationQuiz(5);
  if (/حرف اضافه/.test(label)) return prepositionQuiz(5);
  if (/کلمه.? ربط/.test(label)) return linkingQuiz(5);
  if (/الگوی فعل/.test(label)) return verbPatternQuiz(5);
  if (/ساختار جمله/.test(label)) return sentenceQuiz(5);
  if (/ساخت واژه/.test(label)) return wordFormQuiz(5);
  if (/امل|هجی/.test(label)) return spellingQuiz(5);
  if (/تلفظ|صدای/.test(label)) return minimalPairQuiz(5);
  if (/نوشتاری/.test(label)) return writingTemplateQuiz(5);
  if (/درک مطلب|متن/.test(label)) return readingQuiz(5);
  if (/فعل عبارتی/.test(label)) return phrasalQuiz(5);
  if (/زمان/.test(label)) return tenseQuiz(5);
  if (/بی.?قاعده/.test(label)) return irregularQuiz(5);
  if (/اشتباه/.test(label)) return mistakesQuiz(5);
  return confusingQuiz(5);
}

function totalWords(): number {
  let n = ALL_PACK_WORDS.length;
  SEED_BOOKS.forEach((b) => b.units.forEach((u) => { n += u.vocab.length; }));
  return n;
}

function totalLessons(): number {
  let n = 0;
  SEED_BOOKS.forEach((b) => { n += b.units.length; });
  return n;
}

/** ترجمهٔ کلمه‌به‌کلمهٔ یک جملهٔ انگلیسی با واژه‌نامهٔ داخلی. */
function glossSentence(sentence: string): { lines: string[]; known: number; total: number } {
  const words = sentence.match(/[A-Za-z][A-Za-z'’-]*/g) ?? [];
  const lines: string[] = [];
  let known = 0;
  for (const w of words) {
    const hit = lookupWord(w);
    if (hit) { known += 1; lines.push(`• ${w} = ${hit.fa} ${hit.emoji}`); }
    else lines.push(`• ${w} = ❓ (در واژه‌نامه نبود)`);
  }
  return { lines, known, total: words.length };
}

function pickN<T>(arr: T[], n: number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a.slice(0, n);
}

type PvView = { en: string; fa: string; meaning?: string; literal?: string; exEn: string; exFa: string; level?: string };

function findAllPhrasal(q: string): PvView[] {
  const latin = q.toLowerCase().replace(/[^a-z' ]/g, " ").replace(/\s+/g, " ").trim();
  if (!latin) return [];
  const out: PvView[] = [];
  for (const p of PHRASAL_VERBS) if (new RegExp(`(^| )${p.en}( |$)`).test(latin)) out.push(p);
  for (const i of IDIOMS) {
    if (i.kind === "فعل عبارتی" && new RegExp(`(^| )${i.en.toLowerCase()}( |$)`).test(latin)) {
      out.push({ en: i.en, fa: i.fa, exEn: i.exEn, exFa: i.exFa, level: i.level });
    }
  }
  return out;
}

function findIdiomPhrasal(q: string): PvView | undefined {
  const latin = q.toLowerCase().replace(/[^a-z' ]/g, " ").replace(/\s+/g, " ").trim();
  if (!latin) return undefined;
  const hit = IDIOMS.find((i) => i.kind === "فعل عبارتی" && latin.includes(i.en.toLowerCase()));
  return hit ? { en: hit.en, fa: hit.fa, literal: hit.literal, exEn: hit.exEn, exFa: hit.exFa, level: hit.level } : undefined;
}

function phrasalDetail(pv: PvView, ctx: TutorOpts["ctx"]): TutorReplyFull {
  return withCtx({
    text: `🧩 ${pv.en} = ${pv.fa}${pv.meaning ? `\n${pv.meaning}` : ""}\n\nمثال: ${pv.exEn}\n${pv.exFa}${pv.level ? `\n\nسطح: ${pv.level}` : ""}`,
    speakEn: pv.en,
    link: { href: "/phrasal-verbs", label: "همهٔ فعل‌های عبارتی 🧩" },
    chips: ["🧩 فعل عبارتی", "از من آزمون بگیر 📝", "یه نکته بگو 💡"],
  }, ctx);
}

function tenseDetail(t: Tense12, ctx: TutorOpts["ctx"]): TutorReplyFull {
  const ex = t.examples.map((e) => `• ${e.en}\n  ${e.fa}`).join("\n");
  return withCtx({
    text: `${t.emoji} ${t.fa} (${t.en}) — سطح ${t.level}
✅ مثبت: ${t.formula.pos}
❌ منفی: ${t.formula.neg}
❓ سؤال: ${t.formula.q}

🎯 کاربرد:
${t.use.map((u) => `• ${u}`).join("\n")}

🔑 کلیدواژه‌ها: ${t.keys.join(" • ")}

مثال‌ها:
${ex}

🚫 اشتباه رایج: ${t.mistake}
💡 ${t.tip}`,
    speakEn: t.examples[0]?.en,
    link: { href: "/tenses", label: "همهٔ ۱۲ زمان 🕰️" },
    chips: ["🕰️ ۱۲ زمان", "از من آزمون بگیر 📝", "یه نکته بگو 💡"],
  }, ctx);
}

function irregularDetail(v: IrregularVerb, ctx: TutorOpts["ctx"]): TutorReplyFull {
  return withCtx({
    text: `📕 ${v.b} – ${v.p} – ${v.pp}\nمعنی: ${v.fa}\nالگو: ${v.pattern}\n\nشکل دوم برای گذشتهٔ ساده (I ${v.p}…) و شکل سوم برای حال کامل و مجهول (I have ${v.pp}…) به کار می‌رود.`,
    speakEn: `${v.b}. ${v.p}. ${v.pp}.`,
    link: { href: "/irregular", label: "همهٔ افعال بی‌قاعده 📕" },
    chips: ["📕 افعال بی‌قاعده", "از من آزمون بگیر 📝", "🕰️ ۱۲ زمان"],
  }, ctx);
}

function collocationDetail(c: Collocation, _ctx: TutorOpts["ctx"]): TutorReplyFull {
  const topic: TopicCtx = {
    kind: "topic", label: `هم‌نشینی ${c.en}`, summary: `🧱 ${c.en} = ${c.fa}`,
    examples: [`${c.exEn}\n${c.exFa}`], tip: c.note, speakEn: c.en,
    link: { href: "/collocations", label: "همهٔ هم‌نشینی‌ها 🧱" },
  };
  return withTopic({
    text: `🧱 ${c.en} = ${c.fa}\n${c.exEn}\n${c.exFa}${c.note ? `\n\n💡 ${c.note}` : ""}`,
    speakEn: c.en,
    link: topic.link,
    chips: ["مثال بده 📚", "ساده‌تر بگو ✨", "آزمونش بگیر 📝"],
  }, topic);
}

function prepDetail(p: PrepItem, _ctx: TutorOpts["ctx"]): TutorReplyFull {
  const topic: TopicCtx = {
    kind: "topic", label: `حرف اضافه ${p.head}`, summary: `📍 ${p.head} = ${p.fa}`,
    examples: [p.exEn], tip: p.tip, speakEn: p.exEn,
    link: { href: "/prepositions", label: "همهٔ حرف اضافه‌ها 📍" },
  };
  return withTopic({
    text: `📍 ${p.head} = ${p.fa}\n${p.exEn}\n${p.exFa}${p.wrong ? `\n\n❌ ${p.wrong}` : ""}${p.tip ? `\n💡 ${p.tip}` : ""}`,
    speakEn: p.exEn,
    link: topic.link,
    chips: ["مثال بده 📚", "ساده‌تر بگو ✨", "آزمونش بگیر 📝"],
  }, topic);
}

function linkingDetail(l: LinkWord, _ctx: TutorOpts["ctx"]): TutorReplyFull {
  const topic: TopicCtx = {
    kind: "topic", label: `کلمهٔ ربط ${l.word}`, summary: `🔗 ${l.word} = ${l.fa} (${l.cat}، ${l.register})`,
    examples: [`${l.exEn}\n${l.exFa}`], tip: l.tip, speakEn: l.exEn,
    link: { href: "/linking-words", label: "همهٔ کلمه‌های ربط 🔗" },
  };
  return withTopic({
    text: `🔗 ${l.word} = ${l.fa}\nدسته: ${l.cat} • کاربرد: ${l.register}\n\n${l.exEn}\n${l.exFa}${l.tip ? `\n\n💡 ${l.tip}` : ""}`,
    speakEn: l.exEn,
    link: topic.link,
    chips: ["مثال بده 📚", "ساده‌تر بگو ✨", "آزمونش بگیر 📝"],
  }, topic);
}

function verbPatternDetail(v: VerbPattern, _ctx: TutorOpts["ctx"]): TutorReplyFull {
  const kind = PATTERN_KINDS.find((k) => k.kind === v.kind);
  const topic: TopicCtx = {
    kind: "topic", label: `الگوی فعل ${v.verb}`, summary: `🧩 ${v.verb} — ${v.form} (${kind?.label ?? ""}) = ${v.fa}`,
    examples: [`${v.exEn}\n${v.exFa}`], tip: v.note, speakEn: v.exEn,
    link: { href: "/verb-patterns", label: "همهٔ الگوهای فعل 🧩" },
  };
  return withTopic({
    text: `🧩 ${v.verb} — ${v.form} (${kind?.label ?? ""})\n${v.fa}\n\n✅ ${v.exEn}\n${v.exFa}${v.wrongEn ? `\n❌ ${v.wrongEn}` : ""}${v.note ? `\n\n${v.kind === "both-different" ? "⚠️" : "💡"} ${v.note}` : ""}`,
    speakEn: v.exEn,
    link: topic.link,
    chips: ["مثال بده 📚", "ساده‌تر بگو ✨", "آزمونش بگیر 📝"],
  }, topic);
}

function sentenceDetail(b: SentenceBuilder): TutorReplyFull {
  const topic: TopicCtx = {
    kind: "topic", label: `ساختار جمله: ${b.fa}`, summary: `🏗️ ${b.fa}\nفرمول: ${b.formula}`,
    examples: [`${b.exEn}\n${b.exFa}`], tip: b.tip, speakEn: b.exEn,
    link: { href: "/sentence-builders", label: "همهٔ الگوهای جمله 🏗️" },
  };
  return withTopic({
    text: `🏗️ ${b.fa} (${b.level}) — ${b.cat}\nفرمول: ${b.formula}\n\n✅ ${b.exEn}\n${b.exFa}${b.wrongEn ? `\n❌ ${b.wrongEn}` : ""}\n\n💡 ${b.tip}`,
    speakEn: b.exEn,
    link: topic.link,
    chips: ["مثال بده 📚", "ساده‌تر بگو ✨", "آزمونش بگیر 📝"],
  }, topic);
}

function wordFormDetail(w: WordForm): TutorReplyFull {
  const topic: TopicCtx = {
    kind: "topic", label: `${w.kind} ${w.en}`, summary: `🧬 ${w.en} (${w.kind}) = ${w.fa}\n${w.base} + ${w.en} → ${w.derived} = ${w.derivedFa}`,
    examples: [`${w.exEn}\n${w.exFa}`], tip: w.note, speakEn: w.derived,
    link: { href: "/word-formation", label: "همهٔ پیشوندها و ریشه‌ها 🧬" },
  };
  return withTopic({
    text: `🧬 ${w.en} (${w.kind}) = ${w.fa}\n${w.base} + ${w.en} → ${w.derived} = ${w.derivedFa}\n\n${w.exEn}\n${w.exFa}${w.note ? `\n\n💡 ${w.note}` : ""}`,
    speakEn: w.derived,
    link: topic.link,
    chips: ["مثال بده 📚", "ساده‌تر بگو ✨", "آزمونش بگیر 📝"],
  }, topic);
}

/** برنامهٔ هفتگی شخصی‌سازی‌شده بر اساس زمانِ آزاد و هدفِ کاربر. */
function personalPlan(q: string, ctx: TutorOpts["ctx"]): TutorReplyFull {
  const digits = q.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)));
  const nums = digits.match(/\d+/g)?.map(Number) ?? [];
  const mins = nums.find((n) => n >= 5 && n <= 240) ?? 15;
  const goal = /آیلتس|ایلتس|ielts|تافل|toefl|آزمون بین.?المللی/i.test(q) ? "exam"
    : /مکالمه|صحبت|اسپیکینگ|روان/i.test(q) ? "speaking"
    : /کار|شغلی|ایمیل|بیزینس/i.test(q) ? "work"
    : /کودک|بچه|فرزند/i.test(q) ? "kid"
    : /صفر|مبتدی|از اول|A1/i.test(q) ? "zero" : "general";
  const w = (n: number) => Math.max(2, Math.round((mins * n) / 100));
  const a = w(25), b = w(25), c = w(25), d = w(25);
  const FOCUS: Record<string, [string, string, string, string]> = {
    zero: ["🔤 الفبا و صداها + ۵ واژهٔ ساده", "🃏 فلش‌کارت و تلفظ", "📖 یک داستان ۴ جمله‌ای", "🗣️ معرفی خودت بلند"],
    speaking: ["🗣️ ۳ جمله دربارهٔ امروزت بلند", "🎧 یک دیالوگ کوتاه و تکرار", "💬 نقش‌بازی در یک موقعیت", "🎙️ ضبط صدای خودت و گوش دادن"],
    exam: ["📖 یک متن کوتاه با تایمر", "📝 یک پاراگراف ۵ جمله‌ای", "🎧 یک بخش شنیداری + مرور", "📊 آزمون کوتاه و تحلیل غلط‌ها"],
    work: ["✉️ یک ایمیل کوتاه", "🧱 ۵ هم‌نشینی کاری", "🗣️ تمرین معرفی در جلسه", "📍 حرف اضافه‌های رایج ایمیل"],
    kid: ["🎮 یک بازی واژه", "🎵 یک آهنگ کوتاه", "📖 یک داستان مصور", "🗣️ تکرار ۳ جمله با عروسک"],
    general: ["🃏 واژه و فلش‌کارت", "🧠 یک الگوی گرامر", "📖 داستان یا خواندن", "🗣️ جمله‌سازی و آزمون"],
  };
  const focus = FOCUS[goal] ?? FOCUS.general;
  const goalName: Record<string, string> = {
    zero: "شروع از صفر", speaking: "روانی مکالمه", exam: "آمادگی آزمون بین‌المللی",
    work: "انگلیسی کاری", kid: "یادگیری کودک", general: "پیشرفت عمومی",
  };
  return withCtx({
    text: `📅 پلن شخصی تو — هدف: ${goalName[goal]} • ${mins} دقیقه در روز\nهر روز چهار تکهٔ ${a}، ${b}، ${c}، ${d} دقیقه‌ای:\n\n۱) ${focus[0]} (${a} د)\n۲) ${focus[1]} (${b} د)\n۳) ${focus[2]} (${c} د)\n۴) ${focus[3]} (${d} د)\n\n🔁 شنبه تا پنجشنبه همین چرخه، جمعه فقط مرور و بازی. یک هفته دوام بیاور، بعد سطح را بالا ببر! 💪`,
    link: goal === "exam" ? { href: "/tips", label: "نکته‌های آزمون 🎓" } : { href: "/journey", label: "مسیر صفر تا صد 🧭" },
    chips: ["📅 برنامه امروز", "💡 یه نکته بگو", "از من آزمون بگیر 📝"],
  }, ctx);
}

/**
 * لایهٔ هوشمند معلم: intentهای تازه‌ای که در tutor.ts نیستند.
 * اگر اینجا جوابی پیدا نشود null برمی‌گرداند تا answerQuery اصلی جواب بدهد.
 */
function spellingDetail(sp: SpellingItem): TutorReplyFull {
  const topic: TopicCtx = {
    kind: "topic", label: `املای ${sp.right}`, summary: `🔤 ${sp.right} (درست) ❌ ${sp.wrong}\n${sp.fa}: ${sp.rule}`,
    examples: [sp.exEn], tip: sp.tip, speakEn: sp.exEn,
    link: { href: "/spelling", label: "همهٔ قواعد املا 🔤" },
  };
  return withTopic({
    text: `🔤 ${sp.head} — ${sp.fa}\n✅ درست: ${sp.right}\n❌ غلط رایج: ${sp.wrong}\n\n${sp.rule}\n\n${sp.exEn}\n${sp.exFa}${sp.tip ? `\n\n💡 ${sp.tip}` : ""}`,
    speakEn: sp.exEn, link: topic.link,
    chips: ["مثال بده 📚", "ساده‌تر بگو ✨", "آزمونش بگیر 📝"],
  }, topic);
}

function pairDetail(p: MinimalPair): TutorReplyFull {
  const topic: TopicCtx = {
    kind: "topic", label: `تلفظ ${p.a} در برابر ${p.b}`,
    summary: `🎧 ${p.a} در برابر ${p.b} — ${p.title}\n👄 ${p.mouth}`,
    examples: p.pairs.map((w) => `${w.a} = ${w.aFa}  ↔  ${w.b} = ${w.bFa}`),
    tip: p.l1Tip, speakEn: p.pairs[0]?.a,
    link: { href: "/minimal-pairs", label: "همهٔ حداقل جفت‌ها 🎧" },
  };
  return withTopic({
    text: `🎧 ${p.a} در برابر ${p.b} — ${p.title}\n👄 ${p.mouth}\n\n${p.pairs.map((w) => `• ${w.a} (${w.aFa})  ↔  ${w.b} (${w.bFa})`).join("\n")}\n\n⚠️ ${p.l1Tip}\n\n${p.sentence}\n${p.sentenceFa}`,
    speakEn: `${p.pairs[0]?.a}, ${p.pairs[0]?.b}`, link: topic.link,
    chips: ["مثال بده 📚", "ساده‌تر بگو ✨", "آزمونش بگیر 📝"],
  }, topic);
}

function templateDetail(t: WritingTemplate): TutorReplyFull {
  const topic: TopicCtx = {
    kind: "topic", label: `الگوی نوشتاری ${t.fa}`,
    summary: `✉️ ${t.fa} (${t.title}) — ${t.when}`,
    examples: t.phrases.slice(0, 4),
    tip: t.checklist[0], speakEn: t.phrases[0],
    link: { href: "/writing-templates", label: "همهٔ الگوهای نوشتاری ✉️" },
  };
  return withTopic({
    text: `✉️ ${t.fa} — ${t.title} (${t.level})\n🕰️ ${t.when}\n\n🧱 مراحل:\n${t.structure.map((x, i) => `${i + 1}) ${x}`).join("\n")}\n\n📝 قالب:\n${t.template}\n\n🔑 عبارت‌های کلیدی:\n${t.phrases.slice(0, 5).map((p) => `• ${p}`).join("\n")}\n\n✅ ${t.checklist.join(" | ")}`,
    speakEn: t.phrases[0], link: topic.link,
    chips: ["مثال بده 📚", "ساده‌تر بگو ✨", "آزمونش بگیر 📝"],
  }, topic);
}

function passageDetail(p: ReadingPassage, withQuestions = false): TutorReplyFull {
  const topic: TopicCtx = {
    kind: "topic", label: `متن ${p.titleFa}`,
    summary: `📖 ${p.titleFa} (${p.level}): ${p.text.slice(0, 220)}…`,
    examples: p.gloss.map((g) => `${g.en} = ${g.fa}`),
    tip: p.titleFa,
    speakEn: p.text,
    link: { href: "/reading", label: "همهٔ متن‌های خواندنی 📖" },
  };
  return withTopic({
    text: `📖 ${p.titleFa} (${p.level} • ${p.topic})\n${p.title}\n\n${p.text}\n\n🇮🇷 ترجمه:\n${p.textFa}\n\n📕 واژه‌های کلیدی:\n${p.gloss.map((g) => `• ${g.en} = ${g.fa}`).join("\n")}`,
    speakEn: p.text, link: topic.link,
    startQuiz: withQuestions ? p.questions.map((q) => ({
      ...q, bookFa: "درک مطلب 📖", unitFa: `${p.level} • ${p.titleFa}`, level: 0, pos: 0,
    })) : undefined,
    chips: ["آزمون درک مطلب 📝", "ساده‌تر بگو ✨", "مثال بده 📚"],
  }, topic);
}

/** ساخت ۳ جمله با واژه یا ترکیبِ پرسیده‌شده. */
function sentencesWith(q: string): TutorReplyFull | null {
  const low = q.toLowerCase();
  const key = low.replace(/.*(?:با|برای|درباره)\s+/, "").replace(/[؟?!.]/g, "").trim();
  if (key.length < 2) return null;
  const cols = COLLOCATIONS.filter((c) => c.en.toLowerCase().includes(key) || c.fa.includes(key));
  const pvs = PHRASAL_VERBS.filter((p) => p.en.toLowerCase().includes(key) || p.fa.includes(key));
  const lws = LINKING_WORDS.filter((l) => l.word.toLowerCase() === key || l.fa.includes(key));
  const lines = [
    ...cols.slice(0, 2).map((c) => `🧱 ${c.en} = ${c.fa}\n${c.exEn}\n${c.exFa}`),
    ...pvs.slice(0, 2).map((p) => `🧩 ${p.en} = ${p.fa}\n${p.exEn}`),
    ...lws.slice(0, 1).map((l) => `🔗 ${l.word} = ${l.fa}\n${l.exEn}\n${l.exFa}`),
  ];
  if (!lines.length) return null;
  return withCtx({
    text: `✍️ جمله‌هایی با «${key}»:\n\n${lines.join("\n\n")}\n\nیکی را انتخاب کن، با فاعلِ خودت دوباره بساز! 💪`,
    speakEn: lines[0].split("\n")[1] ?? key,
    link: { href: "/sentence-builders", label: "الگوهای جمله 🏗️" },
    chips: ["تمرین جمله‌سازی", "🏗️ ساختار جمله", "آزمونش بگیر 📝"],
  }, null);
}

export function smartAnswer(raw: string, opts: TutorOpts = {}): TutorReplyFull | null {
  const q = raw.trim();
  const ctx = opts.ctx ?? null;
  if (!q) return withCtx({ text: "", chips: [], noMatch: true }, ctx);

  // ---- پیگیری تمرین‌های تعاملی دور یازدهم (لایتنر / مکالمه آزاد / هجی) — پیش از extra6 ----
  if (ctx?.kind === "leitner-review" || ctx?.kind === "free-talk" || ctx?.kind === "spelling-bee") {
    const r11 = round11Answer(q, opts);
    if (r11) return r11;
  }

  // ---- تمرین‌های تایپی دور دوازدهم (جای خالی / ترجمه): پیگیری و ورودی، پیش از intentهای عمومی ----
  if (ctx?.kind === "gap-drill" || ctx?.kind === "translate-drill") {
    const r12 = round12Answer(q, opts);
    if (r12) return r12;
  }
  const r12start = tutorRound12(q);
  if (r12start) return r12start;

  // ---- پرسش‌های واژه‌ای دور چهاردهم (متضاد / مترادف / جمع) — پیش از جست‌وجوی واژه ----
  const r14 = tutorRound14(q);
  if (r14) return r14;

  // ---- مسیر «صفر تا صد»: نقشهٔ ۱۲ گامی و گام بعدی بر اساس پیشرفت کاربر ----
  // پیش از extra6 تا «صفر تا صد» به مسیر ۱۲۰ گامی قدیمی نرود.
  const zero = tutorZero(q, { ...opts, step: nextHeroStepNumber() });
  if (zero) return zero;

  // ---- راهنمای کامل یادگیری (منبع learning-guide) — پیش از بلوک صفر تا صد تا پاسخ کامل بدهد ----
  if (/راهنمای کامل یادگیری|راهنمای یادگیری|نکات یادگیری|نکته.?های? یادگیری|اصول یادگیری/i.test(q)) {
    return withCtx({
      text: learningGuideOverview(),
      link: { href: "/beginner", label: "راهنمای صفر تا صد 🚀" },
      chips: ["اشتباهات رایج", "نکته‌های تلفظ", "برنامهٔ روزانه کامل", "برنامهٔ هفتگی کامل"],
    }, ctx);
  }
  for (const g of GUIDE_LISTS) {
    if (!g.re.test(q)) continue;
    const heading = g.numbered ? `${g.emoji} ${g.items.length} ${g.title}:` : `${g.emoji} ${g.title}:`;
    const body = g.numbered ? g.items.map((t, i) => `${faNum(i + 1)}. ${t}`).join("\n") : g.items.join("\n");
    return withCtx({
      text: `${heading}\n\n${body}`,
      ...(g.speakEn ? { speakEn: g.speakEn } : {}),
      link: g.link,
      chips: g.chips,
    }, ctx);
  }
  for (const g of GUIDE_REDIRECTS) {
    if (!g.re.test(q)) continue;
    return withCtx({ text: g.text, link: g.link, chips: g.chips }, ctx);
  }

  // ---- راهنمای صفر تا صد کامل (فازها، برنامهٔ روزانه، اشتباه‌های رایج، نکته‌ها) ----
  if (/صفر تا صد|صفر تا صد کامل|نقشهٔ کامل|برنامهٔ کامل|از صفر|یادگیری کامل|مسیر کامل|فازهای یادگیری|برنامهٔ روزانه/i.test(q)) {
    const phase = LEARN_PHASES[Math.min(Math.max(nextHeroStepNumber() - 1, 0), LEARN_PHASES.length - 1)];
    return withCtx({
      text: `${learnZeroOverview()}\n\n🎯 مرحلهٔ پیشنهادی برای تو: مرحلهٔ ${faNum(phase.n)} — ${phase.title} (${phase.cefr})\n${phase.goal}\n• ${phase.dailyTasks.slice(0, 3).join("\n• ")}\n\n📅 برنامهٔ روزانه:\n${DAILY_PLAN.join("\n")}\n\n⚠️ اشتباه‌های رایج:\n${COMMON_PITFALLS.slice(0, 3).join("\n")}\n\n💡 نکته‌ها:\n${SUCCESS_TIPS.slice(0, 3).join("\n")}\n\nبگو «گام ${faNum(phase.n)}» یا «گام بعدی» برای جزئیات.`,
      speakEn: phase.goal,
      link: { href: "/beginner", label: "راهنمای صفر تا صد 🚀" },
      chips: ["گام بعدی ▶️", "📅 برنامهٔ امروز", "💡 یه نکته بگو"],
    }, ctx);
  }

  // ---- مینی‌آزمون موضوعی (دور بیست‌ودوم): پنج پرسشِ کوتاه از نکته‌های یک موضوعِ نام‌برده ----
  // (پیش از هندلرهای عمومیِ «آزمون/کوییز/تست» صدا زده می‌شود تا عبارتِ «آزمون موضوعی» را نبلعد.)
  const r22 = tutorRound22(q);
  if (r22) return withCtx(r22, ctx);

  // ---- مقایسهٔ دو موضوع (دور بیست‌وسوم): یک نکته از هر موضوع کنار هم + جمع‌بندی ----
  const r23 = tutorRound23(q);
  if (r23) return withCtx(r23, ctx);

  // ---- برنامهٔ دو هفته‌ای (دور بیست‌وچهارم): نقشهٔ ۱۴ روزهٔ متعادل بین مهارت‌ها ----
  const r24 = tutorRound24(q);
  if (r24) return withCtx(r24, ctx);

  // ---- برآورد زمان تا سطح هدف (دور بیست‌وششم): سؤال زمانیِ همراه با سطح ----
  const r26 = tutorRound26(q, opts);
  if (r26) return withCtx(r26, ctx);

  // ---- مسیر موضوع در سطح من (دور بیست‌وپنجم): راهنمای سطح + نکتهٔ موضوعِ نام‌برده ----
  const r25 = tutorRound25(q);
  if (r25) return withCtx(r25, ctx);

  // ---- نقشهٔ راه سه‌ماهه (دور بیست‌وهفتم): نقشهٔ ۹۰ روزه در سه فاز ماهانه ----
  const r27 = tutorRound27(q);
  if (r27) return withCtx(r27, ctx);

  // ---- سازندهٔ هدف هوشمند SMART (دور بیست‌وهشتم): هدف دقیق + سه کار هفتگی ----
  const r28 = tutorRound28(q);
  if (r28) return withCtx(r28, ctx);

  // ---- کارت مطالعهٔ واژه (دور بیست‌ونهم): معنی + تلفظ + سطح + مثال + تمرین ----
  const r29 = tutorRound29(q);
  if (r29) return withCtx(r29, ctx);

  // ---- تخمین دایرهٔ واژگان (دور سی‌ام): نمونهٔ ۱۲ واژه‌ای + جدول سطح ----
  const r30 = tutorRound30(q);
  if (r30) return withCtx(r30, ctx);

  // ---- ۵ واژهٔ کلیدی برای موقعیت (دور سی‌ویکم): نزدیک‌ترین بستهٔ واژه ----
  const r31 = tutorRound31(q);
  if (r31) return withCtx(r31, ctx);

  // ---- آزمون سریع واژگان (دور سی‌ودوم): ۵ پرسش چهارگزینه‌ای از واژه‌های طلایی ----
  const r32 = tutorRound32(q);
  if (r32) return withCtx(r32, ctx);

  // ---- آزمون هم‌آواها (دور سی‌وسوم): ۵ پرسش چهارگزینه‌ای معنی ← املا ----
  const r33 = tutorRound33(q);
  if (r33) return withCtx(r33, ctx);

  // ---- آزمون متضادها (دور سی‌وچهارم): ۵ پرسش چهارگزینه‌ای واژه ← متضاد ----
  const r34 = tutorRound34(q);
  if (r34) return withCtx(r34, ctx);

  // ---- آزمون مترادف‌ها (دور سی‌وپنجم): ۵ پرسش چهارگزینه‌ای واژه ← مترادف ----
  const r35 = tutorRound35(q);
  if (r35) return withCtx(r35, ctx);

  // ---- آزمون جمع‌ها (دور سی‌وششم): ۵ پرسش چهارگزینه‌ای مفرد ← جمع ----
  const r36 = tutorRound36(q);
  if (r36) return withCtx(r36, ctx);

  // ---- آزمون حروف تعریف a/an/the (دور سی‌وهفتم): ۵ جمله با جای خالی ----
  const r37 = tutorRound37(q);
  if (r37) return withCtx(r37, ctx);

  // ---- آزمون مقایسهٔ موضوع‌ها (دور سی‌وهشتم): ۵ نکته ← انتخاب دستهٔ درست ----
  const r38 = tutorRound38(q);
  if (r38) return withCtx(r38, ctx);

  // ---- شبکهٔ واژه (دور سی‌ونهم): مترادف + متضاد + هم‌نشینی برای یک واژه ----
  const r39 = tutorRound39(q);
  if (r39) return withCtx(r39, ctx);

  // ---- آزمون صفت‌های مقایسه‌ای و عالی (دور چهلم): ۵ پرسش چهارگزینه‌ای ----
  const r40 = tutorRound40(q);
  if (r40) return withCtx(r40, ctx);

  // ---- آزمون حروف اضافه (دور چهل‌ویکم): ۵ پرسش چهارگزینه‌ای ----
  const r41 = tutorRound41(q);
  if (r41) return withCtx(r41, ctx);

  // ---- آزمون فعل‌های بی‌قاعده (دور چهل‌ودوم): ۵ پرسش چهارگزینه‌ای ----
  const r42 = tutorRound42(q);
  if (r42) return withCtx(r42, ctx);

  // ---- مهارت‌های تازه (تکیه/لحن/گفت‌وگوی روزمره): درخواست صریح، پس اول از همه ----
  const extra6 = tutorExtra6(q);
  if (extra6) return withCtx(extra6, ctx);

  // ---- مربی تمرین: برنامهٔ ۷ روزه و آزمون ۵ سؤالی سریع ----
  const coach = tutorCoach(q, opts);
  if (coach) return coach;

  // ---- پیگیری تمرین‌های تعاملی دور پنجم (تبدیل جمله / دفتر اشتباهات / چالش واژه) ----
  if (ctx?.kind === "transform" || ctx?.kind === "error-review" || ctx?.kind === "word-drill") {
    const r5 = round5Answer(q, opts);
    if (r5) return r5;
  }

  // ---- پیگیری هوشمند موضوعِ پیشین (حافظهٔ مکالمه) ----
  if (ctx?.kind === "topic") {
    const t = ctx as TopicCtx;
    if (/مثال (?:بیشتر|دیگه|دیگری|بده)|نمونه بده|چند مثال/.test(q)) {
      return withTopic({
        text: `📚 مثال‌های «${t.label}»:
${t.examples.map((e) => `• ${e}`).join("\n")}${t.tip ? `\n\n💡 ${t.tip}` : ""}`,
        speakEn: t.examples[0] ?? t.speakEn,
        link: t.link,
        chips: ["ساده‌تر بگو ✨", "آزمونش بگیر 📝", "دوباره بگو 🔁"],
      }, t);
    }
    if (/ساده.?تر|خلاصه|کوتاه.?تر|مثل بچه|توضیح ساده/.test(q)) {
      const first = t.examples[0] ?? "";
      return withTopic({
        text: `✨ خیلی ساده دربارهٔ «${t.label}»:
${t.summary}${first ? `\n\nمثال: ${first}` : ""}${t.tip ? `\n💡 ${t.tip}` : ""}\n\nهمین یک مثال را ۵ بار بلند بگو، کافی است! 💪`,
        speakEn: first || t.speakEn,
        link: t.link,
        chips: ["مثال بده 📚", "آزمونش بگیر 📝", "دوباره بگو 🔁"],
      }, t);
    }
    if (/آزمونش بگیر|آزمون (?:همین|این) موضوع|تستش بگیر|آزمون همین/.test(q)) {
      const list = t.quiz ?? quizForTopic(t.label);
      return withTopic({
        text: `🎯 باشه! ۵ سوال دقیقاً دربارهٔ «${t.label}» می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده!`,
        startQuiz: list,
        chips: ["مثال بده 📚", "ساده‌تر بگو ✨", "دوباره بگو 🔁"],
      }, t);
    }
    if (/سطحش|چه سطح|سطح.*(?:چیه|چیست|کدام)|سختی اش/i.test(q)) {
      return withTopic({
        text: `📊 سطح «${t.label}»:\n${t.summary}\n\nاگر تمرینش سخت بود، بگو «ساده‌تر بگو ✨»؛ اگر راحت بود، بگو «آزمونش بگیر 📝».`,
        link: t.link,
        chips: ["ساده‌تر بگو ✨", "آزمونش بگیر 📝", "مثال بده 📚"],
      }, t);
    }
    if (/جمله بساز|جمله‌ای بساز|با.*جمله/i.test(q)) {
      const ex = t.examples[0] ?? t.speakEn ?? "";
      return withTopic({
        text: `✍️ با «${t.label}» چنین جمله‌ای بساز:\n${ex}\n\nالان همان ساختار را با فاعل خودت (I / My friend / She) دوباره بنویس! 💪`,
        speakEn: ex || t.speakEn,
        link: t.link,
        chips: ["مثال بده 📚", "آزمونش بگیر 📝", "ساده‌تر بگو ✨"],
      }, t);
    }
    if (/کاربردش|چه وقتی|کی (?:از|استفاده)|کجا (?:از|استفاده)/i.test(q)) {
      return withTopic({
        text: `🧭 کاربرد «${t.label}»:\n${t.summary}${t.tip ? `\n\n💡 ${t.tip}` : ""}\n\n${t.examples[0] ?? ""}`,
        speakEn: t.examples[0] ?? t.speakEn,
        link: t.link,
        chips: ["مثال بده 📚", "آزمونش بگیر 📝", "ساده‌تر بگو ✨"],
      }, t);
    }
    if (/دوباره|تکرار کن|بازگو|از اول/.test(q)) {
      return withTopic({
        text: `${t.summary}${t.examples.length ? `\n\n${t.examples.join("\n")}` : ""}${t.tip ? `\n\n💡 ${t.tip}` : ""}`,
        speakEn: t.speakEn ?? t.examples[0],
        link: t.link,
        chips: ["مثال بده 📚", "ساده‌تر بگو ✨", "آزمونش بگیر 📝"],
      }, t);
    }
  }

  // ---- موضوع‌نامه (دور هجدهم): فهرستِ صریحِ موضوع/دستهٔ نکته‌ها (پیش از بازیابی موضوعی تا «فهرست نکته‌ها» را نبلعد) ----
  const r18 = tutorRound18(q);
  if (r18) return withCtx(r18, ctx);

  // ---- چالش موضوعی ۷ روزه (دور نوزدهم): عبارتِ صریحِ «چالش» + موضوع → برنامهٔ هفت‌روزه ----
  const r19 = tutorRound19(q);
  if (r19) return withCtx(r19, ctx);

  // ---- کشف موضوع برای امروز (دور بیستم): موضوعِ تصادفی + نکتهٔ عملی + تمرین ۱۵ دقیقه‌ای ----
  const r20 = tutorRound20(q);
  if (r20) return withCtx(r20, ctx);

  // ---- نکتهٔ موضوعی (دور پانزدهم): بازیابی مرتبط‌ترین نکته‌ها از میان همهٔ دسته‌ها ----
  const r15 = tutorRound15(q);
  if (r15) return withCtx(r15, ctx);

  // ---- برنامهٔ مرور فاصله‌دارِ موضوعی (دور بیست‌ویکم): زمان‌بندی ۱-۳-۷ + نکتهٔ همان موضوع ----
  const r21 = tutorRound21(q);
  if (r21) return withCtx(r21, ctx);

  // ---- مسیر تمرین موضوعی (دور شانزدهم): نکته + عبارت/اصطلاح مرتبط + مرور فاصله‌دار ----
  const r16 = tutorRound16(q);
  if (r16) return withCtx(r16, ctx);

  // ---- موضوعیاب هدف‌محور (دور هفدهم): از هدفِ کاربر → نزدیک‌ترین موضوع + دو نکته + مسیر کوتاه ----
  const r17 = tutorRound17(q);
  if (r17) return withCtx(r17, ctx);

  // ---- توانایی‌های تکمیلی (زودهنگام، چون درخواست صریح‌اند): «چطور بگم…»، کالبدشکافی جمله، «من کجای مسیرم؟» ----
  // سؤال‌های «چطور ساعت/تاریخ/عدد را بگویم» پیش از جست‌وجوی جملهٔ عمومی، راهنمای عدد و ساعت بگیرند.
  if (/(?:چطور|چگونه|چجوری|چه جوری|چطوری).{0,15}(?:ساعت|عدد|اعداد|تاریخ|شماره|سال|درصد|تلفن|ترتیبی).{0,15}(?:بگم|بگویم|بخوانم|بنویسم|بگویی|بگیم)|(?:ساعت|عدد|اعداد|تاریخ|شماره تلفن|درصد|سال|شماره|تلفن).{0,25}(?:چطور|چگونه|چجوری|چطوری).{0,20}(?:بگم|بگویم|بخوانم|بنویسم|بگویی|بگیم)/.test(q)) {
    const nt = numberTimeAnswer(q);
    if (nt) return withCtx(nt, ctx);
  }

  const plus = tutorPlus(q, opts);
  // اگر tutorPlus جملهٔ دقیقی پیدا نکرده («پیدا نکردم»)، به‌جای پاسخ ضعیف،
  // جملهٔ آمادهٔ روزمره را از فرهنگ‌نامهٔ نیازها پیشنهاد بده.
  if (plus && !(/پیدا نکردم/.test(plus.text) && /بگم|بگویم|چی.?می.?شه|چی بگم/.test(q))) return plus;
  if ((!plus || /پیدا نکردم/.test(plus.text)) && /بگم|بگویم|بگیم|بگه|چی.?می.?شه|چی بگم|انگلیسی/.test(q)) {
    const daily = dailyPhraseAnswer(q);
    if (daily) return withCtx(daily, ctx);
  }
  if (plus) return plus;

  // ---- راهنمای والدین (قبل از intent عمومی «راهنما» تا سایه نشود) ----
  if (/والدین|والد|پدر و مادر|پدرمادر|برای والد|راهنمای والد/.test(q)) {
    return withCtx({
      text: `👪 راهنمای والدین برای همراهی کودک:
۱) ⏰ روزی ۱۵ دقیقهٔ ثابت (مثلاً بعد از صبحانه)
۲) 🎮 بازی را جدی بگیرید؛ استرس را کم می‌کند
۳) 🗣️ هفته‌ای یک بار آزمون شفاهی بگیرید
۴) 🏆 برای هر پیشرفت کوچک جشن بگیرید، مقایسه نکنید
۵) 📱 موقع درس گوشی را در اتاق دیگر بگذارید
۶) 💬 انگلیسی را در خانه طبیعی کنید: برچسب، آهنگ، کارتون
۷) 🎯 هدف کوچک هفتگی: ۱۰ کلمه یا ۲ درس
💧 روزی ۱۵ دقیقه برای یک سال = ۹۰ ساعت انگلیسی!`,
      link: { href: "/parents", label: "راهنمای کامل والدین 👪" },
      chips: ["👶 نکته‌های کودکان", "🧭 مسیر صفر تا صد", "📅 برنامه امروز"],
    }, ctx);
  }

  // ---- کتابچهٔ جمله‌های کاربردی (با آمار به‌روز) ----
  if (/جمله.?های کاربردی|عبارت.?های پرکاربرد|کتابچهٔ? جمله|مکالمهٔ? روزمره/.test(q)) {
    return withCtx({
      text: `🗣️ کتابچهٔ جمله‌های کاربردی: ${ESSENTIAL_PHRASES.length + MORE_PHRASES.length + MORE2_PHRASES.length} جملهٔ ضروری در ${PHRASE_CATS.length + MORE_PHRASE_CATS.length + MORE2_PHRASE_CATS.length} دسته — سلام، مدرسه، خانه، غذا، بازی، کمک، طبیعت، سفر، سلامت، کار و احساسات. همه با تلفظ و حالت آهسته!`,
      link: { href: "/phrases", label: "باز کردن کتابچه 🗣️" },
      chips: ["📅 برنامه امروز", "از من آزمون بگیر 📝", "🧭 مسیر صفر تا صد"],
    }, ctx);
  }

  // ---- راهنمای کامل معلم + راهنمای اپ (با آمار پویا) ----
  if (/چه کاری می.?تونی|چه کارهایی|چه بلدی|^help$|راهنما|راهنمای معلم|راهنمای استفاده|راهنمای اپ|چطور از اپ|چگونه از اپ|چه چیزهایی یاد می.?دی/.test(q) && !/والدین|والد|کودک|بچه|فرزند/.test(q)) {
    const sitLines = SITUATIONS.reduce((n, s) => n + s.lines.length, 0);
    let qCount = 0;
    SEED_BOOKS.forEach((b) => b.units.forEach((u) => { qCount += u.questions.length; }));
    return withCtx({
      text: `🦉 من «استاد هوهو» هستم؛ معلم هوشمند تو! این کارها را می‌توانم بکنم:

📖 معنی، تلفظ و مثال هر واژه (${totalWords()} واژه)
📚 ${totalLessons()} درس و داستان • ${qCount} تست
🧠 گرامر: ${totalLessons()} درس کتاب + ${GRAMMAR_CARDS.length} برگهٔ تکمیلی + ${TENSES12.length} زمان با فرمول و مثال
🧩 ${PHRASAL_VERBS.length} فعل عبارتی + ${IDIOMS.length} اصطلاح • 🔀 ${STATS.confusingPairs} جفت کلمهٔ گیج‌کننده
🚫 ${MISTAKES.length} اشتباه رایج • 📕 ${IRREGULAR_VERBS.length} فعل بی‌قاعده
🧱 ${COLLOCATIONS.length} هم‌نشینی • 📍 ${PREPOSITIONS.length} حرف اضافه • 🔗 ${LINKING_WORDS.length} کلمهٔ ربط • 🧩 ${VERB_PATTERNS.length} الگوی فعل\n🏗️ ${SENTENCE_BUILDERS.length} الگوی جمله • 🧬 ${WORD_FORMS.length} پیشوند/پسوند/ریشه\n🔤 ${SPELLING_ITEMS.length} قاعدهٔ املا • 🎧 ${MINIMAL_PAIRS.length} جفت صدا • ✉️ ${WRITING_TEMPLATES.length} قالب نوشتاری • 📖 ${READING_PASSAGES.length} متن خواندنی (${STATS.readingQuestions} سؤال)
🗣️ ${ESSENTIAL_PHRASES.length + MORE_PHRASES.length + MORE2_PHRASES.length} جملهٔ کاربردی • ${sitLines} جملهٔ موقعیتی در ${SITUATIONS.length} موقعیت
✍️ ${WRITING_PROMPTS.length} موضوع نوشتن • 💡 ${ALL_TIPS.length} نکتهٔ یکتای یادگیری در ${ALL_TIP_CATS.length} دسته
🧭 مسیر صفر تا صد A1 تا C2 + چالش ۳۰ روزه
🗣️ «چطور بگم …؟»: ترجمهٔ فارسی ← انگلیسی با جست‌وجو در ${STATS.translateSentences} جملهٔ آماده
🔬 کالبدشکافی جمله: معنی کلمه‌به‌کلمه + نوع جمله + زمان حدسی
🧭 «من کجای مسیرم؟»: موقعیت دقیق تو + قدم بعدی + سه کار مشخص
🪄 «این متن را تصحیح کن: …»: ${faNum(LINT_RULES)} قاعده برای گرامر، حرف اضافه، املا و نقطه‌گذاری + نسخهٔ درست
📅 «مرور امروز»: کارت‌های سررسیده + ضعیف‌ترین مهارت + برنامهٔ ۱۰ دقیقه‌ای
🚀 «از صفر شروع کن»: نقشهٔ ۴ ایستگاهه از الفبا تا روانی + وضعیت فعلی تو
💎 ${faNum(STATS.coreWords)} واژهٔ طلایی در ۶ باند • 🎤 صحبت با تشخیص گفتار (${faNum(STATS.speakingSentences)} جمله) • 🎧 درک مطلب شنیداری • 📋 آزمون آزمایشی ${faNum(STATS.examLevels)} سطحی CEFR

📱 راهنمای سریع اپ: «از صفر شروع کن» → beginner • «مسیر صفر تا صد» → journey • «برنامه امروز» → برنامهٔ روز • «از من آزمون بگیر» → آزمون • «تدریس قدم‌به‌قدم» → درس تعاملی • «نقش‌بازی» → تمرین مکالمه • «رنگ‌آمیزی» → تصاویر تعاملی • «ویدیوی آموزشی» → کارتون‌های درسی

فقط بپرس! مثلاً: «معنی get over»، «فرق affect و effect»، «حال کامل استمراری»، «گذشتهٔ go»، «ترکیب‌های make»، «حرف اضافهٔ depend»، «فرق however و but»، «بعد از enjoy چی میاد؟»، «شرطی نوع سوم»، «پسوند -ness»، «املای because»، «فرق v و w»، «قالب ایمیل رسمی»، «متن A2 بخوان»، «برنامه ۲۰ دقیقه برای مکالمه»، «قبض آب را چطور بگم؟»، «این جمله را تحلیل کن: I have a red car.»، «من کجای مسیرم؟»، «این متن را تصحیح کن: I am agree with you.»، «مرور امروز»، «از صفر شروع کن»، «آزمون آزمایشی»، «گزارش پیشرفتم»، «چرا اشتباه کردم: I have 20 years old.»، «برنامه هفتگی ۳۰ دقیقه بساز»، «این جمله را حرفه‌ای‌تر کن: I want to talk to you.»، «یک واژه پیشرفته یادم بده»، «دفتر اشتباهاتم را مرور کن»، «مجهول‌سازی تمرین کن»، «چالش واژهٔ امروز»، «تکیهٔ education»، «عذرخواهی مؤدبانه»، «small talk»، «فرق however و but»، «مرور لایتنر»، «مکالمه آزاد»، «هجی بگیر»، «تمرین جای خالی»، «تمرین ترجمه»`,
      link: { href: "/journey", label: "مسیر کامل صفر تا صد 🧭" },
      chips: ["🧩 فعل عبارتی", "🔀 فرق کلمات", "🕰️ ۱۲ زمان", "💡 یه نکته بگو"],
    }, ctx);
  }

  if ((/\b(?:in|on|at)\b.*\b(?:in|on|at)\b/i.test(q) && /فرق|تفاوت|زمان|مکان|difference/i.test(q)) || /^in[\s,،/]+on[\s,،/]+at/i.test(q.trim())) {
    return withCtx({
      text: `📍 قاعدهٔ سریع in / on / at:

🕰️ زمان:
• in — ماه، فصل، سال، بخش بزرگِ روز (in July, in 2024, in the morning)
• on — روز، تاریخ، مناسبتِ دارای day (on Monday, on June 5, on my birthday)
• at — ساعت دقیق، شب، تعطیلات بدون day (at 7:30, at night, at Christmas)

📍 مکان:
• in — داخل فضای بسته، شهر و کشور (in the room, in Tehran)
• on — روی سطح یا خیابان (on the table, on Main Street)
• at — نقطهٔ دقیق (at the door, at the bus stop)

💡 «صبحِ دوشنبه» می‌شود on Monday morning، چون day مشخص است.`,
      speakEn: "in July, on Monday, at 7:30",
      link: { href: "/prepositions", label: "همهٔ حرف اضافه‌ها 📍" },
      chips: ["📍 حرف اضافه", "از من آزمون بگیر 📝", "🚫 اشتباه رایج"],
    }, ctx);
  }
  // ---- ساختار جمله و ترتیب کلمات ----
  const sb = findSentenceBuilder(q);
  if (sb) return sentenceDetail(sb);
  if (/ساختار جمله|ترتیب کلمات|الگوی جمله|جمله.?سازی|sentence (?:structure|pattern)|word order/i.test(q)) {
    const groups = SENTENCE_CATS.map((c) => `${c} (${SENTENCE_BUILDERS.filter((b) => b.cat === c).length})`).join(" • ");
    const picks = pickN(SENTENCE_BUILDERS, 5);
    return withCtx({
      text: `🏗️ ${SENTENCE_BUILDERS.length} الگوی جمله از A1 تا C1:\n${groups}\n\nچند نمونه:\n${picks.map((b) => `• ${b.fa}: ${b.exEn}`).join("\n")}\n\nبپرس: «شرطی نوع سوم»، «مجهول حال ساده»، «ترتیب چند صفت» یا «سؤال غیرمستقیم».`,
      link: { href: "/sentence-builders", label: "همهٔ الگوهای جمله 🏗️" },
      chips: ["مثال بده 📚", "ساده‌تر بگو ✨", "آزمونش بگیر 📝"],
    }, { kind: "topic", label: "ساختار جمله", summary: `🏗️ ${SENTENCE_BUILDERS.length} الگوی جمله از A1 تا C1`, examples: SENTENCE_BUILDERS.slice(0, 3).map((b) => `${b.exEn}\n${b.exFa}`), link: { href: "/sentence-builders", label: "همهٔ الگوهای جمله 🏗️" } });
  }

  // ---- ساخت واژه: پیشوند، پسوند، ریشه ----
  const wf = findWordForm(q);
  if (wf) return wordFormDetail(wf);
  if (/پیشوند|پسوند|ریشه.?شناسی|ساخت واژه|word formation|prefix|suffix|affix/i.test(q)) {
    const groups = WORD_FORM_KINDS.filter((k) => k !== "همه")
      .map((k) => `${k} (${WORD_FORMS.filter((w) => w.kind === k).length})`).join(" • ");
    const picks = pickN(WORD_FORMS, 6);
    return withCtx({
      text: `🧬 ${WORD_FORMS.length} پیشوند، پسوند و ریشه:\n${groups}\n\nچند نمونه:\n${picks.map((w) => `• ${w.en} = ${w.fa} (${w.base} → ${w.derived})`).join("\n")}\n\nبپرس: «معنی un-»، «پسوند -ness» یا «ریشهٔ port».`,
      link: { href: "/word-formation", label: "همهٔ پیشوندها و ریشه‌ها 🧬" },
      chips: ["مثال بده 📚", "ساده‌تر بگو ✨", "آزمونش بگیر 📝"],
    }, { kind: "topic", label: "ساخت واژه", summary: `🧬 ${WORD_FORMS.length} پیشوند، پسوند و ریشه`, examples: WORD_FORMS.slice(0, 3).map((w) => `${w.en} = ${w.fa} (${w.base} → ${w.derived})`), link: { href: "/word-formation", label: "همهٔ پیشوندها و ریشه‌ها 🧬" } });
  }

  // ---- املا و هجی ----
  const spellExplicit = /(?:^|[\s،«»])امل(?:ای|ا|ی|\s|$)|هجی|چگونه نوشته|چطوری نوشته|نوشته می.?شود|غلط املای|اشتباه املای|درست نوشتن|جمع اسم|انگلیسی.*آمریکایی|بریتانیایی.*آمریکایی|spelling|correct spelling/i.test(q);
  const wrongSpell = SPELLING_ITEMS.find((x) => x.wrong && x.wrong.length >= 6 &&
    new RegExp(`(^|[^a-z])${x.wrong.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z]|$)`, "i").test(q));
  const pluralHit = /^(?:جمع|plural)\s+[a-z]+/i.test(q.trim())
    ? SPELLING_ITEMS.find((x) => x.head === (/y\b/i.test(q) ? "y → ies" : /[xschz]\b/i.test(q) ? "plural +es" : /f\b/i.test(q) ? "f / fe → ves" : "plural +s"))
    : undefined;
  const usUk = SPELLING_ITEMS.find((x) => x.kind === "انگلیسی / آمریکایی" && (q.toLowerCase().includes(x.head.toLowerCase()) || (q.toLowerCase().includes(x.right.toLowerCase()) && q.toLowerCase().includes(x.wrong.toLowerCase()))));
  const spHit = pluralHit ?? usUk ?? (spellExplicit ? findSpelling(q) : wrongSpell);
  if (spHit) return spellingDetail(spHit);
  if (spellExplicit) {
    const picks = pickN(SPELLING_ITEMS, 6);
    return withCtx({
      text: `🔤 ${SPELLING_ITEMS.length} قاعده و واژهٔ املایی در ${SPELLING_KINDS.length} دسته (${SPELLING_KINDS.join("، ")}).\n\nچند نمونه:\n${picks.map((x) => `• ${x.right} ❌ ${x.wrong} — ${x.fa}`).join("\n")}\n\nبپرس: «املای because»، «جمع city»، «پسوند -able» یا «colour یا color».`,
      link: { href: "/spelling", label: "همهٔ قواعد املا 🔤" },
      chips: ["🔤 املا", "آزمون املا 📝", "🎧 تلفظ مشابه"],
    }, ctx);
  }

  // ---- حداقل جفت‌ها و تلفظ مقایسه‌ای ----
  const pronCtx = /تلفظ|فرق|تفاوت|چطوری.*(?:بگم|تلفظ)|چگونه.*(?:بگم|تلفظ)|جفت صدا|minimal pair|pronounce/i.test(q);
  const pairHit = pronCtx ? findMinimalPair(q) : undefined;
  if (pairHit) return pairDetail(pairHit);
  if (/حداقل جفت|جفت.?های? صدا|صداهای? مشابه|تلفظ فارسی.?زبان/i.test(q)) {
    const picks = pickN(MINIMAL_PAIRS, 4);
    return withCtx({
      text: `🎧 ${MINIMAL_PAIRS.length} جفت صدای پراشتباه برای فارسی‌زبانان:\n${picks.map((p) => `• ${p.a} / ${p.b} — ${p.title}`).join("\n")}\n\nبپرس: «فرق v و w»، «تلفظ th»، «فرق ship و sheep» یا «تلفظ p و b».`,
      link: { href: "/minimal-pairs", label: "همهٔ حداقل جفت‌ها 🎧" },
      chips: ["🎧 تلفظ مشابه", "آزمون تلفظ 📝", "🔤 املا"],
    }, ctx);
  }

  // ---- الگوهای نوشتاری ----
  const writeExplicit = /قالب|الگوی نوشت|الگوی ایمیل|چطور.*(?:ایمیل|نامه|انشا|پاراگراف|رزومه).*نویس|چگونه.*(?:ایمیل|نامه|انشا|رزومه).*نویس|نوشتن (?:ایمیل|نامه|انشا|رزومه|خلاصه)|آیلتس.*(?:انشا|task|نوشت)|انشا.*آیلتس|cover letter|writing template|\bcv\b|رزومه/i.test(q);
  const tpl = writeExplicit ? findTemplate(q) : undefined;
  if (tpl) return templateDetail(tpl);
  if (writeExplicit) {
    const picks = pickN(WRITING_TEMPLATES, 6);
    return withCtx({
      text: `✉️ ${WRITING_TEMPLATES.length} قالب آماده در ${WRITING_CATS.length} دسته (${WRITING_CATS.join("، ")}):\n${picks.map((t) => `• ${t.fa} (${t.level}) — ${t.title}`).join("\n")}\n\nبپرس: «قالب ایمیل رسمی»، «انشای آیلتس opinion»، «قالب رزومه» یا «چطور نامهٔ شکایت بنویسم؟».`,
      link: { href: "/writing-templates", label: "همهٔ الگوهای نوشتاری ✉️" },
      chips: ["✉️ الگوی نوشتاری", "آزمون نوشتار 📝", "✍️ تصحیح جمله"],
    }, ctx);
  }

  // ---- خواندن درجه‌بندی‌شده ----
  if (/متن|خواندن.*متن|درک مطلب|یک داستان.*سطح|reading passage/i.test(q)) {
    const lv = READING_LEVELS.find((l) => new RegExp(`\\b${l}\\b`, "i").test(q));
    const named = findPassage(q);
    const found = named ?? pickN(READING_PASSAGES.filter((p) => !lv || p.level === lv), 1)[0];
    if (found && (named || /بخوان|بده|درجه|سطح|درک مطلب|خواندن|reading/i.test(q))) {
      return passageDetail(found, /سؤال|آزمون|تست/.test(q));
    }
  }

  // ---- جمله‌سازی با یک واژه یا ترکیب ----
  if (/جمله.{0,4}ساز.*(?:با|برای|درباره)|با.*(?:کلمه|واژه|ترکیب|فعل).*جمله/i.test(q)) {
    const made = sentencesWith(q);
    if (made) return made;
  }

  // ---- ادامهٔ یادگیری و مرور ----
  if (/^(?:ادامه بده|درس بعدی|بعدی|مرور کن|یه درس بده)$/i.test(q)) {
    const pick = recommendLesson(opts.done ?? {}, opts.cefr);
    return withCtx({
      text: `📚 ${/مرور/.test(q) ? "مرورِ امروز" : "قدم بعدی تو"}: درس «${pick.titleFa}» از ${pick.bookFa}${pick.review ? " (مرور)" : ""}.\n\nپس از خواندن، بگو «تدریس قدم‌به‌قدم» تا با هم تمرین کنیم یا «از من آزمون بگیر 📝» تا بسنجیم.`,
      link: { href: `/learn/${pick.level * 100 + pick.pos}`, label: `رفتن به درس «${pick.titleFa}» 📖` },
      chips: ["تدریس قدم‌به‌قدم", "از من آزمون بگیر 📝", "💡 یه نکته بگو"],
    }, ctx);
  }

  // ---- مقایسهٔ دو چیز: کلمات گیج‌کننده، دو زمان، دو فعل عبارتی، دو شکل فعل ----
  const isCompare = /فرق|تفاوت|difference/i.test(q);
  const cp = findConfusingPair(q);
  if (cp) {
    return withCtx({
      text: `🔀 ${cp.a.w} یا ${cp.b.w}؟

• ${cp.a.w} = ${cp.a.fa}
  ${cp.a.exEn}
  ${cp.a.exFa}
• ${cp.b.w} = ${cp.b.fa}
  ${cp.b.exEn}
  ${cp.b.exFa}

💡 ${cp.tip}`,
      speakEn: cp.a.exEn,
      link: { href: "/confusing-words", label: "همهٔ کلمات گیج‌کننده 🔀" },
      chips: ["🔀 فرق کلمات", "از من آزمون بگیر 📝", "🚫 اشتباه رایج"],
    }, ctx);
  }
  if (isCompare) {
    const mts = findTenses(q);
    if (mts.length >= 2) {
      const rows = mts.map((t) => `${t.emoji} ${t.fa} (${t.en}):\n  فرمول: ${t.formula.pos}\n  کاربرد: ${t.use[0]}\n  کلیدواژه: ${t.keys.slice(0, 3).join(" • ")}\n  مثال: ${t.examples[0].en}`).join("\n");
      return withCtx({
        text: `⚖️ فرق این دو زمان:\n${rows}\n\n💡 ساده‌ترین راه تشخیص: به کلیدواژه‌ها و «نتیجه یا مدت» نگاه کن.`,
        speakEn: mts[0].examples[0].en,
        link: { href: "/tenses", label: "همهٔ ۱۲ زمان 🕰️" },
        chips: ["🕰️ ۱۲ زمان", "از من آزمون بگیر 📝", "یه نکته بگو 💡"],
      }, ctx);
    }
    const iv = findIrregular(q);
    if (iv) {
      const forms = [...new Set([iv.b, ...iv.p.split("/"), ...iv.pp.split("/")])];
      const low = q.toLowerCase();
      const hits = forms.filter((f) => new RegExp(`(^|[^a-z])${f}([^a-z]|$)`).test(low));
      if (hits.length >= 2) {
        return withCtx({
          text: `📕 ${iv.b} – ${iv.p} – ${iv.pp} (${iv.fa})\n\n• شکل اول (${iv.b}) برای حال ساده: I ${iv.b}…\n• شکل دوم (${iv.p}) برای گذشتهٔ ساده: I ${iv.p}…\n• شکل سوم (${iv.pp}) برای حال کامل و مجهول: I have ${iv.pp}…`,
          speakEn: `${iv.b}. ${iv.p}. ${iv.pp}.`,
          link: { href: "/irregular", label: "همهٔ افعال بی‌قاعده 📕" },
          chips: ["📕 افعال بی‌قاعده", "از من آزمون بگیر 📝", "🕰️ ۱۲ زمان"],
        }, ctx);
      }
    }
    const latinWords = (q.toLowerCase().match(/[a-z]+/g) ?? []).filter((w) => w.length > 1);
    if (latinWords.length >= 2) {
      const hasWord = (text: string, w: string) => new RegExp(`(^|[^a-z])${w}([^a-z]|$)`).test(text.toLowerCase());
      const related = MISTAKES.filter((m) => {
        const all = `${m.wrong} ${m.right} ${m.fa} ${m.tip}`;
        return latinWords.every((w) => hasWord(all, w));
      }).slice(0, 2);
      if (related.length) {
        return withCtx({
          text: `⚖️ ${related.map((m) => `❌ ${m.wrong}\n✅ ${m.right}\nچرا؟ ${m.fa}\n💡 ${m.tip}`).join("\n\n")}`,
          link: { href: "/mistakes", label: "اشتباه‌های رایج 🚫" },
          chips: ["🚫 اشتباه رایج", "🔀 فرق کلمات", "از من آزمون بگیر 📝"],
        }, ctx);
      }
    }
    const pvHits = findAllPhrasal(q);
    if (pvHits.length >= 2) {
      const rows = pvHits.slice(0, 3).map((p) => `• ${p.en} = ${p.fa}\n  ${p.exEn}\n  ${p.exFa}`).join("\n");
      return withCtx({
        text: `⚖️ فرق این فعل‌های عبارتی:\n${rows}`,
        speakEn: pvHits[0].exEn,
        link: { href: "/phrasal-verbs", label: "همهٔ فعل‌های عبارتی 🧩" },
        chips: ["🧩 فعل عبارتی", "از من آزمون بگیر 📝", "یه نکته بگو 💡"],
      }, ctx);
    }
    if (pvHits.length === 1) return phrasalDetail(pvHits[0], ctx);
  } else {
    // ---- فعل‌های عبارتی ----
    const pvExact = findPhrasalVerb(q);
    if (pvExact) return phrasalDetail(pvExact, ctx);
    if (/فعل.?های? عبارتی|افعال عبارتی|phrasal|فعل عبارتی/i.test(q)) {
      const byBase = findPhrasalByBase(q);
      if (byBase) {
        const same = PHRASAL_VERBS.filter((p) => p.base === byBase.base);
        const list = same.slice(0, 8);
        return withCtx({
          text: `🧩 فعل‌های عبارتی با «${byBase.base}» (${same.length} مورد):\n${list.map((p) => `• ${p.en} = ${p.fa} — ${p.exEn}`).join("\n")}\n\nدر کل ${STATS.phrasalVerbs} فعل عبارتی داری (شامل ${STATS.idiomsPhrasal} مورد در صفحهٔ اصطلاح‌ها).`,
          link: { href: "/phrasal-verbs", label: "همهٔ فعل‌های عبارتی 🧩" },
          chips: ["🧩 فعل عبارتی", "از من آزمون بگیر 📝", "🔀 فرق کلمات"],
        }, ctx);
      }
      const picks = pickN(PHRASAL_VERBS, 5);
      return withCtx({
        text: `🧩 ${PHRASAL_VERBS.length} فعل عبارتی پرکاربرد (به‌علاوهٔ ${STATS.idiomsPhrasal} مورد در صفحهٔ اصطلاح‌ها) — چند نمونه:\n${picks.map((p) => `• ${p.en} = ${p.fa}`).join("\n")}\n\nمثلاً بپرس: «معنی get over چیه؟» یا «فعل‌های عبارتی با take».`,
        link: { href: "/phrasal-verbs", label: "باز کردن فعل‌های عبارتی 🧩" },
        chips: ["🧩 فعل عبارتی", "از من آزمون بگیر 📝", "یه نکته بگو 💡"],
      }, ctx);
    }
    if (/معنی|یعنی|چیه|چیست|ترجمه|what does|mean/i.test(q)) {
      const idiomPv = findIdiomPhrasal(q);
      if (idiomPv) {
        return withCtx({
          text: `🧩 ${idiomPv.en} = ${idiomPv.fa}${idiomPv.literal ? `\n${idiomPv.literal}` : ""}\n\nمثال: ${idiomPv.exEn}\n${idiomPv.exFa}`,
          speakEn: idiomPv.en,
          link: { href: "/idioms", label: "اصطلاح‌ها و فعل‌های عبارتی 🧩" },
          chips: ["🧩 فعل عبارتی", "از من آزمون بگیر 📝", "یه نکته بگو 💡"],
        }, ctx);
      }
    }

    // ---- ۱۲ زمان انگلیسی ----
    if (/۱۲ زمان|12 زمان|زمان.?های? انگلیسی|چند زمان|tenses|زمان.?ها را/.test(q)) {
      const rows = TENSES12.map((t) => `${t.emoji} ${t.fa} (${t.level}) — ${t.formula.pos}`).join("\n");
      return withCtx({
        text: `🕰️ ${TENSES12.length} زمان انگلیسی با فرمول، مثال و اشتباه رایج:\n${rows}\n\nبا ۴ زمان اول ۸۰٪ مکالمهٔ روزمره را می‌زنی؛ بقیه را کم‌کم اضافه کن.`,
        link: { href: "/tenses", label: "دیدن ۱۲ زمان 🕰️" },
        chips: ["🕰️ ۱۲ زمان", "از من آزمون بگیر 📝", "📕 افعال بی‌قاعده"],
      }, ctx);
    }
    const tense = findTense(q);
    if (tense) return tenseDetail(tense, ctx);

    // ---- افعال بی‌قاعده ----
    const asksVerbForm = /(?:گذشتهٔ?|شکل (?:دوم|سوم)|قسمت (?:دوم|سوم)|صرف|past|v2|v3|بی.?قاعده|irregular)/i.test(q);
    if (asksVerbForm) {
      const v = findIrregular(q);
      if (v) return irregularDetail(v, ctx);
      if (/بی.?قاعده|irregular/i.test(q)) {
        const sample = pickN(IRREGULAR_VERBS, 4).map((x) => `• ${x.b} – ${x.p} – ${x.pp} (${x.fa})`).join("\n");
        return withCtx({
          text: `📕 ${IRREGULAR_VERBS.length} فعل بی‌قاعده در ۴ الگو: AAA (هر سه یکی)، ABB (دوم و سوم یکی)، ABC (هر سه متفاوت) و ABA (اول و سوم یکی).\n${sample}\n\nبپرس: «گذشتهٔ go چیه؟» یا «شکل سوم eat».`,
          link: { href: "/irregular", label: "همهٔ افعال بی‌قاعده 📕" },
          chips: ["📕 افعال بی‌قاعده", "از من آزمون بگیر 📝", "🕰️ ۱۲ زمان"],
        }, ctx);
      }
    }
  }

  // ---- هم‌نشینی‌ها (collocations) ----
  const colHit = findCollocation(q);
  if (colHit) return collocationDetail(colHit, ctx);
  if (/هم.?نشین|ترکیب.?های?|ترکیب (?:کلمه|واژه)|collocation|کالوکیشن/i.test(q)) {
    const byVerb = findCollocationByVerb(q);
    if (byVerb) {
      const same = COLLOCATIONS.filter((c) => c.verb === byVerb.verb);
      const g = COLLOCATION_GROUPS.find((x) => x.verb === byVerb.verb);
      return withCtx({
        text: `🧱 هم‌نشینی‌های «${byVerb.verb}» (${same.length} مورد)${g ? ` — ${g.fa}` : ""}:\n${same.slice(0, 8).map((c) => `• ${c.en} = ${c.fa} — ${c.exEn}`).join("\n")}${same.length > 8 ? "\n… و بقیه در صفحهٔ کامل" : ""}\n\n💡 ${g?.tip ?? ""}`,
        link: { href: "/collocations", label: "همهٔ هم‌نشینی‌ها 🧱" },
        chips: ["🧱 هم‌نشینی", "از من آزمون بگیر 📝", "📍 حرف اضافه"],
      }, ctx);
    }
    const picks = pickN(COLLOCATIONS, 6);
    return withCtx({
      text: `🧱 ${COLLOCATIONS.length} هم‌نشینی پرکاربرد در ${COLLOCATION_GROUPS.length} فعل (make, do, take, have, get…) — چند نمونه:\n${picks.map((c) => `• ${c.en} = ${c.fa}`).join("\n")}\n\nبپرس: «ترکیب‌های make» یا «معنی make a mistake».`,
      link: { href: "/collocations", label: "باز کردن هم‌نشینی‌ها 🧱" },
      chips: ["🧱 هم‌نشینی", "از من آزمون بگیر 📝", "📍 حرف اضافه"],
    }, ctx);
  }

  // ---- حرف اضافه‌ها ----
  if (/\b(?:since|for)\b.*\b(?:for|since)\b/i.test(q) && /فرق|تفاوت|difference/i.test(q)) {
    return withCtx({
      text: `📍 فرق since و for:
• since = «ازِ فلان وقت» (نقطهٔ شروع): since 2020, since Monday, since I was a child
• for = «به مدتِ…» (طول مدت): for three years, for two hours, for a long time

✅ I have lived here for five years. / I have lived here since 2021.
❌ I have lived here since five years.

💡 امتحان سریع: اگر بتوانی بگویی «چقدر طول کشید؟» → for؛ اگر «از کی؟» → since.`,
      speakEn: "for five years, since 2021",
      link: { href: "/prepositions", label: "همهٔ حرف اضافه‌ها 📍" },
      chips: ["📍 حرف اضافه", "از من آزمون بگیر 📝", "🕰️ ۱۲ زمان"],
    }, ctx);
  }
  const prepHit = findPreposition(q);
  if (prepHit) return prepDetail(prepHit, ctx);
  if (/حرف اضافه|حروف اضافه|preposition|(?:فرق|تفاوت).*\b(?:in|on|at|since|for|by|until|during|while|ago)\b|\bin\b.*\bon\b.*\bat\b/i.test(q)) {
    const cat = /زمان|time/i.test(q) ? "زمان" : /مکان|place/i.test(q) ? "مکان" : null;
    const asked = ["in", "on", "at", "since", "for", "by", "until", "during", "while", "ago"].filter((w) => new RegExp(`(^|[^a-z])${w}([^a-z]|$)`, "i").test(q.toLowerCase()));
    let pool = PREPOSITIONS;
    if (asked.length) {
      const narrowed = PREPOSITIONS.filter((p) => asked.some((w) => p.head.toLowerCase().startsWith(`${w} `) || p.head.toLowerCase() === w));
      if (narrowed.length) pool = narrowed;
    } else if (cat) pool = PREPOSITIONS.filter((p) => p.cat === cat);
    const picks = pickN(pool, 6);
    return withCtx({
      text: `📍 ${PREPOSITIONS.length} حرف اضافه در ${PREP_CATS.length} دسته (${PREP_CATS.join("، ")}).\n\nچند نمونه:\n${picks.map((p) => `• ${p.head} = ${p.fa} — ${p.exEn}`).join("\n")}\n\nبپرس: «حرف اضافهٔ depend» یا «good at» یا «in on at».`,
      link: { href: "/prepositions", label: "همهٔ حرف اضافه‌ها 📍" },
      chips: ["📍 حرف اضافه", "از من آزمون بگیر 📝", "🧱 هم‌نشینی"],
    }, ctx);
  }

  // ---- الگوی فعل (ing یا to) ----
  const persianQ = /[\u0600-\u06FF]/.test(q);
  const patternCtx = /بعد از|الگوی فعل|gerund|مصدر|to do|doing|ing\b|پس از/i.test(q);
  const vpHit = patternCtx ? findVerbPattern(q) : undefined;
  if (vpHit) return verbPatternDetail(vpHit, ctx);
  if (/الگوی فعل|verb pattern|gerund|افعال (?:با|بعد از) ing|فعل.?هایی که.*ing/i.test(q)) {
    const groups = PATTERN_KINDS.map((k) => `${k.emoji} ${k.label} (${VERB_PATTERNS.filter((v) => v.kind === k.kind).length}): ${k.desc}`).join("\n");
    const picks = pickN(VERB_PATTERNS, 5);
    return withCtx({
      text: `🧩 ${VERB_PATTERNS.length} الگوی فعل:\n${groups}\n\nچند نمونه:\n${picks.map((v) => `• ${v.verb} — ${v.form} (${v.fa})`).join("\n")}\n\nبپرس: «بعد از enjoy چی میاد؟» یا «فرق stop doing و stop to do».`,
      link: { href: "/verb-patterns", label: "همهٔ الگوهای فعل 🧩" },
      chips: ["🧩 الگوی فعل", "از من آزمون بگیر 📝", "🔗 کلمهٔ ربط"],
    }, ctx);
  }

  // ---- کلمه‌های ربط ----
  const lwHits = patternCtx ? [] : findLinkingWords(q);
  if (lwHits.length >= 2) {
    const rows = lwHits.slice(0, 3).map((l) => `• ${l.word} = ${l.fa} (${l.register})\n  ${l.exEn}\n  ${l.exFa}${l.tip ? `\n  💡 ${l.tip}` : ""}`).join("\n");
    return withCtx({
      text: `🔗 فرق این کلمه‌های ربط:\n${rows}`,
      speakEn: lwHits[0].exEn,
      link: { href: "/linking-words", label: "همهٔ کلمه‌های ربط 🔗" },
      chips: ["🔗 کلمهٔ ربط", "از من آزمون بگیر 📝", "✍️ تصحیح جمله"],
    }, ctx);
  }
  if (lwHits.length === 1) return linkingDetail(lwHits[0], ctx);
  if (/کلمه.?های? ربط|کلمات ربط|linking|connector|پیوند دهنده|حرف ربط|کلمهٔ ربط/i.test(q)) {
    const picks = pickN(LINKING_WORDS, 6);
    return withCtx({
      text: `🔗 ${LINKING_WORDS.length} کلمهٔ ربط در ${LINK_CATS.length} دسته (${LINK_CATS.join("، ")}).\n\nچند نمونه:\n${picks.map((l) => `• ${l.word} = ${l.fa} — ${l.exEn}`).join("\n")}\n\nبپرس: «فرق however و but» یا «معنی although».`,
      link: { href: "/linking-words", label: "باز کردن کلمه‌های ربط 🔗" },
      chips: ["🔗 کلمهٔ ربط", "از من آزمون بگیر 📝", "✍️ تصحیح جمله"],
    }, ctx);
  }

  // ---- اشتباه‌های رایج ----
  if (/اشتباه|غلط/.test(q) && /رایج|ایرانی|شایع|متداول|ما/.test(q)) {
    const picks = pickN(MISTAKES, 3);
    return withCtx({
      text: `🚫 ${MISTAKES.length} اشتباه رایج فارسی‌زبان‌ها — سه نمونه:
${picks.map((m) => `❌ ${m.wrong}\n✅ ${m.right}\nچرا؟ ${m.fa}`).join("\n\n")}`,
      link: { href: "/mistakes", label: `همهٔ ${MISTAKES.length} اشتباه 🚫` },
      chips: ["🚫 اشتباه رایج", "از من آزمون بگیر 📝", "🔀 فرق کلمات"],
    }, ctx);
  }

  // ---- نقش‌بازی / تمرین مکالمه ----
  if (/نقش.?بازی|role.?play|مکالمه کن|با من مکالمه|تمرین مکالمه|مکالمهٔ? واقعی/i.test(q)) {
    const s = pickN(SITUATIONS, 1)[0];
    if (s) {
      const lines = s.lines.slice(0, 4).map((l) => `• ${l.en}\n  ${l.fa}`).join("\n");
      return withCtx({
        text: `🎭 نقش‌بازی — موقعیت «${s.titleFa}»\nفرض کن من طرف مقابل هستم و تو باید انگلیسی جواب بدهی. با یکی از این جمله‌ها شروع کن:\n${lines}\n\nجمله‌ات را انگلیسی بنویس تا تصحیح کنم ✍️`,
        speakEn: s.lines[0]?.en,
        link: { href: `/situations#${s.id}`, label: `همهٔ جمله‌های «${s.titleFa}» 🗣️` },
        chips: ["🎭 نقش‌بازی", "✍️ تصحیح جمله", "🗣️ جمله‌های کاربردی"],
      }, ctx);
    }
  }

  // ---- کارنامهٔ شخصی ----
  if (/وضعیت من|کارنامه|چقدر یاد گرفتم|پیشرفتم چطور|خلاصهٔ پیشرفت/.test(q)) {
    const done = opts.stats?.done ?? 0;
    const streak = opts.stats?.streak ?? 0;
    const who = opts.name && opts.name !== "زبان‌آموز" ? opts.name : "دوست من";
    const pct = STATS.lessons ? Math.round((done / STATS.lessons) * 100) : 0;
    return withCtx({
      text: `📊 کارنامهٔ ${who}:
✅ درس‌های تمام‌شده: ${done} از ${STATS.lessons} (${pct}٪)
🔥 استریک: ${streak} روز
🎯 سطح: ${opts.cefr || "هنوز تعیین سطح نکرده‌ای"}
💡 پیشنهاد بعدی: ${done < STATS.lessons ? "یک درس تازه را با «تدریس قدم‌به‌قدم» شروع کن." : "وقتش است یک آزمون جامع بدهی و مرور کنی."}`,
      link: { href: "/progress", label: "داشبورد پیشرفت 📊" },
      chips: ["📅 برنامه امروز", "از من آزمون بگیر 📝", "🧭 مسیر صفر تا صد"],
    }, ctx);
  }

  // ---- نکتهٔ سطح‌دار (A1 تا C2 و فونیکس) ----
  if (/نکته/.test(q) && /(?:A1|A2|B1|B2|C1|C2|فونیکس|املا|سطح)/i.test(q) && !/آزمون|تلفظ/.test(q)) {
    const lv = (q.match(/\b(A1|A2|B1|B2|C1|C2)\b/i)?.[1] ?? "").toUpperCase();
    const cat = lv === "A1" ? TIP_A1 : lv === "A2" ? TIP_A2 : lv === "B1" ? TIP_B1 : lv === "B2" ? TIP_B2
      : lv === "C1" || lv === "C2" ? TIP_C1C2 : TIP_PHONICS;
    const pool = TIPS_LEVELS.filter((t) => t.cat === cat);
    if (pool.length) {
      const t = pool[Math.floor(Math.random() * pool.length)];
      return withCtx({
        text: `${t.e} ${t.t}\n${t.d}\n\n📂 دسته: ${t.cat} • ${pool.length} نکته در این سطح`,
        link: { href: "/tips", label: `همهٔ ${ALL_TIPS.length} نکته 💡` },
        chips: ["یه نکته دیگه 💡", "🧭 من کجای مسیرم؟", "📅 برنامه امروز"],
      }, ctx);
    }
  }

  // ---- نکتهٔ یکتای روز (نکتهٔ تلفظ را به tutor.ts واگذار می‌کنیم) ----
  if (/نکته/.test(q) && !/تلفظ|امروز.*تلفظ|تلفظ امروز/.test(q) && !/نکته.*آزمون|نکته.*گرامر/.test(q)) {
    const t = randomTipAll();
    return withCtx({
      text: `${t.e} ${t.t}\n${t.d}\n\n📂 دسته: ${t.cat} • ${ALL_TIPS.length} نکتهٔ یکتا در ${ALL_TIP_CATS.length} دسته`,
      link: { href: "/tips", label: `همهٔ ${ALL_TIPS.length} نکته 💡` },
      chips: ["یه نکته دیگه 💡", "🧭 مسیر صفر تا صد", "یه کلمه یادم بده 🎲"],
    }, ctx);
  }

  // ---- مسیر صفر تا صد / CEFR ----
  if (/صفر تا صد|A1|A2|B1|B2|C1|C2|CEFR|چند ساعت|چقدر وقت|چند سال طول|چند ماه طول|مسیر کامل|نقشهٔ کامل|مرحله‌های یادگیری/.test(q)) {
    const rows = JOURNEY_STAGES.map((s) => `${s.emoji} ${s.cefr} (${s.titleFa}): ${s.hours} • ${s.words}`).join("\n");
    return withCtx({
      text: `🧭 مسیر کامل صفر تا صد انگلیسی — ۶ ایستگاه:
${rows}

هر ایستگاه شامل هدف‌ها، گرامر کلیدی، جمله‌های نمونه و برنامهٔ روزانه است؛ پیشرفتت هم خودکار از درس‌ها حساب می‌شود.
📅 برنامهٔ ۳۰ روزهٔ شروع هم در همان صفحه هست!`,
      link: { href: "/journey", label: "دیدن مسیر کامل A1 تا C2 🧭" },
      chips: ["📅 چالش ۳۰ روزه", "📅 برنامه امروز", "🎯 تعیین سطح"],
    }, ctx);
  }

  // ---- چالش ۳۰ روزه ----
  if (/۳۰ روز|30 روز|سی روز|چالش ماه|برنامهٔ ماه|برنامه ماه|برنامهٔ ۳۰/.test(q)) {
    const first = THIRTY_DAYS.slice(0, 3).map((d) => `• روز ${d.day}: ${d.title} — ${d.task}`).join("\n");
    return withCtx({
      text: `📅 چالش ۳۰ روزهٔ شروع (روزی ۱۵ دقیقه): چهار هفته، ۳۰ قدم کوچک از الفبا تا اولین مکالمهٔ کامل.
${first}
… و ۲۷ روز دیگر در صفحهٔ مسیر با تیک ذخیره‌شدنی!`,
      link: { href: "/journey", label: "شروع چالش ۳۰ روزه 📅" },
      chips: ["🧭 مسیر صفر تا صد", "📅 برنامه امروز", "یه کلمه یادم بده 🎲"],
    }, ctx);
  }

  // ---- پلن شخصی یادگیری (زمان + هدف) ----
  if (/(?:برنامه|پلن).*(?:دقیقه|ساعت|آیلتس|ایلتس|تافل|مکالمه|کاری|صفر|مبتدی|کودک|شخصی|هدف)|^(?:پلن|برنامه شخصی)/i.test(q)) {
    return personalPlan(q, ctx);
  }

  // ---- برگه‌های گرامری تکمیلی ----
  const card = findGrammarCard(q);
  if (card) {
    const ex = card.examples.map((e) => `• ${e.en}\n  ${e.fa}`).join("\n");
    return withCtx({
      text: `🧠 ${card.titleFa} (${card.titleEn}) — سطح ${card.level}
فرمول: ${card.formula}
${card.explain}

مثال‌ها:
${ex}

⚠️ اشتباه رایج: ${card.mistake}`,
      speakEn: card.examples[0]?.en,
      link: { href: "/grammar", label: "همهٔ گرامرها 🧠" },
      chips: ["از من آزمون بگیر 📝", "🧠 فهرست گرامر", "📖 تدریس قدم‌به‌قدم"],
    }, ctx);
  }

  // ---- آزمون‌های بین‌المللی ----
  if (/آیلتس|ایلتس|ielts|تافل|toefl|آزمون بین‌المللی|آزمون زبان|آزمون رسمی/.test(q)) {
    return withCtx({
      text: `🎓 برای آیلتس و تافل سه چیز از همه مهم‌تر است:
۱) 🎯 اول تعیین سطح بده و نمرهٔ هدف را مشخص کن
۲) 📅 برنامهٔ ۸ هفته‌ای: ۴ هفتهٔ یادگیری، ۲ هفتهٔ تمرین، ۲ هفتهٔ آزمون آزمایشی
۳) 🔁 هر دو هفته یک آزمون کامل با تایمر + مرور غلط‌ها

آیلتس چهار مهارت دارد (Listening، Reading، Writing، Speaking)؛ برای هر مهارت روزی ۲۰ دقیقه تمرین جدا بگذار.`,
      link: { href: "/journey", label: "دیدن مسیر A1 تا C2 🧭" },
      chips: ["🎯 تعیین سطح", "💡 نکتهٔ آزمون", "📖 تدریس قدم‌به‌قدم"],
    }, ctx);
  }

  // ---- انگلیسی کاری ----
  if (/ایمیل|مصاحبه شغلی|رزومه|انگلیسی کاری|جلسهٔ کاری|جلسه کاری|بیزینس|business|کار اداری|مکاتبه/.test(q)) {
    return withCtx({
      text: `💼 انگلیسی کاری در سه قدم:
📧 ایمیل: موضوع مشخص + یک پاراگراف کوتاه + Best regards
🎤 مصاحبه: Tell me about yourself / Why this job? / Your strengths را از قبل تمرین کن
🤝 جلسه: Let's start. / What do you think? / I agree. / Could you clarify that?

عبارت‌های مؤدبانه مثل Could you please…? و Would it be possible to…? درخواستت را حرفه‌ای می‌کنند.`,
      link: { href: "/situations", label: "جمله‌های موقعیتی 🗣️" },
      chips: ["🗣️ جمله‌های کاربردی", "💡 نکتهٔ کاری", "از من آزمون بگیر 📝"],
    }, ctx);
  }

  // ---- لهجه آمریکایی / بریتانیایی ----
  if (/لهجه|آمریکایی|بریتانیایی|american|british/.test(q)) {
    return withCtx({
      text: `🌍 لهجهٔ آمریکایی یا بریتانیایی؟ هر دو درست‌اند و مهم این است که یکی را انتخاب کنی و ثابت بمانی.
• 🇺🇸 آمریکایی: r در پایان کلمه تلفظ می‌شود (water → واتر)
• 🇬🇧 بریتانیایی: r پایانی تلفظ نمی‌شود (water → واتا)
• چند واژه فرق دارد: color/colour، subway/underground، apartment/flat
در آزمون‌هایی مثل آیلتس هر دو پذیرفته می‌شوند؛ فقط یکدست حرف بزن.`,
      link: { href: "/pronunciation", label: "تمرین تلفظ 🔊" },
      chips: ["🔤 تلفظ کامل", "🎵 یه شعر بخون", "💡 یه نکته بگو"],
    }, ctx);
  }

  // ---- تعیین سطح ----
  if (/تعیین سطح|آزمون سطح|سطح‌بندی|سطح بندی/.test(q)) {
    return withCtx({
      text: `🎯 تعیین سطح فقط ۳ دقیقه است: ۱۵ سوال تطبیقی می‌دهی و سطح CEFR (از A1 تا B1+) و کتاب مناسب خودت را می‌بینی. بعد از آن مسیر صفر تا صد دقیقاً از ایستگاه خودت شروع می‌شود.`,
      link: { href: "/placement", label: "شروع تعیین سطح 🎯" },
      chips: ["🧭 مسیر صفر تا صد", "📅 برنامه امروز", "از من آزمون بگیر 📝"],
    }, ctx);
  }

  // ---- کدام کتاب را بخوانم ----
  if (/چه کتابی|کدوم کتاب|کتاب چی بخونم|از کدوم کتاب|کتاب مناسب/.test(q)) {
    const pick = recommendLesson(opts.done ?? {}, opts.cefr);
    return withCtx({
      text: `📚 برای تو کتاب «${pick.bookFa}» و درس «${pick.titleFa}» را پیشنهاد می‌کنم${pick.review ? " (همهٔ درس‌ها را تمام کرده‌ای؛ این برای مرور است 💪)" : ""}.
اگر تازه شروع کرده‌ای، اول تعیین سطح بده تا کتاب دقیق را انتخاب کنی.`,
      link: { href: `/learn/${pick.level * 100 + pick.pos}`, label: `شروع «${pick.titleFa}» 🚀` },
      chips: ["🎯 تعیین سطح", "🧭 مسیر صفر تا صد", "📅 برنامه امروز"],
    }, ctx);
  }

  // ---- ترجمهٔ کلمه‌به‌کلمهٔ جمله ----
  if (/معنی|ترجمه|یعنی/.test(q)) {
    const latinPart = q.replace(/[\u0600-\u06FF]/g, " ").trim();
    const words = latinPart.match(/[A-Za-z][A-Za-z'’-]*/g) ?? [];
    if (words.length >= 2) {
      const g = glossSentence(latinPart);
      if (g.known > 0) {
        return withCtx({
          text: `🌐 ترجمهٔ کلمه‌به‌کلمهٔ «${latinPart}»:
${g.lines.join("\n")}

${g.known === g.total ? "همهٔ کلمه‌ها را می‌شناسم! حالا جمله را بلند بگو و معنی‌اش را کنار هم بساز. 🧩" : `از ${g.total} کلمه، ${g.known} کلمه را در واژه‌نامه دارم؛ کلمه‌های ❓ را در دیکشنری جست‌وجو کن.`}`,
          speakEn: latinPart,
          link: { href: "/dictionary", label: "دیکشنری تصویری 📖" },
          chips: ["🗣️ جمله‌های کاربردی", "از من آزمون بگیر 📝", "یه کلمه یادم بده 🎲"],
        }, ctx);
      }
    }
  }

  // ---- سوال پرسیدن (نسخهٔ اصلاح‌شده با «کجا») ----
  if (/سوال پرسیدن|چطور سوال|سوال بپرسم|کلمات پرسشی/.test(q)) {
    return withCtx({
      text: `❓ سوال پرسیدن مهم‌ترین مهارت مکالمه است:
• Who is he? (او کیست؟)
• What is this? (این چیست؟)
• Where do you live? (کجا زندگی می‌کنی؟)
• When do you wake up? (کی بیدار می‌شوی؟)
• Why are you sad? (چرا ناراحتی؟)
• How are you? (چطوری؟)

الگو: کلمهٔ پرسشی + فعل کمکی + فاعل + فعل اصلی؟`,
      link: { href: "/wh-questions", label: "کلمات پرسشی ❓" },
      chips: ["🗣️ جمله‌های کاربردی", "💬 مکالمه کوتاه", "از من آزمون بگیر 📝"],
    }, ctx);
  }

  // ---- راهبردهای یادگیری (پنج دستهٔ تازهٔ نکته‌ها) ----
  const strat = pickStrategyIntent(q);
  if (strat) {
    const list = STRATEGY_POOLS[strat];
    const t = list[Math.floor(Math.random() * list.length)] ?? list[0];
    const label = STRATEGY_LABELS[strat];
    return withCtx({
      text: `${t.e} ${t.t}\n${t.d}\n\n📂 دسته: ${label} • ${list.length} راهبرد در این دسته • در کل ${TIPS_STRATEGIES.length} راهبرد تازه`,
      link: { href: "/strategies", label: `همهٔ راهبردهای یادگیری ${list.length} نکته ${t.e}` },
      chips: ["یه راهبرد دیگه 🎯", "راهبرد شنیداری 🎧", "راهبرد گفتاری 🗣️", "از من آزمون بگیر 📝"],
    }, ctx);
  }

  // ---- عدد، ساعت و تاریخ ----
  if (/(?:ساعت|عدد|اعداد|تاریخ|تلفن|شماره|سال|درصد|ترتیبی|املا کردن عدد|عدد به انگلیسی|ساعت چند).{0,25}(?:چطور|چگونه|بگم|بخوانم|بنویسم|انگلیسی|بگویی|می.?شه)|(?:چطور|چگونه).{0,15}(?:ساعت|عدد|تاریخ|سال|شماره).{0,12}(?:بگم|بخوانم|بنویسم)|how to (?:say|read) (?:the )?(?:time|date|number)/.test(q)) {
    const nt = numberTimeAnswer(q);
    if (nt) return withCtx(nt, ctx);
  }

  // ---- تلفظ یک کلمهٔ خاص ----
  if (/(?:تلفظ|چطور تلفظ|نحوهٔ تلفظ|نحوه تلفظ|چگونه تلفظ|phonetic|phonetics|فونتیک)/.test(q)) {
    const w = q.replace(/[\u0600-\u06FF]/g, " ").match(/[A-Za-z][A-Za-z'’-]{1,}/);
    if (w) {
      const hit = lookupWord(w[0]);
      if (hit) {
        return withCtx({
          text: `🔊 تلفظ «${hit.en}»: ${hit.ph || "(بدون فونتیک)"}
معنی: ${hit.fa}${hit.emoji ? " " + hit.emoji : ""}
مثال: ${hit.exEn}
${hit.exFa}

🎧 دکمهٔ پخش را بزن و سه بار تکرار کن؛ بار اول آهسته، بار دوم معمولی، بار سوم سریع.`,
          speakEn: hit.en,
          link: { href: wLink(hit).href, label: wLink(hit).label },
          chips: ["🔤 تلفظ کامل", "🎵 یه شعر بخون", "از من آزمون بگیر 📝"],
        }, ctx);
      }
      const pb = pronAnswer(w[0]);
      if (pb) {
        return withCtx({
          text: `🔊 تلفظ «${pb.en}»: ${pb.ph}
معنی: ${pb.fa}

🎧 سه بار تکرار کن: آهسته، معمولی، سریع. بعد در یک جملهٔ واقعی به کارش ببر.`,
          speakEn: pb.en,
          link: { href: "/pronunciation", label: "تمرین تلفظ 🔊" },
          chips: ["🔤 تلفظ کامل", "🎯 جفت‌های کمینه", "از من آزمون بگیر 📝"],
        }, ctx);
      }
      return withCtx({
        text: `🔊 کلمهٔ «${w[0]}» را در واژه‌نامهٔ درس‌ها پیدا نکردم. اسمش را در دیکشنری تصویری جست‌وجو کن یا در صفحهٔ تلفظ، جفت‌های کمینه را تمرین کن تا صداها را دقیق‌تر بشنوی.`,
        speakEn: w[0],
        link: { href: "/pronunciation", label: "تمرین تلفظ 🔊" },
        chips: ["🔤 تلفظ کامل", "🎯 جفت‌های کمینه", "از من آزمون بگیر 📝"],
      }, ctx);
    }
  }

  // ---- جست‌وجوی موضوع گرامر با نام انگلیسی ----
  if (/(?:گرامر|دستور زبان|قاعدهٔ|قاعده|ساختار)\s+[A-Za-z][A-Za-z' -]{1,}|[A-Za-z][A-Za-z' ]{2,}\s+(?:grammar|tense|rule)/i.test(q)) {
    const g = grammarByName(q);
    if (g) return withCtx(g, ctx);
  }

  // ---- پیشنهاد تمرین بر اساس سطح ----
  if (/(?:تمرین|پیشنهاد|چی کار کنم|چیکار کنم|از کجا شروع|چی بخونم|چی گوش بدم).{0,20}(?:سطح|برای من|مناسب|خودم)|(?:سطح من|سطحم|بر اساس سطح|متناسب با سطح)/.test(q)) {
    return withCtx(suggestByLevel(opts), ctx);
  }

  // ---- هم‌آواها: کلمه‌هایی که یک‌شکل خوانده می‌شوند ----
  if (/هم.?آوا|هم ?صد|هم.?خوان|یکسان خوانده|تلفظ یکسان|homophone|کلمات هم صدا/.test(q)) {
    const h = homophoneAnswer(q);
    if (h) return withCtx(h, ctx);
  }

  // ---- صرف فعل: گذشته و قسمت سوم ----
  if (/(?:صرف|سه شکل|گذشتهٔ|گذشته|قسمت سوم|بی.?قاعده).{0,25}[a-z]|(?:گذشته|قسمت سوم|صرف)\s+(?:فعل\s+)?[a-z]/i.test(q)) {
    const c = conjugateAnswer(q);
    if (c) return withCtx(c, ctx);
  }

  return withCtx({ text: "", chips: [], noMatch: true }, ctx);
}

// ── راهبردهای یادگیری: تشخیص قصد کاربر و استخر نکته‌ها ────────────────────
type StrategyKey = "listen" | "speak" | "exam" | "vocab" | "grammar";

const STRATEGY_LABELS: Record<StrategyKey, string> = {
  listen: TIP_LISTEN,
  speak: TIP_SPEAK,
  exam: TIP_EXAM,
  vocab: TIP_VOCAB,
  grammar: TIP_GRAMMAR,
};

const STRATEGY_POOLS: Record<StrategyKey, StudyTip[]> = {
  listen: TIPS_STRATEGIES.filter((t) => t.cat === TIP_LISTEN),
  speak: TIPS_STRATEGIES.filter((t) => t.cat === TIP_SPEAK),
  exam: TIPS_STRATEGIES.filter((t) => t.cat === TIP_EXAM),
  vocab: TIPS_STRATEGIES.filter((t) => t.cat === TIP_VOCAB),
  grammar: TIPS_STRATEGIES.filter((t) => t.cat === TIP_GRAMMAR),
};

/** آیا کاربر دربارهٔ یک راهبرد یادگیری مشخص می‌پرسد؟ */
function pickStrategyIntent(q: string): StrategyKey | null {
  if (/راهبرد.{0,12}(?:شنید|گوش|listening)|چطور (?:بهتر )?(?:گوش|بشنو)|تمرین شنیداری چطور|گوش دادن بهتر|مهارت شنیداری/.test(q)) return "listen";
  if (/راهبرد.{0,12}(?:گفتار|صحبت|مکالمه|speaking)|چطور (?:بهتر )?(?:حرف بزنم|صحبت کنم|مکالمه کنم)|روان(?:ی|انه|ا)? (?:در صحبت|حرف زدن|صحبت|مکالمه|حرف بزنم)|(?:بهتر|روان(?:تر)?) صحبت کنم|تمرین گفتاری چطور|چطور (?:بهتر )?صحبت/.test(q)) return "speak";
  if (/راهبرد.{0,12}(?:آزمون|تست|امتحان|exam)|چطور (?:برای )?(?:آزمون|امتحان|تست) (?:آماده|بخونم)|آماده شدن برای آزمون|تکنیک آزمون|مهارت آزمون/.test(q)) return "exam";
  if (/راهبرد.{0,12}(?:واژگان|واژه|کلمه|لغت|vocab)|(?:کلمه|واژه|لغت)(?:ها|هاي|های|ی)?.{0,20}(?:چطور|چگونه).{0,12}(?:حفظ|یاد|به ?خاطر)|حفظ (?:واژگان|کلمه|واژه|لغت)|واژه.?سازی ذهنی|(?:یادگیری|حفظ) (?:کلمه|واژه)/.test(q)) return "vocab";
  if (/راهبرد.{0,12}(?:گرامر|دستور|grammar)|منطق گرامر|چطور گرامر بخونم|گرامر را چطور (?:بفهمم|یاد بگیرم)|فهم گرامر/.test(q)) return "grammar";
  if (/راهبرد(?:های)? (?:یادگیری|مطالعه)|روش (?:یادگیری|مطالعه) بهتر|چطور بهتر یاد بگیرم|بهترین روش یادگیری/.test(q)) return "listen";
  return null;
}

// ── «چطور بگم…»: نیاز روزمرهٔ فارسی → چند جملهٔ آماده ─────────────────────
const DAILY_KEYWORDS: [RegExp, string][] = [
  [/آب می.?خوام|آب میخوام|نوشیدنی|یک آب/, "I'd like a glass of water, please. / Can I have some water?"],
  [/ببخشید|معذرت|شرمنده|عذر/, "Excuse me. / I'm sorry. / Sorry about that."],
  [/تشکر|ممنون|مرسی|سپاس/, "Thank you so much. / Thanks a lot. / I really appreciate it."],
  [/سلام|درود|وقت بخیر/, "Hello! / Hi! / Good morning!"],
  [/خداحافظ|بای|خداحافظی/, "Goodbye. / See you later. / Take care!"],
  [/حال شما|چطوری|چطورید|خوبی/, "How are you? / How's it going? / How have you been?"],
  [/اسمت چیه|اسم شما|نام شما/, "What's your name? / May I ask your name?"],
  [/اسم من|من .* هستم/, "My name is … / I'm …"],
  [/حساب|صورتحساب|صورت حساب/, "Could we have the bill, please? / Could we have the check?"],
  [/قیمت|چقدره|چند|هزینه/, "How much is this? / How much does it cost?"],
  [/کارت|پرداخت|پول/, "Can I pay by card? / Do you take cards? / I'll pay in cash."],
  [/تخفیف|ارزون‌تر|ارزان‌تر/, "Is there any discount? / Could you do a better price?"],
  [/آدرس|کجاست|مسیر/, "Excuse me, how do I get to …? / Where is …?"],
  [/تاکسی|ماشین/, "Could you call a taxi for me? / Is this taxi free?"],
  [/فرودگاه|پرواز|بلیط/, "Where is the check-in desk? / I'd like a ticket to …"],
  [/هتل|رزرو|اتاق/, "I'd like to book a room. / Is breakfast included?"],
  [/دکتر|بیمارستان|دارو|داروخانه|درد/, "I have a headache. / I need a doctor. / Where's the nearest pharmacy?"],
  [/دیر|عذرخواهی برای دیر/, "Sorry I'm late. / I got stuck in traffic."],
  [/قرار|ملاقات|دیدار/, "Are you free on …? / Let's meet at … / Does that work for you?"],
  [/تلفن|زنگ|تماس/, "Hello, this is … speaking. / Could I speak to …?"],
  [/پیام|پیامک|ایمیل/, "Could you send me an email? / I'll text you."],
  [/خوشحال|پیشنهاد|می‌خوام بگم/, "I'd like to suggest… / What do you think about…?"],
  [/نمی‌فهمم|نفهمیدم|متوجه نشدم/, "Sorry, I didn't catch that. / Could you say that again?"],
  [/آروم‌تر|کندتر|تکرار/, "Could you speak more slowly? / Could you repeat that, please?"],
  [/شروع|آشنا/, "Nice to meet you. / It's a pleasure to meet you."],
  [/سن|چند سال/, "I'm … years old. / How old are you?"],
  [/شغل|کارت چیه|چه کاره/, "I'm a teacher. / I work as an engineer."],
  [/خانواده|پدر|مادر|برادر|خواهر/, "This is my family. / I have one brother and two sisters."],
  [/غذا|سفارش|رستوران|منو/, "I'd like to order… / Could we have the menu, please?"],
  [/قهوه|چای/, "I'd like a coffee, please. / Can I have a tea with milk?"],
  [/کمک|یاری/, "Could you help me, please? / I need some help."],
  [/پیدا|گم/, "I'm lost. / Could you show me the way?"],
  [/ببخشید دیر|معطل/, "Sorry to keep you waiting. / I won't be long."],
  [/خداحافظی|بدرود/, "Goodbye. / Have a nice day!"],
  [/اجازه/, "Excuse me, may I…? / Would you mind if I…?"],
  [/موافق|نظر|عقیده/, "I think… / In my opinion… / I'm not sure about that."],
  [/نه|رد|نمی‌خوام/, "Not right now, thanks. / Maybe later. / I'll let you know."],
  [/امتحان|آزمون|نمره/, "I have an exam tomorrow. / I got a good mark."],
  [/تعطیل|مرخصی|ویکند/, "I'm on holiday. / I have a day off."],
  [/باران|هوا|آفتاب|سرد|گرم/, "It's raining. / It's sunny today. / It's really cold."],
  [/ممنون از وقتی که گذاشتید|لطف/, "Thank you for your time. / That's very kind of you."],
];

/** هدف را از «چطور بگم X؟» بیرون بکش تا متن پاسخ تمیز باشد. */
function cleanTarget(raw: string): string {
  return raw
    .replace(/(?:چطور|چگونه|چجوری|چه جوری|چطوری)\s*(?:بگم|بگویم|بگیم|بگه|بگو|بنویسم)?/g, " ")
    .replace(/(?:به|در)\s*انگلیسی(?:ش|اش)?/g, " ")
    .replace(/چی\s*(?:می.?شه|می‌شه|ه|ست)|چطوره?/g, " ")
    .replace(/(?:ترجمه|معنی|یعنی)\s*(?:کن|کنید|کنم)?/g, " ")
    .replace(/[؟?!.,،;:«»"']/g, " ")
    .replace(/\s+/g, " ")
    .trim() || raw.trim();
}

/** «چطور بگم X؟» → جمله‌های آماده از جمله‌های ضروری + پاسخ آماده. */
function dailyPhraseAnswer(q: string): TutorReply | null {
  const all = [...ESSENTIAL_PHRASES, ...MORE_PHRASES, ...MORE2_PHRASES];
  const stripped = q
    .replace(/[\u0600-\u06FF\u200c]+/g, (m) => m)
    .replace(/(?:چطور|چگونه|چجوری|چه جوری|چطوری)\s*(?:بگم|بگویم|بگیم|بگه|می.?شه|بگو)?/g, " ")
    .replace(/به\s*انگلیسی/g, " ")
    .replace(/[؟?]/g, " ")
    .trim();

  // ۱) تطبیق با کلیدواژه‌های آماده
  for (const [re, en] of DAILY_KEYWORDS) {
    if (re.test(q)) {
      const label = cleanTarget(q);
      return {
        text: `🗣️ برای «${label}» این جمله‌ها را بگو:\n${en}\n\n💡 لحن مؤدبانه: با Could you… / Would you mind… درخواستت نرم‌تر می‌شود.`,
        speakEn: en.split("/")[0].trim(),
        link: { href: "/phrases", label: "جمله‌های کاربردی 🗣️" },
        chips: ["🗣️ جمله‌های کاربردی", "💬 مکالمه کوتاه", "از من آزمون بگیر 📝"],
      };
    }
  }

  // ۲) جست‌وجو در جمله‌های ضروری با متن فارسی
  const toks = stripped.split(/\s+/).filter((t) => t.length > 1);
  let best: Phrase | null = null;
  let bestScore = 0;
  for (const p of all) {
    let sc = 0;
    for (const t of toks) if (p.fa.includes(t)) sc += t.length;
    if (sc > bestScore) { bestScore = sc; best = p; }
  }
  if (best && bestScore >= 3) {
    return {
      text: `🗣️ برای این معنی این جمله را به کار ببر:\n${best.emoji} ${best.en}\n${best.fa}\n\n📂 دسته: ${best.cat}`,
      speakEn: best.en,
      link: { href: "/phrases", label: "جمله‌های کاربردی 🗣️" },
      chips: ["🗣️ جمله‌های کاربردی", "💬 مکالمه کوتاه", "از من آزمون بگیر 📝"],
    };
  }

  // ۳) جست‌وجو در دیکشنری با کلمهٔ فارسی
  const w = lookupWord(q);
  if (w) {
    return {
      text: `🗣️ کلمهٔ «${w.fa}» = ${w.en} ${w.emoji ?? ""}\nمثال: ${w.exEn}\n${w.exFa}\n\nبرای جملهٔ کامل‌تر، صفحهٔ جمله‌های کاربردی را ببین یا بگو «چطور بگم …».`,
      speakEn: w.en,
      link: { href: wLink(w).href, label: wLink(w).label },
      chips: ["🗣️ جمله‌های کاربردی", "📖 دیکشنری تصویری", "از من آزمون بگیر 📝"],
    };
  }
  return null;
}

// ── عدد، ساعت و تاریخ ────────────────────────────────────────────────────
const NUM_SECTIONS: { re: RegExp; text: string; link: string; label: string; emoji: string }[] = [
  {
    re: /ساعت|وقت|زمان/,
    emoji: "🕒",
    text: `🕒 گفتن ساعت در انگلیسی:
• ۷:۱۰ → ten past seven
• ۷:۵۰ → ten to eight
• ۷:۱۵ → a quarter past seven
• ۷:۳۰ → half past seven (یا seven thirty)
• ۷:۴۵ → a quarter to eight

📌 a.m. از نیمه‌شب تا ظهر و p.m. از ظهر تا نیمه‌شب است. برای جلوگیری از اشتباه بگو seven in the evening.`,
    link: "/numbers",
    label: "عدد و ساعت 🔢",
  },
  {
    re: /تاریخ|ماه|روز|سال/,
    emoji: "🗓️",
    text: `🗓️ تاریخ در انگلیسی:
• آمریکا: March 5, 2025 (ماه/روز/سال)
• بریتانیا: 5 March 2025 (روز/ماه/سال)
• سال: 1998 → nineteen ninety-eight / 2025 → twenty twenty-five
• ترتیبی: 1st first، 2nd second، 3rd third، 4th fourth

📌 در مکاتبهٔ رسمی ماه را با حروف بنویس تا ابهام نماند: Monday, 5 May 2025.`,
    link: "/numbers",
    label: "روز و ماه 🗓️",
  },
  {
    re: /تلفن|شماره|موبایل/,
    emoji: "📞",
    text: `📞 شمارهٔ تلفن را رقم‌به‌رقم و گروه‌گروه بخوان:
۰۹۱۲ ۳۴۵ ۶۷۸۹ → oh nine one two, three four five, six seven eight nine.
صفر را «oh» (یا «zero» در آمریکا) می‌گوییم. هرگز شماره را به‌صورت عدد بزرگ نخوان.`,
    link: "/numbers",
    label: "عدد و شماره 🔢",
  },
  {
    re: /درصد|اعشار|نقطه|کسر/,
    emoji: "💯",
    text: `💯 درصد و اعشار:
• 45% → forty-five percent
• 3.5% → three point five percent
• $12.50 → twelve dollars fifty
نقطهٔ اعشار را «point» می‌خوانیم، نه «dot».`,
    link: "/numbers",
    label: "عدد و درصد 🔢",
  },
  {
    re: /عدد|اعداد|ترتیبی|بشمار|شمارش/,
    emoji: "🔢",
    text: `🔢 عددهای بزرگ را سه‌رقمی بخوان:
• 1,250 → one thousand two hundred and fifty
• 2,000,000 → two million
• ترتیبی: first, second, third, fourth, fifth…
• 21st, 22nd, 23rd فقط همان پایانهٔ کوچک را می‌گیرند.`,
    link: "/numbers",
    label: "همهٔ عددها 🔢",
  },
];

/** سؤال دربارهٔ عدد/ساعت/تاریخ → راهنمای کوتاه و لینک به صفحهٔ اعداد. */
function numberTimeAnswer(q: string): TutorReply | null {
  for (const s of NUM_SECTIONS) {
    if (s.re.test(q)) {
      return {
        text: s.text,
        link: { href: s.link, label: s.label },
        chips: ["🔢 عدد و ساعت", "🗓️ تاریخ", "از من آزمون بگیر 📝"],
      };
    }
  }
  return null;
}

// ── جست‌وجوی گرامر با نام انگلیسی ─────────────────────────────────────────
/** «گرامر have to» یا «present perfect» → برگهٔ گرامری متناظر. */
function grammarByName(q: string): TutorReply | null {
  const m = q.toLowerCase().match(/[a-z][a-z' -]{2,}/g) ?? [];
  const name = m.sort((a, b) => b.length - a.length)[0]?.trim();
  if (!name) return null;
  const card = findGrammarCard(name);
  if (card) {
    const ex = card.examples.map((e) => `• ${e.en}\n  ${e.fa}`).join("\n");
    return {
      text: `🧠 ${card.titleFa} (${card.titleEn}) — سطح ${card.level}
فرمول: ${card.formula}
${card.explain}

مثال‌ها:
${ex}

⚠️ اشتباه رایج: ${card.mistake}`,
      speakEn: card.examples[0]?.en,
      link: { href: "/grammar", label: "همهٔ گرامرها 🧠" },
      chips: ["از من آزمون بگیر 📝", "🧠 فهرست گرامر", "📖 تدریس قدم‌به‌قدم"],
    };
  }
  const t = findTense(name);
  if (t) {
    return {
      text: `🧠 ${t.fa} (${t.en})
فرمول: ${t.formula.pos}
${t.use.join(" ")}

مثال: ${t.examples[0]?.en ?? ""} — ${t.examples[0]?.fa ?? ""}`,
      speakEn: t.examples[0]?.en,
      link: { href: "/tenses", label: "دوازده زمان 🧠" },
      chips: ["از من آزمون بگیر 📝", "🧠 فهرست گرامر", "📖 تدریس قدم‌به‌قدم"],
    };
  }
  const p = findVerbPattern(name);
  if (p) {
    return {
      text: `🧠 الگوی فعل «${p.verb}»: ${p.form}
${p.fa}
مثال: ${p.exEn}
${p.exFa}`,
      link: { href: "/verb-patterns", label: "الگوهای فعل 🧱" },
      chips: ["از من آزمون بگیر 📝", "🧱 الگوی فعل", "📖 تدریس قدم‌به‌قدم"],
    };
  }
  // جست‌وجوی نرم در عنوان انگلیسی/فارسی برگه‌های گرامری
  const nlow = name.toLowerCase();
  const fuzzy = GRAMMAR_CARDS.find((c) =>
    c.titleEn.toLowerCase().includes(nlow) || c.titleEn.toLowerCase().split(/[\s/&]+/).some((w) => w.length > 2 && nlow.includes(w)) || c.titleFa.includes(name),
  );
  if (fuzzy) {
    const ex = fuzzy.examples.map((e) => `• ${e.en}\n  ${e.fa}`).join("\n");
    return {
      text: `🧠 ${fuzzy.titleFa} (${fuzzy.titleEn}) — سطح ${fuzzy.level}
فرمول: ${fuzzy.formula}
${fuzzy.explain}

مثال‌ها:
${ex}

⚠️ اشتباه رایج: ${fuzzy.mistake}`,
      speakEn: fuzzy.examples[0]?.en,
      link: { href: "/grammar", label: "همهٔ گرامرها 🧠" },
      chips: ["از من آزمون بگیر 📝", "🧠 فهرست گرامر", "📖 تدریس قدم‌به‌قدم"],
    };
  }
  return null;
}

// ── پیشنهاد تمرین بر اساس سطح ────────────────────────────────────────────
/** بر اساس سطح و پیشرفت کاربر، سه کار پیشنهادی می‌دهد. */
function suggestByLevel(opts: TutorOpts): TutorReply {
  const cefr = opts.cefr ?? "";
  const lvl = cefr.startsWith("C1") || cefr.startsWith("C2") ? 3 : cefr.startsWith("B2") ? 2 : cefr.startsWith("B1") ? 1 : cefr.startsWith("A2") ? 1 : 0;
  const pick = recommendLesson(opts.done ?? {}, opts.cefr);
  const packs = [
    {
      title: "🌱 صفر تا صد",
      items: "۱) 🔤 صفحهٔ فونیکس: صداها را از صفر بشناس\n۲) 📖 دیکشنری تصویری: روزی ۵ کلمه با تصویر\n۳) 🗣️ جمله‌های کاربردی: ۱۰ جملهٔ سلام و آشنایی",
      link: "/phonics",
      label: "شروع از فونیکس 🔤",
    },
    {
      title: "🌿 پایه‌ای",
      items: "۱) 🧠 دوازده زمان: گذشتهٔ ساده و حال ساده را قفل کن\n۲) 🧩 جفت‌های اشتباه: هر روز یک جفت\n۳) ✍️ موضوع نوشتاری کوتاه: پنج جمله در روز",
      link: "/tenses",
      label: "تمرین زمان‌ها 🧠",
    },
    {
      title: "🚀 متوسط",
      items: "۱) 🎭 موقعیت‌ها: روزی یک موقعیت واقعی\n۲) 📚 متن خواندنی: یک متن و سؤال‌هایش\n۳) 🎙️ تلفظ پیوسته: سه قاعده در هفته",
      link: "/situations",
      label: "موقعیت‌های واقعی 🎭",
    },
    {
      title: "🏆 پیشرفته",
      items: "۱) ✍️ نوشتار تحلیلی: ۳۰۰ کلمه با منابع\n۲) 🎧 پادکست بدون زیرنویس: ده دقیقه در روز\n۳) 🧠 منطق گرامر: وارونگی، اسم‌سازی و التزامی",
      link: "/writing",
      label: "تمرین نوشتار ✍️",
    },
  ];
  const p = packs[lvl];
  return {
    text: `🎯 پیشنهاد تمرین برای سطح تو${cefr ? ` (${cefr})` : ""}:

${p.title}
${p.items}

📌 درس بعدی که برایت پیشنهاد می‌کنم: «${pick.titleFa}» از کتاب «${pick.bookFa}»${pick.review ? " (برای مرور 💪)" : ""}.`,
    link: { href: `/learn/${pick.level * 100 + pick.pos}`, label: `شروع «${pick.titleFa}» 🚀` },
    chips: ["📅 برنامه امروز", "🧭 مسیر صفر تا صد", "از من آزمون بگیر 📝"],
  };
}

// ── تلفظ کلمه‌های پرکاربرد که در واژه‌نامهٔ درس‌ها نیستند ───────────────────
const PRON_FALLBACK: Record<string, { ph: string; fa: string }> = {
  schedule: { ph: "/ˈskedʒuːl/ (آمریکا) — /ˈʃedjuːl/ (بریتانیا)", fa: "برنامه" },
  thorough: { ph: "/ˈθʌrə/", fa: "کامل، دقیق" },
  busy: { ph: "/ˈbɪzi/", fa: "مشغول" },
  comfortable: { ph: "/ˈkʌmftəbəl/", fa: "راحت" },
  vegetable: { ph: "/ˈvedʒtəbəl/", fa: "سبزی" },
  chocolate: { ph: "/ˈtʃɒklət/", fa: "شکلات" },
  interesting: { ph: "/ˈɪntrəstɪŋ/", fa: "جالب" },
  clothes: { ph: "/kləʊðz/", fa: "لباس‌ها" },
  island: { ph: "/ˈaɪlənd/ (s خوانده نمی‌شود)", fa: "جزیره" },
  receipt: { ph: "/rɪˈsiːt/ (p خوانده نمی‌شود)", fa: "رسید" },
  debt: { ph: "/det/ (b خوانده نمی‌شود)", fa: "بدهی" },
  doubt: { ph: "/daʊt/ (b خوانده نمی‌شود)", fa: "شک" },
  knee: { ph: "/niː/ (k خوانده نمی‌شود)", fa: "زانو" },
  knife: { ph: "/naɪf/ (k خوانده نمی‌شود)", fa: "چاقو" },
  hour: { ph: "/ˈaʊə(r)/ (h خوانده نمی‌شود)", fa: "ساعت" },
  honest: { ph: "/ˈɒnɪst/ (h خوانده نمی‌شود)", fa: "صادق" },
  Wednesday: { ph: "/ˈwenzdeɪ/ (d خوانده نمی‌شود)", fa: "چهارشنبه" },
  February: { ph: "/ˈfebruəri/ (r اول خوانده می‌شود)", fa: "فوریه" },
  queue: { ph: "/kjuː/", fa: "صف" },
  through: { ph: "/θruː/", fa: "از میان" },
  thought: { ph: "/θɔːt/", fa: "فکر" },
  though: { ph: "/ðəʊ/", fa: "اگرچه" },
  tough: { ph: "/tʌf/", fa: "سخت" },
  enough: { ph: "/ɪˈnʌf/", fa: "کافی" },
  laugh: { ph: "/lɑːf/", fa: "خندیدن" },
  cough: { ph: "/kɒf/", fa: "سرفه" },
  women: { ph: "/ˈwɪmɪn/", fa: "زنان" },
  woman: { ph: "/ˈwʊmən/", fa: "زن" },
  answer: { ph: "/ˈɑːnsə(r)/ (w خوانده نمی‌شود)", fa: "پاسخ" },
  listen: { ph: "/ˈlɪsən/ (t خوانده نمی‌شود)", fa: "گوش دادن" },
  often: { ph: "/ˈɒfən/ (t اختیاری)", fa: "غالباً" },
  science: { ph: "/ˈsaɪəns/", fa: "علم" },
  recipe: { ph: "/ˈresəpi/", fa: "دستور پخت" },
  determine: { ph: "/dɪˈtɜːmɪn/", fa: "تعیین کردن" },
  favorite: { ph: "/ˈfeɪvərɪt/", fa: "محبوب" },
  address: { ph: "/əˈdres/ (تکیه روی دره)", fa: "آدرس" },
  photograph: { ph: "/ˈfəʊtəɡrɑːf/", fa: "عکس" },
  photographer: { ph: "/fəˈtɒɡrəfə(r)/", fa: "عکاس" },
  economic: { ph: "/ˌiːkəˈnɒmɪk/", fa: "اقتصادی" },
  economy: { ph: "/ɪˈkɒnəmi/", fa: "اقتصاد" },
  develop: { ph: "/dɪˈveləp/", fa: "توسعه دادن" },
  government: { ph: "/ˈɡʌvənmənt/ (n خوانده نمی‌شود)", fa: "دولت" },
  environment: { ph: "/ɪnˈvaɪrənmənt/", fa: "محیط زیست" },
  phenomenon: { ph: "/fəˈnɒmɪnən/", fa: "پدیده" },
  entrepreneur: { ph: "/ˌɒntrəprəˈnɜː(r)/", fa: "کارآفرین" },
  specifically: { ph: "/spəˈsɪfɪkli/", fa: "به‌طور خاص" },
  probably: { ph: "/ˈprɒbəbli/", fa: "احتمالاً" },
  definitely: { ph: "/ˈdefɪnətli/", fa: "قطعاً" },
  literally: { ph: "/ˈlɪtərəli/", fa: "تحت‌اللفظی" },
  usually: { ph: "/ˈjuːʒuəli/", fa: "معمولاً" },
  actually: { ph: "/ˈæktʃuəli/", fa: "در واقع" },
  especially: { ph: "/ɪˈspeʃəli/", fa: "به‌ویژه" },
  foreign: { ph: "/ˈfɒrən/ (g خوانده نمی‌شود)", fa: "خارجی" },
  business: { ph: "/ˈbɪznəs/ (i خوانده نمی‌شود)", fa: "کسب‌وکار" },
};

/** تلفظ کلمهٔ انگلیسی از واژه‌نامهٔ درس‌ها یا جدول تلفظ پرکاربردها. */
function pronAnswer(word: string): { ph: string; fa: string; en: string } | null {
  const w = word.toLowerCase();
  const hit = lookupWord(word);
  if (hit) return { ph: hit.ph, fa: hit.fa, en: hit.en };
  const fb = PRON_FALLBACK[w] ?? PRON_FALLBACK[word];
  if (fb && fb.ph) return { ph: fb.ph, fa: fb.fa, en: word };
  return null;
}

// ── هم‌آواها: پاسخ بر پایهٔ واژهٔ پرسیده‌شده ────────────────────────────────
/** «هم‌آوای two» یا «کلمه‌هایی مثل see» → دستهٔ هم‌آوا با معنی و مثال. */
function homophoneAnswer(q: string): TutorReply | null {
  const latin = (q.toLowerCase().match(/[a-z][a-z'’-]{1,}/g) ?? []).filter((w) => !["homophone", "homophones", "the", "and"].includes(w));
  let hit = latin.length ? HOMOPHONES.find((h) => h.words.some((w) => w.en.toLowerCase() === latin[0])) : undefined;
  if (!hit && latin.length) hit = HOMOPHONES.find((h) => h.words.some((w) => w.en.toLowerCase().includes(latin[0])));
  if (!hit) {
    const fa = q.replace(/[^\u0600-\u06FF\s]/g, " ").replace(/هم.?آوا|هم ?صدا|هم.?خوان|کلمه|واژه|تلفظ|یکسان|چیست|چیه|چند|مثال/g, " ").trim();
    const tok = fa.split(/\s+/).filter((t) => t.length >= 3);
    if (tok.length) hit = HOMOPHONES.find((h) => h.words.some((w) => w.fa.includes(tok[0])));
  }
  if (!hit) {
    const picks = [...HOMOPHONES].sort(() => Math.random() - 0.5).slice(0, 6);
    return {
      text: `🎵 ${HOMOPHONES.length} دستهٔ هم‌آوا داریم؛ کلمه‌هایی با تلفظ یکسان و املای متفاوت. چند نمونه:
${picks.map((h) => `• ${h.words.map((w) => w.en).join(" / ")}`).join("\n")}

بگو «هم‌آوای two» یا «کلمه‌هایی مثل see» تا دستهٔ کامل را با معنی و مثال ببینی.`,
      link: { href: "/homophones", label: "همهٔ هم‌آواها 🎵" },
      chips: ["🎧 جفت‌های کمینه", "🔤 تلفظ کامل", "از من آزمون بگیر 📝"],
    };
  }
  const lines = hit.words.map((w) => `${w.emoji} ${w.en} — ${w.fa}`).join("\n");
  return {
    text: `🎵 ${hit.id.split("-").map((x) => x[0].toUpperCase() + x.slice(1)).join(" / ")} — هم‌آواها:
${lines}

${hit.note}

مثال: ${hit.sentence}
${hit.sentenceFa}`,
    speakEn: hit.sentence,
    link: { href: "/homophones", label: "همهٔ هم‌آواها 🎵" },
    chips: ["🎧 جفت‌های کمینه", "🔤 تلفظ کامل", "از من آزمون بگیر 📝"],
  };
}

// ── صرف فعل: سه شکل فعل + الگو ─────────────────────────────────────────────
/** «گذشتهٔ go» یا «صرف فعل take» → سه شکل، الگو و جملهٔ نمونه. */
function conjugateAnswer(q: string): TutorReply | null {
  const latin = q.toLowerCase().match(/[a-z][a-z'’-]{1,}/g) ?? [];
  const words = latin.filter((w) => !["the", "verb", "past", "tense", "form", "participle"].includes(w));
  for (const w of words) {
    const v = IRREGULAR_VERBS.find((x) => x.b === w) ?? IRREGULAR_VERBS.find((x) => x.b.startsWith(w) && w.length >= 3);
    if (!v) continue;
    const pat = v.pattern;
    const label = pat === "AAA" ? "هر سه شکل یکسان" : pat === "ABB" ? "گذشته و قسمت سوم یکسان" : pat === "ABA" ? "قسمت سوم با شکل پایه یکی است" : "هر سه شکل متفاوت";
    return {
      text: `🧠 فعل بی‌قاعدهٔ «${v.b}» (${v.fa}):
• شکل پایه: ${v.b}
• گذشتهٔ ساده: ${v.p}
• قسمت سوم (past participle): ${v.pp}

📐 الگو: ${pat} — ${label}
مثال: I ${v.p} yesterday. / I have ${v.pp} it.`,
      speakEn: `${v.b}, ${v.p}, ${v.pp}`,
      link: { href: "/irregular", label: `همهٔ افعال بی‌قاعده 🧠` },
      chips: ["از من آزمون بگیر 📝", "🧠 زمان‌ها", "یه کلمه یادم بده 🎲"],
    };
  }
  // ---- پایهٔ کودکان: الفبا، اعداد، رنگ‌ها، روزها، ماه‌ها، شکل‌ها، خانواده ----
  const qn = q.replace(/[\u200c\u200e\u200f]/g, " ").trim();
  if (/(کودک|پایه|الفبا|رنگ|روز|ماه|شکل|خانواده)/i.test(qn)) {
    const sampleLetter = KIDS_ALPHABET[Math.floor(Math.random() * KIDS_ALPHABET.length)];
    const sampleColor = KIDS_COLORS[Math.floor(Math.random() * KIDS_COLORS.length)];
    return withCtx({
      text: `👶 پایهٔ کودکان: الفبا با تلفظ، ${faNum(KIDS_NUMBERS.length)} عدد، ${faNum(KIDS_ORDINALS.length)} عدد ترتیبی، ${faNum(KIDS_COLORS.length)} رنگ، ${faNum(KIDS_DAYS.length)} روز، ${faNum(KIDS_MONTHS.length)} ماه، ${faNum(KIDS_SHAPES.length)} شکل و ${faNum(KIDS_FAMILY.length)} واژهٔ خانواده — همه در یک‌جا.\n\nنمونه: ${sampleLetter.letter} = ${sampleLetter.word} (${sampleLetter.fa}) — تلفظ ${sampleLetter.sound}.\nرنگ: ${sampleColor.en} (${sampleColor.fa}) — ${sampleColor.exFa}.\n\nروی 🔊 بزن و تکرار کن؛ هر روز ۵ دقیقه کافی است.`,
      speakEn: `${sampleLetter.word}. ${sampleColor.en}.`,
      link: { href: "/kids", label: "پایهٔ کودکان 👶" },
      chips: ["الفبا 🔤", "اعداد 🔢", "رنگ‌ها 🎨", "روزها 📅"],
    }, null);
  }
  return null;
}
