export type Tense12 = {
  id: string;
  emoji: string;
  fa: string;
  en: string;
  group: "حال" | "گذشته" | "آینده";
  level: "A1" | "A2" | "B1" | "B2";
  formula: { pos: string; neg: string; q: string };
  use: string[];
  keys: string[];
  examples: { en: string; fa: string }[];
  mistake: string;
  tip: string;
};

/** ۱۲ زمان انگلیسی: فرمول (مثبت/منفی/سؤال) + کاربرد + مثال + اشتباه رایج. */
export const TENSES12: Tense12[] = [
  {
    id: "present-simple",
    emoji: "☀️",
    fa: "حال ساده",
    en: "Present Simple",
    group: "حال",
    level: "A1",
    formula: {
      pos: "I/You/We/They + base • He/She/It + base+s",
      neg: "do/does + not + base",
      q: "Do/Does + subject + base?",
    },
    use: [
      "عادت‌های روزمره: I go to school every day.",
      "حقیقت‌ها و قوانین طبیعت: Water boils at 100°C.",
      "برنامه‌های ثابت و زمان‌بندی‌شده: The train leaves at 8.",
    ],
    keys: ["every day", "always", "usually", "sometimes", "never"],
    examples: [
      { en: "I like apples.", fa: "من سیب دوست دارم." },
      { en: "She goes to school.", fa: "او به مدرسه می‌رود." },
      { en: "They play football.", fa: "آن‌ها فوتبال بازی می‌کنند." },
    ],
    mistake: "سوم شخص s را جا نینداز: He go ✖️ → He goes ✔️؛ در سؤال و منفی s از فعل اصلی حذف می‌شود: Does he go? ✔️",
    tip: "قید تکرار قبل از فعل اصلی می‌آید: I always drink tea. (نه I drink always tea)",
  },
  {
    id: "present-continuous",
    emoji: "👀",
    fa: "حال استمراری",
    en: "Present Continuous",
    group: "حال",
    level: "A1",
    formula: {
      pos: "am/is/are + verb-ing",
      neg: "am/is/are + not + verb-ing",
      q: "Am/Is/Are + subject + verb-ing?",
    },
    use: [
      "کاری که همین الان در جریان است: I am reading now.",
      "برنامهٔ قطعی نزدیک آینده: We are meeting Ali tomorrow.",
      "تغییر تدریجی: The weather is getting warmer.",
    ],
    keys: ["now", "right now", "at the moment", "Look!", "Listen!"],
    examples: [
      { en: "I am reading now.", fa: "من الان دارم می‌خوانم." },
      { en: "They are playing.", fa: "آن‌ها دارند بازی می‌کنند." },
      { en: "Look! It is raining.", fa: "نگاه کن! دارد باران می‌بارد." },
    ],
    mistake: "افعال حالتی (like, know, want, need) معمولاً ing نمی‌گیرند: I am knowing ✖️ → I know ✔️",
    tip: "املای ing: run → running، write → writing، lie → lying، study → studying.",
  },
  {
    id: "present-perfect",
    emoji: "✅",
    fa: "حال کامل",
    en: "Present Perfect",
    group: "حال",
    level: "A2",
    formula: {
      pos: "have/has + past participle (V3)",
      neg: "have/has + not + V3",
      q: "Have/Has + subject + V3?",
    },
    use: [
      "کاری که در گذشته شروع شده و تا حالا ادامه دارد: I have lived here for 5 years.",
      "تجربهٔ زندگی تا امروز: Have you ever been to Dubai?",
      "نتیجه‌ای که همین الان مهم است: I have lost my key.",
    ],
    keys: ["for", "since", "already", "yet", "just", "ever", "never"],
    examples: [
      { en: "I have finished my homework.", fa: "تکالیفم را تمام کرده‌ام." },
      { en: "She has lived here for ten years.", fa: "او ده سال است اینجا زندگی می‌کند." },
      { en: "We have never seen snow.", fa: "ما هرگز برف ندیده‌ایم." },
    ],
    mistake: "با زمان مشخص گذشته (yesterday, last week) حال کامل نمی‌آید: I have seen him yesterday ✖️ → I saw him yesterday ✔️",
    tip: "for + مدت (for two years) • since + نقطهٔ شروع (since 2019) • been = رفته و برگشته، gone = رفته و هنوز نیامده.",
  },
  {
    id: "present-perfect-continuous",
    emoji: "🏃",
    fa: "حال کامل استمراری",
    en: "Present Perfect Continuous",
    group: "حال",
    level: "B1",
    formula: {
      pos: "have/has been + verb-ing",
      neg: "have/has not been + verb-ing",
      q: "Have/Has + subject + been + verb-ing?",
    },
    use: [
      "کاری که از گذشته شروع شده، همین حالا هم ادامه دارد و «مدتش» مهم است: She has been studying for 3 hours.",
      "کار تازه تمام‌شده که اثرش پیداست: I'm tired because I have been running.",
      "توضیح علت در حال: Why are your eyes red? — I have been cutting onions.",
    ],
    keys: ["for", "since", "all day", "lately", "how long"],
    examples: [
      { en: "She has been studying for three hours.", fa: "او سه ساعت است دارد درس می‌خواند." },
      { en: "It has been raining since morning.", fa: "از صبح دارد باران می‌بارد." },
      { en: "How long have you been waiting?", fa: "چقدر است که منتظر هستی؟" },
    ],
    mistake: "با افعال حالتی (know, be, like) استمراری نمی‌آید: I have been knowing ✖️ → I have known ✔️",
    tip: "تفاوت با حال کامل: «چند تا؟» → have done • «چند وقت؟» → have been doing.",
  },
  {
    id: "past-simple",
    emoji: "🕰️",
    fa: "گذشته ساده",
    en: "Past Simple",
    group: "گذشته",
    level: "A1",
    formula: {
      pos: "verb+ed (باقاعده) • V2 (بی‌قاعده) • was/were",
      neg: "did not (didn't) + base • was/were not",
      q: "Did + subject + base? • Was/Were + subject?",
    },
    use: [
      "کار تمام‌شده در زمان مشخص گذشته: I watched a film last night.",
      "روایت داستان و زندگینامه: She was born in 2000.",
      "عادت گذشته: I played football when I was a child.",
    ],
    keys: ["yesterday", "last night", "two days ago", "in 2010", "when I was a child"],
    examples: [
      { en: "I played yesterday.", fa: "من دیروز بازی کردم." },
      { en: "She was happy.", fa: "او خوشحال بود." },
      { en: "We watched a film.", fa: "ما فیلم دیدیم." },
    ],
    mistake: "بعد از did فعل به شکل ساده برمی‌گردد: Did you went? ✖️ → Did you go? ✔️",
    tip: "گذشتهٔ be: I/he/she/it → was • you/we/they → were.",
  },
  {
    id: "past-continuous",
    emoji: "🎬",
    fa: "گذشته استمراری",
    en: "Past Continuous",
    group: "گذشته",
    level: "A2",
    formula: {
      pos: "was/were + verb-ing",
      neg: "was/were + not + verb-ing",
      q: "Was/Were + subject + verb-ing?",
    },
    use: [
      "کاری که در لحظه‌ای از گذشته در جریان بود: I was sleeping at 10 last night.",
      "زمینهٔ داستان: It was raining and people were running.",
      "کار بلند که کار کوتاهی وسطش اتفاق افتاد: I was cooking when the phone rang.",
    ],
    keys: ["at 8 pm yesterday", "while", "when", "at that moment"],
    examples: [
      { en: "I was sleeping at 10 last night.", fa: "دیشب ساعت ۱۰ داشتم می‌خوابیدم." },
      { en: "They were playing when it started to rain.", fa: "وقتی باران شروع شد، آن‌ها داشتند بازی می‌کردند." },
      { en: "What were you doing at noon?", fa: "ظهر داشتی چه کار می‌کردی؟" },
    ],
    mistake: "کار کوتاه وسط کار بلند با گذشته ساده می‌آید: I was cooking when the phone rang ✔️ (نه was ringing)",
    tip: "while + کار طولانی (past continuous) • when + کار کوتاه (past simple).",
  },
  {
    id: "past-perfect",
    emoji: "⏪",
    fa: "گذشته کامل",
    en: "Past Perfect",
    group: "گذشته",
    level: "B1",
    formula: {
      pos: "had + V3",
      neg: "had not (hadn't) + V3",
      q: "Had + subject + V3?",
    },
    use: [
      "کاری که قبل از کار دیگری در گذشته تمام شده بود: When I arrived, the bus had left.",
      "با before / after / already / by the time: She had finished before 8.",
      "در نقل قول غیرمستقیم: He said he had seen the film.",
    ],
    keys: ["before", "after", "by the time", "already", "never … before"],
    examples: [
      { en: "When I arrived, the bus had left.", fa: "وقتی رسیدم، اتوبوس رفته بود." },
      { en: "She had finished her work before dinner.", fa: "او قبل از شام کارش را تمام کرده بود." },
      { en: "I had never seen the sea before that trip.", fa: "قبل از آن سفر هرگز دریا را ندیده بودم." },
    ],
    mistake: "برای دو کار پشت‌سرهم، گذشتهٔ ساده هم کافی است: When I arrived, he left ✔️",
    tip: "گذشتهٔ کامل = «گذشته‌تر از گذشته»؛ فقط وقتی لازم است که ترتیب زمانی مهم باشد.",
  },
  {
    id: "past-perfect-continuous",
    emoji: "⏳",
    fa: "گذشته کامل استمراری",
    en: "Past Perfect Continuous",
    group: "گذشته",
    level: "B2",
    formula: {
      pos: "had been + verb-ing",
      neg: "had not been + verb-ing",
      q: "Had + subject + been + verb-ing?",
    },
    use: [
      "مدت کاری که تا نقطه‌ای در گذشته ادامه داشت: They had been waiting for an hour when the bus came.",
      "علت و نتیجه در گذشته: He was tired because he had been working all day.",
    ],
    keys: ["for", "since", "all day", "before", "by the time"],
    examples: [
      { en: "They had been waiting for an hour when the bus came.", fa: "وقتی اتوبوس آمد، یک ساعت بود که منتظر بودند." },
      { en: "He was tired because he had been working all day.", fa: "خسته بود چون تمام روز کار کرده بود." },
      { en: "How long had you been studying before the exam?", fa: "قبل از آزمون چقدر درس خوانده بودی؟" },
    ],
    mistake: "با افعال حالتی استمراری نمی‌شود: I had been knowing ✖️ → I had known ✔️",
    tip: "تفاوت با گذشته کامل: تعداد/نتیجه → had done • مدت/جریان → had been doing.",
  },
  {
    id: "future-simple",
    emoji: "🚀",
    fa: "آینده ساده",
    en: "Future Simple (will / going to)",
    group: "آینده",
    level: "A1",
    formula: {
      pos: "will + base • be going to + base",
      neg: "will not (won't) + base • am/is/are not going to + base",
      q: "Will + subject + base? • Am/Is/Are + subject + going to + base?",
    },
    use: [
      "تصمیم لحظه‌ای: OK, I will help you.",
      "پیش‌بینی: It will rain tomorrow.",
      "برنامه و قصد از قبل تصمیم‌گرفته‌شده با be going to: I am going to buy a car.",
    ],
    keys: ["tomorrow", "next week", "soon", "I think", "probably"],
    examples: [
      { en: "I will help you.", fa: "به تو کمک می‌کنم." },
      { en: "It will rain tomorrow.", fa: "فردا باران می‌بارد." },
      { en: "I am going to buy a new phone.", fa: "می‌خواهم گوشی جدید بخرم." },
    ],
    mistake: "بعد از will فعل s یا to نمی‌گیرد: He will goes ✖️ → He will go ✔️",
    tip: "will برای تصمیم لحظه‌ای و پیش‌بینی • be going to برای برنامه و قصد قبلی.",
  },
  {
    id: "future-continuous",
    emoji: "🛫",
    fa: "آینده استمراری",
    en: "Future Continuous",
    group: "آینده",
    level: "B1",
    formula: {
      pos: "will be + verb-ing",
      neg: "will not (won't) be + verb-ing",
      q: "Will + subject + be + verb-ing?",
    },
    use: [
      "کاری که در لحظه‌ای از آینده در جریان است: At 9 tomorrow I will be flying to Tehran.",
      "کار آیندهٔ مطمئن و برنامه‌ریزی‌شده: Don't call me at 8; I'll be having dinner.",
      "سؤال مؤدبانه: Will you be using the car tonight?",
    ],
    keys: ["at 8 tomorrow", "this time next week", "all day tomorrow"],
    examples: [
      { en: "At 9 tomorrow I will be flying to Tehran.", fa: "فردا ساعت ۹ در حال پرواز به تهران خواهم بود." },
      { en: "Don't call me at 8; I will be having dinner.", fa: "ساعت ۸ زنگ نزن؛ در حال خوردن شام خواهم بود." },
      { en: "This time next week, we will be lying on the beach.", fa: "هفتهٔ بعد همین وقت، روی ساحل دراز کشیده‌ایم." },
    ],
    mistake: "برای قصد و برنامه از will be going استفاده نکن: I will be going to travel ✖️ → I am going to travel ✔️",
    tip: "الگو: will be + ing؛ روی «در حال انجام بودن در آن لحظه» تمرکز دارد.",
  },
  {
    id: "future-perfect",
    emoji: "🏁",
    fa: "آینده کامل",
    en: "Future Perfect",
    group: "آینده",
    level: "B2",
    formula: {
      pos: "will have + V3",
      neg: "will not (won't) have + V3",
      q: "Will + subject + have + V3?",
    },
    use: [
      "کاری که تا زمان مشخصی در آینده تمام می‌شود: By 2030, I will have finished my studies.",
      "با by the time / before: By the time you arrive, I will have cooked dinner.",
    ],
    keys: ["by", "by the time", "before", "by then"],
    examples: [
      { en: "By 2030, I will have finished my studies.", fa: "تا سال ۲۰۳۰ درس‌هایم را تمام کرده‌ام." },
      { en: "By the time you arrive, I will have cooked dinner.", fa: "تا تو برسی، شام را پخته‌ام." },
      { en: "Will you have finished the book by Friday?", fa: "تا جمعه کتاب را تمام کرده‌ای؟" },
    ],
    mistake: "بعد از by the time فعل آیندهٔ ساده می‌آید نه will: By the time you will arrive ✖️ → By the time you arrive ✔️",
    tip: "will have done = «تا آن موقع انجام داده‌ام»؛ روی زمانِ تمام شدن تمرکز دارد.",
  },
  {
    id: "future-perfect-continuous",
    emoji: "📆",
    fa: "آینده کامل استمراری",
    en: "Future Perfect Continuous",
    group: "آینده",
    level: "B2",
    formula: {
      pos: "will have been + verb-ing",
      neg: "will not (won't) have been + verb-ing",
      q: "Will + subject + have been + verb-ing?",
    },
    use: [
      "مدت کاری که تا نقطه‌ای در آینده ادامه داشته است: By next June, I will have been learning English for two years.",
      "تأکید بر مدت با for/since در آینده: By 9 pm, she will have been working for 12 hours.",
    ],
    keys: ["by … for", "by … since", "this time next year"],
    examples: [
      { en: "By next June, I will have been learning English for two years.", fa: "تا ژوئن آینده، دو سال است که انگلیسی یاد می‌گیرم." },
      { en: "By 9 pm, she will have been working for 12 hours.", fa: "تا ساعت ۹ شب، ۱۲ ساعت است که کار می‌کند." },
      { en: "In 2030, we will have been living here for 20 years.", fa: "در سال ۲۰۳۰، ۲۰ سال است که اینجا زندگی می‌کنیم." },
    ],
    mistake: "این زمان کم‌کاربرد است و با افعال حالتی نمی‌آید: I will have been knowing ✖️",
    tip: "فرمول: will have been + ing؛ فقط برای «مدت» و با افعال کنشی. اول ۸ زمان پرکاربرد را مسلط شو.",
  },
];

