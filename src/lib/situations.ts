import { SITUATIONS_MORE } from "./situations-more";
import { SITUATIONS_EXTRA } from "./situations-extra";
import { SITUATIONS_EXTRA2 } from "./situations-extra2";
import { SITUATIONS_EXTRA3 } from "./situations-extra3";
import { SITUATIONS_EXTRA4 } from "./situations-extra4";
import { SITUATIONS_EXTRA5 } from "./situations-extra5";
import { SITUATIONS_EXTRA6 } from "./situations-extra6";
import { SITUATIONS_EXTRA7 } from "./situations-extra7";
import { SITUATIONS_EXTRA8 } from "./situations-extra8";
import { SITUATIONS_EXTRA9 } from "./situations-extra9";
export type SituationLine = { en: string; fa: string; note?: string };

export type Situation = {
  id: string; titleFa: string; emoji: string; level: string;
  tags: string[]; lines: SituationLine[];
};

const P = (en: string, fa: string, note?: string): SituationLine => ({ en, fa, note });

export const SITUATION_LEVELS = ["همه", "پایه", "متوسط", "پیشرفته"] as const;

const SITUATIONS_BASE: Situation[] = [
  { id: "greeting", titleFa: "سلام و معرفی خود", emoji: "👋", level: "پایه", tags: ["سلام", "معرفی", "اسم", "احوال‌پرسی"], lines: [
    P("Hi! My name is Sara.", "سلام! اسم من ساراست.", "اسم خودت را جای Sara بگذار."),
    P("Nice to meet you.", "از آشنایی با تو خوشحالم.", "پاسخ: Nice to meet you too."),
    P("How are you?", "حالت چطور است؟"),
    P("I'm fine, thank you. And you?", "خوبم، ممنون. تو چطوری؟"),
    P("I am eight years old.", "من هشت سال دارم."),
    P("I live in Tehran.", "من در تهران زندگی می‌کنم."),
    P("This is my friend, Ali.", "این دوست من، علی است."),
    P("See you tomorrow!", "فردا می‌بینمت!"),
  ] },
  { id: "school", titleFa: "روز اول مدرسه", emoji: "🏫", level: "پایه", tags: ["مدرسه", "کلاس", "معلم", "دوست"], lines: [
    P("Good morning, teacher!", "صبح بخیر، خانم/آقای معلم!"),
    P("May I come in?", "اجازه هست وارد شوم؟"),
    P("Sorry I'm late.", "ببخشید دیر رسیدم."),
    P("Can I sit here?", "می‌توانم اینجا بنشینم؟"),
    P("What is your name?", "اسم تو چیست؟"),
    P("I am new here.", "من اینجا تازه‌وام."),
    P("Can you help me, please?", "می‌شود لطفاً کمکم کنی؟"),
    P("Let's be friends!", "بیا با هم دوست باشیم!"),
  ] },
  { id: "classroom", titleFa: "در کلاس درس", emoji: "📚", level: "پایه", tags: ["کلاس", "درس", "سوال", "تکلیف"], lines: [
    P("Open your book, please.", "لطفاً کتابت را باز کن."),
    P("I don't understand.", "متوجه نمی‌شوم."),
    P("Can you repeat that, please?", "می‌شود لطفاً تکرار کنی؟"),
    P("How do you spell it?", "چطور هجی می‌شود؟"),
    P("What does this word mean?", "این کلمه چه معنایی دارد؟"),
    P("Can I borrow a pencil?", "می‌توانم یک مداد قرض بگیرم؟"),
    P("I finished my homework.", "تکلیفم را تمام کردم."),
    P("May I go to the bathroom?", "اجازه هست به دستشویی بروم؟"),
  ] },
  { id: "home", titleFa: "خانه و خانواده", emoji: "🏠", level: "پایه", tags: ["خانه", "خانواده", "کمک", "اتاق"], lines: [
    P("Good night, Mom!", "شب بخیر، مامان!"),
    P("Can I watch TV?", "می‌توانم تلویزیون تماشا کنم؟"),
    P("It's time for dinner.", "وقت شام است."),
    P("Please clean your room.", "لطفاً اتاقت را تمیز کن."),
    P("I am doing my homework.", "دارم تکالیفم را انجام می‌دهم."),
    P("Can you help me with this?", "می‌توانی در این کار کمکم کنی؟"),
    P("Where is my bag?", "کیفم کجاست؟"),
    P("I love you, Dad.", "دوستت دارم، بابا."),
  ] },
  { id: "restaurant", titleFa: "در رستوران", emoji: "🍽️", level: "متوسط", tags: ["رستوران", "غذا", "منو", "سفارش"], lines: [
    P("A table for two, please.", "یک میز برای دو نفر، لطفاً."),
    P("Can I see the menu?", "می‌توانم منو را ببینم؟"),
    P("I would like a chicken sandwich.", "یک ساندویچ مرغ می‌خواهم."),
    P("Do you have any juice?", "آب‌میوه دارید؟"),
    P("No sugar, please.", "بدون شکر، لطفاً."),
    P("This is delicious!", "این خوشمزه است!"),
    P("Can I have the bill, please?", "می‌شود لطفاً صورت‌حساب را بیاورید؟"),
    P("Keep the change.", "بقیه پول برای خودت."),
  ] },
  { id: "shopping", titleFa: "خرید کردن", emoji: "🛍️", level: "پایه", tags: ["خرید", "قیمت", "لباس", "پرداخت"], lines: [
    P("How much is this?", "قیمت این چقدر است؟"),
    P("Do you have a bigger size?", "سایز بزرگ‌تر دارید؟"),
    P("Can I try it on?", "می‌توانم آن را امتحان کنم؟"),
    P("It's too expensive.", "این خیلی گران است."),
    P("Do you have this in blue?", "این را آبی دارید؟"),
    P("I'll take it.", "همین را برمی‌دارم."),
    P("Can I pay by card?", "می‌توانم با کارت پرداخت کنم؟"),
    P("Thank you. Have a nice day!", "ممنون. روز خوبی داشته باشی!"),
  ] },
  { id: "doctor", titleFa: "پیش دکتر", emoji: "🩺", level: "متوسط", tags: ["دکتر", "درد", "دارو", "بیمار"], lines: [
    P("I don't feel well.", "حالم خوب نیست."),
    P("I have a headache.", "سردرد دارم."),
    P("My stomach hurts.", "شکمم درد می‌کند."),
    P("It hurts here.", "اینجا درد می‌کند."),
    P("I have a fever.", "تب دارم."),
    P("Do I need medicine?", "دارو لازم دارم؟"),
    P("How often should I take it?", "هر چند وقت یک‌بار باید بخورم؟"),
    P("Thank you, doctor.", "ممنون، آقای دکتر."),
  ] },
  { id: "park", titleFa: "پارک و بازی", emoji: "🛝", level: "پایه", tags: ["پارک", "بازی", "دوستان", "ورزش"], lines: [
    P("Let's play football!", "بیا فوتبال بازی کنیم!"),
    P("Can I play with you?", "می‌توانم با شما بازی کنم؟"),
    P("Pass the ball to me!", "توپ را به من پاس بده!"),
    P("It's my turn.", "نوبت من است."),
    P("Be careful!", "مراقب باش!"),
    P("Are you okay?", "خوبی؟"),
    P("Let's take a break.", "بیا استراحت کنیم."),
    P("That was fun!", "خیلی خوش گذشت!"),
  ] },
  { id: "airport", titleFa: "در فرودگاه", emoji: "✈️", level: "متوسط", tags: ["فرودگاه", "پرواز", "چمدان", "بلیت"], lines: [
    P("Where is the check-in desk?", "باجهٔ تحویل بار کجاست؟"),
    P("Here is my passport and ticket.", "این گذرنامه و بلیت من است."),
    P("I have one suitcase.", "من یک چمدان دارم."),
    P("Can I have a window seat?", "می‌توانم صندلی کنار پنجره بگیرم؟"),
    P("What time does the plane leave?", "هواپیما چه ساعتی حرکت می‌کند؟"),
    P("Which gate is it?", "کدام درگاه است؟"),
    P("Is the flight delayed?", "پرواز تأخیر دارد؟"),
    P("Thank you for your help.", "ممنون از کمکتان."),
  ] },
  { id: "hotel", titleFa: "در هتل", emoji: "🏨", level: "متوسط", tags: ["هتل", "اتاق", "رزرو", "کلید"], lines: [
    P("I have a reservation.", "من رزرو دارم."),
    P("A room for two nights, please.", "یک اتاق برای دو شب، لطفاً."),
    P("How much is it per night?", "شبی چند است؟"),
    P("Is breakfast included?", "صبحانه هم دارد؟"),
    P("What is the Wi-Fi password?", "رمز وای‌فای چیست؟"),
    P("The air conditioner is not working.", "کولر کار نمی‌کند."),
    P("Can I have an extra towel?", "می‌شود یک حوله اضافه بدید؟"),
    P("I want to check out.", "می‌خواهم تسویه کنم."),
  ] },
  { id: "taxi", titleFa: "تاکسی و مسیر", emoji: "🚕", level: "متوسط", tags: ["تاکسی", "آدرس", "مسیر", "کرایه"], lines: [
    P("Are you free?", "آزاد هستید؟"),
    P("To the train station, please.", "به ایستگاه قطار، لطفاً."),
    P("How much will it cost?", "چقدر می‌شود؟"),
    P("Please stop here.", "لطفاً اینجا بایستید."),
    P("Can you drive faster, please?", "می‌شود لطفاً سریع‌تر برانید؟"),
    P("Turn left at the light.", "سر چراغ به چپ بپیچید."),
    P("How long does it take?", "چقدر طول می‌کشد؟"),
    P("Keep the change.", "بقیه پول برای خودتان."),
  ] },
  { id: "phone", titleFa: "تلفن و پیام", emoji: "📱", level: "پایه", tags: ["تلفن", "پیام", "تماس", "سلام"], lines: [
    P("Hello, who is speaking?", "سلام، با کی صحبت می‌کنم؟"),
    P("Can I speak to Sara, please?", "می‌توانم با سارا صحبت کنم؟"),
    P("Hold on a moment, please.", "لطفاً یک لحظه صبر کنید."),
    P("She is not here right now.", "او الان اینجا نیست."),
    P("Can I leave a message?", "می‌توانم پیام بگذارم؟"),
    P("Please call me later.", "لطفاً بعداً به من زنگ بزن."),
    P("Sorry, I can't hear you.", "ببخشید، صدایت را نمی‌شنوم."),
    P("Talk to you soon. Bye!", "به‌زودی صحبت می‌کنیم. خداحافظ!"),
  ] },
  { id: "birthday", titleFa: "تولد و جشن", emoji: "🎂", level: "پایه", tags: ["تولد", "جشن", "هدیه", "کیک"], lines: [
    P("Happy birthday!", "تولدت مبارک!"),
    P("This gift is for you.", "این هدیه برای توست."),
    P("Thank you! I love it.", "ممنون! خیلی دوستش دارم."),
    P("How old are you now?", "الان چند سالت شد؟"),
    P("Let's cut the cake.", "بیا کیک را ببریم."),
    P("Make a wish!", "یک آرزو کن!"),
    P("Blow out the candles.", "شمع‌ها را فوت کن."),
    P("This is the best party ever!", "این بهترین مهمانی عمرم است!"),
  ] },
  { id: "sports", titleFa: "ورزش و مسابقه", emoji: "⚽", level: "پایه", tags: ["ورزش", "بازی", "تیم", "مسابقه"], lines: [
    P("Let's play basketball.", "بیا بسکتبال بازی کنیم."),
    P("What is the score?", "نتیجه چند چنده؟"),
    P("Come on, team!", "یالا، تیم!"),
    P("Great goal!", "چه گل خوبی!"),
    P("I'm tired. Let's rest.", "خسته‌ام. بیا استراحت کنیم."),
    P("You can do it!", "تو می‌توانی!"),
    P("Good game!", "بازی خوبی بود!"),
    P("Let's practice again tomorrow.", "بیا فردا دوباره تمرین کنیم."),
  ] },
  { id: "library", titleFa: "در کتابخانه", emoji: "📚", level: "پایه", tags: ["کتابخانه", "کتاب", "قرض", "ساکت"], lines: [
    P("Can I borrow this book?", "می‌توانم این کتاب را قرض بگیرم؟"),
    P("How long can I keep it?", "تا کی می‌توانم نگهش دارم؟"),
    P("Where is the English section?", "بخش انگلیسی کجاست؟"),
    P("Please be quiet.", "لطفاً ساکت باش."),
    P("Do you have an easier book?", "کتاب ساده‌تری دارید؟"),
    P("I would like a library card.", "من کارت کتابخانه می‌خواهم."),
    P("I want to return this book.", "می‌خواهم این کتاب را برگردانم."),
    P("Thank you for your help.", "ممنون از کمکتان."),
  ] },
  { id: "emergency", titleFa: "کمک و موقعیت اضطراری", emoji: "🆘", level: "متوسط", tags: ["کمک", "پلیس", "گم شدن", "اضطراری"], lines: [
    P("Help me, please!", "لطفاً کمکم کنید!"),
    P("Call the police!", "با پلیس تماس بگیرید!"),
    P("I am lost.", "من گم شده‌ام."),
    P("I can't find my parents.", "پدر و مادرم را پیدا نمی‌کنم."),
    P("There is a fire!", "آتش‌سوزی است!"),
    P("Someone took my bag.", "یک نفر کیسم را برد."),
    P("Is there a hospital near here?", "بیمارستانی نزدیک اینجا هست؟"),
    P("My address is ...", "آدرس من ... است."),
  ] },
  { id: "supermarket", titleFa: "سوپرمارکت", emoji: "🛒", level: "پایه", tags: ["خرید", "غذا", "قفسه", "پرداخت"], lines: [
    P("Where is the milk?", "شیر کجاست؟"),
    P("Do you have fresh bread?", "نان تازه دارید؟"),
    P("I need two kilos of rice.", "من دو کیلو برنج لازم دارم."),
    P("Is this on sale?", "این حراج است؟"),
    P("Can I have a bag, please?", "می‌شود لطفاً یک کیسه بدهید؟"),
    P("Where is the checkout?", "صندوق پرداخت کجاست؟"),
    P("Can I pay by card?", "می‌توانم با کارت پرداخت کنم؟"),
    P("Thank you. Have a nice day!", "ممنون. روز خوبی داشته باشید!"),
  ] },
  { id: "internet", titleFa: "اینترنت و کامپیوتر", emoji: "💻", level: "متوسط", tags: ["اینترنت", "کامپیوتر", "وای‌فای", "رمز"], lines: [
    P("Is there Wi-Fi here?", "اینجا وای‌فای هست؟"),
    P("What is the password?", "رمز عبور چیست؟"),
    P("The internet is very slow.", "اینترنت خیلی کند است."),
    P("My phone battery is dead.", "باتری گوشی‌ام تمام شده."),
    P("Can I charge my phone?", "می‌توانم گوشی‌ام را شارژ کنم؟"),
    P("How do I download the app?", "چطور اپ را دانلود کنم؟"),
    P("Please send me an email.", "لطفاً برایم ایمیل بفرست."),
    P("The website is not working.", "وب‌سایت کار نمی‌کند."),
  ] },
  { id: "directions", titleFa: "پرسیدن آدرس", emoji: "🧭", level: "متوسط", tags: ["آدرس", "مسیر", "چپ", "راست"], lines: [
    P("Excuse me, where is the bank?", "ببخشید، بانک کجاست؟"),
    P("How can I get to the park?", "چطور می‌توانم به پارک بروم؟"),
    P("Is it far from here?", "از اینجا دور است؟"),
    P("Go straight and turn left.", "مستقیم برو و به چپ بپیچ."),
    P("It's next to the school.", "کنار مدرسه است."),
    P("It's across the street.", "آن‌طرف خیابان است."),
    P("Turn right at the traffic light.", "سر چراغ راهنما به راست بپیچ."),
    P("Thank you very much!", "خیلی ممنون!"),
  ] },
  { id: "goodbye", titleFa: "خداحافظی و آرزو", emoji: "👋", level: "پایه", tags: ["خداحافظی", "آرزو", "تشکر", "شب‌بخیر"], lines: [
    P("Goodbye! Have a nice day!", "خداحافظ! روز خوبی داشته باشی!"),
    P("See you later!", "بعداً می‌بینمت!"),
    P("Take care!", "مواظب خودت باش!"),
    P("Thank you for everything.", "ممنون از همه چیز."),
    P("It was nice talking to you.", "از صحبت با تو خوشحال شدم."),
    P("Good luck with your exam!", "در امتحانت موفق باشی!"),
    P("Get home safely.", "سالم به خانه برس."),
    P("Good night! Sweet dreams.", "شب بخیر! خواب‌های شیرین."),
  ] },
];

