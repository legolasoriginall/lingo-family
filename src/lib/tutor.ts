import { SEED_BOOKS } from "./family-data";
import { seededPick, dailySeed } from "./advanced";
import { randomTip } from "./study-tips";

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

/** Conversation memory: what the tutor just talked about (for follow-ups). */
export type TutorCtx =
  | { kind: "word"; en: string }
  | { kind: "grammar"; level: number; pos: number }
  | { kind: "story"; level: number; pos: number }
  | null;

export type TutorOpts = {
  done?: Record<string, unknown>;
  cefr?: string;
  ctx?: TutorCtx;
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
  en: string; fa: string; ph: string; exEn: string; exFa: string; emoji: string;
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

export function answerQuery(raw: string, opts: TutorOpts = {}): TutorReplyFull {
  const q = raw.trim();
  const ctx = opts.ctx ?? null;
  const withCtx = (r: TutorReply, c: TutorCtx): TutorReplyFull => ({ ...r, ctx: c });
  if (!q) return withCtx({ text: "یه چیزی بنویس تا کمکت کنم! 😊", chips: TUTOR_CHIPS }, ctx);

  // ---- follow-ups using conversation memory ----
  if (ctx?.kind === "word") {
    const w = lookupWord(ctx.en);
    if (w && /مثال (بیشتر|دیگه|دیگری)|مثال‌های بیشتر/.test(q)) {
      const rel = relatedWords(w.en, 3).map((r) => `• ${r.en} یعنی «${r.fa}»`).join("\n");
      return withCtx({
        text: `📚 مثال اصلی: ${w.exEn}\n(${w.exFa})\n\nکلمات هم‌درس «${w.en}» که با هم یادشان بگیری عالی می‌شود:\n${rel || "—"}`,
        speakEn: w.exEn, link: { href: `/learn/${w.level * 100 + w.pos}`, label: `رفتن به درس «${w.unitFa}» 📖` },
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
        link: { href: `/learn/${w.level * 100 + w.pos}`, label: `رفتن به درس «${w.unitFa}» 📖` },
        chips: ["از من آزمون بگیر 📝", "یه کلمه دیگه 🎲", "یه داستان بگو 📖"],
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
  if (/^(سلام|hi|hello|درود|hey)/i.test(q)) {
    return withCtx({
      text: "سلام عزیزم! 🦉 من «استاد هوهو» هستم؛ معلم هوشمند انگلیسی تو!\nمی‌تونم معنی و تلفظ هر کلمه‌ای را بگویم، گرامر را ساده توضیح دهم، داستان تعریف کنم یا ازت آزمون بگیرم. چی دوست داری؟",
      chips: TUTOR_CHIPS,
    }, ctx);
  }
  if (q.includes("کلمه روز") || q.includes("کلمه امروز")) {
    const w = wordOfDay();
    return withCtx({
      text: `🌟 کلمه امروز: ${w.en} یعنی «${w.fa}»\nتلفظ: ${w.ph}\nمثال: ${w.exEn}\n(${w.exFa})`,
      speakEn: w.en, link: { href: `/learn/${w.level * 100 + w.pos}`, label: `رفتن به درس «${w.unitFa}» 📖` },
      chips: ["تلفظش 🔊", "مثال بیشتر 📚", "از من آزمون بگیر 📝"],
    }, { kind: "word", en: w.en });
  }
  if (/^(یه کلمه|یک کلمه|کلمه جدید|کلمه تصادفی|کلمه یادم بده|یه کلمه یادم بده)/.test(q) || q.includes("یادم بده")) {
    const w = randomWord();
    return withCtx({
      text: `🎲 کلمه شانسی: ${w.en} یعنی «${w.fa}»\nتلفظ: ${w.ph}\nمثال: ${w.exEn}\n(${w.exFa})`,
      speakEn: w.en, link: { href: `/learn/${w.level * 100 + w.pos}`, label: `رفتن به درس «${w.unitFa}» 📖` },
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
    if (spM && !ctx) {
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
  if (/از کجا شروع|درس بعدی|بعدی چی|ادامه بدم|چی بخونم|برنامه|قدم بعدی/.test(q)) {
    const pick = recommendLesson(opts.done ?? {});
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
      link: { href: "/tips", label: "همه ۴۰ نکته 💡" },
      chips: ["یه نکته دیگه 💡", "🗺️ نقشه راه", "یه کلمه یادم بده 🎲"],
    }, ctx);
  }
  const w = lookupWord(q);
  if (w) {
    return withCtx({
      text: `📖 ${w.en}\nمعنی: «${w.fa}»\nتلفظ: ${w.ph}\nمثال: ${w.exEn}\n(${w.exFa})\n📚 از درس «${w.unitFa}» کتاب ${w.bookFa}`,
      speakEn: w.en, link: { href: `/learn/${w.level * 100 + w.pos}`, label: `رفتن به درس «${w.unitFa}» 📖` },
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
  return withCtx({
    text: "هووم... دقیقاً متوجه نشدم 🤔 ولی نگران نباش! می‌توانی:\n• یه کلمه انگلیسی یا فارسی بنویسی تا معنیش را بگویم (مثل apple یا سیب)\n• اسم یه گرامر را بپرسی (مثل گذشته ساده یا آینده)\n• بگویی «یه داستان بگو»\n• یا بگویی «آزمون بگیر» تا ۵ سوال ازت بپرسم!",
    chips: [...TUTOR_CHIPS, "🗺️ نقشه راه", "💡 یه نکته بگو"],
  }, ctx);
}
