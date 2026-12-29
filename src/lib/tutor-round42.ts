/**
 * دور چهل‌ودوم معلم هوشمند — «آزمون فعل‌های بی‌قاعده».
 * کاربر می‌گوید «آزمون فعل بی‌قاعده بگیر» یا «از بخش دوم/سوم فعل‌ها امتحان بگیر»؛
 * معلم پنج پرسش چهارگزینه‌ای می‌سازد: شکل گذشته (past) یا قسمت سوم (past participle)
 * یک فعل بی‌قاعده را انتخاب می‌کند. گزینه‌های نادرست از شکل دیگرِ همان فعل و
 * شکل‌های فعل‌های دیگر ساخته می‌شوند تا دامِ «went/gone» تمرین شود.
 * فقط با نشانهٔ صریحِ «آزمون + بی‌قاعده/irregular» فعال می‌شود.
 */
import { IRREGULAR_VERBS, type IrregularVerb } from "./irregular-verbs";
import type { TutorReply, TutorQuizQ } from "./tutor";

/** فعل‌های قابلِ پرسش: الگوی یکسان (AAA) و شکل‌های ترکیبیِ دارای «/» کنار گذاشته می‌شوند. */
const POOL_VERBS: IrregularVerb[] = IRREGULAR_VERBS.filter(
  (v) => v.pattern !== "AAA" && !v.b.includes("/") && !v.p.includes("/") && !v.pp.includes("/"),
);

/** همهٔ شکل‌های گذشته و قسمت سوم برای گزینهٔ نادرست. */
const FORM_POOL: string[] = Array.from(
  new Set(POOL_VERBS.flatMap((v) => [v.p, v.pp]).filter((f) => f && !f.includes("/"))),
);

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** حداکثر تعداد پرسشِ ممکن. */
export function irregularQuizSize(): number {
  return POOL_VERBS.length;
}

/** پنج پرسش چهارگزینه‌ای فعل بی‌قاعده. */
function buildIrregularQuiz(n: number): TutorQuizQ[] {
  const out: TutorQuizQ[] = [];
  for (const v of shuffle(POOL_VERBS)) {
    if (out.length >= n) break;
    const askPP = Math.random() < 0.5;
    const correct = askPP ? v.pp : v.p;
    if (!correct || correct === v.b) continue; // شکلِ یکسان با ساده ⇒ پرسش بی‌معنی
    const anti = askPP ? v.p : v.pp; // شکلِ دیگرِ همان فعل = دامِ went/gone
    const distractors = new Set<string>();
    if (anti && anti !== correct && anti !== v.b) distractors.add(anti);
    for (const f of shuffle(FORM_POOL)) {
      if (distractors.size >= 3) break;
      if (f !== correct && f !== v.b) distractors.add(f);
    }
    if (distractors.size < 3) continue;
    const options = shuffle([correct, ...Array.from(distractors).slice(0, 3)]);
    out.push({
      qEn: `${v.b} → ___`,
      qFa: `${askPP ? "شکل قسمت سوم (past participle)" : "شکل گذشتهٔ ساده (past)"} فعل «${v.b}» (${v.fa}) چیست؟`,
      options: [...options],
      answer: options.indexOf(correct),
      explainFa: `✅ ${v.b} → ${v.p} → ${v.pp}\n📌 الگوی ${v.pattern} — ${v.fa}`,
      bookFa: "افعال بی‌قاعده 📕",
      unitFa: `الگوی ${v.pattern}`,
      level: 0,
      pos: 0,
    });
  }
  return out;
}

export function tutorRound42(raw: string): TutorReply | null {
  const q = raw.replace(/\u200c/g, " ").trim();
  if (!q) return null;

  const hasQuiz = /آزمون|امتحان|کوییز|quiz|تست/i.test(q);
  const hasIrr = /بی.?قاعده|irregular|سه\s*شکل|participle/i.test(q);
  if (!hasQuiz || !hasIrr) return null;

  const AVOID = /مترادف|متضاد|هم.?آوا|حرف\s*اضافه|حرف\s*تعریف|جمع|صفت|مقایسه|موضوعی|واژگان/i;
  if (AVOID.test(q)) return null;

  const quiz = buildIrregularQuiz(5);
  if (!quiz.length) return null;

  return {
    text:
      "📕 آزمون فعل‌های بی‌قاعده\n" +
      "پنج فعل می‌آورم. شکل گذشته (past) یا قسمت سوم (past participle) را انتخاب کن. با دکمه یا کلید ۱ تا ۴ جواب بده!",
    startQuiz: quiz,
    link: { href: "/irregular", label: "همهٔ افعال بی‌قاعده 📕" },
    chips: ["آزمون حرف اضافه بگیر 📍", "آزمون صفت بگیر ⚖️", "💡 یه نکته بگو"],
  };
}
