import type { Phrase } from "./essential-phrases";

export const MORE4_PHRASE_CATS = [
  "🏨 هتل و اقامت",
  "🏥 بیمارستان و داروخانه",
  "🛍️ خرید آنلاین و پست",
] as const;

/** ۳۰ جملهٔ ضروری تازه در ۳ دستهٔ هتل، بیمارستان/داروخانه و خرید آنلاین/پست — مکمل جمله‌های قبلی. */
export const MORE4_PHRASES: Phrase[] = [
  // ── 🏨 هتل و اقامت ──
  { en: "I'd like to extend my stay.", fa: "می‌خواهم اقامت‌ام را تمدید کنم.", cat: "🏨 هتل و اقامت", emoji: "📅" },
  { en: "I'd like to check in, please.", fa: "می‌خواهم چک‌این کنم، لطفاً.", cat: "🏨 هتل و اقامت", emoji: "🏨" },
  { en: "What time is check-out?", fa: "ساعت چک‌اوت چه موقع است؟", cat: "🏨 هتل و اقامت", emoji: "⏰" },
  { en: "Could I have an extra towel?", fa: "می‌توانم یک حولهٔ اضافه بگیرم؟", cat: "🏨 هتل و اقامت", emoji: "🛁" },
  { en: "The air conditioning is not working.", fa: "کولر کار نمی‌کند.", cat: "🏨 هتل و اقامت", emoji: "❄️" },
  { en: "Is there Wi-Fi in the room?", fa: "در اتاق وای‌فای هست؟", cat: "🏨 هتل و اقامت", emoji: "📶" },
  { en: "Could you wake me up at seven?", fa: "می‌توانید ساعت هفت بیدارم کنید؟", cat: "🏨 هتل و اقامت", emoji: "⏰" },
  { en: "I need an extra bed.", fa: "به یک تخت اضافه نیاز دارم.", cat: "🏨 هتل و اقامت", emoji: "🛏️" },
  { en: "The room is too noisy.", fa: "اتاق خیلی سر و صدا دارد.", cat: "🏨 هتل و اقامت", emoji: "🔊" },
  { en: "Could I change my room?", fa: "می‌توانم اتاقم را عوض کنم؟", cat: "🏨 هتل و اقامت", emoji: "🔄" },
  // ── 🏥 بیمارستان و داروخانه ──
  { en: "I need medical attention.", fa: "به مراقبت پزشکی نیاز دارم.", cat: "🏥 بیمارستان و داروخانه", emoji: "🚑" },
  { en: "I have a sore throat.", fa: "گلو درد دارم.", cat: "🏥 بیمارستان و داروخانه", emoji: "😷" },
  { en: "I have a cough.", fa: "سرفه دارم.", cat: "🏥 بیمارستان و داروخانه", emoji: "😷" },
  { en: "I need to see a doctor.", fa: "باید دکتر ببینم.", cat: "🏥 بیمارستان و داروخانه", emoji: "👨‍⚕️" },
  { en: "Where is the pharmacy?", fa: "داروخانه کجاست؟", cat: "🏥 بیمارستان و داروخانه", emoji: "💊" },
  { en: "I'm allergic to penicillin.", fa: "به پنی‌سیلین آلرژی دارم.", cat: "🏥 بیمارستان و داروخانه", emoji: "⚠️" },
  { en: "How many times a day should I take this?", fa: "این را روزی چند بار بخورم؟", cat: "🏥 بیمارستان و داروخانه", emoji: "💊" },
  { en: "I have allergies.", fa: "آلرژی دارم.", cat: "🏥 بیمارستان و داروخانه", emoji: "🌿" },
  { en: "I need a prescription.", fa: "به نسخه نیاز دارم.", cat: "🏥 بیمارستان و داروخانه", emoji: "📝" },
  { en: "Is there a hospital nearby?", fa: "بیمارستان نزدیکی هست؟", cat: "🏥 بیمارستان و داروخانه", emoji: "🏥" },
  // ── 🛍️ خرید آنلاین و پست ──
  { en: "I'd like to return this item.", fa: "می‌خواهم این کالا را مرجوع کنم.", cat: "🛍️ خرید آنلاین و پست", emoji: "↩️" },
  { en: "My order hasn't arrived yet.", fa: "سفارشم هنوز نرسیده است.", cat: "🛍️ خرید آنلاین و پست", emoji: "📦" },
  { en: "Where is the nearest post office?", fa: "نزدیک‌ترین ادارهٔ پست کجاست؟", cat: "🛍️ خرید آنلاین و پست", emoji: "📮" },
  { en: "I'd like to send this package.", fa: "می‌خواهم این بسته را بفرستم.", cat: "🛍️ خرید آنلاین و پست", emoji: "📦" },
  { en: "How much is the shipping?", fa: "هزینهٔ ارسال چقدر است؟", cat: "🛍️ خرید آنلاین و پست", emoji: "🚚" },
  { en: "I need to track my parcel.", fa: "باید بسته‌ام را پیگیری کنم.", cat: "🛍️ خرید آنلاین و پست", emoji: "🔍" },
  { en: "The item is damaged.", fa: "کالا آسیب دیده است.", cat: "🛍️ خرید آنلاین و پست", emoji: "💔" },
  { en: "I want a full refund.", fa: "می‌خواهم تمام پولم برگردد.", cat: "🛍️ خرید آنلاین و پست", emoji: "💰" },
  { en: "Is there free delivery?", fa: "ارسال رایگان هم دارید؟", cat: "🛍️ خرید آنلاین و پست", emoji: "🆓" },
  { en: "When will it be delivered?", fa: "کی تحویل می‌شود؟", cat: "🛍️ خرید آنلاین و پست", emoji: "📅" },
];