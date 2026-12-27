import type { TutorOpts, TutorReplyFull } from "./tutor";
import { STATS, faNum } from "./stats";
import { CORE_WORDS } from "./core-words";
import { TRANSFORM_ITEMS, TRANSFORM_TYPES, isTransformCorrect, type TransformType } from "./transform";
import { dueErrors, entryKey, errorMatches, readErrorLog, ERROR_LOG_KEY } from "./error-log";
import { lintWriting } from "./writing-lint";

/** توانایی‌های دور پنجم استاد هوهو: دفتر اشتباهات، تبدیل جملهٔ تعاملی، چالش واژهٔ طلایی. */

const escapeRegExp = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function readLog(opts: TutorOpts) {
  const raw = typeof localStorage === "undefined" ? null : localStorage.getItem(ERROR_LOG_KEY);
  return readErrorLog(raw);
}

/* ---------------- ۱) مرور دفتر اشتباهات ---------------- */

const ERROR_TRIGGER = /(?:دفتر\s*اشتباهات|اشتباه(?:های|ها|م|م رو|م را)\s*(?:من|م؟)?\s*(?:را\s*)?(?:مرور|ببین|نشان|چیه|چیست|چقدر)|چه\s*اشتباه(?:هایی|ی)\s*(?:کردم|داشتم)|مرور\s*اشتباه(?:های|م))/i;

function errorLogReview(raw: string, opts: TutorOpts): TutorReplyFull | null {
  if (!ERROR_TRIGGER.test(raw)) return null;
  const entries = readLog(opts);
  const due = dueErrors(entries);
  if (!entries.length) {
    return {
      text: "📓 دفتر اشتباهات تو هنوز خالی است.\nوقتی در «تصحیح‌گر نوشته» متنی را بررسی می‌کنی، روی «📓 ذخیره در دفتر اشتباهات» کلیک کن تا غلط‌هایت اینجا بیایند و با مرور فاصله‌دار ریشه‌کن شوند.",
      link: { href: "/writing-check", label: "تصحیح‌گر نوشته 🪄" },
      chips: ["🪄 این متن را تصحیح کن: I am agree with you.", "📊 گزارش پیشرفتم"],
      ctx: null,
    };
  }
  const rows = due.slice(0, 4).map((e, i) => `${faNum(i + 1)}) ❌ ${e.wrong}\n   ✅ ${e.right}${e.note ? `\n   💡 ${e.note}` : ""}`).join("\n");
  const first = due[0];
  const lines = [
    `📓 دفتر اشتباهات تو: ${faNum(entries.length)} مورد ثبت شده، ${faNum(due.length)} مورد امروز آمادهٔ مرور است.`,
    rows ? `\n${rows}` : "\n🎉 امروز موردی برای مرور نداری؛ فردا برگرد یا یک اشتباه تازه ثبت کن.",
    first ? `\n🧪 حالا اولین مورد را خودت درست بنویس:\n«${first.wrong}»\n(پاسخ را مستقیم همینجا بفرست)` : "",
  ];
  return {
    text: lines.filter(Boolean).join("\n"),
    link: { href: "/error-log", label: "باز کردن دفتر اشتباهات 📓" },
    chips: first ? ["👁️ پاسخ را ببین", "🔄 تمرین تبدیل جمله", "📊 گزارش پیشرفتم"] : ["🔄 تمرین تبدیل جمله", "🪄 تصحیح نوشته"],
    ctx: first ? { kind: "error-review", id: first.id, wrong: first.wrong, right: first.right, note: first.note } : null,
  };
}

/* ---------------- ۲) تمرین تبدیل جملهٔ تعاملی ---------------- */

const TRANSFORM_TRIGGER = /(?:تبدیل\s*جمله|مجهول.?سازی|نقل\s*قول|شرطی\s*(?:سازی|تمرین)|بازنویسی|ترکیب\s*جمله|تمرین\s*ساختار|send\s*me\s*a\s*transformation)/i;

function transformDrill(raw: string, opts: TutorOpts): TutorReplyFull | null {
  if (!TRANSFORM_TRIGGER.test(raw)) return null;
  const type: TransformType | null = /مجهول|passive/i.test(raw) ? "passive"
    : /نقل\s*قول|reported/i.test(raw) ? "reported"
      : /شرطی|وارونگی|conditional/i.test(raw) ? "conditional"
        : /بازنویسی|مقایسه|rewrite/i.test(raw) ? "rewrite"
          : /ترکیب|combine/i.test(raw) ? "combine" : null;
  const pool = TRANSFORM_ITEMS.filter((x) => !type || x.type === type);
  if (!pool.length) return null;
  const prevId = opts.ctx?.kind === "transform" ? opts.ctx.id : null;
  const seed = prevId ? TRANSFORM_ITEMS.findIndex((x) => x.id === prevId) + 1 : 0;
  const item = pool[seed % pool.length];
  const label = TRANSFORM_TYPES.find((t) => t.id === item.type)?.label ?? "";
  return {
    text: `🔄 تمرین تبدیل جمله (${label} • ${item.level}):\n«${item.sourceEn}»\n\n🎯 ${item.promptFa}.\nجملهٔ تبدیل‌شده را همینجا بنویس تا کلمه‌به‌کلمه بررسی‌اش کنم.`,
    speakEn: item.sourceEn,
    link: { href: "/transform", label: `آزمایشگاه تبدیل جمله (${faNum(STATS.transformItems)} تمرین) 🔄` },
    chips: ["💡 سرنخ بده", "👁️ پاسخ را ببین", "تمرین تبدیل جملهٔ بعدی 🔄"],
    ctx: { kind: "transform", id: item.id, sourceEn: item.sourceEn, promptFa: item.promptFa, answerEn: item.answerEn, alternatives: item.alternatives },
  };
}