export const TENSE_GROUPS = ["همه", "حال", "گذشته", "آینده"] as const;

const TENSE_PATTERNS: [RegExp, string][] = [
  [/حال کامل استمراری|present perfect continuous|حال کامل استمرار/, "present-perfect-continuous"],
  [/گذشته کامل استمراری|past perfect continuous|گذشته کامل استمرار/, "past-perfect-continuous"],
  [/آینده کامل استمراری|future perfect continuous|آینده کامل استمرار/, "future-perfect-continuous"],
  [/حال کامل|present perfect|حال نقلی|حال ماضی/, "present-perfect"],
  [/گذشته کامل|past perfect|ماضی بعید/, "past-perfect"],
  [/آینده کامل|future perfect/, "future-perfect"],
  [/حال استمراری|present continuous|حال جاری/, "present-continuous"],
  [/گذشته استمراری|past continuous|ماضی استمراری/, "past-continuous"],
  [/آینده استمراری|future continuous/, "future-continuous"],
  [/حال ساده|present simple|مضارع ساده/, "present-simple"],
  [/گذشته ساده|past simple|ماضی ساده/, "past-simple"],
  [/آینده ساده|future simple|will|going to|آینده/, "future-simple"],
];

export function findTense(q: string): Tense12 | undefined {
  const s = q.toLowerCase();
  for (const [re, id] of TENSE_PATTERNS) {
    if (re.test(s)) return TENSES12.find((t) => t.id === id);
  }
  return undefined;
}

