// محتوای پایه برای کودکان — همه در یک ماژول تا یک صفحهٔ واحد داشته باشند.
export interface KidLetter { letter: string; word: string; fa: string; emoji: string; sound: string; }
export const KIDS_ALPHABET: KidLetter[] = [
  { letter: "A", word: "apple", fa: "سیب", emoji: "🍎", sound: "/æ/ — «اَ»" },
  { letter: "B", word: "ball", fa: "توپ", emoji: "⚽", sound: "/b/ — «ب»" },
  { letter: "C", word: "cat", fa: "گربه", emoji: "🐱", sound: "/k/ — «ک»" },
  { letter: "D", word: "dog", fa: "سگ", emoji: "🐶", sound: "/d/ — «د»" },
  { letter: "E", word: "egg", fa: "تخم‌مرغ", emoji: "🥚", sound: "/e/ — «اِ»" },
  { letter: "F", word: "fish", fa: "ماهی", emoji: "🐟", sound: "/f/ — «ف»" },
  { letter: "G", word: "grapes", fa: "انگور", emoji: "🍇", sound: "/g/ — «گ»" },
  { letter: "H", word: "hat", fa: "کلاه", emoji: "👒", sound: "/h/ — «ه»" },
  { letter: "I", word: "ice cream", fa: "بستنی", emoji: "🍦", sound: "/ɪ/ — «ای» کوتاه" },
  { letter: "J", word: "juice", fa: "آب‌میوه", emoji: "🧃", sound: "/dʒ/ — «ج»" },
  { letter: "K", word: "kite", fa: "بادبادک", emoji: "🪁", sound: "/k/ — «ک»" },
  { letter: "L", word: "lion", fa: "شیر", emoji: "🦁", sound: "/l/ — «ل»" },
  { letter: "M", word: "moon", fa: "ماه", emoji: "🌙", sound: "/m/ — «م»" },
  { letter: "N", word: "nose", fa: "بینی", emoji: "👃", sound: "/n/ — «ن»" },
  { letter: "O", word: "orange", fa: "پرتقال", emoji: "🍊", sound: "/ɒ/ — «اُ»" },
  { letter: "P", word: "pizza", fa: "پیتزا", emoji: "🍕", sound: "/p/ — «پ»" },
  { letter: "Q", word: "queen", fa: "ملکه", emoji: "👸", sound: "/kw/ — «کو»" },
  { letter: "R", word: "rainbow", fa: "رنگین‌کمان", emoji: "🌈", sound: "/r/ — «ر»" },
  { letter: "S", word: "sun", fa: "خورشید", emoji: "☀️", sound: "/s/ — «س»" },
  { letter: "T", word: "tiger", fa: "ببر", emoji: "🐯", sound: "/t/ — «ت»" },
  { letter: "U", word: "umbrella", fa: "چتر", emoji: "☔", sound: "/ʌ/ — «آ» کوتاه" },
  { letter: "V", word: "vegetable", fa: "سبزیجات", emoji: "🥦", sound: "/v/ — «و»" },
  { letter: "W", word: "whale", fa: "نهنگ", emoji: "🐳", sound: "/w/ — «و»" },
  { letter: "X", word: "box", fa: "جعبه", emoji: "📦", sound: "/ks/ — «کس»" },
  { letter: "Y", word: "yellow", fa: "زرد", emoji: "💛", sound: "/j/ — «ی»" },
  { letter: "Z", word: "zebra", fa: "گورخر", emoji: "🦓", sound: "/z/ — «ز»" },
];

export interface KidNumber { n: number; en: string; fa: string; }
export const KIDS_NUMBERS: KidNumber[] = [
  { n: 1, en: "one", fa: "یک" }, { n: 2, en: "two", fa: "دو" },
  { n: 3, en: "three", fa: "سه" }, { n: 4, en: "four", fa: "چهار" },
  { n: 5, en: "five", fa: "پنج" }, { n: 6, en: "six", fa: "شش" },
  { n: 7, en: "seven", fa: "هفت" }, { n: 8, en: "eight", fa: "هشت" },
  { n: 9, en: "nine", fa: "نه" }, { n: 10, en: "ten", fa: "ده" },
  { n: 11, en: "eleven", fa: "یازده" }, { n: 12, en: "twelve", fa: "دوازده" },
  { n: 13, en: "thirteen", fa: "سیزده" }, { n: 14, en: "fourteen", fa: "چهارده" },
  { n: 15, en: "fifteen", fa: "پانزده" }, { n: 16, en: "sixteen", fa: "شانزده" },
  { n: 17, en: "seventeen", fa: "هفده" }, { n: 18, en: "eighteen", fa: "هجده" },
  { n: 19, en: "nineteen", fa: "نوزده" }, { n: 20, en: "twenty", fa: "بیست" },
];

