import type { SeedBook } from "./family-types";

export type PlanTask = { label: string; href: string };
export type PlanDay = {
  day: number; title: string; focus: string; tip: string; tasks: PlanTask[];
};

const L = (level: number, pos: number) => `/learn/${level * 100 + pos}`;


const TIPS = [
  "گوش بده اول، بعد بخوان — مغز با صدا سریع‌تر نقشه می‌سازد.",
  "هر کلمه را با یک جمله حفظ کن، نه تنها.",
  "با صدای بلند بخوان؛ لب‌هایت هم باید یاد بگیرند.",
  "اشتباه یعنی پیشرفت؛ هر غلط یک چیز تازه یادت می‌دهد.",
  "امروز فقط ۵ کارت؛ فردا همان‌ها را مرور کن.",
  "جمله‌های داستان را مثل آهنگ حفظ کن.",
  "قبل خواب ۵ دقیقه مرور؛ خواب حافظه را قفل می‌کند.",
  "به تصویر نگاه کن و کلمه را حدس بزن، بعد جواب را ببین.",
  "یک کلمه را به سه نفر یاد بده تا مال تو شود!",
  "سرعت شمرده برای شروع، عادی برای مسلط شدن.",
  "هر گرامر را با ۳ جمله درباره خودت تمرین کن.",
  "دفتر اشتباه‌ها درست کن؛ هفته‌ای یک بار بخوانش.",
  "آزمون بده حتی اگر آماده نیستی؛ نمره راه را نشان می‌دهد.",
  "عبارت کامل حفظ کن، نه کلمه تنها: !Good morning",
  "با معلم حرف بزن؛ او صبورترین هم‌صحبت توست.",
  "روزهای زوج واژه تازه، روزهای فرد مرور.",
  "هر درس را که تمام کردی، بلند بگو: !Finished",
  "آهنگ‌ها را بخوان و برقص؛ بدن هم حافظه دارد.",
  "دو روز پشت سر هم استراحت نکن؛ زنجیره را نگه دار.",
  "جفت‌های تلفظی را جفت‌جفت گوش بده: ship و sheep.",
  "جمله بساز و برای معلم بفرست تا درستش کند.",
  "اعداد را با بازی بشمار: پله‌ها، بشقاب‌ها، ماشین‌ها!",
  "یک داستان را برای کسی تعریف کن؛ بهترین آزمون فهم است.",
  "کلمات سخت را روی کاغذ بچسبان به یخچال!",
  "هر هفته یک کاربرگ چاپی حل کن.",
  "تلفظت را ضبط کن و با هفته پیش مقایسه کن.",
  "خسته‌ای؟ فقط ۵ دقیقه؛ عادت مهم‌تر از حجم است.",
  "به انگلیسی فکر کن: این یک...؟ ?That is a",
  "موفقیت‌هایت را جشن بگیر؛ هر مدال یک قدم است.",
  "امروز قهرمان شدی! مسیر بعدی: سطح ۲ تا ۵. ادامه بده!",
];

