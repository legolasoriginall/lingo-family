import type { Phrase } from "./essential-phrases";

/** دسته‌های تازهٔ جمله‌های کاربردی: سفر، سلامت، کار و احساسات. */
export const MORE_PHRASE_CATS = [
  "✈️ سفر و مسیر",
  "🏥 سلامت و بدن",
  "💼 کار و ایمیل",
  "💬 نظر و احساس",
] as const;

const T = "✈️ سفر و مسیر";
const H = "🏥 سلامت و بدن";
const W = "💼 کار و ایمیل";
const F = "💬 نظر و احساس";

export const MORE_PHRASES: Phrase[] = [
  // ✈️ سفر و مسیر
  { en: "Where is the gate?", fa: "گیت کجاست؟", cat: T, emoji: "✈️" },
  { en: "I have a reservation.", fa: "رزرو دارم.", cat: T, emoji: "🎫" },
  { en: "One ticket to London, please.", fa: "یک بلیت به لندن، لطفاً.", cat: T, emoji: "🎟️" },
  { en: "What time does the train leave?", fa: "قطار چه ساعتی حرکت می‌کند؟", cat: T, emoji: "🚆" },
  { en: "Is this seat taken?", fa: "این صندلی اشغال است؟", cat: T, emoji: "💺" },
  { en: "How much is a taxi to the city center?", fa: "تاکسی تا مرکز شهر چقدر است؟", cat: T, emoji: "🚕" },
  { en: "I'm lost. Can you show me on the map?", fa: "گم شده‌ام. می‌توانید روی نقشه نشانم بدهید؟", cat: T, emoji: "🗺️" },
  { en: "Go straight and turn left.", fa: "مستقیم برو و بپیچ چپ.", cat: T, emoji: "⬅️" },
  { en: "How far is the hotel?", fa: "هتل چقدر دور است؟", cat: T, emoji: "🏨" },
  { en: "Can I have a receipt, please?", fa: "می‌توانم رسید بگیرم؟", cat: T, emoji: "🧾" },
  { en: "My flight is delayed.", fa: "پروازم تأخیر دارد.", cat: T, emoji: "⏰" },
  { en: "Where can I get a taxi?", fa: "کجا می‌توانم تاکسی بگیرم؟", cat: T, emoji: "🚖" },
  { en: "I'd like a window seat.", fa: "صندلی کنار پنجره می‌خواهم.", cat: T, emoji: "🪟" },
  { en: "Is breakfast included?", fa: "صبحانه حساب است؟", cat: T, emoji: "🥐" },
  { en: "Enjoy your trip!", fa: "سفر خوبی داشته باشی!", cat: T, emoji: "🌍" },

  // 🏥 سلامت و بدن
  { en: "I have a headache.", fa: "سردرد دارم.", cat: H, emoji: "🤕" },
  { en: "I don't feel well.", fa: "حالم خوب نیست.", cat: H, emoji: "🤒" },
  { en: "I have a fever.", fa: "تب دارم.", cat: H, emoji: "🌡️" },
  { en: "It hurts here.", fa: "اینجا درد می‌کند.", cat: H, emoji: "📍" },
  { en: "I'm allergic to nuts.", fa: "به آجیل حساسیت دارم.", cat: H, emoji: "🥜" },
  { en: "Can I see a doctor?", fa: "می‌توانم دکتر ببینم؟", cat: H, emoji: "👨‍⚕️" },
  { en: "I need some medicine.", fa: "به دارو نیاز دارم.", cat: H, emoji: "💊" },
  { en: "Take this twice a day.", fa: "این را روزی دو بار بخور.", cat: H, emoji: "🕑" },
  { en: "Get some rest.", fa: "استراحت کن.", cat: H, emoji: "🛌" },
  { en: "Drink plenty of water.", fa: "آب زیاد بنوش.", cat: H, emoji: "💧" },
  { en: "I feel better now.", fa: "الان بهترم.", cat: H, emoji: "🙂" },
  { en: "I can't sleep well.", fa: "خوب خوابم نمی‌برد.", cat: H, emoji: "🌙" },
  { en: "I have a stomachache.", fa: "دل‌درد دارم.", cat: H, emoji: "🤢" },
  { en: "Call an ambulance!", fa: "آمبولانس خبر کنید!", cat: H, emoji: "🚑" },
  { en: "Stay healthy!", fa: "سلامت باشی!", cat: H, emoji: "💚" },

  // 💼 کار و ایمیل
  { en: "Nice to meet you. Here is my card.", fa: "از آشنایی خوشحالم. این کارت من است.", cat: W, emoji: "💼" },
  { en: "I have a meeting at 10.", fa: "ساعت ۱۰ جلسه دارم.", cat: W, emoji: "📅" },
  { en: "Could you send me the report?", fa: "می‌توانید گزارش را برایم بفرستید؟", cat: W, emoji: "📧" },
  { en: "I'll get back to you soon.", fa: "به‌زودی جواب می‌دهم.", cat: W, emoji: "↩️" },
  { en: "Please find the file attached.", fa: "فایل پیوست را ببینید.", cat: W, emoji: "📎" },
  { en: "Thank you for your email.", fa: "از ایمیل شما ممنونم.", cat: W, emoji: "✉️" },
  { en: "Let's schedule a call.", fa: "بیایید یک تماس تنظیم کنیم.", cat: W, emoji: "📞" },
  { en: "I'm working on it.", fa: "دارم رویش کار می‌کنم.", cat: W, emoji: "🛠️" },
  { en: "Can we meet tomorrow?", fa: "می‌توانیم فردا ببینیم؟", cat: W, emoji: "🤝" },
  { en: "I agree with you.", fa: "با تو موافقم.", cat: W, emoji: "👍" },
  { en: "I'm sorry for the delay.", fa: "بابت تأخیر متأسفم.", cat: W, emoji: "🙏" },
  { en: "Best regards,", fa: "با احترام،", cat: W, emoji: "📝" },
  { en: "Could you clarify that?", fa: "می‌توانید شفاف‌تر بگویید؟", cat: W, emoji: "🔍" },
  { en: "The deadline is Friday.", fa: "مهلت تحویل جمعه است.", cat: W, emoji: "⏳" },
  { en: "Good job!", fa: "کارت عالی بود!", cat: W, emoji: "👏" },

  // 💬 نظر و احساس
  { en: "I think it's a good idea.", fa: "فکر می‌کنم ایدهٔ خوبی است.", cat: F, emoji: "💡" },
  { en: "In my opinion, …", fa: "به نظر من، …", cat: F, emoji: "🗣️" },
  { en: "I agree. / I don't agree.", fa: "موافقم. / موافق نیستم.", cat: F, emoji: "⚖️" },
  { en: "I'm not sure about that.", fa: "مطمئن نیستم.", cat: F, emoji: "🤔" },
  { en: "That sounds great!", fa: "عالی به نظر می‌رسد!", cat: F, emoji: "🌟" },
  { en: "I'm excited about it.", fa: "برای آن هیجان دارم.", cat: F, emoji: "🤩" },
  { en: "I'm worried about the exam.", fa: "نگران امتحانم.", cat: F, emoji: "😟" },
  { en: "I'm proud of you.", fa: "به تو افتخار می‌کنم.", cat: F, emoji: "🏅" },
  { en: "I miss you.", fa: "دلتنگت شدم.", cat: F, emoji: "💛" },
  { en: "Don't worry, it's OK.", fa: "نگران نباش، اشکالی ندارد.", cat: F, emoji: "🤗" },
  { en: "What do you think?", fa: "نظرت چیست؟", cat: F, emoji: "❓" },
  { en: "I like it a lot.", fa: "خیلی دوستش دارم.", cat: F, emoji: "❤️" },
  { en: "I'd rather stay home.", fa: "ترجیح می‌دهم خانه بمانم.", cat: F, emoji: "🏠" },
  { en: "It's up to you.", fa: "به خودت بستگی دارد.", cat: F, emoji: "🎲" },
  { en: "I'm just kidding.", fa: "شوخی می‌کنم.", cat: F, emoji: "😄" },
];
