import type { Situation, SituationLine } from "./situations";

const P = (en: string, fa: string, note?: string): SituationLine => ({ en, fa, note });

/**
 * ۸ موقعیت تازهٔ دیگر — مکمل ۳۸ موقعیت فعلی.
 * تمرکز: موقعیت‌هایی که در مسیر روزمرهٔ یک زبان‌آموز فارسی‌زبان جا افتاده بودند:
 * تعمیرکار خودرو، کتاب‌فروشی، مرکز خرید، سالن کنسرت، ادارهٔ پلیس،
 * آژانس مسافرتی، کلاس رانندگی، و آسانسور/پله.
 */
export const SITUATIONS_EXTRA2: Situation[] = [
  { id: "car-repair", titleFa: "در تعمیرگاه خودرو", emoji: "🚗", level: "متوسط", tags: ["ماشین", "تعمیر", "روغن", "ترمز", "لنت"], lines: [
    P("My car is making a strange noise.", "ماشینم صدای عجیبی می‌دهد."),
    P("When did you first notice it?", "اولین بار کِی متوجهش شدی؟"),
    P("It started two days ago when I was driving to work.", "دو روز پیش شروع شد که داشتم سر کار می‌رفتم."),
    P("I think the brakes need new pads.", "فکر می‌کنم لنت ترمزها باید عوض شود."),
    P("How long will the repair take?", "تعمیر چقدر طول می‌کشد؟"),
    P("About two hours. You can wait here.", "حدود دو ساعت. می‌توانی اینجا منتظر بمانی."),
    P("Can you check the oil and the tires too?", "روغن و لاستیک‌ها را هم چک می‌کنید؟"),
    P("Sure. The total will be 1.5 million tomans.", "حتماً. جمعاً می‌شود ۱.۵ میلیون تومان."),
  ] },
  { id: "bookstore", titleFa: "در کتاب‌فروشی", emoji: "📚", level: "پایه", tags: ["کتاب", "فروشگاه", "خرید", "قفسه"], lines: [
    P("Excuse me, do you have any English grammar books?", "ببخشید، کتاب گرامر انگلیسی دارید؟"),
    P("Yes, they're in aisle three, on the left.", "بله، در راهروی سه، سمت چپ هستند."),
    P("Do you also have books for beginners?", "کتاب برای مبتدی‌ها هم دارید؟"),
    P("This one is very popular with beginners.", "این یکی بین مبتدی‌ها خیلی محبوب است."),
    P("How much is it?", "چقدر است؟"),
    P("It's 250,000 tomans.", "۲۵۰ هزار تومان است."),
    P("I'll take it. Can I pay by card?", "همین را برمی‌دارم. می‌توانم کارتی پرداخت کنم؟"),
    P("Yes, the card reader is at the counter.", "بله، دستگاه کارت‌خوان کنار پیشخوان است."),
  ] },
  { id: "shopping-mall", titleFa: "در مرکز خرید", emoji: "🏬", level: "پایه", tags: ["پاساژ", "مرکز خرید", "پله برقی", "آسانسور"], lines: [
    P("Excuse me, where is the food court?", "ببخشید، فودکورت کجاست؟"),
    P("Go up the escalator and turn right.", "از پله برقی بالا برو و به راست بپیچ."),
    P("Is there a pharmacy on this floor?", "در این طبقه داروخانه هست؟"),
    P("Yes, next to the cinema.", "بله، کنار سینما."),
    P("What time does the mall close?", "مرکز خرید ساعت چند بسته می‌شود؟"),
    P("It closes at ten on weekdays and eleven on weekends.", "روزهای عادی ده و آخر هفته‌ها یازده بسته می‌شود."),
    P("Do you have a map of the mall?", "نقشهٔ مرکز خرید را دارید؟"),
    P("Yes, you can get one at the information desk.", "بله، از میز اطلاعات می‌توانی بگیری."),
  ] },
  { id: "concert", titleFa: "در سالن کنسرت", emoji: "🎵", level: "متوسط", tags: ["کنسرت", "بلیت", "صندلی", "موسیقی"], lines: [
    P("Can I see your ticket, please?", "لطفاً بلیت‌تان را ببینم؟"),
    P("Here you are. Where is row F?", "بفرمایید. ردیف F کجاست؟"),
    P("Go down this aisle and look for the sign.", "از این راهرو پایین بروید و دنبال تابلو بگردید."),
    P("The concert starts in twenty minutes.", "کنسرت بیست دقیقهٔ دیگر شروع می‌شود."),
    P("Are photos allowed inside?", "داخل سالن عکس گرفتن مجاز است؟"),
    P("No flash photography, please.", "لطفاً بدون فلاش عکس بگیرید."),
    P("Where can I buy a drink during the break?", "در فاصلهٔ بین‌پرده کجا می‌توانم نوشیدنی بخرم؟"),
    P("The bar is in the lobby, on your left.", "بار در لابی، سمت چپ شماست."),
  ] },
  { id: "travel-agency", titleFa: "در آژانس مسافرتی", emoji: "✈️", level: "متوسط", tags: ["آژانس", "تور", "بلیت", "رزرو"], lines: [
    P("I'd like to book a package tour to Turkey.", "می‌خواهم یک تور پکیج به ترکیه رزرو کنم."),
    P("How many nights are you thinking of?", "چند شب مد نظرتان است؟"),
    P("Five nights for two people in August.", "پنج شب برای دو نفر در ماه اوت."),
    P("Do you prefer a hotel near the beach or the city center?", "هتل نزدیک ساحل را ترجیح می‌دهید یا مرکز شهر؟"),
    P("Near the beach, please. Does the price include breakfast?", "نزدیک ساحل لطفاً. قیمت شامل صبحانه است؟"),
    P("Yes, breakfast and airport transfer are included.", "بله، صبحانه و ترانسفر فرودگاه شامل است."),
    P("Is travel insurance included too?", "بیمهٔ مسافرتی هم شامل است؟"),
    P("We can add it for a small extra fee.", "می‌توانیم با هزینهٔ کم اضافه‌اش کنیم."),
  ] },
  { id: "driving-class", titleFa: "در کلاس رانندگی", emoji: "🚦", level: "پایه", tags: ["رانندگی", "کلاس", "معلم", "آزمون"], lines: [
    P("Good morning! Are you ready for your first lesson?", "صبح بخیر! برای اولین جلسه آماده‌ای؟"),
    P("Yes, but I'm a bit nervous.", "بله، ولی کمی نگرانم."),
    P("That's normal. First, adjust your seat and mirrors.", "طبیعی است. اول صندلی و آینه‌ها را تنظیم کن."),
    P("Now start the engine slowly.", "حالا موتور را آرام روشن کن."),
    P("Press the brake before you change gear.", "قبل از دنده عوض کردن، ترمز را فشار بده."),
    P("Check the mirrors before you move.", "قبل از حرکت آینه‌ها را چک کن."),
    P("When is the driving test?", "آزمون رانندگی کِی است؟"),
    P("In two weeks, after you finish ten lessons.", "دو هفتهٔ دیگر، بعد از اینکه ده جلسه تمام کنی."),
  ] },
  { id: "police-report", titleFa: "گزارش سرقت به پلیس", emoji: "👮", level: "متوسط", tags: ["پلیس", "گزارش", "دزدی", "کیف"], lines: [
    P("Good evening. How can I help you?", "عصر بخیر. چطور می‌توانم کمکتان کنم؟"),
    P("I'd like to report a theft.", "می‌خواهم یک دزدی را گزارش کنم."),
    P("When and where did it happen?", "کِی و کجا اتفاق افتاد؟"),
    P("This morning, near the central bus station.", "امروز صبح، نزدیک پایانهٔ اتوبوس مرکزی."),
    P("What was taken?", "چه چیزی برداشته شد؟"),
    P("My wallet with my ID card and some cash.", "کیف پولم با کارت شناسایی و مقداری پول نقد."),
    P("Please fill in this form and sign at the bottom.", "لطفاً این فرم را پر کنید و پایینش را امضا کنید."),
    P("You'll receive a case number by SMS.", "شمارهٔ پرونده را با پیامک دریافت می‌کنید."),
  ] },
  { id: "elevator", titleFa: "در آسانسور و پله", emoji: "🛗", level: "پایه", tags: ["آسانسور", "طبقه", "پله", "ساختمان"], lines: [
    P("Which floor, please?", "کدام طبقه، لطفاً؟"),
    P("Fifth floor, please. Thank you.", "طبقهٔ پنجم، لطفاً. ممنون."),
    P("The elevator is out of order today.", "آسانسور امروز خراب است."),
    P("We'll have to take the stairs.", "باید از پله‌ها برویم."),
    P("How many floors are there?", "چند طبقه است؟"),
    P("There are twelve floors in this building.", "این ساختمان دوازده طبقه دارد."),
    P("Press the button for the ground floor.", "دکمهٔ طبقهٔ همکف را بزن."),
    P("The doors are closing. Please stand back.", "درها بسته می‌شوند. لطفاً عقب بایستید."),
  ] },
];
