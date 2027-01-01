import { STUDY_TIPS, TIP_CATS, type StudyTip } from "./study-tips";
import { TIPS_READING_WRITING } from "./tips-reading-writing";
import { TIPS_CULTURE_EXAM_WORK } from "./tips-culture-exam-work";
import { TIPS_KIDS_GOALS_CORE } from "./tips-kids-goals-core";
import { TIPS_MORE } from "./tips-more";
import { TIPS_PRACTICE } from "./tips-practice";
import { TIPS_TOOLS_FLUENCY } from "./tips-tools-fluency";
import { TIPS_DIAGNOSTICS } from "./tips-diagnostics";
import { NEW_TIP_CATS, TIPS_ZERO_TO_HERO } from "./tips-zero-to-hero";
import { LEVEL_TIP_CATS, TIPS_LEVELS } from "./tips-levels";
import { EXTRA_TIP_CATS_2, TIPS_EXTRA } from "./tips-extra";
import { MASTERY_TIP_CATS, TIPS_MASTERY } from "./tips-mastery";
import { DIGITAL_TIP_CATS, TIPS_DIGITAL_LIFE } from "./tips-digital-life";
import { STRATEGY_TIP_CATS, TIPS_STRATEGIES } from "./tips-strategies";
import { NUMTIME_TIP_CATS, TIPS_NUMTIME } from "./tips-numtime";
import { USAGE_TIP_CATS, TIPS_USAGE } from "./tips-usage";
import { TIPS_CORE_MORE } from "./tips-core-more";
import { ROUND11_TIP_CATS, TIPS_ROUND11 } from "./tips-round11";
import { ROUND12_TIP_CATS, TIPS_ROUND12 } from "./tips-round12";
import { ROUND15_TIP_CATS, TIPS_ROUND15 } from "./tips-round15";
import { ROUND16_TIP_CATS, TIPS_ROUND16 } from "./tips-round16";
import { ROUND17_TIP_CATS, TIPS_ROUND17 } from "./tips-round17";
import { ROUND18_TIP_CATS, TIPS_ROUND18 } from "./tips-round18";
import { ROUND19_TIP_CATS, TIPS_ROUND19 } from "./tips-round19";
import { ROUND20_TIP_CATS, TIPS_ROUND20 } from "./tips-round20";
import { ROUND21_TIP_CATS, TIPS_ROUND21 } from "./tips-round21";
import { ROUND22_TIP_CATS, TIPS_ROUND22 } from "./tips-round22";
import { ROUND23_TIP_CATS, TIPS_ROUND23 } from "./tips-round23";
import { ROUND24_TIP_CATS, TIPS_ROUND24 } from "./tips-round24";
import { ROUND25_TIP_CATS, TIPS_ROUND25 } from "./tips-round25";
import { ROUND26_TIP_CATS, TIPS_ROUND26 } from "./tips-round26";
import { ROUND27_TIP_CATS, TIPS_ROUND27 } from "./tips-round27";
import { ROUND28_TIP_CATS, TIPS_ROUND28 } from "./tips-round28";
import { ROUND29_TIP_CATS, TIPS_ROUND29 } from "./tips-round29";
import { ROUND30_TIP_CATS, TIPS_ROUND30 } from "./tips-round30";
import { ROUND31_TIP_CATS, TIPS_ROUND31 } from "./tips-round31";
import { ROUND32_TIP_CATS, TIPS_ROUND32 } from "./tips-round32";
import { ROUND33_TIP_CATS, TIPS_ROUND33 } from "./tips-round33";
import { ROUND34_TIP_CATS, TIPS_ROUND34 } from "./tips-round34";
import { ROUND35_TIP_CATS, TIPS_ROUND35 } from "./tips-round35";
import { ROUND36_TIP_CATS, TIPS_ROUND36 } from "./tips-round36";
import { ROUND37_TIP_CATS, TIPS_ROUND37 } from "./tips-round37";
import { ROUND38_TIP_CATS, TIPS_ROUND38 } from "./tips-round38";
import { ROUND39_TIP_CATS, TIPS_ROUND39 } from "./tips-round39";
import { ROUND40_TIP_CATS, TIPS_ROUND40 } from "./tips-round40";
import { ROUND41_TIP_CATS, TIPS_ROUND41 } from "./tips-round41";
import { ROUND42_TIP_CATS, TIPS_ROUND42 } from "./tips-round42";
import { ROUND43_TIP_CATS, TIPS_ROUND43 } from "./tips-round43";
import { dailySeed, seededPick } from "./advanced";
import { TIPS_COMPLETE } from "./tips-complete";

