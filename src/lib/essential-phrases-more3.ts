import type { Phrase } from "./essential-phrases";

export const MORE3_PHRASE_CATS = [
  "🛒 خرید و فروشگاه",
  "☕ کافه و رستوران",
  "✈️ فرودگاه و گمرک",
] as const;

/** ۳۰ جملهٔ ضروری تازه در ۳ دستهٔ خرید، کافه/رستوران و فرودگاه/گمرک — مکمل جمله‌های قبلی. */
export const MORE3_PHRASES: Phrase[] = [
  // ── 🛒 خرید و فروشگاه ──
  { en: "How much does this cost?", fa: "این چقدر می‌شود؟", cat: "🛒 خرید و فروشگاه", emoji: "💰" },
  { en: "Do you have this in a smaller size?", fa: "این را در سایز کوچک‌تر دارید؟", cat: "🛒 خرید و فروشگاه", emoji: "📏" },
  { en: "I'm just looking, thanks.", fa: "فقط دارم نگاه می‌کنم، ممنون.", cat: "🛒 خرید و فروشگاه", emoji: "👀" },
  { en: "Can I try this on?", fa: "می‌توانم این را امتحان کنم؟", cat: "🛒 خرید و فروشگاه", emoji: "👗" },
  { en: "Where is the fitting room?", fa: "اتاق پرو کجاست؟", cat: "🛒 خرید و فروشگاه", emoji: "🚪" },
  { en: "Do you accept credit cards?", fa: "کارت اعتباری قبول می‌کنید؟", cat: "🛒 خرید و فروشگاه", emoji: "💳" },
  { en: "I'd like a refund, please.", fa: "می‌خواهم پولم را پس بگیرم، لطفاً.", cat: "🛒 خرید و فروشگاه", emoji: "↩️" },
  { en: "Is there a discount on this?", fa: "روی این تخفیف هست؟", cat: "🛒 خرید و فروشگاه", emoji: "🏷️" },
  { en: "Could you wrap it as a gift?", fa: "می‌توانید آن را کادو کنید؟", cat: "🛒 خرید و فروشگاه", emoji: "🎁" },
  { en: "I'll take it.", fa: "همین را می‌خرم.", cat: "🛒 خرید و فروشگاه", emoji: "🛍️" },
  // ── ☕ کافه و رستوران ──
  { en: "A table for two, please.", fa: "یک میز برای دو نفر، لطفاً.", cat: "☕ کافه و رستوران", emoji: "🪑" },
  { en: "Could I see the menu, please?", fa: "می‌توانم منو را ببینم، لطفاً؟", cat: "☕ کافه و رستوران", emoji: "📋" },
  { en: "I'd like a cup of coffee.", fa: "یک فنجان قهوه می‌خواهم.", cat: "☕ کافه و رستوران", emoji: "☕" },
  { en: "What do you recommend?", fa: "چه چیزی پیشنهاد می‌کنید؟", cat: "☕ کافه و رستوران", emoji: "🍽️" },
  { en: "I'm vegetarian.", fa: "من گیاه‌خوار هستم.", cat: "☕ کافه و رستوران", emoji: "🥗" },
  { en: "Could I have the bill, please?", fa: "می‌توانم صورتحساب را بگیرم، لطفاً؟", cat: "☕ کافه و رستوران", emoji: "🧾" },
  { en: "Is the tip included?", fa: "انعام در صورتحساب حساب شده است؟", cat: "☕ کافه و رستوران", emoji: "💵" },
  { en: "This is delicious!", fa: "این خیلی خوشمزه است!", cat: "☕ کافه و رستوران", emoji: "😋" },
  { en: "Could we have some water?", fa: "می‌توانیم کمی آب بگیریم؟", cat: "☕ کافه و رستوران", emoji: "💧" },
  { en: "I have a food allergy.", fa: "من آلرژی غذایی دارم.", cat: "☕ کافه و رستوران", emoji: "⚠️" },
  // ── ✈️ فرودگاه و گمرک ──
  { en: "Here is my passport.", fa: "این پاسپورت من است.", cat: "✈️ فرودگاه و گمرک", emoji: "🛂" },
  { en: "I have nothing to declare.", fa: "چیزی برای اظهار ندارم.", cat: "✈️ فرودگاه و گمرک", emoji: "📦" },
  { en: "Where is the check-in counter?", fa: "کانتر چک‌این کجاست؟", cat: "✈️ فرودگاه و گمرک", emoji: "✈️" },
  { en: "My flight has been delayed.", fa: "پروازم تأخیر خورده است.", cat: "✈️ فرودگاه و گمرک", emoji: "⏱️" },
  { en: "Where is baggage claim?", fa: "بخش دریافت بار کجاست؟", cat: "✈️ فرودگاه و گمرک", emoji: "🧳" },
  { en: "I lost my luggage.", fa: "بارم گم شده است.", cat: "✈️ فرودگاه و گمرک", emoji: "😰" },
  { en: "How long is the flight?", fa: "پرواز چقدر طول می‌کشد؟", cat: "✈️ فرودگاه و گمرک", emoji: "⏳" },
  { en: "Is there a direct flight?", fa: "پرواز مستقیم هم هست؟", cat: "✈️ فرودگاه و گمرک", emoji: "✈️" },
  { en: "I need a window seat.", fa: "به صندلی کنار پنجره نیاز دارم.", cat: "✈️ فرودگاه و گمرک", emoji: "🪟" },
  { en: "Where is the boarding gate?", fa: "گیت سوار شدن کجاست؟", cat: "✈️ فرودگاه و گمرک", emoji: "🚪" },
];
