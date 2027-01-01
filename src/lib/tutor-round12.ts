/**
 * دور دوازدهم معلم هوشمند — دو تمرین تایپی تعاملی:
 * ۱) «تمرین جای خالی»: جملهٔ ناقص از بانک gap-fill؛ کاربر کلمهٔ جاافتاده را تایپ می‌کند (سرنخ/جواب/امتیاز).
 * ۲) «تمرین ترجمه»: جملهٔ فارسی از TRANSLATE_SENTENCES؛ کاربر انگلیسی می‌نویسد و با checkTranslation تصحیح می‌شود.
 * ورودی‌ها و پیگیری‌ها هر دو در ابتدای smartAnswer (قبل از extra6 و جست‌وجوی عمومی) صدا زده می‌شوند،
 * چون «ترجمه» به‌تنهایی در intentهای عمومی هست و نباید تمرین را ببلعد.
 */
import { buildGapQuestions, type GapQ } from "./gap-fill";
import { PRACTICE_SENTENCES, TRANSLATE_SENTENCES } from "./practice-data";
import { checkTranslation, maskSentence } from "./translate";
import { normEn } from "./advanced";
import { faNum } from "./stats";
import type { TutorOpts, TutorReplyFull, TutorCtx } from "./tutor";

type GapCtx = Extract<TutorCtx, { kind: "gap-drill" }>;
type TranslateCtx = Extract<TutorCtx, { kind: "translate-drill" }>;

const STOP = /(?:^|\s)(?:تمام|بس|کافیه|پایان)(?:\s|$)|تمامش کن/i;

function pickGap(excludeId?: string): GapQ | null {
  for (let i = 0; i < 6; i++) {
    const qs = buildGapQuestions("all", "all", 1, Math.floor(Math.random() * 500), { practice: PRACTICE_SENTENCES, translate: TRANSLATE_SENTENCES });
    const q = qs[0];
    if (q && q.id !== excludeId) return q;
  }
  return null;
}

function gapReply(q: GapQ, score: number, answered: number, prefix = ""): TutorReplyFull {
  return {
    text: `${prefix}✍️ تمرین جای خالی — امتیاز: ${faNum(score)}\n\n${q.before}___${q.after}\n🇮🇷 ${q.fa}\n\nکلمهٔ جاافتاده را بنویس. «سرنخ» یا «جواب» هم می‌توانی بگویی. پایان: «تمام»`,
    link: { href: "/gap-fill", label: "تمرین جای خالی 📝" },
    chips: ["سرنخ 💡", "جواب را ببین 👀", "تمام ✋"],
    ctx: { kind: "gap-drill", id: q.id, before: q.before, after: q.after, answer: q.answer, hint: q.hint, fa: q.fa, tries: 0, score, answered },
  };
}

function nextGap(score: number, answered: number, excludeId: string, prefix: string): TutorReplyFull {
  const q = pickGap(excludeId);
  if (!q) {
    return {
      text: `${prefix}🏁 تمرین تمام شد! امتیاز نهایی: ${faNum(score)} از ${faNum(answered)}.`,
      link: { href: "/gap-fill", label: "ادامه در صفحهٔ جای خالی 📝" },
      chips: ["تمرین جای خالی ✍️", "تمرین ترجمه 🔁", "💡 یه نکته بگو"],
      ctx: null,
    };
  }
  return gapReply(q, score, answered, prefix);
}

function pickTranslate(excludeEn?: string): { en: string; fa: string } | null {
  const pool = TRANSLATE_SENTENCES.filter((s) => {
    const n = s.en.split(/\s+/).length;
    return n >= 3 && n <= 12 && s.en !== excludeEn;
  });
  if (!pool.length) return null;
  const s = pool[Math.floor(Math.random() * pool.length)];
  return { en: s.en, fa: s.fa };
}

function translateReply(t: { en: string; fa: string }, score: number, answered: number, prefix = ""): TutorReplyFull {
  return {
    text: `${prefix}🔁 تمرین ترجمه — امتیاز: ${faNum(score)}\n\nاین جمله را انگلیسی بنویس:\n🇮🇷 ${t.fa}\n\n«راهنما» شکل کلمه‌ها را نشان می‌دهد؛ «جواب» پاسخ کامل. پایان: «تمام»`,
    link: { href: "/translate", label: "تمرین ترجمه 🔁" },
    chips: ["راهنما 💡", "جواب را ببین 👀", "تمام ✋"],
    ctx: { kind: "translate-drill", en: t.en, fa: t.fa, tries: 0, score, answered },
  };
}

function nextTranslate(score: number, answered: number, excludeEn: string, prefix: string): TutorReplyFull {
  const t = pickTranslate(excludeEn);
  if (!t) {
    return {
      text: `${prefix}🏁 تمرین تمام شد! امتیاز نهایی: ${faNum(score)} از ${faNum(answered)}.`,
      link: { href: "/translate", label: "ادامه در صفحهٔ ترجمه 🔁" },
      chips: ["تمرین ترجمه 🔁", "تمرین جای خالی ✍️", "💡 یه نکته بگو"],
      ctx: null,
    };
  }
  return translateReply(t, score, answered, prefix);
}

