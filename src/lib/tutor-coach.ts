import type { TutorOpts, TutorReplyFull } from "./tutor";
import { dailySeed, seededPick } from "./advanced";
import { ALL_PACK_WORDS } from "./word-packs";
import { IDIOMS } from "./idioms";
import { CONFUSING_PAIRS } from "./confusing-words";
import { PREPOSITIONS } from "./prepositions";
import { IRREGULAR_VERBS } from "./irregular-verbs";
import { faNum } from "./stats";

/** مربی تمرین: برنامهٔ ۷ روزه و آزمون سریع ۵ سؤالی (پایدار در طول روز). */

const PLAN_TRIGGER = /(?:برنامه|پلن|مسیر|نقشه)[^0-9۰-۹]{0,8}۷\s*(?:روزه|روز)|هفت\s*روزه|یک\s*هفته\s*(?:از|تمرین)/;
const QUIZ_TRIGGER = /(?:آزمون|کوییز|کوئیز|تست|امتحان)\s*(?:سریع|کوتاه|۵|پنج)|۵\s*سؤال|پنج\s*سؤال|سؤال(?:های)?\s*سریع/;
const ANSWER_TRIGGER = /(?:جواب|پاسخ|کلید)\s*(?:های)?\s*(?:آزمون|کوییز|کوئیز|تست)|جواب(?:ها|های)ی?\s*(?:آزمون|کوییز)|کلید\s*آزمون/;

const PLAN = [
  ["شنبه", "صداها و الفبا", "۲۰ دقیقه فونیکس + ۱۰ واژهٔ بستهٔ «حیوانات وحش»", "/phonics"],
  ["یکشنبه", "جمله‌های سلام و معرفی", "موقعیت «سلام و معرفی خود» را ۳ بار نقش‌آفرینی کن", "/situations"],
  ["دوشنبه", "واژه‌های طلایی — باند ۱", "۲۰ واژه را با لایتنر مرور کن", "/core-words"],
  ["سه‌شنبه", "گذشتهٔ ساده", "برگهٔ گرامر + ۱۰ جملهٔ گذشته بساز", "/grammar"],
  ["چهارشنبه", "شنیدن و دیکته", "یک داستان کوتاه گوش بده و ۵ جمله دیکته کن", "/dictation"],
  ["پنجشنبه", "خواندن", "یک متن A1 بخوان و ۳ سؤالش را جواب بده", "/reading"],
  ["جمعه", "آزمون و مرور", "آزمون ۵ سؤالی سریع + مرور دفتر اشتباهات", "/mock-exam"],
] as const;

function planAnswer(): TutorReplyFull {
  const rows = PLAN.map(([day, topic, task, href], i) =>
    `${faNum(i + 1)}) ${day} — ${topic}\n   ${task}\n   ${href}`,
  ).join("\n");
  return {
    text: `🗓️ برنامهٔ ۷ روزهٔ تو (روزی ۱۵ دقیقه، بدون فشار):\n\n${rows}\n\n🎯 قانون: هر روز فقط همان یک کار. اگر یک روز جا افتاد، از همان روز ادامه بده، از اول شروع نکن.`,
    link: { href: "/plan", label: "برنامهٔ کامل یادگیری 🗓️" },
    chips: ["آزمون ۵ سؤالی سریع", "از کجا شروع کنم؟", "📊 گزارش پیشرفتم"],
    ctx: null,
  };
}

type QuizItem = { q: string; options: string[]; answer: number; hint: string };

