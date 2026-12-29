/**
 * دور بیست‌ودوم معلم هوشمند — «مینی‌آزمون موضوعی».
 * کاربر می‌گوید «آزمون موضوعی گرامر بده» یا «از موضوع تلفظ امتحان بگیر»،
 * و معلم پنج پرسشِ کوتاهِ خودآزمای از نکته‌های همان دسته می‌سازد (پرسش + راهنمای پاسخ)،
 * تا کاربر بلند پاسخ بدهد و خودش را بسنجد.
 * این ماژول «دیرهنگام» صدا زده می‌شود و فقط با عبارتِ صریحِ «موضوعی» فعال می‌شود
 * تا با هندلرهای عمومی آزمون یا intentهای دیگر قاطی نشود.
 */
import { ALL_TIPS, ALL_TIP_CATS } from "./study-tips-all";
import { searchTopicTips } from "./tutor-round15";
import { faNum } from "./stats";
import type { StudyTip } from "./study-tips";
import type { TutorReply } from "./tutor";

/** درخواست صریحِ آزمونِ موضوعی. */
const INTENT = /آزمون موضوعی|امتحان موضوعی|کوییز موضوعی|موضوعی (?:آزمون|امتحان) بگیر|از موضوع .{1,30} (?:آزمون|امتحان)/;
/** عبارت‌هایی که در حیطهٔ این ماژول نیستند. */
const AVOID = /چطور بگم|چی بگم|چی می.?شه|ترجمه|معنی (?:کلمه|واژه)|تلفظ (?:کلمه|واژه)|فرق .{1,25} و /;
/** واژه‌های مربوط به خودِ «آزمون» که «موضوع» حساب نمی‌شوند. */
const NOISE = /آزمون|امتحان|کوییز|موضوعی|موضوع|دسته|بگیر|بده|بدهم|برام|برای|یک|یه|از|چه|کدام/g;

/** پنج پرسشِ کوتاهِ خودآزمای از نکته‌های یک دسته. */
function buildQuiz(pool: StudyTip[]): string {
  const picked = pool.slice(0, 5);
  return picked
    .map((t, i) => `${faNum(i + 1)}) دربارهٔ «${t.t}» یک جملهٔ انگلیسی بگو یا توضیح بده.\n   🔎 راهنما: ${t.d}`)
    .join("\n\n");
}

export function tutorRound22(raw: string): TutorReply | null {
  const q = raw.trim();
  if (!q || !INTENT.test(q) || AVOID.test(q)) return null;

  const topicQuery = q.replace(NOISE, " ").replace(/\s+/g, " ").trim();
  const r = topicQuery ? searchTopicTips(topicQuery) : null;

  const category = r && ALL_TIP_CATS.includes(r.label as (typeof ALL_TIP_CATS)[number]) ? r.label : null;
  const pool = category ? ALL_TIPS.filter((t) => t.cat === category) : r?.tips ?? [];

  if (!pool.length) {
    return {
      text: "📝 برای مینی‌آزمونِ موضوعی، موضوع را نام ببر — مثلاً «گرامر»، «تلفظ»، «واژگان سفر» یا «تاریخ». پنج پرسشِ کوتاه از نکته‌های همان موضوع می‌سازم.",
      chips: ["📝 آزمون موضوعی گرامر", "📝 آزمون موضوعی تلفظ", "💡 چه موضوعاتی داری؟"],
    };
  }

  const label = category ?? topicQuery ?? "موضوع";
  const count = Math.min(pool.length, 5);

  return {
    text: `📝 مینی‌آزمون موضوعیِ «${label}» — ${faNum(count)} پرسشِ کوتاه:\n\n${buildQuiz(pool)}\n\nبه هر پرسش بلند پاسخ بده، بعد راهنما را ببین. می‌خواهی نکته‌های بیشتری بدهی؟ بگو «نکته‌های ${label}».`,
    link: { href: "/tips", label: `نکته‌های ${label} 💡` },
    chips: [`💡 نکته‌های ${label}`, `🔥 چالش ${label}`, "از من آزمون بگیر 📝"],
  };
}
