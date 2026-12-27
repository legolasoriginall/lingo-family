import type { Roleplay } from "./roleplay-types";

/**
 * ۸ نقش‌آفرینی تازه — مکمل ۲۲ نقش‌آفرینی موجود.
 * تمرکز: موقعیت‌هایی که در مسیر «از صفر تا کامل» هنوز نبودند
 * (خرید بلیت قطار، گم شدن وسایل، تماس تلفنی رسمی، مصاحبهٔ دانشگاه،
 * شکایت از کالا، پرسیدن ساعت و تاریخ، دعوت به شام، و گفت‌وگوی صبحگاهی).
 */
export const ROLEPLAYS_MORE2: Roleplay[] = [
  {
    id: "train-ticket", titleFa: "خرید بلیت قطار", titleEn: "Buying a train ticket", level: "A2",
    setting: "باجهٔ فروش بلیت ایستگاه راه‌آهن", role: "مسافر", goal: "خرید بلیت رفت‌وبرگشت و پرسیدن سکو و ساعت",
    turns: [
      { tutor: "Good morning! Where would you like to go?", tutorFa: "صبح بخیر! کجا می‌خواهید بروید؟", hint: "مقصد را بگو و بپرس چند ساعت طول می‌کشد.", keywords: ["to", "ticket", "how long", "i'd like", "want"], model: "Hi, I'd like a ticket to Manchester, please.", modelFa: "سلام، یک بلیت به منچستر لطفاً." },
      { tutor: "One way or return? And what time?", tutorFa: "یک‌طرفه یا رفت‌وبرگشت؟ چه ساعتی؟", hint: "بگو رفت‌وبرگشت می‌خواهی و یک ساعت بگو.", keywords: ["return", "round trip", "one way", "at", "morning", "evening"], model: "Return, please. I'd like to leave at nine in the morning.", modelFa: "رفت‌وبرگشت لطفاً. می‌خواهم ساعت ۹ صبح حرکت کنم." },
      { tutor: "That's £32. Your train leaves from platform 4 at 9:15.", tutorFa: "۳۲ پوند شد. قطار شما ساعت ۹:۱۵ از سکوی ۴ حرکت می‌کند.", hint: "تشکر کن و سکوی درست را تأیید کن.", keywords: ["platform", "thank", "4", "confirm", "ok"], model: "Platform 4 at 9:15. Thank you!", modelFa: "سکوی ۴ ساعت ۹:۱۵. ممنون!" },
    ],
    tip: "«one way» بلیت یک‌طرفه و «return» یا «round trip» بلیت رفت‌وبرگشت است؛ در آمریکا بیشتر «round trip» می‌گویند.",
    link: "/situations",
  },
  {
    id: "lost-and-found", titleFa: "گم شدن کیف", titleEn: "At the lost and found", level: "B1",
    setting: "دفتر اشیای گم‌شدهٔ فرودگاه", role: "مسافر", goal: "توضیح دادن کیف گم‌شده و مشخصاتش",
    turns: [
      { tutor: "Hello. How can I help you?", tutorFa: "سلام. چطور می‌توانم کمکتان کنم؟", hint: "بگو چه چیزی گم کرده‌ای و کجا.", keywords: ["lost", "bag", "suitcase", "left", "missing"], model: "Hi, I think I left my bag on the plane.", modelFa: "سلام، فکر می‌کنم کیفه‌ام را در هواپیما جا گذاشتم." },
      { tutor: "Can you describe it for me?", tutorFa: "می‌توانید توصیفش کنید؟", hint: "رنگ، جنس و اندازه را بگو.", keywords: ["black", "brown", "small", "leather", "color", "colour"], model: "It's a small black leather bag with a silver zip.", modelFa: "یک کیف کوچک چرمی مشکی با زیپ نقره‌ای است." },
      { tutor: "Was there anything valuable inside?", tutorFa: "چیز باارزشی داخلش بود؟", hint: "محتویات را بگو و بپرس چه زمانی می‌شود پیدایش کرد.", keywords: ["passport", "laptop", "wallet", "keys", "when", "find"], model: "My passport and some keys. When can I get it back?", modelFa: "پاسپورت و چند کلید. کی می‌توانم پسش بگیرم؟" },
    ],
    tip: "برای توصیف شیء گم‌شده، ترتیب «اندازه + رنگ + جنس + اسم» را رعایت کن: a small black leather bag.",
    link: "/situations",
  },
  {
    id: "phone-formal", titleFa: "تماس تلفنی رسمی", titleEn: "A formal phone call", level: "B1",
    setting: "تماس با مطب پزشک برای گرفتن وقت", role: "بیمار", goal: "گرفتن وقت و تأیید اطلاعات با لحن رسمی",
    turns: [
      { tutor: "Good morning, Dr. Smith's office. How can I help?", tutorFa: "صبح بخیر، مطب دکتر اسمیت. چطور کمکتان کنم؟", hint: "با «I'd like to make an appointment» شروع کن.", keywords: ["appointment", "like", "make", "book", "i'd like"], model: "Good morning. I'd like to make an appointment, please.", modelFa: "صبح بخیر. می‌خواهم وقت بگیرم، لطفاً." },
      { tutor: "Of course. When would you like to come in?", tutorFa: "حتماً. چه زمانی می‌خواهید بیایید؟", hint: "روز و ساعت را بگو و از بازه‌های پیشنهادی بپرس.", keywords: ["monday", "tuesday", "morning", "afternoon", "available", "any"], model: "Is there anything available on Tuesday afternoon?", modelFa: "سه‌شنبه بعدازظهر چیزی موجود است؟" },
      { tutor: "We have 3:30. Can I have your name and phone number?", tutorFa: "۳:۳۰ داریم. اسم و شماره‌تان را می‌گویید؟", hint: "اسمت را بگو و حروف را هجی کن اگر لازم بود.", keywords: ["my name", "number", "phone", "it's", "spell"], model: "Yes, it's Reza Moradi. My number is 0912 345 6789.", modelFa: "بله، رضا مرادی هستم. شماره‌ام ۰۹۱۲ ۳۴۵ ۶۷۸۹ است." },
    ],
    tip: "در تماس رسمی، «I'd like to» جای «I want» را می‌گیرد؛ و برای تأیید، جملهٔ طرف را تکرار کن: «Tuesday at 3:30, correct?»",
    link: "/phrases",
  },
  {
    id: "university-interview", titleFa: "مصاحبهٔ پذیرش دانشگاه", titleEn: "University admission interview", level: "B2",
    setting: "مصاحبهٔ آنلاین پذیرش کارشناسی ارشد", role: "داوطلب", goal: "معرفی انگیزه، سابقه و برنامهٔ تحصیلی با لحن حرفه‌ای",
    turns: [
      { tutor: "Thanks for joining us. Tell us a little about yourself.", tutorFa: "ممنون که آمدید. کمی از خودتان بگویید.", hint: "سه جمله: رشته، دانشگاه و یک دستاورد.", keywords: ["graduated", "studied", "degree", "worked", "interested"], model: "I graduated in computer science from Tehran University and I've been working as a developer for two years.", modelFa: "من از دانشگاه تهران در رشتهٔ علوم کامپیوتر فارغ‌التحصیل شدم و دو سال است توسعه‌دهنده هستم." },
      { tutor: "Why did you choose this program?", tutorFa: "چرا این برنامه را انتخاب کردید؟", hint: "با «because» دلیل و با «I'm particularly interested in» علاقه را بگو.", keywords: ["because", "interested", "program", "focus", "research"], model: "Because the program focuses on AI research, and I'm particularly interested in natural language processing.", modelFa: "چون این برنامه روی پژوهش هوش مصنوعی تمرکز دارد و من به‌ویژه به پردازش زبان طبیعی علاقه‌مندم." },
      { tutor: "What do you plan to do after you graduate?", tutorFa: "بعد از فارغ‌التحصیلی چه برنامه‌ای دارید؟", hint: "هدف شغلی یا پژوهشی را با «I plan to» بگو.", keywords: ["plan", "after", "work", "research", "career", "hope"], model: "I plan to work on speech recognition systems and hopefully contribute to research in my country.", modelFa: "برنامه دارم روی سیستم‌های تشخیص گفتار کار کنم و امیدوارم به پژوهش در کشورم کمک کنم." },
    ],
    tip: "در مصاحبهٔ رسمی، جمله‌ها را با «Well…» یا «I'd say…» شروع کن تا فرصت فکر داشته باشی؛ سکوت کوتاه بهتر از پر کردن با «umm» است.",
    link: "/phrases",
  },
  {
    id: "product-complaint", titleFa: "شکایت از کالای معیوب", titleEn: "Complaining about a faulty product", level: "B1",
    setting: "پیشخوان خدمات پس از فروش یک فروشگاه", role: "مشتری", goal: "توضیح مشکل، درخواست تعویض و استفاده از عبارت‌های مؤدبانه اما محکم",
    turns: [
      { tutor: "Hello, what can I do for you today?", tutorFa: "سلام، امروز چه کاری می‌توانم برایتان بکنم؟", hint: "مشکل را با «I'm afraid…» و «There's a problem with…» بگو.", keywords: ["problem", "bought", "faulty", "broken", "afraid"], model: "Hello. I'm afraid there's a problem with this laptop I bought last week.", modelFa: "سلام. متأسفانه این لپ‌تاپی که هفتهٔ پیش خریدم مشکلی دارد." },
      { tutor: "I see. What exactly is wrong with it?", tutorFa: "می‌بینم. دقیقاً چه اشکالی دارد؟", hint: "مشکل فنی را دقیق توصیف کن.", keywords: ["doesn't", "battery", "charge", "turn on", "screen", "work"], model: "The battery doesn't charge and the screen flickers.", modelFa: "باتری شارژ نمی‌شود و صفحه سوسو می‌زند." },
      { tutor: "Do you have the receipt? We can replace it or give a refund.", tutorFa: "فاکتور دارید؟ می‌توانیم عوض کنیم یا پول را برگردانیم.", hint: "رسید را نشان بده و انتخاب کن.", keywords: ["receipt", "here", "replace", "refund", "exchange"], model: "Yes, here's the receipt. I'd prefer a replacement, please.", modelFa: "بله، فاکتور اینجاست. ترجیح می‌دهم عوض کنید، لطفاً." },
    ],
    tip: "شکایت مؤدبانه: «I'm afraid…»، «Could you…?» و «I'd prefer…» — لحن را نرم می‌کنند ولی خواسته را روشن نگه می‌دارند.",
    link: "/phrases",
  },
  {
    id: "time-date", titleFa: "پرسیدن ساعت و تاریخ", titleEn: "Asking about time and dates", level: "A1",
    setting: "ایستگاه قطار، کنار یک غریبه", role: "مسافر", goal: "پرسیدن ساعت، تاریخ و زمان حرکت",
    turns: [
      { tutor: "Hi! You look worried. Is everything okay?", tutorFa: "سلام! نگران به نظر می‌رسید. همه‌چیز خوب است؟", hint: "با «Excuse me» شروع کن و ساعت را بپرس.", keywords: ["excuse me", "what time", "time", "have the time"], model: "Excuse me, what time is it?", modelFa: "ببخشید، ساعت چند است؟" },
      { tutor: "It's a quarter past three.", tutorFa: "سه و ربع است.", hint: "جمله را تکرار کن و یک سوال دیگر بپرس.", keywords: ["quarter", "three", "thank", "what date", "today"], model: "A quarter past three. Thank you! What's the date today?", modelFa: "سه و ربع. ممنون! امروز چندم است؟" },
      { tutor: "It's the fifth of May.", tutorFa: "پنجم مه است.", hint: "تشکر کن و خداحافظی کن.", keywords: ["fifth", "may", "thank", "goodbye", "bye"], model: "The fifth of May. Thanks a lot, goodbye!", modelFa: "پنجم مه. خیلی ممنون، خداحافظ!" },
    ],
    tip: "برای ساعت: «quarter past» = و ربع، «half past» = و نیم، «quarter to» = یک ربع به. تاریخ: «the fifth of May» یا «May fifth».",
    link: "/numbers",
  },
  {
    id: "dinner-invite", titleFa: "دعوت به شام", titleEn: "Inviting someone to dinner", level: "A2",
    setting: "گفت‌وگوی تلفنی بین دو دوست", role: "میزبان", goal: "دعوت کردن، پرسیدن زمان مناسب و تأیید کردن",
    turns: [
      { tutor: "Hello?", tutorFa: "الو؟", hint: "خودت را معرفی کن و بگو چرا زنگ زدی.", keywords: ["hi", "it's", "calling", "invite", "dinner"], model: "Hi Sara, it's Ali. I'm calling to invite you to dinner.", modelFa: "سلام سارا، علی هستم. زنگ زدم تا به شام دعوتت کنم." },
      { tutor: "Oh, that's so kind of you! When?", tutorFa: "اوه، چه لطفی! چه زمانی؟", hint: "روز و ساعت را پیشنهاد بده.", keywords: ["friday", "saturday", "at", "evening", "seven", "eight"], model: "How about Friday evening at seven?", modelFa: "جمعه شب ساعت هفت چطور است؟" },
      { tutor: "Friday sounds great. Should I bring anything?", tutorFa: "جمعه عالی است. چیزی بیاورم؟", hint: "تشکر کن و جواب کوتاه بده.", keywords: ["no", "nothing", "bring", "just", "yourself"], model: "No, just bring yourself! See you then.", modelFa: "نه، فقط خودت بیا! اون موقع می‌بینمت." },
    ],
    tip: "«How about…?» و «What about…?» نرم‌ترین راه پیشنهاد دادن است؛ جواب مثبت «That sounds great» و منفی «I'm afraid I can't» است.",
    link: "/phrases",
  },
  {
    id: "morning-routine-chat", titleFa: "گفت‌وگوی صبحگاهی", titleEn: "Morning routine chat", level: "A1",
    setting: "آشپزخانه، صبح روز مدرسه", role: "دانش‌آموز", goal: "حرف زدن دربارهٔ کارهای صبحگاهی با جملات کوتاه",
    turns: [
      { tutor: "Good morning! What time do you get up?", tutorFa: "صبح بخیر! ساعت چند بیدار می‌شوی؟", hint: "با «I get up at…» جواب بده.", keywords: ["get up", "at", "seven", "six", "o'clock"], model: "I get up at seven o'clock.", modelFa: "ساعت هفت بیدار می‌شوم." },
      { tutor: "And what do you have for breakfast?", tutorFa: "برای صبحانه چه می‌خوری؟", hint: "غذا و نوشیدنی‌ات را بگو.", keywords: ["have", "eat", "drink", "bread", "milk", "tea"], model: "I have bread and cheese with tea.", modelFa: "نان و پنیر با چای می‌خورم." },
      { tutor: "Nice. How do you go to school?", tutorFa: "خوب. چطور به مدرسه می‌روی؟", hint: "با «I go by…» یا «I walk» جواب بده.", keywords: ["go", "walk", "bus", "by", "bike"], model: "I go to school by bus.", modelFa: "با اتوبوس به مدرسه می‌روم." },
    ],
    tip: "برای کارهای روزمره از حال ساده با قید تکرار استفاده کن: usually, always, sometimes — «I usually have tea.»",
    link: "/situations",
  },
];
