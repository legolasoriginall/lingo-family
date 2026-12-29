/**
 * دور بیست‌وششم معلم هوشمند — «برآورد زمان تا سطح هدف».
 * کاربر می‌پرسد «چند ساعت/چند ماه تا سطح B2؟» یا «از B1 تا C2 چقدر طول می‌کشد؟»؛
 * معلم بر پایهٔ ساعت‌های مطالعهٔ هدایت‌شدهٔ CEFR، فاصلهٔ سطح فعلی تا هدف را برآورد می‌کند.
 * این ماژول «دیرهنگام» است و فقط با وجودِ همزمانِ واژهٔ زمان و یک سطح فعال می‌شود؛
 * باید پیش از r25 (مسیر موضوع در سطح) صدا زده شود تا سؤال‌های زمانی را نبلعد.
 */
import type { TutorReply, TutorOpts } from "./tutor";
import { faNum } from "./fa-num";

/** کلیدواژهٔ زمانی. */
const INTENT =
  /چند\s*(?:ساعت|ماه|وقت|هفته|روز|سال)|چقدر\s*(?:زمان|وقت|طول)|چقدر\s*طول|می\s*رسم|طول\s*می\s*کشد|زمان\s*لازم|چقدر\s*باید/;
/** عبارت‌هایی که در حیطهٔ این ماژول نیستند (برنامهٔ کوتاه‌مدت و ...). */
const AVOID =
  /چطور بگم|چی بگم|چی می.?شه|ترجمه|معنی (?:کلمه|واژه)|تلفظ (?:کلمه|واژه)|دو\s?هفته|۱۴\s?روز|14\s?روز|هفت\s?روز|۷\s?روز|7\s?روز|۳۰\s?روز|30\s?روز/;

const ORDER = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;
type Level = (typeof ORDER)[number];

/** ساعت مطالعهٔ هدایت‌شدهٔ تجمعی از صفر (میانگین بر پایهٔ راهنمای CEFR). */
const HOURS: Record<Level, number> = { A1: 100, A2: 200, B1: 400, B2: 600, C1: 800, C2: 1100 };

const FA_LEVEL: Record<string, Level> = {
  مبتدی: "A1",
  پایه: "A1",
  مقدماتی: "A2",
  متوسط: "B1",
  "بالا": "B2",
  بالاتر: "B2",
  پیشرفته: "C1",
};

/** همهٔ سطح‌های نام‌برده را به ترتیبِ ظهور برمی‌گرداند. */
function findLevels(q: string): Level[] {
  const found: { idx: number; lv: Level }[] = [];
  const re = /\b(A1|A2|B1|B2|C1|C2)\b/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(q))) found.push({ idx: m.index, lv: m[1].toUpperCase() as Level });
  for (const [fa, lv] of Object.entries(FA_LEVEL)) {
    const i = q.indexOf(fa);
    if (i >= 0) found.push({ idx: i, lv });
  }
  found.sort((a, b) => a.idx - b.idx);
  const out: Level[] = [];
  for (const f of found) if (!out.includes(f.lv)) out.push(f.lv);
  return out;
}

/** سطح معتبر از opts.cefr. */
function normLevel(raw?: string): Level | null {
  if (!raw) return null;
  const u = raw.trim().toUpperCase();
  return (ORDER as readonly string[]).includes(u) ? (u as Level) : null;
}

/** ماه تقریبی برای تعداد ساعت معیّن با روزی perDay ساعت. */
function months(hours: number, perDay: number): number {
  return Math.max(1, Math.round(hours / perDay / 30));
}

export function tutorRound26(raw: string, opts?: TutorOpts): TutorReply | null {
  const q = raw.replace(/\u200c/g, " ").trim();
  if (!q || !INTENT.test(q) || AVOID.test(q)) return null;

  const levels = findLevels(q);
  if (!levels.length) return null;

  const to: Level = levels.length >= 2 ? levels[1] : levels[0];
  const from: Level | null = levels.length >= 2 ? levels[0] : normLevel(opts?.cefr);

  const toHours = HOURS[to];
  const fromHours = from ? HOURS[from] : 0;
  const gap = toHours - fromHours;

  if (gap <= 0) {
    return {
      text: `🎉 به نظر می‌رسد همین حالا در سطح ${to} یا بالاتری. هدف بالاتری بگذار (مثلاً بالاترین سطح) و برای تثبیت، تمرینِ فعال (گفتن و نوشتن) را ادامه بده.`,
      link: { href: "/journey", label: "مسیر سطح‌بندی 🚀" },
      chips: ["💡 چه موضوعاتی داری؟", "برنامهٔ دو هفته‌ای بده", "از من آزمون بگیر 📝"],
    };
  }

  const fromLabel = from ? `سطح ${from}` : "شروع";
  const m15 = months(gap, 0.25);
  const m30 = months(gap, 0.5);
  const m60 = months(gap, 1);

  const text =
    `⏳ برآورد زمان: از ${fromLabel} تا سطح ${to} حدود ${faNum(gap)} ساعت مطالعهٔ هدایت‌شده لازم است.\n` +
    `• روزی ۱۵ دقیقه ≈ ${faNum(m15)} ماه\n` +
    `• روزی ۳۰ دقیقه ≈ ${faNum(m30)} ماه\n` +
    `• روزی ۱ ساعت ≈ ${faNum(m60)} ماه\n\n` +
    `💡 این عددها میانگین‌اند؛ تمرینِ فعال و روزانه (گفتن، نوشتن، شنیدن) و تکرارِ فاصله‌دار مسیر را کوتاه‌تر می‌کند. ` +
    `اگر از سطح ${to} می‌گویی، روی همان مهارت‌های کلیدیِ آن سطح تمرکز کن.`;

  return {
    text,
    link: { href: "/journey", label: "مسیر سطح‌بندی 🚀" },
    chips: ["برنامهٔ دو هفته‌ای بده", "💡 چه موضوعاتی داری؟", "از من آزمون بگیر 📝"],
  };
}
