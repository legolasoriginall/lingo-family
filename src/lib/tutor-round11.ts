/**
 * دور یازدهم معلم هوشمند — سه تمرین تعاملی تازه:
 * ۱) «مرور لایتنر»: کارت‌های سررسیدشده را همین‌جا در چت مرور می‌کند و جعبهٔ لایتنر واقعی را به‌روز می‌کند.
 * ۲) «مکالمه آزاد»: چت انگلیسی با تصحیح خودکار هر جمله (checkSentence) و سؤال بعدی از small talk.
 * ۳) «هجی بگیر»: مسابقهٔ املا با صدا — واژه پخش می‌شود، کاربر هجی می‌کند.
 * ورودی‌ها در ابتدای زنجیرهٔ tutorPlus و پیگیری‌ها در ابتدای smartAnswer صدا زده می‌شوند.
 */
import { getLeitner, leitnerReview, normEn } from "./advanced";
import { SEED_BOOKS } from "./family-data";
import { WORD_PACKS, ALL_PACK_WORDS } from "./word-packs";
import { SMALL_TALK } from "./small-talk";
import { checkSentence } from "./tutor-check";
import { faNum } from "./stats";
import type { TutorOpts, TutorReplyFull, TutorCtx } from "./tutor";

type LeitnerCtx = Extract<TutorCtx, { kind: "leitner-review" }>;
type FreeTalkCtx = Extract<TutorCtx, { kind: "free-talk" }>;
type SpellingCtx = Extract<TutorCtx, { kind: "spelling-bee" }>;

const normFa = (s: string) =>
  s.replace(/[\u200c\u200e\u200f]/g, "").replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/\s+/g, " ").trim();

const STOP = /(?:^|\s)(?:تمام|بس|کافیه|پایان|خداحافظ)(?:\s|$)|پایان مکالمه|تمامش کن/i;

type LeitnerCard = { key: string; en: string; fa: string; exEn: string };

function leitnerPool(): LeitnerCard[] {
  const out: LeitnerCard[] = [];
  SEED_BOOKS.forEach((b) => b.units.forEach((u) => u.vocab.forEach((v) => {
    out.push({ key: `${b.slug}:${v.en}`, en: v.en, fa: v.fa, exEn: v.exEn });
  })));
  WORD_PACKS.forEach((p) => p.words.forEach((v) => {
    out.push({ key: `pack:${p.id}:${v.en}`, en: v.en, fa: v.fa, exEn: v.exEn });
  }));
  return out;
}

function dueCards(excludeKey?: string): LeitnerCard[] {
  const l = getLeitner();
  const now = Date.now();
  return leitnerPool().filter((c) => {
    if (c.key === excludeKey) return false;
    const e = l[c.key];
    return !e || now >= (e.next ?? 0);
  });
}

function leitnerCardReply(card: LeitnerCard, reviewed: number, dueLeft: number, prefix = ""): TutorReplyFull {
  return {
    text: `${prefix}🃏 کارت ${faNum(reviewed + 1)} (سررسید: ${faNum(dueLeft)} کارت)\n\nمعنی «${card.en}» چیست؟ اول از حافظه بگو 🔊\nمعنی را بنویس، یا بگو «نمایش» تا جواب را ببینی. برای پایان: «تمام»`,
    speakEn: card.en,
    link: { href: "/flashcards", label: "فلش‌کارت‌ها 🃏" },
    chips: ["نمایش 👀", "تمام ✋"],
    ctx: { kind: "leitner-review", key: card.key, en: card.en, fa: card.fa, exEn: card.exEn, stage: "ask", reviewed },
  };
}

function nextLeitner(reviewed: number, excludeKey: string, prefix: string): TutorReplyFull {
  const due = dueCards(excludeKey);
  if (!due.length) {
    return {
      text: `${prefix}🎉 مرور امروز تمام شد! ${faNum(reviewed)} کارت مرور کردی و جعبه‌های لایتنر به‌روز شدند.\nفردا کارت‌های شکست‌خورده زودتر برمی‌گردند — همان جادوی مرور فاصله‌دار!`,
      link: { href: "/flashcards", label: "دیدن جعبه‌ها 🃏" },
      chips: ["گزارش پیشرفتم 📊", "چالش واژهٔ امروز 🎯", "💡 یه نکته بگو"],
      ctx: null,
    };
  }
  const card = due[Math.floor(Math.random() * due.length)];
  return leitnerCardReply(card, reviewed, due.length, prefix);
}

function startLeitner(): TutorReplyFull {
  const due = dueCards();
  if (!due.length) {
    return {
      text: "✨ هیچ کارت سررسیده‌ای نداری — همهٔ مرورها به‌روزند! کارت تازه در صفحهٔ فلش‌کارت‌ها اضافه کن یا فردا برگرد.",
      link: { href: "/flashcards", label: "فلش‌کارت‌ها 🃏" },
      chips: ["چالش واژهٔ امروز 🎯", "گزارش پیشرفتم 📊"],
      ctx: null,
    };
  }
  const card = due[Math.floor(Math.random() * due.length)];
  return leitnerCardReply(card, 0, due.length);
}