/** دسته‌های تازه‌ای که به هشت دستهٔ اصلی اضافه شده‌اند. */
export const EXTRA_TIP_CATS = [
  "📚 خواندن",
  "✍️ نوشتن",
  "🌍 فرهنگ و اصطلاح",
  "🎓 آزمون بین‌المللی",
  "💼 انگلیسی کاری",
  "👶 کودکان",
  "🎯 هدف‌گذاری و سطح",
  "🧩 فعل عبارتی و هم‌نشینی",
  "🧠 حافظه و مرور",
  "🎬 غوطه‌وری و رسانه",
  "🧱 هم‌نشینی و حرف اضافه",
  "🔗 پیوند و الگوی جمله",
  "🛠️ ابزار، منابع و محیط یادگیری",
  "🌊 روانی، لحن و ارتباط",
  "🧪 تشخیص و رفع اشتباه",
  "📏 سنجش و بازخورد",
  ...NEW_TIP_CATS,
  ...LEVEL_TIP_CATS,
  ...EXTRA_TIP_CATS_2,
  ...MASTERY_TIP_CATS,
  ...DIGITAL_TIP_CATS,
  ...STRATEGY_TIP_CATS,
  ...NUMTIME_TIP_CATS,
  ...USAGE_TIP_CATS,
  ...ROUND11_TIP_CATS,
  ...ROUND12_TIP_CATS,
  ...ROUND15_TIP_CATS,
  ...ROUND16_TIP_CATS,
  ...ROUND17_TIP_CATS,
  ...ROUND18_TIP_CATS,
  ...ROUND19_TIP_CATS,
  ...ROUND20_TIP_CATS,
  ...ROUND21_TIP_CATS,
  ...ROUND22_TIP_CATS,
  ...ROUND23_TIP_CATS,
  ...ROUND24_TIP_CATS,
  ...ROUND25_TIP_CATS,
  ...ROUND26_TIP_CATS,
  ...ROUND27_TIP_CATS,
  ...ROUND28_TIP_CATS,
  ...ROUND29_TIP_CATS,
  ...ROUND30_TIP_CATS,
  ...ROUND31_TIP_CATS,
  ...ROUND32_TIP_CATS,
  ...ROUND33_TIP_CATS,
  ...ROUND34_TIP_CATS,
  ...ROUND35_TIP_CATS,
  ...ROUND36_TIP_CATS,
  ...ROUND37_TIP_CATS,
  ...ROUND38_TIP_CATS,
  ...ROUND39_TIP_CATS,
  ...ROUND40_TIP_CATS,
  ...ROUND41_TIP_CATS,
  ...ROUND42_TIP_CATS,
  ...ROUND43_TIP_CATS,
] as const;

export const ALL_TIP_CATS = [...TIP_CATS, ...EXTRA_TIP_CATS];

/** تیترهای تکراری/نزدیک‌به‌تکراری قدیمی که فقط یک نسخهٔ بهترشان نگه داشته می‌شود. */
const DROP_TITLES = new Set([
  "آهسته ولی کامل",
  "مرور فاصله‌دار",
  "وصل به چیزهای خودت",
  "صدایت را ضبط کن",
  "کلمه ناآشنا",
  "تشویق خودت",
  "والدین شریک",
  "با عروسک بگو",
  "پیشرفتت را جشن بگیر",
  "جشن پیشرفت",
  "شکار در داستان",
  "جایزه کوچک",
  "کارتون با زیرنویس انگلیسی",
  "ساعت ثابت",
  "همان ساعت هر روز",
  "قبل از گزینه‌ها",
  "آزمون ۵ دقیقه‌ای",
  "روزانه ۱۵ دقیقه",
  "خط زمان",
  "منفی‌سازی",
  "۳ جمله بنویس",
  "آزمون کوتاه هفتگی",
  "جمله پله‌ای",
  "استریک بساز",
  "جایزه هفتگی",
  "همراه مطالعه",
  "گروه یادگیری",
  "آهنگ و کلمات",
  "آهنگ و کودک",
  "کارتون کودکانه",
  "یادگیری با بازی",
  "خانواده با هم",
  // نزدیک‌به‌تکراری‌های پیدا‌شده در بازبینی محتوا (نسخهٔ کامل‌تر نگه داشته شد)
  "نقاشی کلمه",
  "مرور پنج‌دقیقه‌ای قبل خواب",
  "تمرینِ تماسِ تلفنی",
  "هدف هفتگی",
  "نمودار پیشرفت",
  "خواندن بلند",
  "لحن، واقعیت را عوض می‌کند",
  "جعبهٔ ابزارِ نجات در مکالمه",
  "اخبار آرام برای لیسنینگ",
  "تمرین بدون گوشی",
  "مرور ۱-۳-۷",
  "مرور سه‌مرحله‌ای",
  // نزدیک‌به‌تکراری‌های بازبینی دور چهارم (نسخهٔ کامل‌تر نگه داشته شد)
  "اول آهسته، بعد تند",
  "نمره‌ات را ثبت کن",
  "آهنگ الفبای روزانه",
  "دو جمله را با یک ربط وصل کن",
]);

