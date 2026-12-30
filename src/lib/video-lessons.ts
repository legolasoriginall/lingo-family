import { KIDS_ALPHABET, KIDS_COLORS, KIDS_NUMBERS, KIDS_FAMILY } from "./kids";
import { VIDEO_LESSONS_MORE } from "./video-lessons-more";

/**
 * ویدیوهای آموزشی متحرک — هر قسمت یک خط زمانی از گام‌هاست که با انیمیشن،
 * زیرنویس دوزبانه و گویندگی (TTS) پخش می‌شود. کاملاً آفلاین و بدون فایل ویدیویی.
 */
export type VideoStep = {
  /** جمله‌ای که گوینده می‌گوید */
  say: string;
  /** زیرنویس فارسی */
  fa: string;
  emoji: string;
  /** نمایش بزرگ (حرف/عدد) — اختیاری */
  big?: string;
  /** رنگ پس‌زمینهٔ صحنه — اختیاری */
  color?: string;
};

export type VideoLesson = {
  id: string;
  titleFa: string;
  emoji: string;
  descFa: string;
  level: string;
  steps: VideoStep[];
};

const S = (say: string, fa: string, emoji: string, big?: string, color?: string): VideoStep =>
  ({ say, fa, emoji, big, color });

export const VIDEO_LESSONS: VideoLesson[] = [
  {
    id: "alphabet", titleFa: "الفبای انگلیسی A تا Z", emoji: "🔤", level: "Pre-A1",
    descFa: "۲۶ حرف با واژه و تصویر — مثل آهنگ الفبای کتاب استارتر",
    steps: KIDS_ALPHABET.map((k) => S(k.exEn, `${k.letter} برای ${k.fa} است`, k.emoji, k.letter)),
  },
  {
    id: "colors", titleFa: "رنگ‌ها", emoji: "🌈", level: "Pre-A1",
    descFa: "۱۱ رنگ با جملهٔ نمونه — صحنه با هر رنگ عوض می‌شود",
    steps: KIDS_COLORS.map((c) => S(`${c.en}. ${c.exEn}`, `${c.fa} — ${c.exFa}`, "🎨", c.en, c.hex)),
  },
  {
    id: "numbers", titleFa: "اعداد ۱ تا ۱۰", emoji: "🔢", level: "Pre-A1",
    descFa: "شمارش با تصویر و جمله — همراه با تلفظ",
    steps: KIDS_NUMBERS.slice(0, 10).map((n) => S(`${n.en}. ${n.exEn}`, `${n.fa} — ${n.exFa}`, "🔢", String(n.n))),
  },
  {
    id: "family", titleFa: "خانوادهٔ من", emoji: "👨‍👩‍👧", level: "A1",
    descFa: "اعضای خانواده با جملهٔ کوتاه — مثل درس My Family کتاب",
    steps: KIDS_FAMILY.map((f) => S(`${f.en}. ${f.exEn}`, `${f.fa} — ${f.exFa}`, f.emoji)),
  },
  {
    id: "greetings", titleFa: "سلام و احوال‌پرسی", emoji: "👋", level: "A1",
    descFa: "اولین مکالمهٔ کامل: سلام، اسم، حال و خداحافظی",
    steps: [
      S("Hello!", "سلام!", "👋"),
      S("Hi! How are you?", "سلام! حالت چطور است؟", "😊"),
      S("I'm fine, thank you.", "خوبم، ممنون.", "👍"),
      S("What's your name?", "اسمت چیست؟", "🏷️"),
      S("My name is Sara.", "اسم من ساراست.", "🙋"),
      S("Nice to meet you!", "از آشناییت خوشحالم!", "🤝"),
      S("How old are you?", "چند سالته؟", "🎂"),
      S("I'm seven years old.", "من هفت سال دارم.", "7️⃣"),
      S("Goodbye! See you tomorrow!", "خداحافظ! فردا می‌بینمت!", "👋"),
    ],
  },
  {
    id: "animals", titleFa: "حیوانات", emoji: "🦁", level: "A1",
    descFa: "۱۰ حیوان با جملهٔ ساده — مثل درس Animals کتاب",
    steps: [
      S("A lion is big.", "شیر بزرگ است.", "🦁"),
      S("A monkey can climb.", "میمون می‌تواند بالا برود.", "🐵"),
      S("An elephant has a long nose.", "فیل بینی بلند دارد.", "🐘"),
      S("A bird can fly.", "پرنده می‌تواند پرواز کند.", "🐦"),
      S("A fish can swim.", "ماهی می‌تواند شنا کند.", "🐟"),
      S("A snake is long.", "مار بلند است.", "🐍"),
      S("A tiger has stripes.", "ببر راه‌راه است.", "🐯"),
      S("A frog can jump.", "قورباغه می‌تواند بپرد.", "🐸"),
      S("A zebra is black and white.", "گورخر سیاه و سفید است.", "🦓"),
      S("I like animals!", "حیوانات را دوست دارم!", "❤️"),
    ],
  },
  {
    id: "body", titleFa: "اعضای بدن", emoji: "🧍", level: "A1",
    descFa: "سر تا پا — با فرمان‌های حرکتی مثل کلاس کتاب",
    steps: [
      S("This is my head.", "این سر من است.", "🗣️"),
      S("These are my eyes.", "این‌ها چشم‌های من هستند.", "👀"),
      S("This is my nose.", "این بینی من است.", "👃"),
      S("This is my mouth.", "این دهان من است.", "👄"),
      S("These are my ears.", "این‌ها گوش‌های من هستند.", "👂"),
      S("These are my hands.", "این‌ها دست‌های من هستند.", "🖐️"),
      S("These are my legs.", "این‌ها پاهای من هستند.", "🦵"),
      S("Touch your head!", "سرت را لمس کن!", "🙆"),
      S("Clap your hands!", "دست بزن!", "👏"),
      S("Stamp your feet!", "پاهایت را بکوب!", "🦶"),
    ],
  },
  {
    id: "fruit", titleFa: "میوه‌های خوشمزه", emoji: "🍓", level: "A1",
    descFa: "میوه‌ها با جملهٔ دوست داشتن — مثل درس Yummy Fruit",
    steps: [
      S("An apple is red.", "سیب قرمز است.", "🍎"),
      S("A banana is yellow.", "موز زرد است.", "🍌"),
      S("Grapes are purple.", "انگور بنفش است.", "🍇"),
      S("An orange is orange!", "پرتقال نارنجی است!", "🍊"),
      S("A melon is big.", "خربزه بزرگ است.", "🍈"),
      S("A pear is sweet.", "گلابی شیرین است.", "🍐"),
      S("A peach is soft.", "هلو نرم است.", "🍑"),
      S("I like strawberries.", "توت‌فرنگی دوست دارم.", "🍓"),
      S("Fruit is yummy!", "میوه خوشمزه است!", "😋"),
    ],
  },
];

// قسمت‌های تازه (دور ۴۳) در فایل جدا نگه داشته شده‌اند تا این فایل بزرگ نشود.
VIDEO_LESSONS.push(...VIDEO_LESSONS_MORE);

export const VIDEO_TOTAL_STEPS = VIDEO_LESSONS.reduce((n, v) => n + v.steps.length, 0);
