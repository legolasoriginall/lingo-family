/**
 * دور سی‌وچهارم معلم هوشمند — «آزمون متضادها».
 * کاربر می‌گوید «آزمون متضاد بگیر» یا «از کلمه‌های مخالف امتحان بگیر»؛
 * معلم پنج پرسش چهارگزینه‌ای از جفت‌های متضاد می‌سازد (واژه ← متضاد درست)
 * و با ساختارِ آزمونِ استانداردِ معلم (startQuiz) نشان می‌دهد.
 * این ماژول جای دکمهٔ «آزمون متضاد 📝» را که در دور چهاردهم وعده داده شده بود پر می‌کند
 * و فقط با نشانهٔ صریحِ «آزمون» فعال می‌شود تا intent موجودِ «متضاد X» (دور چهاردهم) دست‌نخورده بماند.
 */
import { ANTONYM_PAIRS, type TutorReply, type TutorQuizQ } from "./tutor";

/** نشانهٔ صریحِ درخواستِ آزمون متضاد. */
const INTENT =
  /آزمون\s*(?:متضاد|مخالف)|امتحان\s*(?:متضاد|مخالف)|کوییز\s*(?:متضاد|مخالف)|(?:متضاد|مخالف).{0,12}(?:آزمون|امتحان|کوییز)|antonym\s*quiz/i;
/** عبارت‌هایی که در حیطهٔ این ماژول نیستند. */
const AVOID = /مترادف|جمله|ترجمه|چی بگم|چطور بگم/;

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** همهٔ واژه‌های انگلیسیِ جفت‌های متضاد (بدون تکرار). */
function allAntonymWords(): string[] {
  const set = new Set<string>();
  for (const p of ANTONYM_PAIRS) {
    set.add(p[0]);
    set.add(p[2]);
  }
  return [...set];
}

/** حداکثر تعداد پرسشِ ممکن. */
export function antonymQuizSize(): number {
  return ANTONYM_PAIRS.length;
}

/** پنج پرسش چهارگزینه‌ای متضاد. */
function buildAntonymQuiz(n: number): TutorQuizQ[] {
  const pool = allAntonymWords();
  const pairs = shuffle([...ANTONYM_PAIRS]).slice(0, n);
  return pairs.map((p) => {
    const [enA, faA, enB, faB] = p;
    const flip = Math.random() < 0.5;
    const targetEn = flip ? enB : enA;
    const targetFa = flip ? faB : faA;
    const correct = flip ? enA : enB;
    const correctFa = flip ? faA : faB;
    const wrong = shuffle(pool.filter((w) => w !== targetEn && w !== correct)).slice(0, 3);
    const options = shuffle([correct, ...wrong]);
    return {
      qEn: `What is the opposite of "${targetEn}"?`,
      qFa: `متضاد «${targetEn}» (${targetFa}) کدام است؟`,
      options,
      answer: options.indexOf(correct),
      explainFa: `${targetEn} (${targetFa}) ↔ ${correct} (${correctFa})`,
      bookFa: "متضادها 🔁",
      unitFa: "جفت‌های متضاد",
      level: 0,
      pos: 0,
    };
  });
}

export function tutorRound34(raw: string): TutorReply | null {
  const q = raw.replace(/\u200c/g, " ").trim();
  if (!q || !INTENT.test(q) || AVOID.test(q)) return null;

  const quiz = buildAntonymQuiz(5);
  if (!quiz.length) return null;

  return {
    text:
      "🔁 آزمون متضادها\n" +
      "پنج پرسش چهارگزینه‌ای از جفت‌های متضاد می‌پرسم. واژه و معنی‌اش را ببین و متضادِ درست را انتخاب کن؛ با دکمه یا کلید ۱ تا ۴ جواب بده!",
    startQuiz: quiz,
    link: { href: "/tips", label: "نکته‌های واژه و معنی 💡" },
    chips: ["متضاد happy چیست؟", "آزمون واژگان بگیر", "💡 یه نکته بگو"],
  };
}