function buildQuiz(seed: string): QuizItem[] {
  const items: QuizItem[] = [];

  const words = seededPick(ALL_PACK_WORDS, 2, `${seed}-quiz-words`);
  for (const w of words) {
    const others = seededPick(ALL_PACK_WORDS.filter((x) => x.en !== w.en && x.fa !== w.fa), 3, `${seed}-q-${w.en}`);
    const wrongs = Array.from(new Set(others.map((o) => o.fa).filter((f) => f !== w.fa)));
    const opts = [w.fa, ...wrongs.slice(0, 3)];
    const order = seededPick([0, 1, 2, 3].slice(0, opts.length), opts.length, `${seed}-ord-${w.en}`);
    const options = order.map((i) => opts[i]);
    items.push({
      q: `معنی «${w.en}» چیست؟`,
      options,
      answer: options.indexOf(w.fa),
      hint: `${w.en} — ${w.exEn}`,
    });
  }

  const idiom = seededPick(IDIOMS, 1, `${seed}-quiz-idiom`)[0];
  if (idiom) {
    const others = seededPick(IDIOMS.filter((i) => i.en !== idiom.en && i.fa !== idiom.fa), 3, `${seed}-idiom-other`);
    const wrongs = Array.from(new Set(others.map((o) => o.fa).filter((f) => f !== idiom.fa)));
    const opts = [idiom.fa, ...wrongs.slice(0, 3)];
    const order = seededPick([0, 1, 2, 3].slice(0, opts.length), opts.length, `${seed}-idiom-ord`);
    const options = order.map((i) => opts[i]);
    items.push({
      q: `اصطلاح «${idiom.en}» یعنی چه؟`,
      options,
      answer: options.indexOf(idiom.fa),
      hint: idiom.exEn,
    });
  }

  const pair = seededPick(CONFUSING_PAIRS, 1, `${seed}-quiz-pair`)[0];
  if (pair) {
    const opts = [pair.a.w, pair.b.w];
    const order = seededPick([0, 1], 2, `${seed}-pair-ord`);
    items.push({
      q: `کدام کلمه درست است؟ «${pair.a.exEn.replace(new RegExp(pair.a.w, "i"), "____")}»`,
      options: order.map((i) => opts[i]),
      answer: order.indexOf(0),
      hint: pair.tip,
    });
  }

  const prep = seededPick(PREPOSITIONS.filter((p) => p.cat === "فعل + حرف اضافه" || p.cat === "صفت + حرف اضافه"), 1, `${seed}-quiz-prep`)[0];
  if (prep) {
    const correct = (prep.head.match(/\b(of|on|to|for|in|at|with|from|about|into)\b/) ?? [prep.head.split(" ").pop() ?? ""])[0];
    const pool = ["of", "on", "to", "for", "in", "at", "with", "about"].filter((x) => x !== correct);
    const wrong = seededPick(pool, 3, `${seed}-prep-wrong`);
    const opts = [correct, ...wrong];
    const order = seededPick([0, 1, 2, 3], 4, `${seed}-prep-ord`);
    const options = order.map((i) => opts[i]);
    items.push({
      q: `کدام حرف اضافه با «${prep.head.replace(/\s*\+\s*(?:حرف اضافه|مدت).*$/, "").trim()}» می‌آید؟`,
      options,
      answer: options.indexOf(correct),
      hint: prep.exEn,
    });
  }

  const verb = seededPick(IRREGULAR_VERBS, 1, `${seed}-quiz-verb`)[0];
  if (verb) {
    const others = seededPick(IRREGULAR_VERBS.filter((v) => v.p !== verb.p), 3, `${seed}-verb-other`);
    const wrongs = Array.from(new Set(others.map((o) => o.p).filter((p) => p !== verb.p)));
    const opts = [verb.p, ...wrongs.slice(0, 3)];
    const order = seededPick([0, 1, 2, 3].slice(0, opts.length), opts.length, `${seed}-verb-ord`);
    const options = order.map((i) => opts[i]);
    items.push({
      q: `گذشتهٔ «${verb.b}» چیست؟`,
      options,
      answer: options.indexOf(verb.p),
      hint: `${verb.b} – ${verb.p} – ${verb.pp}`,
    });
  }

  return items.slice(0, 5);
}

function quizAnswer(): TutorReplyFull {
  const items = buildQuiz(dailySeed());
  const rows = items.map((it, i) =>
    `${faNum(i + 1)}) ${it.q}\n${it.options.map((o, j) => `   ${["الف", "ب", "پ", "ت"][j] ?? j + 1}) ${o}`).join("\n")}`,
  ).join("\n\n");
  return {
    text: `⚡ آزمون سریع ۵ سؤالی امروز:\n\n${rows}\n\n✍️ جواب‌ها را به شکل «۱ ب، ۲ الف…» بنویس یا بگو «جواب‌های آزمون» تا کلید را ببینی.`,
    link: { href: "/games", label: "بازی و آزمون بیشتر 🎮" },
    chips: ["جواب‌های آزمون", "آزمون ۵ سؤالی سریع", "🗓️ برنامهٔ ۷ روزه"],
    ctx: null,
  };
}

function answerKey(): TutorReplyFull {
  const items = buildQuiz(dailySeed());
  const letters = ["الف", "ب", "پ", "ت"];
  const rows = items.map((it, i) => `${faNum(i + 1)}) ${letters[it.answer] ?? it.answer + 1} — ${it.options[it.answer]}  💡 ${it.hint}`).join("\n");
  return {
    text: `🔑 کلید آزمون امروز:\n\n${rows}\n\nاگر دو مورد یا بیشتر غلط داشتی، همان موضوع را همین حالا در «دفتر اشتباهات» ثبت کن.`,
    link: { href: "/error-log", label: "دفتر اشتباهات 📓" },
    chips: ["آزمون ۵ سؤالی سریع", "📊 گزارش پیشرفتم", "🗓️ برنامهٔ ۷ روزه"],
    ctx: null,
  };
}

const normalize = (s: string): string =>
  s.replace(/[\u200c\u200e\u200f]/g, "").replace(/\u064a/g, "ی").replace(/\u0643/g, "ک").replace(/\s+/g, " ");

export function tutorCoach(raw: string, _opts: TutorOpts = {}): TutorReplyFull | null {
  const q = normalize(raw.trim());
  if (!q) return null;
  if (ANSWER_TRIGGER.test(q)) return answerKey();
  if (PLAN_TRIGGER.test(q)) return planAnswer();
  if (QUIZ_TRIGGER.test(q)) return quizAnswer();
  return null;
}