function freeTalkQuestion(turn: number) {
  return SMALL_TALK[(turn * 7 + 3) % SMALL_TALK.length];
}

function startFreeTalk(): TutorReplyFull {
  const item = freeTalkQuestion(1);
  return {
    text: `🗣️ مکالمه آزاد شروع شد! من می‌پرسم، تو انگلیسی جواب بده — هر جمله‌ات را همان لحظه تصحیح می‌کنم.\nکمک لازم شد؟ به فارسی بپرس. برای پایان: «پایان مکالمه».\n\n❓ ${item.qEn}\n(${item.qFa})`,
    speakEn: item.qEn,
    link: { href: "/small-talk", label: "مکالمه‌های روزمره 💬" },
    chips: ["پایان مکالمه ✋"],
    ctx: { kind: "free-talk", turn: 1, lastQ: item.qEn },
  };
}

function spellingWord(): { en: string; fa: string } {
  const pool = ALL_PACK_WORDS.filter((w) => /^[a-z]{3,10}$/.test(w.en));
  const w = pool[Math.floor(Math.random() * pool.length)];
  return { en: w.en, fa: w.fa };
}

function spellingReply(w: { en: string; fa: string }, score: number, prefix = ""): TutorReplyFull {
  return {
    text: `${prefix}🎧 واژه را گوش بده و املاش را بنویس!\nمعنی: «${w.fa}» • امتیاز: ${faNum(score)}\n🔊 اگر نشنیدی بگو «دوباره بگو». برای پایان: «تمام»`,
    speakEn: w.en,
    link: { href: "/spelling", label: "قواعد املا ✍️" },
    chips: ["دوباره بگو 🔊", "جواب را ببین 👀", "تمام ✋"],
    ctx: { kind: "spelling-bee", en: w.en, fa: w.fa, tries: 0, score },
  };
}

/** ورودی‌های صریح — در ابتدای زنجیرهٔ tutorPlus صدا زده می‌شود. */
export function tutorRound11(raw: string, _opts: TutorOpts = {}): TutorReplyFull | null {
  const q = normFa(raw);
  if (/مرور لایتنر|لایتنر.{0,12}(?:تمرین|مرور|بگیر)|با من لایتنر|کارت‌های (?:امروز|سررسید).{0,12}(?:مرور|تمرین)|کارت تمرین/i.test(q)) {
    return startLeitner();
  }
  if (/مکالمهٔ? آزاد|چت انگلیسی|free.?talk|بیا انگلیسی (?:حرف بزنیم|چت کنیم)/i.test(q)) {
    return startFreeTalk();
  }
  if (/هجی بگیر|مسابقهٔ? هجی|spelling bee|هجی تمرین/i.test(q)) {
    return spellingReply(spellingWord(), 0);
  }
  return null;
}

