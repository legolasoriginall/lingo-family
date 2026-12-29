/**
 * دور چهلم معلم هوشمند — «آزمون صفت‌های مقایسه‌ای و عالی».
 * کاربر می‌گوید «آزمون صفت بگیر» یا «آزمون comparative/superlative»؛
 * معلم پنج پرسش چهارگزینه‌ای می‌سازد: شکل مقایسه‌ای یا عالیِ درستِ یک صفت.
 * گزینه‌های نادرست، خطاهای رایج‌اند (more big به‌جای bigger، beautifuler به‌جای more beautiful)
 * تا کاربر دامِ فارسی‌زبانان را یاد بگیرد. فقط با نشانهٔ «آزمون + صفت» فعال می‌شود.
 */
import type { TutorReply, TutorQuizQ } from "./tutor";

type AdjItem = { adj: string; comp: string; sup: string; fa: string; rule: string };

/** صفت‌های پرکاربرد با شکل مقایسه‌ای/عالی و قاعده. */
const ADJ_ITEMS: AdjItem[] = [
  { adj: "big", comp: "bigger", sup: "biggest", fa: "بزرگ", rule: "یک‌بخشی + پایان صامت-مصوت-صامت: حرف آخر دوبل می‌شود." },
  { adj: "tall", comp: "taller", sup: "tallest", fa: "بلند", rule: "صفت کوتاه: فقط er / est." },
  { adj: "fast", comp: "faster", sup: "fastest", fa: "سریع", rule: "صفت کوتاه: فقط er / est." },
  { adj: "small", comp: "smaller", sup: "smallest", fa: "کوچک", rule: "صفت کوتاه: فقط er / est." },
  { adj: "hot", comp: "hotter", sup: "hottest", fa: "داغ", rule: "صامت-مصوت-صامت: حرف آخر دوبل می‌شود (hotter)." },
  { adj: "thin", comp: "thinner", sup: "thinnest", fa: "لاغر", rule: "صامت-مصوت-صامت: حرف آخر دوبل می‌شود." },
  { adj: "wet", comp: "wetter", sup: "wettest", fa: "خیس", rule: "صامت-مصوت-صامت: حرف آخر دوبل می‌شود." },
  { adj: "sad", comp: "sadder", sup: "saddest", fa: "غمگین", rule: "صامت-مصوت-صامت: حرف آخر دوبل می‌شود." },
  { adj: "happy", comp: "happier", sup: "happiest", fa: "خوشحال", rule: "بی‌صدا + y: y به i تبدیل و er / est می‌گیرد." },
  { adj: "easy", comp: "easier", sup: "easiest", fa: "آسان", rule: "بی‌صدا + y: y به i تبدیل و er / est می‌گیرد." },
  { adj: "heavy", comp: "heavier", sup: "heaviest", fa: "سنگین", rule: "بی‌صدا + y: y به i تبدیل و er / est می‌گیرد." },
  { adj: "busy", comp: "busier", sup: "busiest", fa: "مشغول", rule: "بی‌صدا + y: y به i تبدیل و er / est می‌گیرد." },
  { adj: "dry", comp: "drier", sup: "driest", fa: "خشک", rule: "بی‌صدا + y: y به i تبدیل و er / est می‌گیرد." },
  { adj: "funny", comp: "funnier", sup: "funniest", fa: "بامزه", rule: "بی‌صدا + y: y به i تبدیل و er / est می‌گیرد." },
  { adj: "old", comp: "older", sup: "oldest", fa: "پیر", rule: "صفت کوتاه: فقط er / est." },
  { adj: "young", comp: "younger", sup: "youngest", fa: "جوان", rule: "صفت کوتاه: فقط er / est." },
  { adj: "new", comp: "newer", sup: "newest", fa: "نو", rule: "صفت کوتاه: فقط er / est." },
  { adj: "slow", comp: "slower", sup: "slowest", fa: "آهسته", rule: "صفت کوتاه: فقط er / est." },
  { adj: "strong", comp: "stronger", sup: "strongest", fa: "قوی", rule: "صفت کوتاه: فقط er / est." },
  { adj: "cold", comp: "colder", sup: "coldest", fa: "سرد", rule: "صفت کوتاه: فقط er / est." },
  { adj: "warm", comp: "warmer", sup: "warmest", fa: "گرم", rule: "صفت کوتاه: فقط er / est." },
  { adj: "clean", comp: "cleaner", sup: "cleanest", fa: "تمیز", rule: "صفت کوتاه: فقط er / est." },
  { adj: "late", comp: "later", sup: "latest", fa: "دیر", rule: "ختم‌شده به e: فقط r / st." },
  { adj: "nice", comp: "nicer", sup: "nicest", fa: "خوشایند", rule: "ختم‌شده به e: فقط r / st." },
  { adj: "large", comp: "larger", sup: "largest", fa: "بزرگ (وسعت)", rule: "ختم‌شده به e: فقط r / st." },
  { adj: "simple", comp: "simpler", sup: "simplest", fa: "ساده", rule: "دو بخشیِ ختم‌شده به e: er / est." },
  { adj: "good", comp: "better", sup: "best", fa: "خوب", rule: "بی‌قاعده: good → better → best." },
  { adj: "bad", comp: "worse", sup: "worst", fa: "بد", rule: "بی‌قاعده: bad → worse → worst." },
  { adj: "far", comp: "farther", sup: "farthest", fa: "دور", rule: "بی‌قاعده: far → farther → farthest (یا further)." },
  { adj: "little", comp: "less", sup: "least", fa: "کم", rule: "بی‌قاعده: little → less → least." },
  { adj: "famous", comp: "more famous", sup: "most famous", fa: "مشهور", rule: "صفت بلند: more / most + صفت." },
  { adj: "expensive", comp: "more expensive", sup: "most expensive", fa: "گران", rule: "صفت بلند: more / most + صفت." },
  { adj: "beautiful", comp: "more beautiful", sup: "most beautiful", fa: "زیبا", rule: "صفت بلند: more / most + صفت." },
  { adj: "interesting", comp: "more interesting", sup: "most interesting", fa: "جالب", rule: "صفت بلند: more / most + صفت." },
  { adj: "careful", comp: "more careful", sup: "most careful", fa: "مراقب", rule: "صفت بلند: more / most + صفت." },
  { adj: "difficult", comp: "more difficult", sup: "most difficult", fa: "دشوار", rule: "صفت بلند: more / most + صفت." },
  { adj: "modern", comp: "more modern", sup: "most modern", fa: "مدرن", rule: "صفت بلند: more / most + صفت." },
];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** حداکثر تعداد پرسشِ ممکن. */
export function adjectiveQuizSize(): number {
  return ADJ_ITEMS.length;
}

