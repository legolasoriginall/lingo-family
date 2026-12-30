import { KIDS_ALPHABET, KIDS_COLORS, KIDS_NUMBERS, KIDS_FAMILY } from "./kids";
import { VIDEO_LESSONS_MORE } from "./video-lessons-more";
import { VIDEO_LESSONS_ROUND44 } from "./video-lessons-round44";

export type VideoStep = {
  say: string;
  fa: string;
  emoji: string;
  big?: string;
  color?: string;
};

export type VideoLesson = {
  id: string;
  titleFa: string;
  emoji: string;
  level: string;
  descFa: string;
  steps: VideoStep[];
};

const S = (say: string, fa: string, emoji: string, big?: string, color?: string): VideoStep =>
  ({ say, fa, emoji, big, color });

export const VIDEO_LESSONS: VideoLesson[] = [
  {
    id: "alphabet",
    titleFa: "الفبای انگلیسی",
    emoji: "🔤",
    level: "Pre-A1",
    descFa: "آشنایی با ۲۶ حرف الفبا",
    steps: KIDS_ALPHABET.map((a) => S(a.exEn, a.fa, a.letter, a.letter, "#6366f1")),
  },
  {
    id: "colors",
    titleFa: "رنگ‌ها",
    emoji: "🎨",
    level: "Pre-A1",
    descFa: "رنگ‌های اصلی و فرعی",
    steps: KIDS_COLORS.map((c) => S(c.exEn, c.fa, c.en, c.en, c.hex)),
  },
  {
    id: "numbers",
    titleFa: "اعداد ۱ تا ۱۰",
    emoji: "🔢",
    level: "Pre-A1",
    descFa: "شمارش از یک تا ده",
    steps: KIDS_NUMBERS.slice(0, 10).map((n) => S(n.exEn, n.fa, String(n.n), String(n.n), "#10b981")),
  },
  {
    id: "family",
    titleFa: "خانواده",
    emoji: "👨‍👩‍👧‍👦",
    level: "Pre-A1",
    descFa: "اعضای خانواده",
    steps: KIDS_FAMILY.map((f) => S(f.exEn, f.fa, f.emoji)),
  },
  {
    id: "greetings",
    titleFa: "سلام و احوال‌پرسی",
    emoji: "👋",
    level: "Pre-A1",
    descFa: "سلام، حال شما، خداحافظ",
    steps: [
      S("Hello!", "سلام!", "👋"),
      S("Hi!", "سلام (غیررسمی)!", "😊"),
      S("Good morning.", "صبح بخیر.", "🌅"),
      S("Good afternoon.", "ظهر بخیر.", "☀️"),
      S("Good evening.", "عصر بخیر.", "🌆"),
      S("Good night.", "شب بخیر.", "🌙"),
      S("How are you?", "حال شما چطور است؟", "❓"),
      S("I'm fine, thank you.", "خوبم، ممنون.", "😊"),
      S("Goodbye!", "خداحافظ!", "👋"),
    ],
  },
  {
    id: "animals",
    titleFa: "حیوانات",
    emoji: "🐾",
    level: "Pre-A1",
    descFa: "حیوانات خانگی و وحشی",
    steps: [
      S("This is a dog.", "این یک سگ است.", "🐕"),
      S("This is a cat.", "این یک گربه است.", "🐱"),
      S("This is a bird.", "این یک پرنده است.", "🐦"),
      S("This is a fish.", "این یک ماهی است.", "🐟"),
      S("This is a rabbit.", "این یک خرگوش است.", "🐰"),
      S("This is a horse.", "این یک اسب است.", "🐴"),
      S("This is a lion.", "این یک شیر است.", "🦁"),
      S("This is an elephant.", "این یک فیل است.", "🐘"),
      S("I like animals.", "حیوانات را دوست دارم.", "❤️"),
    ],
  },
  {
    id: "body",
    titleFa: "اندام‌ها",
    emoji: "🧍",
    level: "Pre-A1",
    descFa: " części بدن",
    steps: [
      S("Head", "سر", "👤", "Head"),
      S("Eyes", "چشم‌ها", "👁️", "Eyes"),
      S("Nose", "بینی", "👃", "Nose"),
      S("Mouth", "دهان", "👄", "Mouth"),
      S("Ears", "گوش‌ها", "👂", "Ears"),
      S("Hands", "دست‌ها", "✋", "Hands"),
      S("Feet", "پاها", "🦶", "Feet"),
      S("Touch your nose!", "بینی‌ات را لمس کن!", "👃"),
      S("Clap your hands!", "دست بزن!", "👏"),
      S("Stamp your feet!", "پا بکوب!", "🦶"),
    ],
  },
  {
    id: "fruit",
    titleFa: "میوه‌ها",
    emoji: "🍎",
    level: "Pre-A1",
    descFa: "میوه‌های رایج",
    steps: [
      S("Apple", "سیب", "🍎", "Apple"),
      S("Banana", "موز", "🍌", "Banana"),
      S("Orange", "پرتقال", "🍊", "Orange"),
      S("Grape", "انگور", "🍇", "Grape"),
      S("Strawberry", "توت‌فرنگی", "🍓", "Strawberry"),
      S("Watermelon", "هندوانه", "🍉", "Watermelon"),
      S("I like apples.", "سیب دوست دارم.", "🍎"),
      S("Do you like bananas?", "موز دوست داری؟", "🍌"),
      S("Yes, I do!", "بله!", "😊"),
    ],
  },
];

// قسمت‌های تازه (دور ۴۳ و ۴۴)
VIDEO_LESSONS.push(...VIDEO_LESSONS_MORE, ...VIDEO_LESSONS_ROUND44);

export const VIDEO_TOTAL_STEPS = VIDEO_LESSONS.reduce((n, v) => n + v.steps.length, 0);
