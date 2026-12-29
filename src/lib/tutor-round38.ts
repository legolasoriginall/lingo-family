/**
 * دور سی‌وهشتم معلم هوشمند — «آزمون مقایسهٔ موضوع‌ها».
 * کاربر می‌گوید «آزمون مقایسه بگیر» یا «امتحان تفاوت موضوع‌ها»؛
 * معلم پنج نکتهٔ واقعی از دسته‌های گوناگون می‌آورد و کاربر باید بگوید هر نکته
 * به کدام موضوع تعلق دارد (چهار گزینه: دستهٔ درست + سه دستهٔ نامرتبط).
 * این تمرین «تفکیک و مقایسهٔ موضوع‌ها» را تقویت می‌کند.
 * فقط با نشانهٔ صریحِ «آزمون/امتحان/کوییز + مقایسه/تفاوت» فعال می‌شود؛
 * درخواست سادهٔ «مقایسهٔ دو موضوع» دست‌نخورده به دور بیست‌وسوم می‌رود.
 */
import { ALL_TIPS, ALL_TIP_CATS } from "./study-tips-all";
import type { TutorReply, TutorQuizQ } from "./tutor";

/** نشانهٔ صریحِ درخواستِ آزمون مقایسه. */
const INTENT =
  /آزمون\s*(?:مقایسه|تفاوت)|امتحان\s*(?:مقایسه|تفاوت)|کوییز\s*(?:مقایسه|تفاوت)|(?:مقایسه|تفاوت).{0,15}(?:آزمون|امتحان|کوییز)|compare\s*quiz|comparison\s*quiz/i;
/** عبارت‌هایی که در حیطهٔ این ماژول نیستند. */
const AVOID = /ترجمه|چی بگم|چطور بگم|جمله بساز|صفت|comparative|superlative/i;

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** حداکثر تعداد پرسشِ ممکن (کل نکته‌ها). */
export function comparisonQuizSize(): number {
  return ALL_TIPS.length;
}

/** فقط دسته‌هایی که دست‌کم ۶ نکته دارند تا گزینهٔ درست معنادار بماند. */
function strongCats(): string[] {
  return ALL_TIP_CATS.filter((c) => ALL_TIPS.filter((t) => t.cat === c).length >= 6);
}

/** پنج پرسش چهارگزینه‌ای «این نکته از کدام موضوع است؟». */
function buildComparisonQuiz(n: number): TutorQuizQ[] {
  const cats = strongCats();
  if (cats.length < 4) return [];

  const out: TutorQuizQ[] = [];
  const seenCat = new Set<string>();
  for (const cat of shuffle(cats)) {
    if (out.length >= n) break;
    if (seenCat.has(cat)) continue;
    const tip = shuffle(ALL_TIPS.filter((t) => t.cat === cat))[0];
    if (!tip) continue;
    const others = shuffle(cats.filter((c) => c !== cat)).slice(0, 3);
    if (others.length < 3) continue;
    const options = shuffle([cat, ...others]);
    seenCat.add(cat);
    out.push({
      qEn: `Which topic does this tip belong to? "${tip.t}"`,
      qFa: `این نکته به کدام موضوع مربوط است؟\n«${tip.t}»\n${tip.d}`,
      options: [...options],
      answer: options.indexOf(cat),
      explainFa: `✅ موضوع درست: ${cat}\nنکته: ${tip.t} — ${tip.d}`,
      bookFa: "مقایسهٔ موضوع‌ها ⚖️",
      unitFa: "دسته‌بندی نکته‌ها",
      level: 0,
      pos: 0,
    });
  }
  return out;
}

export function tutorRound38(raw: string): TutorReply | null {
  const q = raw.replace(/\u200c/g, " ").trim();
  if (!q || !INTENT.test(q) || AVOID.test(q)) return null;

  const quiz = buildComparisonQuiz(5);
  if (!quiz.length) return null;

  return {
    text:
      "⚖️ آزمون مقایسهٔ موضوع‌ها\n" +
      "پنج نکته از موضوع‌های گوناگون می‌آورم. برای هر نکته بگو به کدام موضوع مربوط است. با دکمه یا کلید ۱ تا ۴ جواب بده!",
    startQuiz: quiz,
    link: { href: "/tips", label: "همهٔ نکته‌ها 💡" },
    chips: ["آزمون حرف تعریف بگیر 🔤", "آزمون جمع بگیر 📝", "💡 یه نکته بگو"],
  };
}
