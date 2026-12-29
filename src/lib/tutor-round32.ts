/**
 * دور سی‌ودوم معلم هوشمند — «آزمون سریع واژگان».
 * کاربر می‌گوید «آزمون واژگان» یا «از واژه‌های طلایی امتحان بگیر»؛
 * معلم پنج پرسش چهارگزینه‌ای از ۶۱۲ واژهٔ طلایی می‌سازد (معنی فارسی ← واژهٔ انگلیسی درست)
 * و با ساختارِ آزمونِ استانداردِ معلم (startQuiz) نشان می‌دهد.
 * فقط با نشانهٔ صریح فعال می‌شود تا intentهای موجود («دایرهٔ واژگان»، کارت واژه، ۵ واژهٔ کلیدی) دست‌نخورده بمانند.
 */
import { CORE_WORDS, CORE_BANDS, type CoreWord } from "./core-words";
import type { TutorReply, TutorQuizQ } from "./tutor";

/** نشانهٔ صریح درخواستِ آزمون واژگان. */
const INTENT =
  /آزمون\s*(?:سریع\s*)?(?:واژگان|واژه|لغت|کلمه)|امتحان\s*(?:واژگان|واژه|لغت)|کوییز\s*(?:واژگان|واژه|لغت)|quiz\s*(?:me\s*)?(?:on\s*)?(?:vocab|words?)|vocab\s*quiz|test\s*my\s*vocab/i;
/** عبارت‌هایی که در حیطهٔ این ماژول نیستند. */
const AVOID =
  /دایرهٔ?\s*واژگان|اندازهٔ?\s*واژگان|چند\s*(?:تا\s*)?(?:کلمه|واژه|لغت)\s*(?:می.?دان|می.?دون|بلدم)|کارت\s*(?:واژه|مطالعه)|۵\s*واژهٔ?\s*کلیدی|واژه.?های?\s*(?:کلیدی|ضروری|مهم)/i;

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** پنج پرسش چهارگزینه‌ای واژگان از واژه‌های طلایی. */
function buildVocabQuiz(n: number): TutorQuizQ[] {
  const bandLabel = new Map(CORE_BANDS.map((b) => [b.id, b.label]));
  const usedFa = new Set<string>();
  const usedEn = new Set<string>();
  const picks: CoreWord[] = [];
  for (const w of shuffle(CORE_WORDS)) {
    const key = w.en.toLowerCase();
    if (usedFa.has(w.fa) || usedEn.has(key)) continue;
    usedFa.add(w.fa);
    usedEn.add(key);
    picks.push(w);
    if (picks.length >= n) break;
  }
  return picks.map((cw) => {
    const wrong = shuffle(
      CORE_WORDS.filter((x) => x.fa !== cw.fa && x.en.toLowerCase() !== cw.en.toLowerCase()),
    )
      .slice(0, 3)
      .map((x) => x.en);
    const options = shuffle([cw.en, ...wrong]);
    return {
      qEn: `Which word means "${cw.fa}"?`,
      qFa: `کدام واژه به معنی «${cw.fa}» است؟`,
      options,
      answer: options.indexOf(cw.en),
      explainFa: `${cw.en} یعنی «${cw.fa}» (${cw.ph}). مثال: ${cw.exEn}`,
      bookFa: "واژه‌های طلایی 💎",
      unitFa: bandLabel.get(cw.band) ?? "واژهٔ طلایی",
      level: cw.band,
      pos: 0,
    };
  });
}

export function tutorRound32(raw: string): TutorReply | null {
  const q = raw.replace(/\u200c/g, " ").trim();
  if (!q || !INTENT.test(q) || AVOID.test(q)) return null;

  const quiz = buildVocabQuiz(5);
  if (!quiz.length) return null;

  return {
    text:
      "🎯 آزمون سریع واژگان\n" +
      "پنج پرسش چهارگزینه‌ای از واژه‌های طلایی می‌پرسم. معنی فارسی را ببین و واژهٔ انگلیسی درست را انتخاب کن؛ با دکمه یا کلید ۱ تا ۴ جواب بده!",
    startQuiz: quiz,
    link: { href: "/core-words", label: "واژه‌های طلایی 💎" },
    chips: ["دایرهٔ واژگانم چقدره؟", "۵ واژهٔ کلیدی برای فرودگاه", "کارت واژه بساز برای airport"],
  };
}
