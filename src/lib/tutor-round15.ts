/**
 * دور پانزدهم معلم هوشمند — «بازیابیِ نکتهٔ موضوعی».
 * کاربر هر موضوع یادگیری را که نام ببرد (مثلاً «نکته‌های موسیقی»، «راهبرد یادداشت‌برداری»)،
 * معلم از میان همهٔ ۱۷۰۰+ نکته (شامل ۴ دستهٔ تازهٔ دور پانزدهم) مرتبط‌ترین‌ها را برمی‌گرداند.
 * این ماژول آگاهانه «دیرهنگام» صدا زده می‌شود (پس از intentهای خاص) و فقط روی عبارت‌های
 * صریحِ نکته/راهبرد و وقتی حداقل یک واژهٔ موضوعیِ محتوایی وجود دارد فعال می‌شود،
 * تا intentهایی مثل «چطور بگم…» یا «یه نکته بگو» را نبلعد.
 */
import { ALL_TIPS, ALL_TIP_CATS } from "./study-tips-all";
import { faNum } from "./stats";
import type { StudyTip } from "./study-tips";
import type { TutorReply } from "./tutor";

/** واژه‌های ایستا که «موضوع» حساب نمی‌شوند. */
const STOP = new Set([
  "نکته", "نکات", "راهبرد", "راهنما", "راهنمای", "روش", "روشها", "یادگیری", "یاد",
  "بگیر", "بگیرم", "بگیری", "برای", "درباره", "دربارهٔ", "درمورد", "یک", "یه", "چند",
  "بده", "بگو", "بگویم", "میخوام", "می‌خوام", "میخواهم", "چی", "چه", "کدام", "چطور",
  "چگونه", "چجوری", "کنم", "کردن", "کن", "شه", "است", "هست", "بهترین", "های", "ها",
  "هایی", "بودن", "داره", "دارم", "هستم", "باشه",
  "برنامه", "برنامه‌ریزی", "پلن", "مسیر", "روتین", "تمرین", "قدم", "شروع", "بدم", "بدهم",
]);

/** فقط وقتی کاربر دربارهٔ «یاد گرفتن» به‌صورت موضوعی می‌پرسد. */
const TIP_INTENT = /نکته|نکات|راهبرد|راهنمای یادگیری|روش یادگیری/i;
/** عبارت‌هایی که در حیطهٔ این ماژول نیستند و باید رد شوند. */
const AVOID = /چطور بگم|چی بگم|چی می.?شه|ترجمهٔ? کن|معنی (?:کلمه|واژه)|تلفظ (?:کلمه|واژه)|فرق .+ .+ و /i;

function faTokens(q: string): string[] {
  const parts = q
    .replace(/[\u200c\u200e\u200f]/g, " ")
    .split(/[^\u0600-\u06FF\u200c]+/)
    .map((s) => s.trim().replace(/(?:هایی|های|ها)$/u, ""))
    .filter((s) => s.length >= 3 && !STOP.has(s));
  return [...new Set(parts)];
}

/** دستهٔ نکته‌ای که بیشترین واژهٔ موضوعی را پوشش می‌دهد (در صورت نبود، null). */
function bestCategory(tokens: string[]): string | null {
  let label: string | null = null;
  let best = 0;
  for (const c of ALL_TIP_CATS) {
    const sc = tokens.reduce((n, tok) => n + (c.includes(tok) ? 1 : 0), 0);
    if (sc > best) {
      best = sc;
      label = c;
    }
  }
  return label;
}

/** نتیجهٔ جست‌وجوی موضوعی: برچسب موضوع، واژه‌های کلیدی و حداکثر ۳ نکته. */
export type TopicTipResult = { label: string; tokens: string[]; tips: StudyTip[] };

/** جست‌وجوی خالصِ نکته بر اساس واژه‌های موضوعی (بدون دروازهٔ intent) — مصرف مشترک دور ۱۵ و ۱۶. */
export function searchTopicTips(raw: string): TopicTipResult | null {
  const tokens = faTokens(raw);
  if (!tokens.length) return null;

  const scored = ALL_TIPS.map((t) => {
    const hay = `${t.t} ${t.d} ${t.cat}`;
    let s = 0;
    for (const tok of tokens) if (hay.includes(tok)) s += t.cat.includes(tok) ? 2 : 1;
    return { t, s };
  })
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s);

  if (!scored.length) return null;

  // اول از دسته‌های متفاوت انتخاب کن تا پاسخ متنوع باشد، سپس بقیه را پر کن.
  const picked: StudyTip[] = [];
  for (const { t } of scored) {
    if (picked.length >= 3) break;
    if (!picked.some((p) => p.cat === t.cat)) picked.push(t);
  }
  for (const { t } of scored) {
    if (picked.length >= 3) break;
    if (!picked.includes(t)) picked.push(t);
  }

  const label = bestCategory(tokens) ?? tokens[0];
  return { label, tokens, tips: picked };
}

/** واژه‌های موضوعیِ یک پرسش (برای ماژول‌های دیگر مثل دور شانزدهم). */
export function topicTokens(raw: string): string[] {
  return faTokens(raw);
}

/** عبارت‌های خارج از حیطهٔ بازیابی موضوعی (استفادهٔ مشترک دور ۱۵ و ۱۶). */
export const TOPIC_AVOID = AVOID;

export function tutorRound15(raw: string): TutorReply | null {
  const q = raw.trim();
  if (!q || AVOID.test(q) || !TIP_INTENT.test(q)) return null;

  const r = searchTopicTips(q);
  if (!r) return null; // مثل «یه نکته بگو» → به هندلر نکتهٔ تصادفی واگذار می‌شود.

  const body = r.tips.map((t, i) => `${faNum(i + 1)}. ${t.e} ${t.t}\n${t.d}`).join("\n\n");

  return {
    text: `💡 ${faNum(r.tips.length)} نکته دربارهٔ «${r.label}»:\n\n${body}\n\nبرای نکته‌های بیشتر بگو «نکته» یا موضوع دیگری را نام ببر.`,
    link: { href: "/tips", label: "همهٔ نکته‌ها 💡" },
    chips: ["💡 یه نکته بگو", "📅 برنامه امروز", "از من آزمون بگیر 📝"],
  };
}
