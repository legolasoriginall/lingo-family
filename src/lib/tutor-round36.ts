/**
 * دور سی‌وششم معلم هوشمند — «آزمون جمع‌ها».
 * کاربر می‌گوید «آزمون جمع بگیر» یا «از جمع‌ها امتحان بگیر»؛
 * معلم پنج پرسش چهارگزینه‌ای از مفرد ← جمع می‌سازد و با ساختارِ آزمونِ استاندارد
 * معلم (startQuiz) نشان می‌دهد. فقط با نشانهٔ صریحِ «آزمون/امتحان/کوییز» فعال می‌شود
 * تا intent موجودِ «جمع X» (دور چهاردهم) دست‌نخورده بماند.
 */
import type { TutorReply, TutorQuizQ } from "./tutor";

/** نشانهٔ صریحِ درخواستِ آزمون جمع. */
const INTENT =
  /آزمون\s*(?:جمع|مفرد)|امتحان\s*(?:جمع|مفرد)|کوییز\s*(?:جمع|مفرد)|(?:جمع|مفرد).{0,10}(?:آزمون|امتحان|کوییز)|plural\s*quiz/i;
/** عبارت‌هایی که در حیطهٔ این ماژول نیستند. */
const AVOID = /مترادف|متضاد|مخالف|هم.?آوا|جمله|ترجمه|چی بگم|چطور بگم|جمعیت|جمع.?بندی|جمع.?آوری/;

type PluralItem = { s: string; p: string; rule: string };

/** مفردها با جمعِ درست و قاعده‌شان (قاعده‌های پرکاربرد + بی‌قاعده‌های مهم). */
const PLURAL_ITEMS: PluralItem[] = [
  { s: "book", p: "books", rule: "قاعدهٔ اصلی: +s" },
  { s: "cat", p: "cats", rule: "قاعدهٔ اصلی: +s" },
  { s: "car", p: "cars", rule: "قاعدهٔ اصلی: +s" },
  { s: "house", p: "houses", rule: "قاعدهٔ اصلی: +s" },
  { s: "table", p: "tables", rule: "قاعدهٔ اصلی: +s" },
  { s: "dog", p: "dogs", rule: "قاعدهٔ اصلی: +s" },
  { s: "pen", p: "pens", rule: "قاعدهٔ اصلی: +s" },
  { s: "school", p: "schools", rule: "قاعدهٔ اصلی: +s" },
  { s: "box", p: "boxes", rule: "پایان s/x/z/ch/sh: +es" },
  { s: "watch", p: "watches", rule: "پایان s/x/z/ch/sh: +es" },
  { s: "bus", p: "buses", rule: "پایان s/x/z/ch/sh: +es" },
  { s: "dish", p: "dishes", rule: "پایان s/x/z/ch/sh: +es" },
  { s: "class", p: "classes", rule: "پایان s/x/z/ch/sh: +es" },
  { s: "brush", p: "brushes", rule: "پایان s/x/z/ch/sh: +es" },
  { s: "baby", p: "babies", rule: "بی‌صدا + y: y→ies" },
  { s: "city", p: "cities", rule: "بی‌صدا + y: y→ies" },
  { s: "family", p: "families", rule: "بی‌صدا + y: y→ies" },
  { s: "story", p: "stories", rule: "بی‌صدا + y: y→ies" },
  { s: "country", p: "countries", rule: "بی‌صدا + y: y→ies" },
  { s: "leaf", p: "leaves", rule: "f/fe → ves" },
  { s: "knife", p: "knives", rule: "f/fe → ves" },
  { s: "wife", p: "wives", rule: "f/fe → ves" },
  { s: "shelf", p: "shelves", rule: "f/fe → ves" },
  { s: "wolf", p: "wolves", rule: "f/fe → ves" },
  { s: "potato", p: "potatoes", rule: "این واژه‌های o-دار: +es" },
  { s: "tomato", p: "tomatoes", rule: "این واژه‌های o-دار: +es" },
  { s: "hero", p: "heroes", rule: "این واژه‌های o-دار: +es" },
  { s: "man", p: "men", rule: "بی‌قاعده — حفظی" },
  { s: "woman", p: "women", rule: "بی‌قاعده — حفظی" },
  { s: "child", p: "children", rule: "بی‌قاعده — حفظی" },
  { s: "foot", p: "feet", rule: "بی‌قاعده — حفظی" },
  { s: "tooth", p: "teeth", rule: "بی‌قاعده — حفظی" },
  { s: "mouse", p: "mice", rule: "بی‌قاعده — حفظی" },
  { s: "person", p: "people", rule: "بی‌قاعده — حفظی" },
  { s: "goose", p: "geese", rule: "بی‌قاعده — حفظی" },
  { s: "sheep", p: "sheep", rule: "بی‌تغییر (مفرد = جمع)" },
  { s: "fish", p: "fish", rule: "بی‌تغییر (مفرد = جمع)" },
  { s: "deer", p: "deer", rule: "بی‌تغییر (مفرد = جمع)" },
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
export function pluralQuizSize(): number {
  return PLURAL_ITEMS.length;
}

/** پنج پرسش چهارگزینه‌ای جمع. */
function buildPluralQuiz(n: number): TutorQuizQ[] {
  const pool = [...new Set(PLURAL_ITEMS.map((x) => x.p))];
  const items = shuffle([...PLURAL_ITEMS]).slice(0, n);
  return items.map((it) => {
    const wrong = shuffle(pool.filter((p) => p !== it.p)).slice(0, 3);
    const options = shuffle([it.p, ...wrong]);
    return {
      qEn: `What is the plural of "${it.s}"?`,
      qFa: `جمعِ «${it.s}» کدام است؟`,
      options,
      answer: options.indexOf(it.p),
      explainFa: `${it.s} → ${it.p} • ${it.rule}`,
      bookFa: "مفرد و جمع 📚",
      unitFa: "جمع‌ها",
      level: 0,
      pos: 0,
    };
  });
}

export function tutorRound36(raw: string): TutorReply | null {
  const q = raw.replace(/\u200c/g, " ").trim();
  if (!q || !INTENT.test(q) || AVOID.test(q)) return null;

  const quiz = buildPluralQuiz(5);
  if (!quiz.length) return null;

  return {
    text:
      "📚 آزمون جمع‌ها\n" +
      "پنج پرسش چهارگزینه‌ای از مفرد و جمع می‌پرسم. مفرد را ببین و جمعِ درست را انتخاب کن؛ با دکمه یا کلید ۱ تا ۴ جواب بده!",
    startQuiz: quiz,
    link: { href: "/grammar", label: "مرجع گرامر 🧠" },
    chips: ["آزمون مترادف بگیر 📝", "جمع child چیست؟", "💡 یه نکته بگو"],
  };
}
