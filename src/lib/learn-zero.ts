// راهنمای کامل «صفر تا صد» یادگیری انگلیسی — یک منبع واحد برای معلم و صفحهٔ /beginner.
export interface LearnPhase {
  n: number;
  cefr: string;
  title: string;
  goal: string;
  weeks: number;
  minutesPerDay: number;
  dailyTasks: string[];
  resources: { href: string; label: string }[];
  milestone: string;
}

export const LEARN_PHASES: LearnPhase[] = [
  { n: 1, cefr: "A0", title: "صداها و الفبا", goal: "۴۴ صدا و ۲۶ حرف را بشناسم و بخوانم.", weeks: 2, minutesPerDay: 15,
    dailyTasks: ["آهنگ الفبا را یک‌بار بلند بخوان", "۵ صدای پایه /a/ /i/ /u/ /e/ /o/ را در واژه پیدا کن", "۱۰ واژهٔ سه‌حرفی بخوان: cat, dog, sun", "فونیکس را تمرین کن", "اسم خودت را حرف‌به‌حرف هجی کن"],
    resources: [{ href: "/phonics", label: "فونیکس 🔤" }, { href: "/pronunciation", label: "تلفظ 🔊" }],
    milestone: "می‌توانم حروف را به ترتیب بگویم و ۱۰ واژهٔ ساده بخوانم." },
  { n: 2, cefr: "A0+", title: "اولین واژه‌ها و سلام", goal: "خودم را معرفی کنم و ۵۰ واژهٔ پایه بدانم.", weeks: 2, minutesPerDay: 15,
    dailyTasks: ["I am… / This is… / It is… را بساز", "خودت را در ۳ جمله معرفی کن", "۱۰ واژهٔ سلام و معرفی را حفظ کن", "موقعیت «سلام و معرفی» را ۳ بار اجرا کن", "روز بعد دوباره جمله‌ها را بلند بگو"],
    resources: [{ href: "/beginner", label: "راهنمای مبتدی 🚀" }, { href: "/phrases", label: "جمله‌های کاربردی 💬" }],
    milestone: "می‌توانم خودم را در ۳ جمله معرفی کنم." },
  { n: 3, cefr: "A1", title: "زمان حال ساده", goal: "از کارهای روزانه بگویم و سؤال بپرسم.", weeks: 3, minutesPerDay: 20,
    dailyTasks: ["I like… / I have… / I go… را در ۱۰ جمله بساز", "on, in, at را با ۹ مثال تمرین کن", "۳۰ واژهٔ خانه و خانواده را یاد بگیر", "درباره روزت ۵ جمله بگو", "برگهٔ گرامر «حال ساده» را بخوان"],
    resources: [{ href: "/tenses", label: "۱۲ زمان 🕰️" }, { href: "/grammar", label: "گرامر 🧠" }],
    milestone: "می‌توانم ۵ جمله درباره روزم بگویم." },
  { n: 4, cefr: "A1+", title: "خانواده، غذا و خانه", goal: "دربارهٔ آدم‌ها و چیزهای اطرافم حرف بزنم.", weeks: 2, minutesPerDay: 20,
    dailyTasks: ["This is my… را برای ۵ نفر بگو", "I have a/an… را برای ۵ وسیله تمرین کن", "۲۰ واژهٔ خانواده و غذا را مرور کن", "در فروشگاه ۳ جمله بگو", "یک داستان کوتاه را بلند بخوان"],
    resources: [{ href: "/books", label: "کتاب‌ها 📚" }, { href: "/flashcards", label: "فلش‌کارت 🃏" }],
    milestone: "می‌توانم درباره خانواده‌ام ۵ جمله بگویم." },
  { n: 5, cefr: "A1+", title: "شنیدن و تکرار", goal: "جملهٔ ساده را بشنوم و دقیق تکرار کنم.", weeks: 2, minutesPerDay: 15,
    dailyTasks: ["یک داستان را دو بار گوش بده", "۵ جمله را بعد از شنیدن تکرار کن", "یک دیکتهٔ ۵ جمله‌ای بده", "۵ جفت صدای مشابه تمرین کن", "صدایت را ضبط و مقایسه کن"],
    resources: [{ href: "/listening", label: "شنیداری 🎧" }, { href: "/minimal-pairs", label: "جفت تلفظی 🎧" }],
    milestone: "می‌توانم جملهٔ ساده را دقیق تکرار کنم." },
  { n: 6, cefr: "A2", title: "گذشتهٔ ساده", goal: "دربارهٔ دیروز و آخر هفته حرف بزنم.", weeks: 3, minutesPerDay: 20,
    dailyTasks: ["۱۰ فعل بی‌قاعده یاد بگیر", "۵ جمله دربارهٔ دیروز بگو", "didn't و did you…؟ را تمرین کن", "یک خاطرهٔ کوتاه در ۵ جمله بنویس", "برگهٔ گرامر «گذشتهٔ ساده» را بخوان"],
    resources: [{ href: "/irregular", label: "افعال بی‌قاعده 📕" }, { href: "/tenses", label: "زمان‌ها 🕰️" }],
    milestone: "می‌توانم دربارهٔ دیروزم ۵ جمله بگویم." },
  { n: 7, cefr: "A2", title: "آینده و برنامه‌ها", goal: "دربارهٔ برنامه‌هایم بگویم و قرار بگذارم.", weeks: 2, minutesPerDay: 20,
    dailyTasks: ["going to / will را در ۵ جمله تمرین کن", "برنامهٔ فردایت را در ۵ جمله بگو", "با can/can't از توانایی‌هایت بگو", "در رستوران یک سفارش کامل بده", "یک پیام کوتاه برای دوستت بنویس"],
    resources: [{ href: "/tenses", label: "زمان آینده 🕰️" }, { href: "/situations", label: "موقعیت‌ها 🗣️" }],
    milestone: "می‌توانم برنامهٔ فردایم را بگویم." },
  { n: 8, cefr: "A2+", title: "داستان خواندن و نوشتن", goal: "متن کوتاه را بفهمم و درباره‌اش بنویسم.", weeks: 2, minutesPerDay: 20,
    dailyTasks: ["یک متن A2 بخوان و ۳ سؤالش را جواب بده", "۵ واژهٔ تازه در دفترت بنویس", "۴ جمله دربارهٔ متن بنویس", "متن را بلند بخوان", "اشتباه‌ها را در دفتر ثبت کن"],
    resources: [{ href: "/reading", label: "متن‌های خواندنی 📖" }, { href: "/writing", label: "نوشتن ✍️" }],
    milestone: "می‌توانم متن کوتاه را بفهمم و خلاصه کنم." },
  { n: 9, cefr: "B1", title: "مکالمهٔ روزمره", goal: "۲ دقیقه دربارهٔ یک موضوع معمولی حرف بزنم.", weeks: 3, minutesPerDay: 25,
    dailyTasks: ["یک نقش‌آفرینی را تا آخر اجرا کن", "یک دقیقه بی‌وقفه بگو", "نظرت را با I think… / because… بگو", "به یک گفت‌وگو گوش بده و تکرار کن", "۵ فعل عبارتی به کار ببر"],
    resources: [{ href: "/speaking", label: "تمرین صحبت 🎤" }, { href: "/roleplay", label: "نقش‌آفرینی 🎭" }],
    milestone: "می‌توانم ۲ دقیقه دربارهٔ یک موضوع حرف بزنم." },
  { n: 10, cefr: "B1+", title: "نظر دادن و دلیل آوردن", goal: "نظر بدهم، مقایسه کنم و دلیل بیاورم.", weeks: 2, minutesPerDay: 25,
    dailyTasks: ["however، although، because of را در ۵ جمله به کار ببر", "دو چیز را مقایسه کن", "در ۵ جمله نظر بده و دلیل بیاور", "یک متن B1 بخوان و سؤالش را جواب بده", "اشتباه‌های رایج را تمرین کن"],
    resources: [{ href: "/linking-words", label: "کلمات ربط 🔗" }, { href: "/reading", label: "خواندن 📖" }],
    milestone: "می‌توانم نظر بدهم و دلیل بیاورم." },
  { n: 11, cefr: "B2", title: "روانی و دقیق", goal: "روان و با واژهٔ دقیق حرف بزنم و بنویسم.", weeks: 3, minutesPerDay: 30,
    dailyTasks: ["۵ هم‌نشینی پرکاربرد یاد بگیر", "یک متن B2 بخوان و خلاصه کن", "۳ دقیقه دربارهٔ یک موضوع بگو", "یک نامهٔ رسمی کوتاه بنویس", "ترجمهٔ ۱۰ جمله انجام بده"],
    resources: [{ href: "/translate", label: "ترجمه 🔁" }, { href: "/collocations", label: "هم‌نشینی 🧱" }],
    milestone: "می‌توانم ۳ دقیقه روان حرف بزنم." },
  { n: 12, cefr: "C1", title: "استاد شدن", goal: "با دقت، لحن درست و واژهٔ پیشرفته حرف بزنم.", weeks: 4, minutesPerDay: 30,
    dailyTasks: ["۵ واژهٔ آکادمیک یاد بگیر", "یک موضوع را در ۵ دقیقه با ساختار بگو", "یک متن C1 بخوان و خلاصه کن", "یک آزمون آزمایشی C1 بده", "یک موضوع را برای کسی تدریس کن"],
    resources: [{ href: "/mock-exam", label: "آزمون CEFR 📋" }, { href: "/academic-words", label: "واژهٔ آکادمیک 🎓" }],
    milestone: "می‌توانم ۵ دقیقه با واژهٔ پیشرفته حرف بزنم." },
];

