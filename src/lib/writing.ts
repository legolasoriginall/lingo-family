import { WRITING_PROMPTS_MORE } from "./writing-more";
import { WRITING_PROMPTS_MORE2 } from "./writing-more2";
import { WRITING_PROMPTS_MORE3 } from "./writing-more3";
import { WRITING_PROMPTS_MORE4 } from "./writing-more4";
export type WritingLevel = "پایه" | "متوسط" | "پیشرفته";

export type WritingPrompt = {
  id: string;
  level: WritingLevel;
  titleFa: string;
  promptEn: string;
  tips: string[];
  words: string[];
};

export const WRITING_LEVELS: ("همه" | WritingLevel)[] = ["همه", "پایه", "متوسط", "پیشرفته"];

const WRITING_PROMPTS_BASE: WritingPrompt[] = [
  { id: "w-intro", level: "پایه", titleFa: "خودم را معرفی می‌کنم", promptEn: "Write 3-5 sentences about yourself: your name, age, city and favorite color.", tips: ["با My name is ... شروع کن", "از I am ... years old استفاده کن"], words: ["name", "years", "live", "favorite"] },
  { id: "w-family", level: "پایه", titleFa: "خانوادهٔ من", promptEn: "Write about your family: who is in your family and what they like.", tips: ["از This is my ... استفاده کن", "برای هر نفر یک جمله بنویس"], words: ["mother", "father", "sister", "brother", "love"] },
  { id: "w-animal", level: "پایه", titleFa: "حیوان مورد علاقه‌ام", promptEn: "Write about your favorite animal: what it looks like and what it eats.", tips: ["صفت‌ها را به کار ببر: big, small, fast", "از It eats ... استفاده کن"], words: ["animal", "looks", "eats", "big", "small"] },
  { id: "w-school", level: "پایه", titleFa: "یک روز مدرسه", promptEn: "Write about your school day: what you do in the morning and afternoon.", tips: ["افعال روزمره: go, study, play, eat", "ترتیب زمانی را رعایت کن"], words: ["morning", "afternoon", "school", "play", "study"] },
  { id: "w-room", level: "پایه", titleFa: "اتاق من", promptEn: "Describe your room: what is in it and where things are.", tips: ["از There is / There are استفاده کن", "حروف اضافه: on, under, next to"], words: ["room", "bed", "desk", "window", "next to"] },
  { id: "w-breakfast", level: "پایه", titleFa: "صبحانهٔ من", promptEn: "Write about your breakfast: what you eat and drink.", tips: ["غذاها را جمع ببند یا a/an بگذار", "از I usually ... استفاده کن"], words: ["breakfast", "eat", "drink", "usually", "bread"] },
  { id: "w-friend", level: "پایه", titleFa: "بهترین دوستم", promptEn: "Write about your best friend: name, age and why you like them.", tips: ["از because برای دلیل استفاده کن", "یک صفت شخصیتی بگو: kind, funny"], words: ["friend", "kind", "funny", "because", "play"] },
  { id: "w-weather", level: "پایه", titleFa: "هوای امروز", promptEn: "Write about today's weather and what you can do in this weather.", tips: ["از It is sunny/rainy استفاده کن", "فصل را هم بگو"], words: ["weather", "sunny", "rainy", "season", "today"] },
  { id: "w-weekend", level: "متوسط", titleFa: "آخر هفتهٔ گذشته", promptEn: "Write about your last weekend in the past tense.", tips: ["فعل گذشته: went, played, ate, saw", "از last Saturday شروع کن"], words: ["last", "went", "played", "visited", "weekend"] },
  { id: "w-holiday", level: "متوسط", titleFa: "برنامهٔ تعطیلات", promptEn: "Write about your next holiday plans with 'going to'.", tips: ["I am going to + فعل ساده", "مقصد و همراهت را بگو"], words: ["next", "going to", "visit", "travel", "holiday"] },
  { id: "w-letter", level: "متوسط", titleFa: "نامه به دوست", promptEn: "Write a short letter to a friend about your week.", tips: ["با Dear ... شروع و با Best wishes تمام کن", "۲ سوال از دوستت بپرس"], words: ["Dear", "week", "because", "hope", "write"] },
  { id: "w-sport", level: "متوسط", titleFa: "ورزش مورد علاقه‌ام", promptEn: "Write about a sport you like: how you play it and why you like it.", tips: ["از I like ... because ... استفاده کن", "قوانین ساده را توضیح بده"], words: ["sport", "team", "play", "practice", "because"] },
  { id: "w-lostdog", level: "متوسط", titleFa: "داستان سگ گم‌شده", promptEn: "Write a short story: a boy finds a lost dog. What happens?", tips: ["گذشتهٔ ساده را نگه دار", "شروع، وسط و پایان داشته باش"], words: ["found", "dog", "help", "happy", "home"] },
  { id: "w-job", level: "متوسط", titleFa: "شغل رؤیایی من", promptEn: "Write about your dream job and the skills you need for it.", tips: ["از I want to be ... استفاده کن", "دو مهارت لازم را نام ببر"], words: ["job", "want", "skills", "learn", "future"] },
  { id: "w-help", level: "متوسط", titleFa: "کمک در خانه", promptEn: "Write about how you help at home and why it matters.", tips: ["افعال: clean, wash, carry, cook", "از اول‌شخص استفاده کن"], words: ["help", "clean", "wash", "home", "family"] },
  { id: "w-zoo", level: "متوسط", titleFa: "یک روز در باغ‌وحش", promptEn: "Describe a day at the zoo: what animals you saw and what they did.", tips: ["گذشتهٔ ساده + صفت", "از تخیل هم می‌توانی استفاده کنی"], words: ["zoo", "saw", "monkey", "elephant", "fun"] },
  { id: "w-phones", level: "پیشرفته", titleFa: "آیا بچه‌ها باید گوشی داشته باشند؟", promptEn: "Do kids should have phones? Write your opinion with two reasons.", tips: ["از In my opinion ... استفاده کن", "مخالف هم بگو: On the other hand"], words: ["opinion", "however", "reason", "because", "responsible"] },
  { id: "w-city", level: "پیشرفته", titleFa: "شهر آینده", promptEn: "Describe the city you want to live in 20 years from now.", tips: ["آینده با will / going to", "به محیط زیست فکر کن"], words: ["future", "will", "clean", "environment", "technology"] },
  { id: "w-trip", level: "پیشرفته", titleFa: "سفری که فراموش نمی‌کنم", promptEn: "Write about a trip you will never forget: where, when and why.", tips: ["مکان و زمان را دقیق بگو", "احساست را توصیف کن"], words: ["trip", "remember", "beautiful", "adventure", "felt"] },
  { id: "w-review", level: "پیشرفته", titleFa: "معرفی یک کتاب یا فیلم", promptEn: "Write a short review of a book or movie you know well.", tips: ["خلاصه + نظر شخصی", "ستاره بده: I give it 4 stars"], words: ["story", "character", "interesting", "opinion", "recommend"] },
  { id: "w-health", level: "پیشرفته", titleFa: "چطور سالم بمانیم؟", promptEn: "Write advice about staying healthy: food, sport and sleep.", tips: ["از should / shouldn't استفاده کن", "سه توصیه بده"], words: ["health", "should", "exercise", "sleep", "vegetables"] },
  { id: "w-future", level: "پیشرفته", titleFa: "نامه به خودِ آینده", promptEn: "Write a letter to yourself in 10 years.", tips: ["آرزوها و اهدافت را بنویس", "از will و hope استفاده کن"], words: ["future", "hope", "dream", "will", "remember"] },
  { id: "w-english", level: "پیشرفته", titleFa: "چرا انگلیسی مهم است؟", promptEn: "Why is learning English important for you? Give examples.", tips: ["دلیل + مثال", "از that's why استفاده کن"], words: ["English", "important", "world", "opportunity", "learn"] },
  { id: "w-invention", level: "پیشرفته", titleFa: "اختراع من", promptEn: "Invent a machine that helps people. What does it do?", tips: ["برای کارکردش توضیح بده", "از it can ... استفاده کن"], words: ["invention", "machine", "help", "design", "idea"] },
  ...WRITING_PROMPTS_MORE,
  ...WRITING_PROMPTS_MORE2,
];

