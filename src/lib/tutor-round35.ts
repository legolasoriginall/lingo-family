/**
 * دور سی‌وپنجم معلم هوشمند — «آزمون مترادف‌ها».
 * کاربر می‌گوید «آزمون مترادف بگیر» یا «از کلمه‌های هم‌معنی امتحان بگیر»؛
 * معلم پنج پرسش چهارگزینه‌ای از جفت‌های مترادف می‌سازد (واژه ← مترادفِ درست)
 * و با ساختارِ آزمونِ استانداردِ معلم (startQuiz) نشان می‌دهد.
 * این ماژول مکملِ «آزمون متضادها» (دور سی‌وچهارم) است و فقط با نشانهٔ صریحِ «آزمون»
 * فعال می‌شود تا intent موجودِ «مترادف X» (دور چهاردهم) دست‌نخورده بماند.
 */
import { SYNONYMS } from "./tutor-round14";
import type { TutorReply, TutorQuizQ } from "./tutor";

/** نشانهٔ صریحِ درخواستِ آزمون مترادف. */
const INTENT =
  /آزمون\s*(?:مترادف|هم.?معنی)|امتحان\s*(?:مترادف|هم.?معنی)|کوییز\s*(?:مترادف|هم.?معنی)|(?:مترادف|هم.?معنی).{0,12}(?:آزمون|امتحان|کوییز)|synonym\s*quiz/i;
/** عبارت‌هایی که در حیطهٔ این ماژول نیستند. */
const AVOID = /متضاد|مخالف|جمله|ترجمه|چی بگم|چطور بگم/;

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** همهٔ واژه‌های انگلیسیِ جفت‌های مترادف (بدون تکرار). */
function allSynonymWords(): string[] {
  const set = new Set<string>();
  for (const s of SYNONYMS) {
    set.add(s[0]);
    set.add(s[1]);
  }
  return [...set];
}

/** حداکثر تعداد پرسشِ ممکن. */
export function synonymQuizSize(): number {
  return SYNONYMS.length;
}

/** پنج پرسش چهارگزینه‌ای مترادف. */
function buildSynonymQuiz(n: number): TutorQuizQ[] {
  const pairs = shuffle([...SYNONYMS]).slice(0, n);
  return pairs.map((pair) => {
    // واژه‌های هم‌معنیِ همان جفت (برای حذف از گزینه‌های نادرست) تا سؤال بی‌جواب نشود.
    const targetPair = new Set([pair[0], pair[1]]);
    const pool = allSynonymWords().filter((w) => !targetPair.has(w));
    const flip = Math.random() < 0.5;
    const targetEn = flip ? pair[1] : pair[0];
    const correct = flip ? pair[0] : pair[1];
    const wrong = shuffle(pool).slice(0, 3);
    const options = shuffle([correct, ...wrong]);
    return {
      qEn: `Which word is a synonym of "${targetEn}"?`,
      qFa: `مترادف «${targetEn}» کدام است؟ (هر دو یعنی: ${pair[2]})`,
      options,
      answer: options.indexOf(correct),
      explainFa: `${targetEn} ≈ ${correct} (هر دو: ${pair[2]})`,
      bookFa: "مترادف‌ها 🔁",
      unitFa: "جفت‌های مترادف",
      level: 0,
      pos: 0,
    };
  });
}

export function tutorRound35(raw: string): TutorReply | null {
  const q = raw.replace(/\u200c/g, " ").trim();
  if (!q || !INTENT.test(q) || AVOID.test(q)) return null;

  const quiz = buildSynonymQuiz(5);
  if (!quiz.length) return null;

  return {
    text:
      "🔁 آزمون مترادف‌ها\n" +
      "پنج پرسش چهارگزینه‌ای از جفت‌های مترادف می‌پرسم. واژه را ببین و هم‌معنیِ درست را انتخاب کن؛ با دکمه یا کلید ۱ تا ۴ جواب بده!",
    startQuiz: quiz,
    link: { href: "/tips", label: "نکته‌های واژه و معنی 💡" },
    chips: ["آزمون متضاد بگیر 📝", "مترادف happy چیست؟", "💡 یه نکته بگو"],
  };
}