/* ---------------- ۳) چالش واژهٔ طلایی ---------------- */

const WORD_CHALLENGE_TRIGGER = /(?:واژهٔ\s*(?:امروز|طلایی|ناآشنا|بلد\s*نیستم)|چالش\s*واژه|با\s*یک\s*واژه\s*جمله\s*بساز|از\s*واژه‌های\s*طلایی\s*(?:آزمون|تمرین)|تازه\s*ترین\s*واژه)/i;

function wordChallenge(raw: string, opts: TutorOpts): TutorReplyFull | null {
  if (!WORD_CHALLENGE_TRIGGER.test(raw)) return null;
  const known = new Set<string>();
  try {
    const arr = typeof localStorage === "undefined" ? null : JSON.parse(localStorage.getItem("lf_core_known") || "[]");
    if (Array.isArray(arr)) arr.forEach((x) => { if (typeof x === "string") known.add(x); });
  } catch {}
  const pool = CORE_WORDS.filter((w) => !known.has(w.en));
  const list = pool.length ? pool : CORE_WORDS;
  const day = Math.floor(Date.now() / 86400000);
  const w = list[(day * 11 + raw.length) % list.length];
  return {
    text: `💎 چالش واژهٔ امروز (باند ${faNum(w.band)}):\n${w.en}  ${w.ph}\nمعنی: ${w.fa}\nمثال: ${w.exEn}\n\n✍️ حالا یک جملهٔ تازه دربارهٔ زندگیِ خودت با «${w.en}» بنویس و همینجا بفرست تا بررسی‌اش کنم.`,
    speakEn: w.exEn,
    link: { href: "/core-words", label: `واژه‌های طلایی (${faNum(STATS.coreWords)}) 💎` },
    chips: ["💡 سرنخ بده", "👁️ پاسخ را ببین", "واژهٔ دیگری بده 💎"],
    ctx: { kind: "word-drill", en: w.en, fa: w.fa, exEn: w.exEn },
  };
}

/* ---------------- پیگیری پاسخ کاربر ---------------- */

