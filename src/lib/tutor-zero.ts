import type { TutorOpts, TutorReplyFull } from "./tutor";
import { COURSE_STEPS, COURSE_STAGES } from "./course";
import { faNum } from "./fa-num";

/** پاسخ‌های «صفر تا صد» معلم: یک نقشهٔ واحد (۱۲ مرحلهٔ دورهٔ ۱۲۰ گامی). */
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

const STAGE_COUNT = COURSE_STAGES.length;

/** شمارهٔ مرحله از پرسش: «گام ۳»، «گام سوم»، «مرحله ۱۲». */
export function parseHeroStep(raw: string): number | null {
  const q = norm(raw);
  if (!/(?:گام|مرحله|پله|قدم|step)/i.test(q)) return null;
  const m = q.match(/(?:گام|مرحله|پله|قدم|step)\s*(?:ی|یِ)?\s*(\d{1,2}|[آ-ی]+)/i);
  if (!m) return null;
  if (/^\d+$/.test(m[1])) return Math.min(STAGE_COUNT, Math.max(1, Number(m[1])));
  return NUM_WORDS[m[1]] ?? null;
}

const WANT_INTRO = /صفر تا صد|نقشهٔ کامل|نقشه کامل|نقشهٔ کل|120 گام|مسیر ۱۲۰|دورهٔ ۱۲۰|دوره ۱۲۰|از کدام گام|چند گام|صفر تا صد.*(?:چیه|چیست|چند)|مسیر.*چند گام/;
const WANT_NEXT = /گام\s*(?:بعد|بعدی|تازه)|مرحله\s*(?:بعد|بعدی)|گام بعدش/;

export function wantsNextHeroStep(raw: string): boolean {
  const q = norm(raw);
  return WANT_NEXT.test(q) && !/(?:برنامه|روز)/.test(q);
}

function stageText(n: number): string {
  const stage = COURSE_STAGES[n - 1];
  const steps = COURSE_STEPS.filter((s) => s.stage === n);
  const head = `📍 مرحلهٔ ${faNum(stage.n)} — ${stage.cefr}: ${stage.title}\n🎯 ${stage.summary}`;
  const body = steps.slice(0, 4).map((s, i) => `${faNum(i + 1)}) ${s.fa} — ${s.goal}`).join("\n");
  const more = steps.length > 4 ? `\n… و ${faNum(steps.length - 4)} گام دیگر در همین مرحله.` : "";
  return `${head}\n\n${body}${more}\n\n✅ معیار موفقیت (اولین گام): ${steps[0]?.test ?? ""}\n🔗 ابزار: ${steps[0]?.learn.label ?? "دوره"}\n\nتیک هر گام را در صفحهٔ /course بزن تا پیشرفتت ذخیره شود.`;
}

export function heroNextReply(stepNo: number): TutorReplyFull {
  const n = Math.min(STAGE_COUNT, Math.max(1, stepNo));
  const stage = COURSE_STAGES[n - 1];
  const next = COURSE_STAGES[n] ?? null;
  const link = { href: "/course", label: "دورهٔ ۱۲۰ گامی 🗺️" };
  const prefix = `قدم بعدی تو: مرحلهٔ ${faNum(stage.n)} — ${stage.title} (${stage.cefr})\n\n`;
  return {
    text: prefix + stageText(n) + (next ? `\n\nبعد از این: مرحلهٔ ${faNum(next.n)} — ${next.title}` : "\n\n🎉 این آخرین مرحله است؛ حالا از خودت امتحان بگیر!"),
    link,
    chips: next ? ["گام بعدی", `مرحلهٔ ${faNum(next.n)}`, "آزمون بگیر 📝"] : ["آزمون بگیر 📝", "صفر تا صد را نشانم بده"],
    ctx: null,
  };
}

/** شمارهٔ مرحلهٔ بعدی بر اساس پیشرفت واقعی ذخیره‌شده در localStorage (lf-course-progress-v1). */
export function nextHeroStepNumber(): number {
  try {
    const raw = localStorage.getItem("lf-course-progress-v1");
    const done: Record<string, boolean> = raw ? JSON.parse(raw) : {};
    const first = COURSE_STEPS.find((s) => !done[s.id]);
    return first ? first.stage : STAGE_COUNT;
  } catch {
    return 1;
  }
}

export function tutorZero(raw: string, opts: TutorOpts & { step?: number } = {}): TutorReplyFull | null {
  const q = norm(raw);
  if (!q) return null;

  if (WANT_INTRO.test(q)) {
    return {
      text: `🚀 مسیر «صفر تا C1» در ${faNum(COURSE_STAGES.length)} مرحله (${faNum(COURSE_STEPS.length)} گام):` +
        `\n` + COURSE_STAGES.map((s) => `• مرحلهٔ ${faNum(s.n)} (${s.cefr}) — ${s.title}`).join("\n") +
        `\n\n🍁 پیشنهاد: روزی ۱۵ تا ۳۰ دقیقه، گام به گام. بگو «گام ۱» یا «گام بعدی».` +
        `\n\n📚 همهٔ گام‌های ریز در صفحهٔ /course`,
      link: { href: "/course", label: "دورهٔ ۱۲۰ گامی 🗺️" },
      chips: ["گام ۱", "گام ۲", "گام بعدی", "برنامه هفتگی بده"],
      ctx: null,
    };
  }

  const n = parseHeroStep(q);
  if (n !== null && !WANT_NEXT.test(q)) return heroNextReply(n);

  if (WANT_NEXT.test(q)) return heroNextReply(opts.step ?? nextHeroStepNumber());

  return null;
}
