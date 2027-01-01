import { CORE_WORDS } from "./core-words";
import { STATS } from "./stats";

export type PlanGoal = "zero" | "speaking" | "exam" | "work";
export type PlanMinutes = 10 | 20 | 30 | 45;

export type PlanTask = {
  id: string;
  icon: string;
  title: string;
  desc: string;
  href: string;
  minutes: number;
};

export type PlanDay = {
  day: number;
  titleFa: string;
  tasks: PlanTask[];
};

export type WeeklyPlan = {
  goal: PlanGoal;
  minutes: PlanMinutes;
  level: string;
  days: PlanDay[];
  totalMinutes: number;
};

export const GOAL_LABEL: Record<PlanGoal, string> = {
  zero: "🚀 از صفر تا صد",
  speaking: "🗣️ روانی در مکالمه",
  exam: "🎓 آمادگی آزمون",
  work: "💼 انگلیسی کاری",
};

export const MINUTES_LABEL: Record<PlanMinutes, string> = {
  10: "۱۰ دقیقه در روز",
  20: "۲۰ دقیقه در روز",
  30: "۳۰ دقیقه در روز",
  45: "۴۵ دقیقه در روز",
};

const T = (id: string, icon: string, title: string, desc: string, href: string, minutes: number): PlanTask =>
  ({ id, icon, title, desc, href, minutes });

/** توزیع دقیق دقیقه‌ها بین تمرین‌ها، به‌طوری‌که جمعشان دقیقاً برابر بودجهٔ روز باشد. */
function allocate(total: number, ratios: number[]): number[] {
  const sum = ratios.reduce((a, b) => a + b, 0);
  const raw = ratios.map((r) => Math.max(2, Math.round((total * r) / sum)));
  let diff = total - raw.reduce((a, b) => a + b, 0);
  let k = 0;
  while (diff !== 0 && k < 30) {
    const idx = k % raw.length;
    if (diff > 0) raw[idx] += 1;
    else if (raw[idx] > 2) raw[idx] -= 1;
    diff = total - raw.reduce((a, b) => a + b, 0);
    k++;
  }
  return raw;
}

/**
 * برنامهٔ هفتگی شخصی بر اساس هدف، زمان روزانه، سطح و پیشرفت واقعی کاربر.
 * خالص و بدون localStorage است تا هم در صفحه و هم در معلم هوشمند قابل‌استفاده باشد.
 */