export const WRITING_PROMPTS: WritingPrompt[] = [...WRITING_PROMPTS_BASE, ...WRITING_PROMPTS_MORE3, ...WRITING_PROMPTS_MORE4];

export type WritingCheck = {
  text: string;
  notes: string[];
  score: number;
  words: number;
  sentences: number;
  usedWords: string[];
};

type Replacer = string | ((...args: string[]) => string);

const MISTAKES: { re: RegExp; to: Replacer; note: string }[] = [
  { re: /\bi am agree\b/gi, to: "I agree", note: "«I am agree» غلط است؛ درستش: I agree" },
  { re: /\bmore (better|worse|easier|faster|bigger|smaller)\b/gi, to: "$1", note: "برای صفت‌های تفضیلی «more» نمی‌آید: better, easier…" },
  { re: /\bdidn't (went|ate|saw|came|took|made|had)\b/gi, to: (_m: string, v: string) => `didn't ${({ went: "go", ate: "eat", saw: "see", came: "come", took: "take", made: "make", had: "have" } as Record<string, string>)[v.toLowerCase()] ?? v}`, note: "بعد از didn't فعل ساده می‌آید: didn't go" },
  { re: /\b(he|she|it) (go|like|want|play|eat|live|study|watch|do|have)\b/gi, to: (_m: string, s: string, v: string) => `${s} ${({ go: "goes", like: "likes", want: "wants", play: "plays", eat: "eats", live: "lives", study: "studies", watch: "watches", do: "does", have: "has" } as Record<string, string>)[v.toLowerCase()]}`, note: "سوم‌شخص مفرد «s» می‌گیرد: he goes / she likes" },
  { re: /\b(you|we|they) is\b/gi, to: "$1 are", note: "با you/we/they فعل are می‌آید" },
  { re: /\bpeople is\b/gi, to: "people are", note: "people جمع است: people are" },
  { re: /\bI have (\d+) years?( old)?\b/gi, to: (_m: string, n: string) => `I am ${n} years old`, note: "سن با am گفته می‌شود: I am 10 years old" },
  { re: /\bin (Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/gi, to: "on $1", note: "برای روزهای هفته از on استفاده می‌کنیم: on Monday" },
  { re: /\b(am|is|are) go\b/gi, to: (_m: string, b: string) => `${b} going`, note: "بعد از am/is/are فعل ing می‌گیرد: I am going" },
  { re: /\bdon't has\b/gi, to: "don't have", note: "بعد از don't فعل have می‌آید" },
  { re: /\bthe the\b/gi, to: "the", note: "یک کلمه دو بار تکرار شده" },
  { re: /\b(\w+) \1\b/gi, to: "$1", note: "کلمهٔ تکراری حذف شد" },
];

export function checkWriting(raw: string, targetWords: string[] = []): WritingCheck {
  const notes: string[] = [];
  const orig = raw.replace(/\s+/g, " ").trim();
  let t = orig;

  if (!t) {
    return { text: "", notes: ["چیزی ننوشتی! حداقل ۲ جمله بنویس."], score: 0, words: 0, sentences: 0, usedWords: [] };
  }

  if (/\bi\b/.test(t)) {
    t = t.replace(/\bi\b/g, "I");
    notes.push("«i» تنها همیشه بزرگ نوشته می‌شود: I");
  }

  const beforeContractions = t;
  t = t.replace(/\bdont\b/gi, "don't").replace(/\bcant\b/gi, "can't").replace(/\bwont\b/gi, "won't")
    .replace(/\bim\b/gi, "I'm").replace(/\bive\b/gi, "I've").replace(/\bdoesnt\b/gi, "doesn't")
    .replace(/\bisnt\b/gi, "isn't").replace(/\barent\b/gi, "aren't");
  if (t !== beforeContractions) notes.push("مخفف‌ها آپاستروف می‌گیرند: don't / can't / I'm");

  const beforeSpace = t;
  t = t.replace(/\s+([,.!?;:])/g, "$1");
  if (t !== beforeSpace) notes.push("قبل از نقطه و ویرگول فاصله نمی‌گذاریم");

  for (const m of MISTAKES) {
    const replaced = t.replace(m.re, m.to as unknown as string);
    if (replaced !== t) {
      t = replaced;
      notes.push(m.note);
    }
  }

  const beforeDays = t;
  t = t.replace(/\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/gi, (m) => m[0].toUpperCase() + m.slice(1).toLowerCase());
  if (t !== beforeDays) notes.push("نام روزهای هفته با حرف بزرگ نوشته می‌شود: Monday");

  const sentences = t.split(/(?<=[.!?])\s+/).filter(Boolean);
  const fixedSentences = sentences.map((s) => {
    let x = s.trim();
    if (/^[a-z]/.test(x)) x = x[0].toUpperCase() + x.slice(1);
    return x;
  });
  if (fixedSentences.join(" ") !== sentences.map((s) => s.trim()).join(" ")) {
    notes.push("هر جمله با حرف بزرگ شروع می‌شود");
  }
  t = fixedSentences.join(" ");
  if (t && !/[.!?]$/.test(t)) {
    t += ".";
    notes.push("جمله با نقطه (یا ؟ / !) تمام می‌شود");
  }

  const words = t.split(/\s+/).filter(Boolean);
  const usedWords = targetWords.filter((w) => new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "i").test(t));

  const sentenceBonus = Math.min(20, sentences.length * 5);
  const wordBonus = Math.min(30, words.length * 2);
  const cleanBonus = Math.max(0, 25 - notes.length * 5);
  const targetBonus = targetWords.length ? Math.round((usedWords.length / targetWords.length) * 10) : 5;
  const lengthPenalty = words.length < 12 ? 10 : 0;
  const score = Math.max(0, Math.min(100, 25 + sentenceBonus + wordBonus + cleanBonus + targetBonus - lengthPenalty));

  if (!notes.length) notes.push("هیچ غلط واضحی پیدا نکردم — آفرین! ✨");

  return { text: t, notes, score, words: words.length, sentences: sentences.length, usedWords };
}

export function promptOfDay(): WritingPrompt {
  const day = Math.floor(Date.now() / 86_400_000);
  return WRITING_PROMPTS[day % WRITING_PROMPTS.length];
}