/** پنج پرسش چهارگزینه‌ای مقایسه‌ای/عالی. */
function buildAdjectiveQuiz(n: number): TutorQuizQ[] {
  const items = shuffle([...ADJ_ITEMS]).slice(0, n);
  const pool = ADJ_ITEMS.flatMap((i) => [i.comp, i.sup]);
  return items.map((it) => {
    const askComp = Math.random() < 0.5;
    const correct = askComp ? it.comp : it.sup;
    const anti = askComp ? it.sup : it.comp; // شکل دیگرِ همان صفت = گزینهٔ نادرست
    const wrongTypical = askComp
      ? it.comp.startsWith("more ")
        ? it.adj + "er"
        : "more " + it.adj
      : it.sup.startsWith("most ")
        ? it.adj + "est"
        : "most " + it.adj;

    const distractors = new Set<string>();
    if (anti !== correct) distractors.add(anti);
    if (wrongTypical !== correct && !distractors.has(wrongTypical)) distractors.add(wrongTypical);
    for (const p of shuffle(pool)) {
      if (distractors.size >= 3) break;
      if (p !== correct) distractors.add(p);
    }

    const options = shuffle([correct, ...Array.from(distractors).slice(0, 3)]);
    return {
      qEn: askComp ? `What is the comparative form of "${it.adj}"?` : `What is the superlative form of "${it.adj}"?`,
      qFa: `${askComp ? "شکل مقایسه‌ای" : "شکل عالی"}ِ «${it.adj}» (${it.fa}) چیست؟`,
      options: [...options],
      answer: options.indexOf(correct),
      explainFa: `✅ ${it.adj} → ${it.comp} → ${it.sup}\n📌 ${it.rule}`,
      bookFa: "صفت‌های مقایسه‌ای ⚖️",
      unitFa: "comparative / superlative",
      level: 0,
      pos: 0,
    };
  });
}

export function tutorRound40(raw: string): TutorReply | null {
  const q = raw.replace(/\u200c/g, " ").trim();
  if (!q) return null;

  const hasQuiz = /آزمون|امتحان|کوییز|quiz/i.test(q);
  const hasAdj = /صفت|comparative|superlative/i.test(q);
  if (!hasQuiz || !hasAdj) return null;

  const AVOID = /ترجمه|چی بگم|چطور بگم|جمله بساز|حرف تعریف|مترادف|متضاد|هم.?آوا|موضوعی|واژگان/i;
  if (AVOID.test(q)) return null;

  const quiz = buildAdjectiveQuiz(5);
  if (!quiz.length) return null;

  return {
    text:
      "⚖️ آزمون صفت‌های مقایسه‌ای و عالی\n" +
      "پنج صفت می‌آورم. شکل درست مقایسه‌ای (er / more) یا عالی (est / most) را انتخاب کن. با دکمه یا کلید ۱ تا ۴ جواب بده!",
    startQuiz: quiz,
    link: { href: "/grammar", label: "مرجع گرامر 🧠" },
    chips: ["آزمون حرف تعریف بگیر 🔤", "آزمون جمع بگیر 📝", "💡 یه نکته بگو"],
  };
}