/** ۲۰ موقعیت اصلی + ۸ موقعیت تازه + ۱۰ موقعیت تکمیلی = ۳۸ موقعیت روزمره. */
export const SITUATIONS: Situation[] = [...SITUATIONS_BASE, ...SITUATIONS_MORE, ...SITUATIONS_EXTRA, ...SITUATIONS_EXTRA2, ...SITUATIONS_EXTRA3, ...SITUATIONS_EXTRA4, ...SITUATIONS_EXTRA5, ...SITUATIONS_EXTRA6, ...SITUATIONS_EXTRA7, ...SITUATIONS_EXTRA8, ...SITUATIONS_EXTRA9];

export function situationOfDay(): Situation {
  const day = Math.floor(Date.now() / 86_400_000);
  return SITUATIONS[day % SITUATIONS.length];
}

export function searchSituations(needle: string): Situation[] {
  const q = needle.trim();
  if (!q) return [];
  const lq = q.toLowerCase();
  return SITUATIONS.filter((s) =>
    s.titleFa.includes(q) || s.tags.some((t) => t.includes(q)) ||
    s.lines.some((l) => l.en.toLowerCase().includes(lq) || l.fa.includes(q))
  );
}

export function findSituation(hint: string): Situation | null {
  const q = hint.trim();
  if (!q) return null;
  const lq = q.toLowerCase();
  let best: { s: Situation; score: number } | null = null;
  for (const s of SITUATIONS) {
    let score = 0;
    if (s.titleFa.includes(q)) score += 10;
    for (const t of s.tags) if (q.includes(t) || t.includes(q)) score += 6;
    if (s.lines.some((l) => l.en.toLowerCase().includes(lq))) score += 4;
    if (!best || score > best.score) best = { s, score };
  }
  return best && best.score >= 6 ? best.s : null;
}
