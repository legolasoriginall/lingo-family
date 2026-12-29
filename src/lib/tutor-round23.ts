/**
 * دور بیست‌وسوم معلم هوشمند — «مقایسهٔ دو موضوع».
 * کاربر می‌گوید «گرامر و تلفظ را مقایسه کن» یا «مقایسهٔ واژگان با گرامر»،
 * و معلم از هر دو موضوع یک نکتهٔ کلیدی کنار هم می‌گذارد و یک جمع‌بندی می‌دهد.
 * این ماژول «دیرهنگام» و فقط با واژهٔ صریحِ «مقایسه» فعال می‌شود؛ «فرق کلمه‌ها» دست‌نخورده می‌ماند.
 */
import { searchTopicTips } from "./tutor-round15";
import type { TutorReply } from "./tutor";

/** درخواست صریحِ مقایسه. */
const INTENT = /مقایسه/;
/** عبارت‌هایی که در حیطهٔ این ماژول نیستند (درخواستِ آزمون به ماژول‌های آزمون می‌رود). */
const AVOID = /چطور بگم|چی بگم|چی می.?شه|ترجمه|معنی (?:کلمه|واژه)|تلفظ (?:کلمه|واژه)|آزمون|امتحان|کوییز|quiz|تست/i;

/** واژه‌های تزئینیِ پرسش که «موضوع» حساب نمی‌شوند (مقایسه بر پایهٔ توکنِ کامل، نه زیررشته). */
const NOISE = new Set([
  "مقایسه", "با", "هم", "چیست", "چیه", "کدام", "بهتر", "بیشتر", "مهم‌تر", "مهمتر",
  "بگو", "کن", "کنم", "کنید", "برای", "من", "را", "از", "یک", "یه", "و", "یا", "به",
]);

/** یک عبارت را به توکن‌های موضوعیِ معنادار تبدیل می‌کند. */
function cleanTopic(part: string): string {
  return part
    .split(/\s+/)
    .map((w) => w.replace(/[؟?.,!،:؛"'«»]/g, "").trim())
    .filter((w) => w && !NOISE.has(w))
    .join(" ");
}

/** استخراج دو موضوعِ نام‌برده و بازیابی نکتهٔ هرکدام. */
function twoTopics(q: string) {
  const parts = q
    .split(/\s+و\s+|\s+با\s+|\s+یا\s+|vs\.?|versus/i)
    .map(cleanTopic)
    .filter(Boolean);

  const found: { label: string; t: string; d: string }[] = [];
  const seen = new Set<string>();
  for (const p of parts) {
    const r = searchTopicTips(p);
    const top = r?.tips[0];
    if (r && top && !seen.has(r.label)) {
      seen.add(r.label);
      found.push({ label: r.label, t: top.t, d: top.d });
    }
  }
  return found;
}

export function tutorRound23(raw: string): TutorReply | null {
  const q = raw.trim();
  if (!q || !INTENT.test(q) || AVOID.test(q)) return null;

  const found = twoTopics(q);

  if (found.length < 2) {
    return {
      text: "⚖️ برای مقایسه دو موضوع را نام ببر — مثلاً «گرامر و تلفظ را مقایسه کن» یا «واژگان با شنیداری». یک نکتهٔ کلیدی از هرکدام کنار هم می‌گذارم و تفاوتشان را می‌گویم.",
      chips: ["🔀 مقایسه گرامر و تلفظ", "🔀 مقایسه واژگان و خواندن", "💡 چه موضوعاتی داری؟"],
    };
  }

  const [a, b] = found;
  return {
    text: `⚖️ مقایسهٔ «${a.label}» و «${b.label}»:\n\n🔹 ${a.label}\n${a.t}\n${a.d}\n\n🔹 ${b.label}\n${b.t}\n${b.d}\n\n✨ جمع‌بندی: هر دو موضوع را در یک هفته یکی‌درمیان تمرین کن تا یادگیری متعادل بماند. می‌خواهی برای هرکدام چالش یا آزمون بگیریم؟`,
    link: { href: "/tips", label: "همهٔ نکته‌ها 💡" },
    chips: [`🔥 چالش ${a.label}`, `📝 آزمون موضوعی ${b.label}`, "💡 چه موضوعاتی داری؟"],
  };
}
