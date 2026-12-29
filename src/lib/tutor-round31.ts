/**
 * دور سی‌ویکم معلم هوشمند — «۵ واژهٔ کلیدی برای موقعیت».
 * کاربر می‌گوید «۵ واژهٔ کلیدی برای رستوران» یا «کلمات مهم برای سفر»؛
 * معلم نزدیک‌ترین بستهٔ واژه را پیدا می‌کند و پنج واژهٔ کلیدی آن را با ترجمه و تلفظ می‌دهد.
 * فقط با نشانهٔ صریح فعال می‌شود تا intentهای موجود («چطور بگم…؟»، کارت واژه، تخمین واژگان) دست‌نخورده بمانند.
 */
import { WORD_PACKS } from "./word-packs";
import type { TutorReply } from "./tutor";

/** نشانهٔ صریح درخواستِ واژه‌های کلیدی یک موقعیت. */
const INTENT =
  /واژه.?های?\s*(?:کلیدی|ضروری|مهم)|کلمات?\s*(?:کلیدی|ضروری|مهم)|۵\s*(?:واژه|کلمه|تا)|5\s*words?|key\s*words?|starter\s*words?/i;
/** عبارت‌هایی که در حیطهٔ این ماژول نیستند. */
const AVOID = /چطور بگم|چی بگم|ترجمه کن|معنی (?:کلمه|واژه)|کارت\s*(?:واژه|مطالعه)|دایرهٔ?\s*واژگان/i;

const STOP = new Set([
  "واژه", "واژه‌های", "واژههای", "کلمات", "کلمه", "کلیدی", "ضروری", "مهم", "برای", "درباره", "دربارهٔ",
  "موضوع", "موقعیت", "لطفا", "لطفاً", "بگو", "بده", "نشان", "چی", "چیه", "چیست", "۵", "5", "تا", "واژه‌ی",
]);

/** موضوعِ موقعیت را از پرسش بیرون می‌کشد. */
function extractTopic(q: string): string[] {
  return q
    .replace(/[؟?!.،:؛]/g, " ")
    .split(/\s+/)
    .map((w) => w.trim())
    .filter((w) => w && !STOP.has(w) && w.length > 1);
}

/** نزدیک‌ترین بستهٔ واژه به موضوع را با امتیازدهی واکشی می‌کند. */
function pickPack(tokens: string[]) {
  let best: (typeof WORD_PACKS)[number] | null = null;
  let bestScore = 0;
  for (const p of WORD_PACKS) {
    let score = 0;
    for (const t of tokens) {
      if (p.titleFa.includes(t)) score += 3;
      for (const w of p.words) {
        if (w.fa.includes(t) || w.en.toLowerCase() === t.toLowerCase()) score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = p;
    }
  }
  return bestScore > 0 ? best : null;
}

export function tutorRound31(raw: string): TutorReply | null {
  const q = raw.replace(/\u200c/g, " ").trim();
  if (!q || !INTENT.test(q) || AVOID.test(q)) return null;

  const tokens = extractTopic(q);
  const pack = tokens.length ? pickPack(tokens) : null;

  if (!pack) {
    return {
      text:
        "🔑 پنج واژهٔ کلیدی برای موقعیت\n" +
        "موضوع یا موقعیت را بگو تا نزدیک‌ترین بستهٔ واژه را پیدا کنم؛ مثلاً «۵ واژهٔ کلیدی برای رستوران» یا «کلمات مهم برای فرودگاه».\n" +
        "برای هر واژه، ترجمه و تلفظ را هم می‌آورم.",
      link: { href: "/flashcards", label: "فلش‌کارت موضوعی 🃏" },
      chips: ["۵ واژهٔ کلیدی برای فرودگاه", "کلمات مهم برای رستوران", "دایرهٔ واژگانم چقدره؟"],
    };
  }

  const five = pack.words.slice(0, 5);
  const body = five.map((w) => `• ${w.en} — ${w.fa} (${w.ph})`).join("\n");

  return {
    text:
      `${pack.emoji} پنج واژهٔ کلیدی «${pack.titleFa}» (سطح ${pack.level}):\n` +
      body +
      "\n\n🎯 تمرین: هر واژه را سه بار بلند بگو و یک جملهٔ کوتاه با آن بساز.",
    link: { href: "/flashcards", label: "فلش‌کارت این موضوع 🃏" },
    chips: ["۵ واژهٔ کلیدی برای فرودگاه", "کارت واژه بساز برای airport", "چطور بگم چقدر است؟"],
  };
}