/** ورودی‌های صریح — در ابتدای smartAnswer صدا زده می‌شود. */
export function tutorRound12(raw: string, _opts: TutorOpts = {}): TutorReplyFull | null {
  const q = raw.trim();
  if (/تمرین جای خالی|جای خالی (?:تمرین|بگیر)|جای خالی تایپی/i.test(q)) {
    const g = pickGap();
    if (!g) return null;
    return gapReply(g, 0, 0);
  }
  if (/تمرین ترجمه|ترجمه (?:تمرین|بگیر)|از من ترجمه بخواه/i.test(q)) {
    const t = pickTranslate();
    if (!t) return null;
    return translateReply(t, 0, 0);
  }
  return null;
}

/** پیگیری دو حالت تایپی — در ابتدای smartAnswer صدا زده می‌شود. */
export function round12Answer(raw: string, opts: TutorOpts = {}): TutorReplyFull | null {
  const ctx = opts.ctx ?? null;
  const q = raw.trim();
  if (!ctx || !q) return null;

  // ── تمرین جای خالی ──
  if (ctx.kind === "gap-drill") {
    const c = ctx as GapCtx;
    if (STOP.test(q)) {
      return {
        text: `✋ تمرین متوقف شد — امتیاز: ${faNum(c.score)} از ${faNum(c.answered)}.`,
        chips: ["تمرین جای خالی ✍️", "تمرین ترجمه 🔁", "💡 یه نکته بگو"],
        ctx: null,
      };
    }
    if (/سرنخ|راهنما|hint/i.test(q)) {
      return {
        text: `💡 سرنخ: ${c.hint}\n\n${c.before}___${c.after}`,
        chips: ["جواب را ببین 👀", "تمام ✋"],
        ctx: c,
      };
    }
    if (/جواب|نمایش|بلد نیستم/.test(q)) {
      return nextGap(c.score, c.answered + 1, c.id, `👀 جواب: «${c.answer}» — جملهٔ بعدی! `);
    }
    const guess = normEn(q.replace(/[^A-Za-z' -]/g, " ")).split(/\s+/)[0] ?? "";
    if (guess === normEn(c.answer)) {
      return nextGap(c.score + 1, c.answered + 1, c.id, `✅ درست! «${c.answer}» — امتیاز +۱. `);
    }
    const tries = c.tries + 1;
    if (tries >= 2) {
      return nextGap(c.score, c.answered + 1, c.id, `👀 جواب درست: «${c.answer}» — جملهٔ بعدی! `);
    }
    return {
      text: `🤔 هنوز درست نیست. سرنخ: ${c.hint}\nیک بار دیگر امتحان کن!`,
      chips: ["جواب را ببین 👀", "تمام ✋"],
      ctx: { ...c, tries },
    };
  }

  // ── تمرین ترجمه ──
  if (ctx.kind === "translate-drill") {
    const c = ctx as TranslateCtx;
    if (STOP.test(q)) {
      return {
        text: `✋ تمرین متوقف شد — امتیاز: ${faNum(c.score)} از ${faNum(c.answered)}.`,
        chips: ["تمرین ترجمه 🔁", "تمرین جای خالی ✍️", "💡 یه نکته بگو"],
        ctx: null,
      };
    }
    if (/راهنما|سرنخ|hint/i.test(q)) {
      return {
        text: `💡 شکل جمله: ${maskSentence(c.en)}\n\n🇮🇷 ${c.fa}`,
        chips: ["جواب را ببین 👀", "تمام ✋"],
        ctx: c,
      };
    }
    if (/جواب|نمایش|بلد نیستم/.test(q)) {
      return nextTranslate(c.score, c.answered + 1, c.en, `👀 پاسخ: ${c.en}\n\nجملهٔ بعدی! `);
    }
    if (!/[A-Za-z]{2,}/.test(q)) {
      return {
        text: `💬 جواب را انگلیسی بنویس:\n🇮🇷 ${c.fa}\n\n«راهنما» هم می‌توانی بگویی.`,
        chips: ["راهنما 💡", "جواب را ببین 👀", "تمام ✋"],
        ctx: c,
      };
    }
    const check = checkTranslation(c.en, q);
    if (check.ok) {
      return nextTranslate(c.score + 1, c.answered + 1, c.en, `${check.feedback} (${faNum(check.pct)}٪)\n✅ ${c.en}\n\n`);
    }
    const tries = c.tries + 1;
    if (tries >= 2) {
      return nextTranslate(c.score, c.answered + 1, c.en, `👀 پاسخ درست: ${c.en}\n\nجملهٔ بعدی! `);
    }
    return {
      text: `${check.feedback} (${faNum(check.pct)}٪)\n🇮🇷 ${c.fa}\n\nیک بار دیگر بنویس یا «راهنما» بگو.`,
      chips: ["راهنما 💡", "جواب را ببین 👀", "تمام ✋"],
      ctx: { ...c, tries },
    };
  }

  return null;
}