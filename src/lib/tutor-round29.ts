/**
 * دور بیست‌ونهم معلم هوشمند — «کارت مطالعهٔ واژه».
 * کاربر می‌گوید «کارت واژه بساز برای book» یا «کارت مطالعهٔ واژه time»؛
 * معلم یک کارت کامل می‌سازد: معنی، تلفظ، باند سطح، مثال، متضاد و سه تمرین.
 * فقط با نشانهٔ صریح «کارت واژه/مطالعه/study card» فعال می‌شود تا intentهای
 * موجودِ «معنی واژه» و ترجمه دست‌نخورده بمانند.
 */
import { CORE_BANDS, CORE_WORDS } from "./core-words";
import { findAntonymPair, type TutorReply } from "./tutor";
import { faNum } from "./fa-num";

/** نشانهٔ صریح درخواستِ کارت مطالعهٔ واژه. */
const INTENT =
  /(?:کارت|برگه)\s*(?:مطالعه|واژه|کلمه|لغت)|کارت\s*واژه|study\s*card|word\s*card|flash\s*card/i;
/** عبارت‌هایی که در حیطهٔ این ماژول نیستند. */
const AVOID = /چطور بگم|چی بگم|چی می.?شه|ترجمه کن|معنی (?:کلمه|واژه)|تلفظ (?:کلمه|واژه)/;

/** نخستین واژه/عبارت لاتین را (پس از حذف نشانهٔ لاتین) از پرسش بیرون می‌کشد. */
function extractWord(q: string): string | null {
  const cleaned = q.replace(/study\s*card|word\s*card|flash\s*card/gi, " ");
  const m = cleaned.match(/[a-zA-Z][a-zA-Z'-]*(?:\s+[a-zA-Z][a-zA-Z'-]*){0,2}/);
  return m ? m[0].trim() : null;
}

const BAND_LABEL: Record<number, string> = Object.fromEntries(
  CORE_BANDS.map((b) => [b.id, b.label]),
);

export function tutorRound29(raw: string): TutorReply | null {
  const q = raw.replace(/\u200c/g, " ").trim();
  if (!q || !INTENT.test(q) || AVOID.test(q)) return null;

  const word = extractWord(q);
  if (!word) {
    return {
      text:
        "📇 کارت مطالعهٔ واژه\n" +
        "نام واژهٔ انگلیسی را همراه درخواستت بنویس؛ مثلاً «کارت واژه بساز برای book».\n" +
        "من معنی، تلفظ، سطح، مثال، متضاد و سه تمرین را در یک کارت برایت می‌چینم.",
      link: { href: "/core-words", label: "واژه‌های طلایی ✨" },
      chips: ["کارت واژه time بساز", "یک واژه پیشرفته یادم بده", "چطور بگم کتاب؟"],
    };
  }

  const lower = word.toLowerCase();
  const first = lower.split(/\s+/)[0];
  const cw =
    CORE_WORDS.find((w) => w.en.toLowerCase() === lower) ??
    CORE_WORDS.find((w) => w.en.toLowerCase() === first);

  if (!cw) {
    return {
      text:
        `📇 کارت مطالعهٔ واژه: «${word}»\n` +
        `این واژه در فهرست ${faNum(CORE_WORDS.length)} واژهٔ طلایی نبود، ولی همین روش را برایش اجرا کن:\n` +
        `• معنی فارسی را از دیکشنری بگیر و کنار واژه بنویس.\n` +
        `• تلفظ را با دیکشنری آنلاین گوش کن و سه بار بلند تکرار کن.\n` +
        `• یک مثالِ ساده بساز: «I use ${first} every day.»\n` +
        `• متضاد و هم‌خانواده‌اش را در دو ستون یادداشت کن.\n\n` +
        "🎯 تمرین: با این واژه یک جملهٔ مثبت، یک منفی و یک سؤال بساز.",
      link: { href: "/core-words", label: "فهرست واژه‌های طلایی ✨" },
      chips: ["کارت واژه time بساز", "یک واژه پیشرفته یادم بده", "چطور بگم کتاب؟"],
    };
  }

  const bandLabel = BAND_LABEL[cw.band] ?? `باند ${cw.band}`;
  const pair = findAntonymPair(cw.en);
  let antonym = "";
  if (pair) {
    if (pair[0].toLowerCase() === cw.en.toLowerCase()) antonym = `\n• متضاد: ${pair[2]} (${pair[3]})`;
    else if (pair[2].toLowerCase() === cw.en.toLowerCase()) antonym = `\n• متضاد: ${pair[0]} (${pair[1]})`;
  }

  const text =
    `📇 کارت مطالعهٔ واژه: «${cw.en}»\n` +
    `• معنی: ${cw.fa}\n` +
    `• تلفظ: ${cw.ph}\n` +
    `• سطح: ${bandLabel}\n` +
    `• مثال: ${cw.exEn}${antonym}\n\n` +
    "🎯 سه تمرین سریع:\n" +
    `1) واژه را سه بار بلند بگو و بلافاصله در یک جملهٔ خودت به کار ببر.\n` +
    `2) یک جملهٔ منفی و یک سؤال با «${cw.en}» بساز.\n` +
    `3) یک هم‌خانواده یا واژهٔ مرتبطش را پیدا کن و در دفتر واژه بنویس.`;

  return {
    text,
    link: { href: "/core-words", label: "واژه‌های طلایی ✨" },
    chips: ["کارت واژه house بساز", "یک واژه پیشرفته یادم بده", "چطور بگم کتاب؟"],
  };
}