/** یکسان‌سازی تیتر برای تشخیص تکراری‌ها (حذف نیم‌فاصله، اعراب و تفاوت ی/ک). */
export function normalizeTipTitle(s: string): string {
  return s
    .replace(/[\u200c\u200e\u200f]/g, "")
    .replace(/[\u064B-\u0655\u0670]/g, "")
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/(ه)ی(?=\s|$)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

function uniqueTips(list: StudyTip[]): StudyTip[] {
  const seenTitle = new Set<string>();
  const seenDesc = new Set<string>();
  const out: StudyTip[] = [];
  for (const t of list) {
    const nt = normalizeTipTitle(t.t);
    const nd = normalizeTipTitle(t.d).slice(0, 70);
    if (DROP_TITLES.has(t.t) || DROP_TITLES.has(nt)) continue;
    if (seenTitle.has(nt) || seenDesc.has(nd)) continue;
    seenTitle.add(nt);
    seenDesc.add(nd);
    out.push(t);
  }
  return out;
}

/** همهٔ نکته‌های یکتا: قدیمی (بدون تکرار) + تازه‌ها. */
export const ALL_TIPS: StudyTip[] = uniqueTips([
  ...STUDY_TIPS,
  ...TIPS_KIDS_GOALS_CORE,
  ...TIPS_READING_WRITING,
  ...TIPS_CULTURE_EXAM_WORK,
  ...TIPS_MORE,
  ...TIPS_PRACTICE,
  ...TIPS_TOOLS_FLUENCY,
  ...TIPS_DIAGNOSTICS,
  ...TIPS_ZERO_TO_HERO,
  ...TIPS_LEVELS,
  ...TIPS_COMPLETE,
  ...TIPS_EXTRA,
  ...TIPS_MASTERY,
  ...TIPS_DIGITAL_LIFE,
  ...TIPS_STRATEGIES,
  ...TIPS_NUMTIME,
  ...TIPS_USAGE,
  ...TIPS_CORE_MORE,
  ...TIPS_ROUND11,
  ...TIPS_ROUND12,
  ...TIPS_ROUND15,
  ...TIPS_ROUND16,
  ...TIPS_ROUND17,
  ...TIPS_ROUND18,
  ...TIPS_ROUND19,
  ...TIPS_ROUND20,
  ...TIPS_ROUND21,
  ...TIPS_ROUND22,
  ...TIPS_ROUND23,
  ...TIPS_ROUND24,
  ...TIPS_ROUND25,
  ...TIPS_ROUND26,
  ...TIPS_ROUND27,
  ...TIPS_ROUND28,
  ...TIPS_ROUND29,
  ...TIPS_ROUND30,
  ...TIPS_ROUND31,
  ...TIPS_ROUND32,
  ...TIPS_ROUND33,
  ...TIPS_ROUND34,
  ...TIPS_ROUND35,
  ...TIPS_ROUND36,
  ...TIPS_ROUND37,
  ...TIPS_ROUND38,
  ...TIPS_ROUND39,
  ...TIPS_ROUND40,
  ...TIPS_ROUND41,
  ...TIPS_ROUND42,
  ...TIPS_ROUND43,
]);

export function tipCountByCat(): Record<string, number> {
  const out: Record<string, number> = {};
  for (const c of ALL_TIP_CATS) out[c] = ALL_TIPS.filter((t) => t.cat === c).length;
  return out;
}

export function tipsByCatAll(cat: string): StudyTip[] {
  return ALL_TIPS.filter((t) => t.cat === cat);
}

export function tipOfDayAll(): StudyTip {
  const list = seededPick(ALL_TIPS, 1, dailySeed() + "-tip-all");
  return list[0] ?? ALL_TIPS[0];
}

export function randomTipAll(): StudyTip {
  return ALL_TIPS[Math.floor(Math.random() * ALL_TIPS.length)];
}