export function buildWeeklyPlan(opts: {
  goal: PlanGoal;
  minutes: PlanMinutes;
  level?: string;
  knownCore?: number;
  doneLessons?: number;
}): WeeklyPlan {
  const m = opts.minutes;
  const known = opts.knownCore ?? 0;
  const done = opts.doneLessons ?? 0;
  const level = opts.level || "تعیین‌نشده";
  const band = known < 100 ? 1 : known < 200 ? 2 : known < 300 ? 3 : known < 400 ? 4 : known < 500 ? 5 : 6;
  const wordFocus = known >= CORE_WORDS.length
    ? "همهٔ واژه‌های طلایی را با فلش‌کارت مرور کن"
    : `۱۰ واژه از باند ${band} «واژه‌های طلایی» + تیک «بلدم»`;
  const lessonHint = done < 10
    ? `درس «${done + 1}» از مسیر ${STATS.lessons} درسه را شروع کن`
    : `یک درس تازه یا مرور کارت‌های سررسیدهٔ لایتنر`;

  const days: PlanDay[] = [];
  const dayTitles = ["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه"];

  for (let d = 0; d < 7; d++) {
    let items: Omit<PlanTask, "minutes">[] = [];

    if (opts.goal === "zero") {
      items = [
        T("words", "💎", "واژهٔ طلایی", wordFocus, "/core-words", 0),
        T("listen", "🎧", "گوش دادن و دیکته", "یک جمله یا داستان کوتاه را ۳ بار گوش بده و بنویس.", "/dictation", 0),
        T("gap", "🕳️", "جای خالی", "۱۰ سؤال جای خالی برای دیدن واژه در متن.", "/gap-fill", 0),
        T("plan", "📅", "مأموریت روزانه", "چک‌لیست و ۳۰ XP روزانه را تکمیل کن.", "/daily", 0),
      ];
    } else if (opts.goal === "speaking") {
      items = [
        T("listen", "🎧", "شنیدن الگو", "دو جمله را با سرعت آهسته و عادی گوش بده.", "/listening-comprehension", 0),
        T("speak", "🎤", "صحبت با میکروفون", "حداقل ۵ جمله را بلند بگو و بازخورد کلمه‌به‌کلمه بگیر.", "/speaking", 0),
        T("sit", "🗣️", "موقعیت واقعی", "یک موقعیت («رستوران»، «فرودگاه»…) را ۳ دقیقه تمرین کن.", "/situations", 0),
        T("connected", "🎙️", "گفتار پیوسته", "یک قاعدهٔ تلفظ پیوسته را بلند تمرین کن.", "/connected-speech", 0),
      ];
    } else if (opts.goal === "exam") {
      items = [
        T("core", "📖", "خواندن درجه‌بندی‌شده", "یک متن از سطح خودت + ۳ سؤال درک مطلب.", "/reading", 0),
        T("gram", "🧠", "گرامر و ساختار", "یک برگهٔ گرامر و مثال‌هایش را مرور کن.", "/grammar", 0),
        T("exam", "📋", "سؤال آزمایشی", `۵–۱۰ سؤال از آزمون سطح ${level} بده و غلط‌ها را تحلیل کن.`, "/mock-exam", 0),
        T("write", "🪄", "تصحیح نوشته", "۳ جمله دربارهٔ متن امروز بنویس و با تصحیح‌گر بررسی کن.", "/writing-check", 0),
      ];
    } else {
      items = [
        T("phrases", "💬", "عبارت‌های کاری", "پنج عبارت مؤدبانهٔ جلسه و ایمیل را بلند بگو.", "/phrases", 0),
        T("templates", "✉️", "الگوی نوشتاری", "یک ایمیل یا گزارش کوتاه را الگوبرداری کن.", "/writing-templates", 0),
        T("vocab", "🎓", "واژهٔ حرفه‌ای", "پنج واژه از باند ۴ یا واژگان آکادمیک را در جمله به کار ببر.", "/academic-words", 0),
        T("write", "🪄", "تصحیح و بازنویسی", "یک پاراگراف کاری بنویس و نسخهٔ اصلاح‌شده را بخوان.", "/writing-check", 0),
      ];
    }

    // جمعه روز جمع‌بندی و مرور است، نه بارگذاری مطلب تازه
    if (d === 6) {
      items = [
        T("review", "🃏", "مرور لایتنر", "فقط کارت‌های سررسیده را مرور کن.", "/flashcards", 0),
        T("mistakes", "🚫", "اشتباه‌های من", "سه اشتباه تکراری خودت را دوباره تمرین کن.", "/mistakes", 0),
        T("tutor", "🦉", "گزارش و مرور با معلم", "از استاد هوهو بپرس: «گزارش پیشرفتم» و «مرور امروز».", "/tutor", 0),
      ];
    } else if (d === 2) {
      items[0] = T("lesson", "📚", "درس و تدریس", lessonHint, "/books", 0);
    }

    const ratios = d === 6 ? [4, 3, 3] : [4, 3, 2, 1];
    const mins = allocate(m, ratios.slice(0, items.length));
    days.push({
      day: d + 1,
      titleFa: dayTitles[d],
      tasks: items.map((it, k) => ({ ...it, minutes: mins[k] })),
    });
  }

  return { goal: opts.goal, minutes: m, level, days, totalMinutes: m * 7 };
}
