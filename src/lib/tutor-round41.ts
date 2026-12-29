/**
 * دور چهل‌ویکم معلم هوشمند — «آزمون حروف اضافه».
 * کاربر می‌گوید «آزمون حرف اضافه بگیر» یا «از حروف اضافه امتحان بگیر»؛
 * معلم پنج پرسش چهارگزینه‌ای می‌سازد: ترکیبِ فعل/صفت/اسم با حرف اضافه،
 * جای خالی حرف اضافه را از میان گزینه‌ها انتخاب می‌کند.
 * فقط با نشانهٔ صریحِ «آزمون + حرف اضافه» فعال می‌شود تا intent موجودِ
 * «حرف اضافه» (کارت راهنما در extra6) و آزمون‌های دیگر دست‌نخورده بمانند.
 */
import { PREPOSITIONS, type PrepItem } from "./prepositions";
import type { TutorReply, TutorQuizQ } from "./tutor";

/** حرف اضافه‌های پرکاربرد برای ساختن گزینهٔ نادرست. */
const PREP_POOL = [
  "on", "in", "at", "to", "for", "with", "of", "about", "from", "by",
  "into", "after", "over", "under", "between", "during", "since", "until",
  "against", "through", "toward", "off", "up", "out",
];

type PrepQ = { stem: string; answer: string; item: PrepItem; variants: string[] };

/** همهٔ حرف اضافه‌های ذکرشده در سرصفحه (برای حذف از گزینه‌های نادرست). */
function headVariants(head: string): string[] {
  return head
    .split("/")
    .map((seg) => seg.trim().split(/\s+/).pop() || "")
    .map((w) => w.toLowerCase())
    .filter(Boolean);
}

/** ترکیب‌های فعل/صفت/اسم + حرف اضافه را به پرسشِ جای‌خالی تبدیل می‌کند. */
function buildItems(): PrepQ[] {
  const out: PrepQ[] = [];
  const seen = new Set<string>();
  for (const p of PREPOSITIONS) {
    if (p.cat === "زمان" || p.cat === "مکان") continue;
    const head = p.head.trim();
    if (!head || head.includes("+")) continue;
    const toks = head.split("/")[0].trim().split(/\s+/);
    if (toks.length < 2) continue;
    const prep = toks[toks.length - 1].toLowerCase();
    if (!PREP_POOL.includes(prep)) continue;
    const stem = toks.slice(0, -1).join(" ").toLowerCase();
    if (!stem || !/[a-z]/.test(stem)) continue;
    const key = `${stem}|${prep}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ stem, answer: prep, item: p, variants: headVariants(head) });
  }
  return out;
}

const PREP_ITEMS: PrepQ[] = buildItems();

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** حداکثر تعداد پرسشِ ممکن. */
export function prepositionQuizSize(): number {
  return PREP_ITEMS.length;
}

/** پنج پرسش چهارگزینه‌ای حرف اضافه. */
function buildPrepositionQuiz(n: number): TutorQuizQ[] {
  const items = shuffle(PREP_ITEMS).slice(0, n);
  return items.map((it) => {
    const distractorPool = PREP_POOL.filter((p) => p !== it.answer && !it.variants.includes(p));
    const distractors = shuffle(distractorPool).slice(0, 3);
    const options = shuffle([it.answer, ...distractors]);
    const tip = it.item.tip ? `\n📌 ${it.item.tip}` : "";
    return {
      qEn: `${it.stem} ___`,
      qFa: `حرف اضافهٔ درست با «${it.stem}» کدام است؟ (${it.item.fa})`,
      options: [...options],
      answer: options.indexOf(it.answer),
      explainFa: `✅ ${it.stem} ${it.answer} — ${it.item.fa}\n📝 ${it.item.exEn}\n🇮🇷 ${it.item.exFa}${tip}`,
      bookFa: "حروف اضافه 📍",
      unitFa: it.item.cat,
      level: 3,
      pos: 1,
    };
  });
}

export function tutorRound41(raw: string): TutorReply | null {
  const q = raw.replace(/\u200c/g, " ").trim();
  if (!q) return null;

  const hasQuiz = /آزمون|امتحان|کوییز|quiz|تست/i.test(q);
  const hasPrep = /حر(?:ف|وف)\s*اضافه|preposition/i.test(q);
  if (!hasQuiz || !hasPrep) return null;

  const AVOID = /ترجمه|چی بگم|چطور بگم|جمله بساز|مترادف|متضاد|هم.?آوا|موضوعی/i;
  if (AVOID.test(q)) return null;

  const quiz = buildPrepositionQuiz(5);
  if (!quiz.length) return null;

  return {
    text:
      "📍 آزمون حروف اضافه\n" +
      "پنج ترکیب می‌آورم (فعل/صفت/اسم + حرف اضافه). حرف اضافهٔ درست را انتخاب کن. با دکمه یا کلید ۱ تا ۴ جواب بده!",
    startQuiz: quiz,
    link: { href: "/prepositions", label: "همهٔ حروف اضافه 📍" },
    chips: ["آزمون صفت بگیر ⚖️", "آزمون حرف تعریف بگیر 🔤", "💡 یه نکته بگو"],
  };
}
