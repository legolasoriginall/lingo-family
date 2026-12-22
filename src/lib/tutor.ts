import { SEED_BOOKS } from "./family-data";
import { seededPick, dailySeed } from "./advanced";

export type TutorQuizQ = {
  qEn: string; qFa: string; options: string[];
  answer: number; explainFa: string;
  bookFa: string; unitFa: string; level: number; pos: number;
};

export type TutorLink = { href: string; label: string };
export type TutorReply = {
  text: string; speakEn?: string; link?: TutorLink; chips: string[];
};

export const TUTOR_CHIPS = [
  "📖 تدریس قدم‌به‌قدم",
  "یه کلمه یادم بده 🎲",
  "از من آزمون بگیر 📝",
  "یه داستان بگو 📖",
];

export type LessonPick = {
  slug: string; level: number; pos: number;
  titleFa: string; titleEn: string; bookFa: string; review: boolean;
};

/** First incomplete unit in book order (or Starter U1 as review). */
export function recommendLesson(done: Record<string, unknown>): LessonPick {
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
  en: string; fa: string; ph: string; exEn: string; exFa: string;
  bookFa: string; unitFa: string; slug: string; level: number; pos: number;
};

function allWords(): VW[] {
  const out: VW[] = [];
  SEED_BOOKS.forEach((b) => b.units.forEach((u) => u.vocab.forEach((v) =>
    out.push({ ...v, bookFa: b.titleFa, unitFa: u.titleFa, slug: b.slug, level: b.level, pos: u.position })
  )));
  return out;
}