export function build30DayPlan(books: SeedBook[]): PlanDay[] {
  const unitTitle = (level: number, pos: number): string => {
    const b = books.find((x) => x.level === level);
    const u = b?.units.find((x) => x.position === pos);
    return u ? `${b?.titleFa} • درس ${pos}: ${u.titleFa}` : `درس ${pos}`;
  };
  const lessonTask = (level: number, pos: number): PlanTask => ({ label: `📖 ${unitTitle(level, pos)}`, href: L(level, pos) });
  const D = (day: number, title: string, focus: string, tasks: PlanTask[]): PlanDay => ({
    day, title, focus, tip: TIPS[day - 1] ?? "", tasks,
  });
  return [
    D(1, "الفبا و صداها", "🔤 فونیکس", [
      { label: "🔤 الفبا + ترکیب‌ها", href: "/phonics" },
      lessonTask(0, 1),
      { label: "🃏 ۵ فلش‌کارت اول", href: "/flashcards" },
    ]),
    D(2, "سلام و معرفی", "👋 مکالمه", [
      lessonTask(0, 2),
      { label: "💬 عبارت‌های سلام", href: "/phrases" },
      { label: "🎮 بازی به‌هم‌ریخته", href: "/games" },
    ]),
    D(3, "خانواده من", "👨‍👩‍👧 واژه", [lessonTask(0, 3), { label: "🃏 مرور فلش‌کارت", href: "/flashcards" }, { label: "🦉 یک کلمه از معلم بگیر", href: "/tutor" }]),
    D(4, "رنگ‌ها", "🎨 واژه", [lessonTask(0, 4), { label: "🎮 بازی حافظه", href: "/games" }, { label: "💬 عبارت‌های کلاس", href: "/phrases" }]),
    D(5, "شمارش", "🔢 عدد", [lessonTask(0, 5), { label: "🔢 دنیای اعداد", href: "/numbers" }, { label: "🎮 مسابقه سرعتی", href: "/games" }]),
    D(6, "حیوانات", "🐾 واژه", [lessonTask(0, 6), { label: "🎧 املا شنیداری", href: "/games" }, { label: "🦉 داستان از معلم بخواه", href: "/tutor" }]),
    D(7, "مرور هفته اول", "🔁 تثبیت", [{ label: "🃏 کارت‌های سررسیده", href: "/flashcards" }, { label: "📅 چالش روزانه", href: "/games" }, { label: "📊 داشبوردت را ببین", href: "/progress" }]),
    D(8, "شکل‌ها و بازی", "🔷 واژه", [lessonTask(0, 7), { label: "🎮 جمله‌سازی", href: "/games" }, { label: "💬 عبارت‌های بازی", href: "/phrases" }]),
    D(9, "حیوانات خانگی", "🐰 واژه", [lessonTask(0, 8), { label: "🃏 مرور", href: "/flashcards" }, { label: "🦉 تدریس قدم‌به‌قدم", href: "/tutor" }]),
    D(10, "بدن من", "🧍 واژه", [lessonTask(0, 9), { label: "🎵 آهنگ‌ها", href: "/phonics" }, { label: "🎮 بازی", href: "/games" }]),
    D(11, "میوه‌ها", "🍎 واژه", [lessonTask(0, 10), { label: "💬 عبارت‌های غذا", href: "/phrases" }, { label: "🃏 مرور", href: "/flashcards" }]),
    D(12, "لباس‌ها", "👕 واژه", [lessonTask(0, 11), { label: "🧠 مرجع گرامر", href: "/grammar" }, { label: "🎮 املا", href: "/games" }]),
    D(13, "خانه من", "🏠 واژه", [lessonTask(0, 12), { label: "💬 مکالمه خانه", href: "/dialogues" }, { label: "🦉 آزمون از معلم", href: "/tutor" }]),
    D(14, "هوا و مهمانی", "🎉 مرور", [lessonTask(0, 13), lessonTask(0, 14), { label: "🃏 مرور", href: "/flashcards" }]),
    D(15, "جشن استارتر + تعیین سطح", "🏆 نقطه عطف", [lessonTask(0, 15), { label: "🎯 تعیین سطح", href: "/placement" }, { label: "📊 ثبت پیشرفت", href: "/progress" }]),
    D(16, "مدرسه و خانه", "📚 سطح ۱", [lessonTask(1, 1), lessonTask(1, 2), { label: "🧠 گرامر سطح ۱", href: "/grammar" }]),
    D(17, "غذا و بدن", "🍕 واژه", [lessonTask(1, 3), lessonTask(1, 4), { label: "💬 عبارت‌های غذا", href: "/phrases" }]),
    D(18, "مزرعه و تعطیلات", "🚜 واژه", [lessonTask(1, 5), lessonTask(1, 6), { label: "🎮 بازی", href: "/games" }]),
    D(19, "تله‌های تلفظی", "👂 شنیداری", [{ label: "🔤 جفت‌های تلفظی", href: "/phonics" }, { label: "🎧 املا", href: "/games" }, { label: "🦉 نمره تلفظ بگیر", href: "/tutor" }]),
    D(20, "تولد و باغ", "🎂 واژه", [lessonTask(1, 7), lessonTask(1, 8), { label: "🃏 مرور", href: "/flashcards" }]),
    D(21, "جعبه اشتباه‌ها", "🎯 ترمیم", [{ label: "🦉 آزمون اشتباه‌های من", href: "/tutor" }, { label: "🚫 اشتباه‌های رایج", href: "/mistakes" }, { label: "🃏 مرور", href: "/flashcards" }]),
    D(22, "پارک و شهر", "🌳 سطح ۲", [lessonTask(2, 1), lessonTask(2, 2), { label: "💬 مکالمه پارک", href: "/dialogues" }]),
    D(23, "مشاغل و لباس", "👮 واژه", [lessonTask(2, 3), lessonTask(2, 4), { label: "🎮 جمله‌سازی", href: "/games" }]),
    D(24, "نقش‌آفرینی", "🎭 مکالمه", [{ label: "🦉 بازی نقش با معلم", href: "/tutor" }, { label: "💬 مکالمه فروشگاه", href: "/dialogues" }, { label: "💬 عبارت‌های خرید", href: "/phrases" }]),
    D(25, "هوا و شهر", "🌦️ واژه", [lessonTask(2, 5), lessonTask(2, 6), { label: "🃏 مرور", href: "/flashcards" }]),
    D(26, "خرید و هفته", "🛒 واژه", [lessonTask(2, 7), lessonTask(2, 8), { label: "❓ کلمات پرسشی", href: "/wh-questions" }]),
    D(27, "زمان‌ها و اعداد", "🕰️ گرامر", [{ label: "🕰️ چهار زمان اصلی", href: "/tenses" }, { label: "🔢 اعداد تا ۱۰۰", href: "/numbers" }, { label: "🧠 مرجع گرامر", href: "/grammar" }]),
    D(28, "داستان‌خوانی", "📚 خواندن", [lessonTask(3, 1), { label: "📚 فهرست داستان‌ها", href: "/stories" }, { label: "👪 راهنمای والدین", href: "/parents" }]),
    D(29, "مرور جامع + آزمون", "🏁 ارزیابی", [{ label: "🃏 مرور نهایی", href: "/flashcards" }, { label: "🎯 تعیین سطح دوباره", href: "/placement" }, { label: "📊 مقایسه پیشرفت", href: "/progress" }]),
    D(30, "جشن + مسیر بعد", "🚀 پرواز", [{ label: "🏆 گواهی‌ات را بگیر", href: "/progress" }, { label: "📚 ادامه با سطح ۲ به بعد", href: "/books" }, { label: "💡 نکته‌های طلایی", href: "/tips" }]),
  ];
}

export function planProgress(done: string[], days: PlanDay[]): { done: number; total: number; pct: number } {
  const total = days.reduce((s, d) => s + d.tasks.length, 0);
  return { done: done.length, total, pct: Math.round((done.length / total) * 100) };
}