const TENSE_RE: Record<string, RegExp> = {
  "present-simple": /حال ساده|present simple/i,
  "present-continuous": /حال استمراری|present continuous/i,
  "present-perfect": /حال کامل(?! استمراری)|present perfect(?! continuous)/i,
  "present-perfect-continuous": /حال کامل استمراری|present perfect continuous/i,
  "past-simple": /گذشتهٔ? ساده|past simple/i,
  "past-continuous": /گذشتهٔ? استمراری|past continuous/i,
  "past-perfect": /گذشتهٔ? کامل(?! استمراری)|past perfect(?! continuous)/i,
  "past-perfect-continuous": /گذشتهٔ? کامل استمراری|past perfect continuous/i,
  "future-simple": /آیندهٔ? ساده|future simple|will|going to/i,
  "future-continuous": /آیندهٔ? استمراری|future continuous/i,
  "future-perfect": /آیندهٔ? کامل(?! استمراری)|future perfect(?! continuous)/i,
  "future-perfect-continuous": /آیندهٔ? کامل استمراری|future perfect continuous/i,
};

/** همهٔ زمان‌هایی که در یک پرسش نام برده شده‌اند (برای مقایسهٔ دو زمان). */
export function findTenses(q: string): Tense12[] {
  return TENSES12.filter((t) => TENSE_RE[t.id]?.test(q));
}

