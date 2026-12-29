/**
 * دور سی‌ام معلم هوشمند — «تخمین دایرهٔ واژگان».
 * کاربر می‌گوید «دایرهٔ واژگانم چقدره؟» یا «چند تا کلمه می‌دانم؟»؛
 * معلم یک نمونهٔ ۱۲ واژه‌ای از ۶ باند سطحی می‌دهد و جدولِ «تعداد تیک → سطح CEFR» را
 * به همراه تخمین اندازهٔ واژگان نشان می‌دهد.
 * فقط با نشانهٔ صریح فعال می‌شود تا intentهای موجود دست‌نخورده بمانند.
 */
import { CORE_WORDS } from "./core-words";
import type { TutorReply } from "./tutor";

/** نشانهٔ صریح درخواستِ تخمین دایرهٔ واژگان. */
const INTENT =
  /دایرهٔ?\s*(?:واژگان|واژه|لغات|کلمات)|اندازهٔ?\s*(?:واژگان|دایرهٔ?\s*واژه)|چند\s*(?:تا\s*)?(?:کلمه|واژه|لغت)\s*(?:می.?دان|می.?دون|بلدم|می.?شناسم)|vocabulary\s*size|برآورد\s*(?:واژگان|دایره)/i;
/** عبارت‌هایی که در حیطهٔ این ماژول نیستند. */
const AVOID = /چطور بگم|چی بگم|ترجمه|معنی (?:کلمه|واژه)|کارت\s*(?:واژه|مطالعه)/i;

const BAND_FA = ["۱", "۲", "۳", "۴", "۵", "۶"];
const BAND_NAME: Record<number, string> = {
  1: "پایه",
  2: "زندگی روزمره",
  3: "گسترش",
  4: "قدرت (C1/C2)",
  5: "روانی و تعامل",
  6: "خانه، خرید و مدرسه",
};

/** دو واژهٔ نمونه از هر باند (انتخاب قطعی و تکرارشدنی). */
function sample(band: number): string[] {
  const list = CORE_WORDS.filter((w) => w.band === band);
  if (list.length === 0) return [];
  const a = list[Math.floor(list.length * 0.2)];
  const b = list[Math.floor(list.length * 0.6)];
  return a === b ? [a.en] : [a.en, b.en];
}

/** جدول برآورد: تعداد تیک → سطح و اندازهٔ تقریبی واژگان. */
const LEVELS: { min: number; max: number; cefr: string; size: string }[] = [
  { min: 0, max: 2, cefr: "A1", size: "~۵۰۰ واژه" },
  { min: 3, max: 5, cefr: "A2", size: "~۱٬۰۰۰ واژه" },
  { min: 6, max: 8, cefr: "B1", size: "~۲٬۰۰۰ واژه" },
  { min: 9, max: 10, cefr: "B2", size: "~۴٬۰۰۰ واژه" },
  { min: 11, max: 11, cefr: "C1", size: "~۸٬۰۰۰ واژه" },
  { min: 12, max: 12, cefr: "C2", size: "~۱۶٬۰۰۰ واژه" },
];

export function tutorRound30(raw: string): TutorReply | null {
  const q = raw.replace(/\u200c/g, " ").trim();
  if (!q || !INTENT.test(q) || AVOID.test(q)) return null;

  const lines = [1, 2, 3, 4, 5, 6].map((b) => {
    const s = sample(b);
    return `• باند ${BAND_FA[b - 1]} (${BAND_NAME[b]}): ${s.join(" ، ")}`;
  });

  const table = LEVELS.map((l) => {
    const range = l.min === l.max ? `${l.min}` : `${l.min}–${l.max}`;
    return `• ${range} تیک → ${l.cefr} (${l.size})`;
  });

  const text =
    "📊 تخمین دایرهٔ واژگان تو\n" +
    "این ۱۲ واژه از ۶ باند سطحی‌اند. هر واژه‌ای را که «بی‌کمک دیکشنری و بی‌معطلی» بلدی، تیک بزن:\n" +
    lines.join("\n") +
    "\n\n🔢 برآورد از روی تعداد تیک‌ها:\n" +
    table.join("\n") +
    "\n\n💡 این یک تخمین سریع است؛ هرچه تیک‌های باندهای بالا بیشتر باشد سطح واژگانت بالاتر است. باندِ ضعیفت را هدفمند تمرین کن.";

  return {
    text,
    link: { href: "/core-words", label: "۵۰۰ واژهٔ طلایی ✨" },
    chips: ["یک واژه پیشرفته یادم بده", "برنامه هفتگی بساز", "من کجای مسیرم؟"],
  };
}