export function round5Answer(raw: string, opts: TutorOpts = {}): TutorReplyFull | null {
  const ctx = opts.ctx;
  if (ctx?.kind === "transform") {
    if (/سرنخ/.test(raw)) {
      return {
        text: `💡 سرنخ برای «${ctx.sourceEn}»:\n${ctx.promptFa}. پیش از نوشتن، زمانِ جملهٔ اصلی را حفظ کن و فاعل/مفعول را مشخص کن.`,
        link: { href: "/transform", label: "آزمایشگاه تبدیل جمله 🔄" },
        chips: ["👁️ پاسخ را ببین", "تمرین تبدیل جملهٔ بعدی 🔄"],
        ctx,
      };
    }
    if (/پاسخ را ببین|پاسخ چیه|نمونه/.test(raw)) {
      return {
        text: `👁️ پاسخ نمونه:\n${ctx.answerEn}${ctx.alternatives?.length ? `\n\nشکل‌های جایگزینِ درست: ${ctx.alternatives.join(" | ")}` : ""}\n\nحالا آن را بلند بخوان و یک بار بدون نگاه کردن بنویس.`,
        speakEn: ctx.answerEn,
        link: { href: "/transform", label: "تمرین‌های بیشتر 🔄" },
        chips: ["تمرین تبدیل جملهٔ بعدی 🔄", "🪄 تصحیح نوشته"],
        ctx: null,
      };
    }
    const hasEnglish = /[A-Za-z]{3,}/.test(raw);
    if (hasEnglish) {
      const good = isTransformCorrect(raw, ctx);
      if (good) {
        return {
          text: `🎉 عالی! تبدیل دقیق بود:\n${ctx.answerEn}\n\nهمین الگو را در آزمایشگاه تبدیل جمله با سطح بالاتر تمرین کن.`,
          speakEn: ctx.answerEn,
          link: { href: "/transform", label: "تمرین بعدی 🔄" },
          chips: ["تمرین تبدیل جملهٔ بعدی 🔄", "📊 گزارش پیشرفتم"],
          ctx: null,
        };
      }
      const d = lintWriting(raw);
      return {
        text: `✏️ نزدیک بود! پاسخِ نمونه:\n${ctx.answerEn}\n${d.issues.length ? `\n🔧 نکته‌های نوشتهٔ تو:\n${d.issues.slice(0, 3).map((it) => `• ${it.wrong ? `${it.wrong} → ${it.right ?? "بهبود"}` : it.wrong} — ${it.note}`).join("\n")}` : ""}\n\n🧪 دوباره بنویس یا بگو «👁️ پاسخ را ببین».`,
        speakEn: ctx.answerEn,
        link: { href: "/transform", label: "آزمایشگاه تبدیل جمله 🔄" },
        chips: ["💡 سرنخ بده", "👁️ پاسخ را ببین", "تمرین تبدیل جملهٔ بعدی 🔄"],
        ctx,
      };
    }
  }

  if (ctx?.kind === "error-review") {
    if (/پاسخ را ببین|پاسخ چیه|نمونه/.test(raw)) {
      return {
        text: `👁️ شکل درست:\n${ctx.right}${ctx.note ? `\n💡 ${ctx.note}` : ""}\n\nهمین مورد را فردا در دفتر اشتباهات مرور می‌کنی تا قفل شود.`,
        speakEn: ctx.right,
        link: { href: "/error-log", label: "دفتر اشتباهات 📓" },
        chips: ["دفتر اشتباهاتم را مرور کن 📓", "🔄 تمرین تبدیل جمله"],
        ctx: null,
      };
    }
    if (/[A-Za-z]{3,}/.test(raw)) {
      if (errorMatches(raw, ctx)) {
        return {
          text: `🎉 آفرین! درست نوشتی:\n${ctx.right}\nیک بار بلندش هم بخوان تا در حافظهٔ گفتاریت قفل شود.`,
          speakEn: ctx.right,
          link: { href: "/error-log", label: "دفتر اشتباهات 📓" },
          chips: ["دفتر اشتباهاتم را مرور کن 📓", "💎 چالش واژهٔ امروز"],
          ctx: null,
        };
      }
      return {
        text: `✏️ هنوز کمی فاصله دارد. پاسخِ درست:\n${ctx.right}${ctx.note ? `\n💡 ${ctx.note}` : ""}\n\nدفتر اشتباهات، همین مورد را فردا دوباره پیشت می‌آورد.`,
        speakEn: ctx.right,
        link: { href: "/error-log", label: "دفتر اشتباهات 📓" },
        chips: ["👁️ پاسخ را ببین", "دفتر اشتباهاتم را مرور کن 📓"],
        ctx: null,
      };
    }
  }

  if (ctx?.kind === "word-drill") {
    if (/پاسخ را ببین|مثال|سرنخ/.test(raw)) {
      return {
        text: `💡 مثالِ «${ctx.en}» (${ctx.fa}):\n${ctx.exEn}\n\nحالا الگو را با فاعل خودت (I / My friend / We) بازنویسی کن.`,
        speakEn: ctx.exEn,
        link: { href: "/core-words", label: "واژه‌های طلایی 💎" },
        chips: ["🪄 تصحیح نوشته", "واژهٔ دیگری بده 💎"],
        ctx: null,
      };
    }
    if (/[A-Za-z]{3,}/.test(raw)) {
      const hasWord = new RegExp(`\\b${escapeRegExp(ctx.en)}\\b`, "i").test(raw);
      const r = lintWriting(raw);
      return {
        text: hasWord
          ? `✅ از «${ctx.en}» درست استفاده کردی! ${r.issues.length ? `\n🔧 یک نکتهٔ کوچک:\n${r.issues.slice(0, 2).map((it) => `• ${it.wrong ? `${it.wrong} → ${it.right ?? "بهبود"}` : it.wrong}`).join("\n")}` : "و غلط گرامری واضحی هم نداشت.\n\n💾 جمله‌ات را در تصحیح‌گر هم چک کن تا قفل شود."}`
          : `💎 جمله‌ات را خواندم، ولی واژهٔ «${ctx.en}» در آن نیامد. دوباره سعی کن و حتماً این کلمه را در جمله به کار ببر:\nمثال: ${ctx.exEn}`,
        speakEn: hasWord ? raw : ctx.exEn,
        link: { href: "/writing-check", label: "تصحیح‌گر نوشته 🪄" },
        chips: ["💡 مثال بده", "واژهٔ دیگری بده 💎"],
        ctx: null,
      };
    }
  }

  return null;
}

export function tutorRound5(raw: string, opts: TutorOpts = {}): TutorReplyFull | null {
  return errorLogReview(raw, opts) ?? transformDrill(raw, opts) ?? wordChallenge(raw, opts);
}

/** تعداد اشتباه‌های آمادهٔ مرور برای گزارش پیشرفت. */
export function pendingErrorCount(opts: TutorOpts = {}): number {
  return dueErrors(readLog(opts)).length;
}

/** یکسان‌سازی کلید اشتباه (برای جلوگیری از ثبت تکراری توسط معلم). */
export { entryKey };