export interface KidColor { en: string; fa: string; hex: string; }
export const KIDS_COLORS: KidColor[] = [
  { en: "red", fa: "قرمز", hex: "#ef4444" },
  { en: "blue", fa: "آبی", hex: "#3b82f6" },
  { en: "green", fa: "سبز", hex: "#22c55e" },
  { en: "yellow", fa: "زرد", hex: "#eab308" },
  { en: "orange", fa: "نارنجی", hex: "#f97316" },
  { en: "purple", fa: "بنفش", hex: "#a855f7" },
  { en: "pink", fa: "صورتی", hex: "#ec4899" },
  { en: "black", fa: "سیاه", hex: "#111827" },
  { en: "white", fa: "سفید", hex: "#f9fafb" },
  { en: "brown", fa: "قهوه‌ای", hex: "#92400e" },
  { en: "gray", fa: "خاکستری", hex: "#6b7280" },
];

export interface KidDay { en: string; fa: string; }
export const KIDS_DAYS: KidDay[] = [
  { en: "Monday", fa: "دوشنبه" }, { en: "Tuesday", fa: "سه‌شنبه" },
  { en: "Wednesday", fa: "چهارشنبه" }, { en: "Thursday", fa: "پنج‌شنبه" },
  { en: "Friday", fa: "جمعه" }, { en: "Saturday", fa: "شنبه" },
  { en: "Sunday", fa: "یکشنبه" },
];

export interface KidMonth { en: string; fa: string; }
export const KIDS_MONTHS: KidMonth[] = [
  { en: "January", fa: "ژانویه" }, { en: "February", fa: "فوریه" },
  { en: "March", fa: "مارس" }, { en: "April", fa: "آوریل" },
  { en: "May", fa: "مه" }, { en: "June", fa: "ژوئن" },
  { en: "July", fa: "ژوئیه" }, { en: "August", fa: "اوت" },
  { en: "September", fa: "سپتامبر" }, { en: "October", fa: "اکتبر" },
  { en: "November", fa: "نوامبر" }, { en: "December", fa: "دسامبر" },
];

export interface KidShape { en: string; fa: string; emoji: string; }
export const KIDS_SHAPES: KidShape[] = [
  { en: "circle", fa: "دایره", emoji: "⭕" },
  { en: "square", fa: "مربع", emoji: "⬛" },
  { en: "triangle", fa: "مثلث", emoji: "🔺" },
  { en: "rectangle", fa: "مستطیل", emoji: "▭" },
  { en: "star", fa: "ستاره", emoji: "⭐" },
  { en: "heart", fa: "قلب", emoji: "❤️" },
  { en: "diamond", fa: "لوزی", emoji: "♦️" },
  { en: "oval", fa: "بیضی", emoji: "⬭" },
];

export interface KidFamily { en: string; fa: string; emoji: string; }
export const KIDS_FAMILY: KidFamily[] = [
  { en: "mother", fa: "مادر", emoji: "👩" },
  { en: "father", fa: "پدر", emoji: "👨" },
  { en: "sister", fa: "خواهر", emoji: "👧" },
  { en: "brother", fa: "برادر", emoji: "👦" },
  { en: "grandmother", fa: "مادربزرگ", emoji: "👵" },
  { en: "grandfather", fa: "پدربزرگ", emoji: "👴" },
  { en: "baby", fa: "نوزاد", emoji: "👶" },
  { en: "aunt", fa: "خاله / عمه", emoji: "👩‍🦰" },
  { en: "uncle", fa: "دایی / عمو", emoji: "👨‍🦱" },
  { en: "cousin", fa: "پسرعمو / دخترعمو", emoji: "🧒" },
];

export interface KidPhrase { en: string; fa: string; }
export const KIDS_PHRASES: KidPhrase[] = [
  { en: "Hello!", fa: "سلام!" },
  { en: "Good morning!", fa: "صبح بخیر!" },
  { en: "How are you?", fa: "حال شما چطور است؟" },
  { en: "I am fine.", fa: "من خوبم." },
  { en: "Thank you.", fa: "متشکرم." },
  { en: "Please.", fa: "لطفاً." },
  { en: "Sorry.", fa: "ببخشید." },
  { en: "Goodbye.", fa: "خداحافظ." },
  { en: "Yes.", fa: "بله." },
  { en: "No.", fa: "خیر." },
  { en: "What is your name?", fa: "اسم شما چیست؟" },
  { en: "My name is...", fa: "اسم من ... است." },
];

export interface KidPoem { title: string; lines: string[]; }
export const KIDS_POEMS: KidPoem[] = [
  { title: "Twinkle, Twinkle, Little Star", lines: [
    "Twinkle, twinkle, little star,",
    "How I wonder what you are!",
    "Up above the world so high,",
    "Like a diamond in the sky.",
  ] },
  { title: "Baa, Baa, Black Sheep", lines: [
    "Baa, baa, black sheep,",
    "Have you any wool?",
    "Yes sir, yes sir,",
    "Three bags full.",
  ] },
  { title: "Humpty Dumpty", lines: [
    "Humpty Dumpty sat on a wall,",
    "Humpty Dumpty had a great fall.",
    "All the king's horses and all the king's men,",
    "Couldn't put Humpty together again.",
  ] },
  { title: "Jack and Jill", lines: [
    "Jack and Jill went up the hill,",
    "To fetch a pail of water.",
    "Jack fell down and broke his crown,",
    "And Jill came tumbling after.",
  ] },
];