/** پیگیری سه حالت تعاملی — در ابتدای smartAnswer (قبل از extra6) صدا زده می‌شود. */
export function round11Answer(raw: string, opts: TutorOpts = {}): TutorReplyFull | null {
  const ctx = opts.ctx ?? null;
  const q = raw.trim();
  if (!ctx || !q) return null;

  // ── مرور لایتنر ──
  if (ctx.kind === "leitner-review") {
    const c = ctx as LeitnerCtx;
    if (STOP.test(q)) {
      return {
        text: `✋ مرور متوقف شد. ${faNum(c.reviewed)} کارت مرور کردی — بقیه برای بعد سررسید می‌مانند.`,
        chips: ["مرور لایتنر 🃏", "گزارش پیشرفتم 📊"],
        ctx: null,
      };
    }
    if (c.stage === "grade") {
      if (/بلدم|بلد بودم|درست|✅|یادم بود/.test(q)) {
        leitnerReview(c.key, true);
        return nextLeitner(c.reviewed + 1, c.key, "✅ یک جعبه بالاتر! ");
      }
      if (/نبودم|نیستم|نمی|غلط|🔁|دوباره|فراموش/.test(q)) {
        leitnerReview(c.key, false);
        return nextLeitner(c.reviewed + 1, c.key, "🔁 به جعبهٔ ۰ برگشت — زودتر مرورش می‌کنیم. ");
      }
      return {
        text: `جواب: ${c.en} = ${c.fa}\n${c.exEn}\n\nخودت را صادقانه بسنج: بلد بودی یا نه؟`,
        chips: ["بلدم ✅", "بلد نبودم 🔁", "تمام ✋"],
        ctx: c,
      };
    }
    // stage === "ask"
    if (/نمایش|جواب|بلد نیستم|نمی.?دونم|نمی.?دانم|نشون/.test(q)) {
      return {
        text: `👀 ${c.en} = ${c.fa}\n📚 ${c.exEn}\n\nصادقانه بگو: قبل از دیدن جواب بلد بودی؟`,
        speakEn: c.en,
        chips: ["بلدم ✅", "بلد نبودم 🔁", "تمام ✋"],
        ctx: { ...c, stage: "grade" },
      };
    }
    const guess = normFa(q);
    const tokens = normFa(c.fa).split(/[،,/ ]+/).filter((t) => t.length >= 2);
    const hit = tokens.some((t) => guess.includes(t));
    if (hit) {
      leitnerReview(c.key, true);
      return nextLeitner(c.reviewed + 1, c.key, `✅ درست! ${c.en} = ${c.fa} — یک جعبه بالاتر. `);
    }
    return {
      text: `🤔 جواب دقیق: ${c.en} = ${c.fa}\n📚 ${c.exEn}\n\nاگر منظورت همان بود و فقط جور دیگری گفتی، «بلدم» بزن؛ وگرنه «بلد نبودم».`,
      speakEn: c.en,
      chips: ["بلدم ✅", "بلد نبودم 🔁", "تمام ✋"],
      ctx: { ...c, stage: "grade" },
    };
  }

  // ── مکالمه آزاد ──
  if (ctx.kind === "free-talk") {
    const c = ctx as FreeTalkCtx;
    if (STOP.test(q)) {
      return {
        text: `👋 مکالمه تمام شد — ${faNum(c.turn)} نوبت انگلیسی حرف زدی! عالی بود.\nپیشنهاد: همین موضوع را فردا یک بار دیگر بگو؛ تکرار موضوع، روانی می‌سازد.`,
        link: { href: "/speaking", label: "تمرین گفتار 🎙️" },
        chips: ["مکالمه آزاد 🗣️", "دفتر اشتباهاتم را مرور کن 📓", "💡 یه نکته بگو"],
        ctx: null,
      };
    }
    const hasEnglish = /[A-Za-z]{2,}/.test(q);
    if (!hasEnglish) {
      // سؤال فارسی → بگذار بقیهٔ معلم جواب بدهد و مکالمه حفظ شود.
      if (/معنی|چطور|چرا|چیست|گرامر|مثال|ترجمه|فرق|تلفظ/.test(q)) return null;
      const cur = SMALL_TALK.find((s) => s.qEn === c.lastQ);
      return {
        text: `💬 اشکالی ندارد! جواب را انگلیسی بنویس — حتی کوتاه.\n${cur ? `الگو: ${cur.aEn}\n(${cur.aFa})` : ""}\n\n❓ ${c.lastQ}`,
        speakEn: c.lastQ,
        chips: ["پایان مکالمه ✋"],
        ctx: c,
      };
    }
    const fix = checkSentence(q);
    const feedback = fix
      ? fix.text
      : "✅ جمله‌ات درست و قابل‌فهم بود — آفرین!";
    const next = freeTalkQuestion(c.turn + 1);
    return {
      text: `${feedback}\n\n❓ ${next.qEn}\n(${next.qFa})`,
      speakEn: next.qEn,
      chips: ["پایان مکالمه ✋"],
      ctx: { kind: "free-talk", turn: c.turn + 1, lastQ: next.qEn },
    };
  }

  // ── مسابقهٔ هجی ──
  if (ctx.kind === "spelling-bee") {
    const c = ctx as SpellingCtx;
    if (STOP.test(q)) {
      return {
        text: `🏁 مسابقه تمام شد! امتیاز نهایی: ${faNum(c.score)}\nهر واژه‌ای که غلط هجی کردی، در صفحهٔ املا قواعدش هست.`,
        link: { href: "/spelling", label: "قواعد املا ✍️" },
        chips: ["هجی بگیر 🎧", "دیکته بگیر 🎧", "💡 یه نکته بگو"],
        ctx: null,
      };
    }
    if (/دوباره|تکرار|again/i.test(q)) {
      return { ...spellingReply({ en: c.en, fa: c.fa }, c.score), ctx: c };
    }
    if (/جواب|نمایش|بلد نیستم/.test(q)) {
      return spellingReply(spellingWord(), c.score, `👀 املا: ${c.en} — حالا واژهٔ بعدی! `);
    }
    const guess = normEn(q.replace(/[^A-Za-z' -]/g, " "));
    if (guess === normEn(c.en)) {
      return spellingReply(spellingWord(), c.score + 1, `✅ درست! ${c.en} = ${c.fa} — امتیاز +۱. `);
    }
    const tries = c.tries + 1;
    if (tries >= 2) {
      return spellingReply(spellingWord(), c.score, `👀 املای درست: ${c.en} — دفعهٔ بعد حتماً! واژهٔ بعدی: `);
    }
    const hint = `${c.en[0]}${" _".repeat(c.en.length - 1)} (${faNum(c.en.length)} حرف)`;
    return {
      text: `🤔 هنوز درست نیست. سرنخ: ${hint}\nیک بار دیگر گوش بده و هجی کن 🔊`,
      speakEn: c.en,
      chips: ["دوباره بگو 🔊", "جواب را ببین 👀", "تمام ✋"],
      ctx: { ...c, tries },
    };
  }

  return null;
}