/**
 * دور سی‌ونهم معلم هوشمند — «شبکهٔ واژه».
 * کاربر می‌گوید «شبکهٔ واژه big» یا «همه چیز دربارهٔ کلمه happy»؛
 * معلم همهٔ رابطه‌های آن واژه را یک‌جا می‌آورد: مترادف‌ها، متضادها، هم‌نشینی‌ها
 * و یک تمرین کوتاه — تا کاربر واژه را در «شبکهٔ معنایی» یاد بگیرد، نه تک‌تک.
 * فقط با نشانهٔ صریحِ «شبکهٔ واژه/خانوادهٔ واژه/همه چیز درباره» فعال می‌شود.
 */
import { ANTONYM_PAIRS } from "./tutor";
import { SYNONYMS } from "./tutor-round14";
import { COLLOCATIONS } from "./collocations";
import type { TutorReply } from "./tutor";

/** نشانهٔ صریحِ درخواستِ شبکهٔ واژه. */
const INTENT =
  /شبکهٔ?\s*واژه|خانوادهٔ?\s*واژه|همه\s*چیز\s*(?:درباره|از|راجع به)\s*(?:کلمه|واژه)|word\s*(?:network|web|family)/i;
/** عبارت‌هایی که در حیطهٔ این ماژول نیستند (آزمون به ماژول‌های آزمون می‌رود). */
const AVOID = /چطور بگم|چی بگم|ترجمه|آزمون|امتحان|کوییز|quiz|تست/i;

/** استخراج واژهٔ هدف (آخرین توکنِ انگلیسی‌ای که حداقل ۲ حرف دارد). */
function target(raw: string): string {
  const en = raw.toLowerCase().match(/[a-z][a-z'-]{1,}/g);
  return en?.length ? en[en.length - 1] : "";
}

/** مترادف‌های واژه از جدول SYNONYMS. */
function synonymsOf(w: string): string[] {
  const out: string[] = [];
  for (const [a, b] of SYNONYMS) {
    if (a === w) out.push(b);
    else if (b === w) out.push(a);
  }
  return out;
}

/** متضادهای واژه از جدول ANTONYM_PAIRS (فرمت: en1, fa1, en2, fa2). */
function antonymsOf(w: string): { en: string; fa: string }[] {
  const out: { en: string; fa: string }[] = [];
  for (const [a, faA, c, faC] of ANTONYM_PAIRS) {
    if (a === w) out.push({ en: c, fa: faC });
    else if (c === w) out.push({ en: a, fa: faA });
  }
  return out;
}

/** هم‌نشینی‌های واژه (فعلِ هم‌نشینی یا عبارتی که با واژه شروع می‌شود). */
function collocationsOf(w: string): string[] {
  const out: string[] = [];
  for (const c of COLLOCATIONS) {
    const en = c.en.toLowerCase();
    if (c.verb.toLowerCase() === w || en === w || en.startsWith(w + " ")) {
      out.push(`${c.en} (${c.fa})`);
    }
    if (out.length >= 5) break;
  }
  return out;
}

export function tutorRound39(raw: string): TutorReply | null {
  const q = raw.replace(/\u200c/g, " ").trim();
  if (!q || !INTENT.test(q) || AVOID.test(q)) return null;

  const w = target(q);
  if (!w) {
    return {
      text: "🕸️ برای ساختن شبکهٔ واژه، خودِ واژهٔ انگلیسی را بگو — مثلاً «شبکهٔ واژه big» یا «همه چیز دربارهٔ کلمه happy». مترادف‌ها، متضادها و هم‌نشینی‌هایش را یک‌جا می‌آورم.",
      chips: ["🕸️ شبکهٔ واژه big", "🕸️ شبکهٔ واژه happy", "💡 یه نکته بگو"],
    };
  }

  const syns = synonymsOf(w);
  const ants = antonymsOf(w);
  const cols = collocationsOf(w);

  if (!syns.length && !ants.length && !cols.length) {
    return {
      text: `🕸️ برای «${w}» رابطه‌ای در بانک واژه‌ها پیدا نکردم. واژه‌ای پرکاربرد مثل big، happy، make، fast یا clean را امتحان کن.`,
      chips: ["🕸️ شبکهٔ واژه make", "🕸️ شبکهٔ واژه clean", "💡 یه نکته بگو"],
    };
  }

  const parts: string[] = [`🕸️ شبکهٔ واژهٔ «${w}»`];
  if (syns.length) parts.push(`🔁 مترادف‌ها: ${syns.join("، ")}`);
  if (ants.length) parts.push(`🔀 متضادها: ${ants.map((x) => `${x.en} (${x.fa})`).join("، ")}`);
  if (cols.length) parts.push(`🧱 هم‌نشینی‌ها:\n${cols.map((x) => `• ${x}`).join("\n")}`);
  parts.push(`\n✍️ تمرین: با «${w}» و یکی از مترادف‌ها/متضادها دو جملهٔ متفاوت بساز.`);

  return {
    text: parts.join("\n"),
    speakEn: w,
    link: { href: "/collocations", label: "هم‌نشینی‌ها 🧱" },
    chips: [`🔀 متضاد ${w}`, `🔁 مترادف ${w}`, "💡 یه نکته بگو"],
  };
}
