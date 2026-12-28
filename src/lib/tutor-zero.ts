import type { TutorOpts, TutorReplyFull } from "./tutor";
import { HERO_STEPS, heroOverview, heroStepText, HERO_TOTAL_TASKS } from "./zero-to-hero";
import { COURSE_STEPS, COURSE_STAGES } from "./course";
import { faNum } from "./fa-num";

/** پاسخ‌های «صفر تا صد» معلم: نقشهٔ ۱۲ گامی، هر گام جداگانه، و مسیر ۱۲۰ گامی. */
function norm(s: string): string {
  return s
    .replace(/[\u200c\u200e\u200f]/g, " ")
    .replace(/[يى]/g, "ی").replace(/ك/g, "ک")
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
    .replace(/\s+/g, " ").trim();
}

const NUM_WORDS: Record<string, number> = {
  "اول": 1, "یک": 1, "دوم": 2, "دو": 2, "سوم": 3, "سه": 3, "چهارم": 4, "چهار": 4,
  "پنجم": 5, "پنج": 5, "ششم": 6, "شش": 6, "هفتم": 7, "هفت": 7, "هشتم": 8, "هشت": 8,
  "نهم": 9, "نه": 9, "دهم": 10, "ده": 10, "یازدهم": 11, "یازده": 11, "دوازدهم": 12, "دوازده": 12,
};

/** شمارهٔ گام از پرسش: «گام ۳»، «گام سوم»، «مرحله ۱۲». */
export function parseHeroStep(raw: string): number | null {
  const q = norm(raw);
  if (!/(?:گام|مرحله|پله|قدم|step)/i.test(q)) return null;
  const m = q.match(/(?:گام|مرحله|پله|قدم|step)\s*(?:ی|یِ)?\s*(\d{1,2}|[آ-ی]+)/i);
  if (!m) return null;
  if (/^\d+$/.test(m[1])) return Math.min(HERO_STEPS.length, Math.max(1, Number(m[1])));
  return NUM_WORDS[m[1]] ?? null;
}

const WANT_INTRO = /صفر تا صد|نقشهٔ کامل|نقشه کامل|نقشهٔ کل|120 گام|مسیر ۱۲۰|دورهٔ ۱۲۰|دوره ۱۲۰|از کدام گام|چند گام|صفر تا صد.*(?:چیه|چیست|چند)|مسیر.*چند گام/;
const WANT_NEXT = /گام\s*(?:بعد|بعدی|تازه)|مرحله\s*(?:بعد|بعدی)|گام بعدش/;

/** آیا این پرسش «گام بعدی» است؟ صفحهٔ معلم شمارهٔ گام را از پیشرفت کاربر حساب می‌کند. */
export function wantsNextHeroStep(raw: string): boolean {
  const q = norm(raw);
  return WANT_NEXT.test(q) && !/(?:برنامه|روز)/.test(q);
}

export function heroNextReply(stepNo: number): TutorReplyFull {
  const n = Math.min(HERO_STEPS.length, Math.max(1, stepNo));
  const step = HERO_STEPS[n - 1];
  const next = HERO_STEPS[n] ?? null;
  return {
    text: heroStepText(step) + (next ? `\n\nبعد از این: گام ${faNum(next.n)} — ${next.title}` : "\n\n🎉 این آخرین گام است؛ حالا از خودت امتحان بگیر!"),
    link: step.link,
    chips: next ? ["گام بعدی", `گام ${faNum(next.n)}`, "آزمون بگیر 📝"] : ["آزمون بگیر 📝", "صفر تا صد را نشانم بده"],
    ctx: null,
  };
}

/** گام بعدی کاربر از روی درس‌های تمام‌شده: هر ۸ درس ≈ یک گام از ۱۲ گام (۹۰ درس). */
export function nextHeroStepNumber(done: Record<string, unknown>): number {
  const n = Object.keys(done).length;
  return Math.min(HERO_STEPS.length, Math.max(1, Math.floor((n / 90) * HERO_STEPS.length) + 1));
}

export function tutorZero(raw: string, opts: TutorOpts & { step?: number } = {}): TutorReplyFull | null {
  const q = norm(raw);
  if (!q) return null;

  // نقشهٔ کامل ۱۲ گامی
  if (WANT_INTRO.test(q)) {
    return {
      text: `${heroOverview()}\n\n📚 ${COURSE_STEPS.length} گام ریزتر در دورهٔ ${COURSE_STAGES.length} مرحله‌ای: صفحهٔ /course`,
      link: { href: "/course", label: "دورهٔ ۱۲۰ گامی 🗺️" },
      chips: ["گام ۱", "گام ۲", "گام بعدی", "برنامه هفتگی بده"],
      ctx: null,
    };
  }

  // یک گام مشخص: «گام ۳» یا «گام سوم»
  const n = parseHeroStep(q);
  if (n !== null && !WANT_NEXT.test(q)) return heroNextReply(n);

  // «گام بعدی»: شمارهٔ گام از پیشرفت کاربر (درس‌های تمام‌شده) می‌آید
  if (WANT_NEXT.test(q)) return heroNextReply(opts.step ?? 1);

  return null;
}

/** تعداد مأموریت‌های هر گام برای نمایش در صفحهٔ راهنما. */
export function stepTaskCount(): number {
  return HERO_TOTAL_TASKS;
}
