/**
 * دور سی‌وسوم معلم هوشمند — «آزمون هم‌آواها».
 * کاربر می‌گوید «آزمون هم‌آوا بگیر» یا «از کلمه‌های هم‌صدا امتحان بگیر»؛
 * معلم پنج پرسش چهارگزینه‌ای از ۸۰ دستهٔ هم‌آوا می‌سازد (معنی فارسی ← املاِ درست)
 * و با ساختارِ آزمونِ استانداردِ معلم (startQuiz) نشان می‌دهد.
 * فقط با نشانهٔ صریحِ «آزمون» فعال می‌شود تا intent موجودِ «هم‌آواها» (صفحهٔ /homophones) دست‌نخورده بماند.
 */
import { HOMOPHONES, type Homophone } from "./homophones";
import type { TutorReply, TutorQuizQ } from "./tutor";

/** نشانهٔ صریحِ درخواستِ آزمون هم‌آوا. */
const INTENT =
  /آزمون\s*(?:هم.?آوا|هم.?صدا|هم.?خوان)|امتحان\s*(?:هم.?آوا|هم.?صدا|هم.?خوان)|کوییز\s*(?:هم.?آوا|هم.?صدا)|(?:هم.?آوا|هم.?صدا|هم.?خوان).{0,15}(?:آزمون|امتحان|کوییز)|(?:آزمون|امتحان)\s*(?:واژه.?های?|کلمه.?های?)\s*هم.?صدا/i;
/** عبارت‌هایی که در حیطهٔ این ماژول نیستند. */
const AVOID = /معنی|ترجمه|چی بگم|چطور بگم|دایرهٔ?\s*واژگان/i;

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** پنج پرسش چهارگزینه‌ای هم‌آوا (معنی → املای درست). */
function buildHomophoneQuiz(n: number): TutorQuizQ[] {
  const quiz: TutorQuizQ[] = [];
  for (const g of shuffle(HOMOPHONES.filter((h) => h.words.length >= 2))) {
    const ens = g.words.map((w) => w.en);
    // املای یکتا (بی‌حس به بزرگی/کوچکی) لازم است.
    if (new Set(ens.map((e) => e.toLowerCase())).size !== ens.length) continue;
    // واژه‌ای که معنی‌اش در دسته یکتاست تا پرسش بی‌جواب نشود.
    const target = shuffle(g.words).find((w) => g.words.filter((x) => x.fa === w.fa).length === 1);
    if (!target) continue;
    const options = shuffle(ens);
    quiz.push({
      qEn: `Which word matches the meaning "${target.fa}"?`,
      qFa: `کدام واژه به معنی «${target.fa}» است؟`,
      options,
      answer: options.indexOf(target.en),
      explainFa: `${ens.join(" / ")} تلفظ یکسانی دارند ولی معنی و املا متفاوت است. ${g.note} مثال: ${g.sentence} — ${g.sentenceFa}`,
      bookFa: "هم‌آواها 🔤",
      unitFa: g.level,
      level: 0,
      pos: 0,
    });
    if (quiz.length >= n) break;
  }
  return quiz;
}

/** فقط دسته‌هایی که پرسش‌پذیرند (برای تست). */
export function homophoneQuizCount(): number {
  return HOMOPHONES.filter((h: Homophone) => h.words.length >= 2).length;
}

export function tutorRound33(raw: string): TutorReply | null {
  const q = raw.replace(/\u200c/g, " ").trim();
  if (!q || !INTENT.test(q) || AVOID.test(q)) return null;

  const quiz = buildHomophoneQuiz(5);
  if (!quiz.length) return null;

  return {
    text:
      "🔤 آزمون هم‌آواها\n" +
      "پنج پرسش چهارگزینه‌ای از کلمه‌هایی می‌پرسم که تلفظ یکسان و املای متفاوت دارند. معنی فارسی را ببین و واژهٔ درست را انتخاب کن؛ با دکمه یا کلید ۱ تا ۴ جواب بده!",
    startQuiz: quiz,
    link: { href: "/homophones", label: "همهٔ هم‌آواها 🎵" },
    chips: ["هم‌آواها را نشانم بده", "آزمون واژگان بگیر", "💡 یه نکته بگو"],
  };
}