export const DAILY_ROUTINE = [
  "🃏 ۵ دقیقه: فلش‌کارت (اول سررسیده‌ها)",
  "📖 ۵ دقیقه: یک درس یا داستان کوتاه + تکرار بلند",
  "🎮 ۵ دقیقه: چالش روزانه یا یک بازی سرعتی",
  "🎧 ۵ دقیقه: گوش دادن به یک فایل ساده",
];

export const COMMON_PITFALLS = [
  "I am agree → I agree (agree خودش فعل است)",
  "She don't like → She doesn't like (سوم شخص مفرد)",
  "I have 10 years → I am 10 years old (سن با am)",
  "He go to school → He goes to school (s برای سوم شخص)",
  "I am student → I am a student (a/an قبل از شغل)",
];

export const SUCCESS_TIPS = [
  "کم ولی هر روز: روزی ۱۵ دقیقه بهتر از هفته‌ای ۲ ساعت است.",
  "بلند بخوان و تکرار کن (shadowing).",
  "اشتباه کردن طبیعی است؛ فقط ادامه بده.",
  "یک دوست یا گروه پیدا کن برای تمرین.",
  "پیشرفت را ثبت کن تا انگیزه بماند.",
];

export function learnZeroOverview(): string {
  return `🚀 راهنمای صفر تا صد در ${LEARN_PHASES.length} مرحله (از A0 تا C1):\n` +
    LEARN_PHASES.map((p) => `• مرحلهٔ ${p.n} (${p.cefr}) — ${p.title} (${p.weeks} هفته، روزی ${p.minutesPerDay} دقیقه)`).join("\n") +
    `\n\n🍁 پیشنهاد: روزی ۱۵ تا ۳۰ دقیقه، گام به گام. بگو «گام ۱» یا «گام بعدی».`;
}