export type TenseQuizItem = { q: string; options: string[]; answer: number; explain: string };

/** ۲۰ سؤال چهارگزینه‌ای برای آزمون ۱۲ زمان. */
export const TENSE_QUIZ: TenseQuizItem[] = [
  { q: "She ___ to school every day.", options: ["go", "goes", "is going", "going"], answer: 1, explain: "قید تکرار every day + فاعل سوم شخص مفرد → حال ساده با s: goes." },
  { q: "Look! It ___ .", options: ["rains", "rained", "is raining", "has rained"], answer: 2, explain: "Look! نشانهٔ کار در حال انجام است → حال استمراری: is raining." },
  { q: "I ___ here since 2019.", options: ["live", "lived", "have lived", "am living"], answer: 2, explain: "since 2019 + ادامه تا حالا → حال کامل: have lived." },
  { q: "He ___ TV when I called him.", options: ["watches", "watched", "was watching", "has watched"], answer: 2, explain: "کار بلند در گذشته که کار کوتاهی وسطش رخ داد → گذشته استمراری: was watching." },
  { q: "We ___ dinner before he arrived.", options: ["finish", "finished", "had finished", "have finished"], answer: 2, explain: "کاری قبل از کار دیگری در گذشته تمام شده بود → گذشته کامل: had finished." },
  { q: "Tomorrow at 8 I ___ to Tehran.", options: ["fly", "will fly", "will be flying", "am flying"], answer: 2, explain: "لحظهٔ مشخص در آینده و کار در جریان → آینده استمراری: will be flying." },
  { q: "By next year, I ___ my degree.", options: ["finish", "will finish", "will have finished", "finished"], answer: 2, explain: "by + زمان آینده و کار تمام‌شده → آینده کامل: will have finished." },
  { q: "She has ___ for three hours.", options: ["study", "studied", "been studying", "studying"], answer: 2, explain: "مدت (for three hours) با استمراری → has been studying." },
  { q: "They ___ to the cinema last night.", options: ["go", "went", "have gone", "were going"], answer: 1, explain: "last night = زمان مشخص گذشته → گذشته ساده: went." },
  { q: "___ you ever ___ to Dubai?", options: ["Did / go", "Have / been", "Have / gone", "Do / go"], answer: 1, explain: "تجربهٔ زندگی تا امروز → Have you ever been…؟ (been = رفته و برگشته)." },
  { q: "I ___ my key; I can't open the door.", options: ["lose", "lost", "have lost", "had lost"], answer: 2, explain: "نتیجه‌ای که همین الان مهم است → حال کامل: have lost." },
  { q: "When I was a child, I ___ football every Friday.", options: ["play", "played", "was playing", "have played"], answer: 1, explain: "عادت در گذشته → گذشته ساده: played." },
  { q: "He was tired because he ___ all day.", options: ["worked", "had been working", "was working", "has worked"], answer: 1, explain: "مدت کار تا نقطه‌ای در گذشته → گذشته کامل استمراری: had been working." },
  { q: "This time next week, we ___ on the beach.", options: ["lie", "will lie", "will be lying", "are lying"], answer: 2, explain: "لحظه‌ای در آینده در جریان → آینده استمراری: will be lying." },
  { q: "Don't call me at 8; I ___ dinner.", options: ["have", "will have", "will be having", "had"], answer: 2, explain: "برنامهٔ مطمئن در آینده و کار در جریان → آینده استمراری: will be having." },
  { q: "By the time you arrive, I ___ dinner.", options: ["cook", "will cook", "will have cooked", "cooked"], answer: 2, explain: "تا رسیدن تو، کار تمام شده → آینده کامل: will have cooked." },
  { q: "By next June, she ___ English for two years.", options: ["learns", "will learn", "will have been learning", "has learned"], answer: 2, explain: "مدت تا نقطه‌ای در آینده → آینده کامل استمراری: will have been learning." },
  { q: "Water ___ at 100°C.", options: ["boil", "boils", "is boiling", "boiled"], answer: 1, explain: "حقیقت علمی → حال ساده: boils." },
  { q: "I ___ a new car next month; I have already saved the money.", options: ["will buy", "am going to buy", "buy", "would buy"], answer: 1, explain: "تصمیم از قبل گرفته شده و پول جمع شده → be going to." },
  { q: "It's cold. I ___ the window.", options: ["will close", "am closing", "close", "closed"], answer: 0, explain: "تصمیم لحظه‌ای → will: I will close." },
];
