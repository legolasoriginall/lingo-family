/**
 * دور سی‌وهفتم معلم هوشمند — «آزمون حروف تعریف (a / an / the)».
 * کاربر می‌گوید «آزمون حرف تعریف بگیر» یا «از a/an/the امتحان بگیر»؛
 * معلم پنج پرسش چهارگزینه‌ای می‌سازد: جمله‌ای با جای خالی و انتخابِ حرف تعریف درست.
 * فقط با نشانهٔ صریحِ «آزمون/امتحان/کوییز» فعال می‌شود تا با intentهای دیگر قاطی نشود.
 */
import type { TutorReply, TutorQuizQ } from "./tutor";

/** نشانهٔ صریحِ درخواستِ آزمون حرف تعریف. */
const INTENT =
  /آزمون\s*(?:حرف\s*تعریف|a\s*\/?\s*an|articles?)|امتحان\s*(?:حرف\s*تعریف|articles?)|کوییز\s*(?:حرف\s*تعریف|articles?)|(?:حرف\s*تعریف|articles?).{0,12}(?:آزمون|امتحان|کوییز)|article\s*quiz/i;
/** عبارت‌هایی که در حیطهٔ این ماژول نیستند. */
const AVOID = /جمله بساز|ترجمه|چی بگم|چطور بگم/;

type ArtItem = { s: string; a: "a" | "an" | "the" | "—"; why: string };

/** جمله‌ها با جای خالی ( ___) و حرف تعریفِ درست + دلیل فارسی. */
const ART_ITEMS: ArtItem[] = [
  { s: "I have ___ cat.", a: "a", why: "اسمِ قابل‌شمارش و نامعیّن: a" },
  { s: "She ate ___ apple.", a: "an", why: "صدای آغازین مصوت: an" },
  { s: "___ moon is bright tonight.", a: "the", why: "چیزِ یگانه: the" },
  { s: "I like ___ music.", a: "—", why: "اسمِ غیرقابل‌شمارشِ کلی: بدونِ حرف تعریف" },
  { s: "He is ___ doctor.", a: "a", why: "شغل به‌صورت نامعیّن: a" },
  { s: "It took ___ hour.", a: "an", why: "h در hour تلفظ نمی‌شود؛ صدای مصوت: an" },
  { s: "___ sun rises in the east.", a: "the", why: "چیزِ یگانه: the" },
  { s: "We go to ___ school every day.", a: "—", why: "مکان‌های عام (school) بدونِ the: بدونِ حرف تعریف" },
  { s: "There is ___ old man.", a: "an", why: "صدای آغازین مصوت (old): an" },
  { s: "She bought ___ umbrella.", a: "an", why: "صدای آغازین مصوت (umbrella): an" },
  { s: "I saw ___ elephant at the zoo.", a: "an", why: "صدای آغازین مصوت (elephant): an" },
  { s: "He plays ___ guitar.", a: "the", why: "سازها با the: the" },
  { s: "___ Amazon is a long river.", a: "the", why: "نامِ رودخانه با the: the" },
  { s: "I need ___ information.", a: "—", why: "information غیرقابل‌شمارش و کلی: بدونِ حرف تعریف" },
  { s: "Can you give me ___ pen?", a: "a", why: "یک چیزِ نامعیّن: a" },
  { s: "This is ___ best day.", a: "the", why: "صفتِ برتر (best) با the: the" },
  { s: "___ Japan is in Asia.", a: "—", why: "نامِ کشور (مفرد) بدونِ the: بدونِ حرف تعریف" },
  { s: "I have ___ idea.", a: "an", why: "صدای آغازین مصوت (idea): an" },
  { s: "She is ___ honest woman.", a: "an", why: "h در honest تلفظ نمی‌شود: an" },
  { s: "He goes to ___ bed at ten.", a: "—", why: "عبارتِ go to bed بدونِ حرف تعریف" },
  { s: "___ Pacific is huge.", a: "the", why: "نامِ اقیانوس با the: the" },
  { s: "I want ___ water.", a: "—", why: "water غیرقابل‌شمارش و کلی: بدونِ حرف تعریف" },
  { s: "We saw ___ beautiful sunset.", a: "a", why: "یک چیزِ نامعیّن (sunset): a" },
  { s: "He is ___ engineer.", a: "an", why: "صدای آغازین مصوت (engineer): an" },
  { s: "___ Nile flows through Egypt.", a: "the", why: "نامِ رودخانه با the: the" },
  { s: "She wants to be ___ teacher.", a: "a", why: "شغل به‌صورت نامعیّن: a" },
  { s: "___ Earth goes around the sun.", a: "the", why: "سیّارهٔ ما با the: the" },
  { s: "I bought ___ new phone.", a: "a", why: "یک چیزِ نامعیّن (phone): a" },
  { s: "He is ___ university student.", a: "a", why: "واژهٔ university صدای «یو» دارد، پس a" },
  { s: "We had ___ amazing time.", a: "an", why: "صدای آغازین مصوت (amazing): an" },
];

const OPTIONS = ["a", "an", "the", "—"] as const;

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** حداکثر تعداد پرسشِ ممکن. */
export function articleQuizSize(): number {
  return ART_ITEMS.length;
}

/** پنج پرسش چهارگزینه‌ای حرف تعریف. */
function buildArticleQuiz(n: number): TutorQuizQ[] {
  const items = shuffle([...ART_ITEMS]).slice(0, n);
  return items.map((it) => {
    const options = shuffle([...OPTIONS]);
    return {
      qEn: `Choose the correct article: "${it.s}"`,
      qFa: `جای خالی را پر کن: «${it.s}»`,
      options: [...options],
      answer: options.indexOf(it.a),
      explainFa: `${it.s.replace("___", it.a === "—" ? "—" : it.a)} • ${it.why}`,
      bookFa: "حروف تعریف 🔤",
      unitFa: "a / an / the",
      level: 0,
      pos: 0,
    };
  });
}

export function tutorRound37(raw: string): TutorReply | null {
  const q = raw.replace(/\u200c/g, " ").trim();
  if (!q || !INTENT.test(q) || AVOID.test(q)) return null;

  const quiz = buildArticleQuiz(5);
  if (!quiz.length) return null;

  return {
    text:
      "🔤 آزمون حروف تعریف (a / an / the)\n" +
      "پنج جمله با جای خالی می‌آورم. حرف تعریفِ درست را انتخاب کن؛ گزینهٔ «—» یعنی بدونِ حرف تعریف. با دکمه یا کلید ۱ تا ۴ جواب بده!",
    startQuiz: quiz,
    link: { href: "/grammar", label: "مرجع گرامر 🧠" },
    chips: ["آزمون جمع بگیر 📝", "حرف تعریف the کجا میاد؟", "💡 یه نکته بگو"],
  };
}