function faTokens(s: string): string[] {
  return s.split(/[\s؟?!.,،:؛()«»"'-]+/).filter((w) => w.length > 1);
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
    const hay = `${u.gFa} ${u.gEn} ${u.titleFa} ${u.themeFa} ${u.gExplain}`.toLowerCase();
    let sc = 0;
    for (const t of toks) { if (t.length > 2 && hay.includes(t.toLowerCase())) sc += t.length; }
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

export function answerQuery(raw: string): TutorReply {
  const q = raw.trim();
  if (!q) return { text: "یه چیزی بنویس تا کمکت کنم! 😊", chips: TUTOR_CHIPS };
  if (/^(سلام|hi|hello|درود|hey)/i.test(q)) {
    return {
      text: "سلام عزیزم! 🦉 من «استاد هوهو» هستم؛ معلم هوشمند انگلیسی تو!\nمی‌تونم معنی و تلفظ هر کلمه‌ای را بگویم، گرامر را ساده توضیح دهم، داستان تعریف کنم یا ازت آزمون بگیرم. چی دوست داری؟",
      chips: TUTOR_CHIPS,
    };
  }
  if (q.includes("کلمه روز") || q.includes("کلمه امروز")) {
    const w = wordOfDay();
    return {
      text: `🌟 کلمه امروز: ${w.en} یعنی «${w.fa}»\nتلفظ: ${w.ph}\nمثال: ${w.exEn}\n(${w.exFa})`,
      speakEn: w.en, link: { href: `/learn/${w.level * 100 + w.pos}`, label: `رفتن به درس «${w.unitFa}» 📖` },
      chips: ["یه کلمه دیگه 🎲", "از من آزمون بگیر 📝", "تلفظ مثال 🔊"],
    };
  }
  if (/^(یه کلمه|یک کلمه|کلمه جدید|کلمه تصادفی|کلمه یادم بده|یه کلمه یادم بده)/.test(q) || q.includes("یادم بده")) {
    const w = randomWord();
    return {
      text: `🎲 کلمه شانسی: ${w.en} یعنی «${w.fa}»\nتلفظ: ${w.ph}\nمثال: ${w.exEn}\n(${w.exFa})`,
      speakEn: w.en, link: { href: `/learn/${w.level * 100 + w.pos}`, label: `رفتن به درس «${w.unitFa}» 📖` },
      chips: ["یه کلمه دیگه 🎲", "از من آزمون بگیر 📝", "یه داستان بگو 📖"],
    };
  }
  if (q.includes("مرسی") || q.includes("ممنون") || q.includes("تشکر")) {
    return { text: "خواهش می‌کنم عزیزم! 🌟 هر وقت سوالی داشتی من اینجام. بریم سراغ یه چیز تازه؟", chips: TUTOR_CHIPS };
  }
  if (q.includes("تلفظ مثال") || q === "🔊") {
    return { text: "باشه! آخرین جمله را با صدای بلند برایت می‌خوانم. خوب گوش بده و تکرار کن 👂", chips: TUTOR_CHIPS };
  }
  const w = lookupWord(q);
  if (w) {
    return {
      text: `📖 ${w.en}\nمعنی: «${w.fa}»\nتلفظ: ${w.ph}\nمثال: ${w.exEn}\n(${w.exFa})\n📚 از درس «${w.unitFa}» کتاب ${w.bookFa}`,
      speakEn: w.en, link: { href: `/learn/${w.level * 100 + w.pos}`, label: `رفتن به درس «${w.unitFa}» 📖` },
      chips: ["یه کلمه دیگه 🎲", "از من آزمون بگیر 📝", "گرامر این درس 🧠"],
    };
  }
  if (/گرامر|grammar|گذشته|آینده|مجهول|شرطی|مقایسه|تفضیلی|جمع|سوال|منفی|فعل|صفت|حرف اضافه|some|any|must|will|going to|can|could|should|have to|was|were|there is/i.test(q)) {
    const g = lookupGrammar(q);
    if (g) {
      const ex = g.u.gEx.slice(0, 2).map((e: { en: string; fa: string }) => `• ${e.en}\n  ${e.fa}`).join("\n");
      return {
        text: `🧠 ${g.u.gFa} (${g.u.gEn})\n${g.u.gExplain}\n\nمثال‌ها:\n${ex}\n\n📚 از درس «${g.u.titleFa}»`,
        speakEn: g.u.gEx[0]?.en,
        link: { href: `/learn/${g.b.level * 100 + g.u.position}`, label: `رفتن به درس «${g.u.titleFa}» 📖` },
        chips: ["از من آزمون بگیر 📝", "یه داستان بگو 📖", "یه کلمه یادم بده 🎲"],
      };
    }
  }
  if (q.includes("داستان") || q.includes("قصه")) {
    const s = lookupStory(q);
    if (s) {
      const first = s.u.storyEn.split(".")[0] + ".";
      return {
        text: `📖 «${s.u.sFaTitle}» (${s.u.sEnTitle})\n${first}\n${s.u.storyFa.split(".")[0]}.\n\nادامه‌اش را در درس بخوان! 👇`,
        speakEn: first, link: { href: `/learn/${s.b.level * 100 + s.u.position}`, label: `خواندن کامل داستان 📖` },
        chips: ["یه داستان دیگه 📖", "از من آزمون بگیر 📝", "یه کلمه یادم بده 🎲"],
      };
    }
    const b = SEED_BOOKS[Math.floor(Math.random() * SEED_BOOKS.length)];
    const u = b.units[Math.floor(Math.random() * b.units.length)];
    const first = u.storyEn.split(".")[0] + ".";
    return {
      text: `📖 بذار یه داستان برات بگویم: «${u.sFaTitle}»\n${first}\n${u.storyFa.split(".")[0]}.`,
      speakEn: first, link: { href: `/learn/${b.level * 100 + u.position}`, label: `خواندن کامل داستان 📖` },
      chips: ["یه داستان دیگه 📖", "از من آزمون بگیر 📝"],
    };
  }
  return {
    text: "هووم... دقیقاً متوجه نشدم 🤔 ولی نگران نباش! می‌توانی:\n• یه کلمه انگلیسی یا فارسی بنویسی تا معنیش را بگویم (مثل apple یا سیب)\n• اسم یه گرامر را بپرسی (مثل گذشته ساده یا آینده)\n• بگویی «یه داستان بگو»\n• یا بگویی «آزمون بگیر» تا ۵ سوال ازت بپرسم!",
    chips: TUTOR_CHIPS,
  };
}
