import type { Roleplay } from "./roleplay-types";

/** ۸ نقش‌آفرینی تازه — هماهنگ با موقعیت‌های دور دوازدهم. */
export const ROLEPLAYS_MORE6: Roleplay[] = [
  {
    id: "rp-coffee-order", titleFa: "سفارش قهوه در کافه", titleEn: "Ordering coffee", level: "A2",
    setting: "کافهٔ شلوغ صبحگاهی", role: "مشتری", goal: "سفارش قهوهٔ بیرون‌بر با شیر دلخواه",
    turns: [
      { tutor: "Hi there! What can I get for you?", tutorFa: "سلام! چی برایتان بیاورم؟", hint: "با Can I get… شروع کن و اندازه را بگو.", keywords: ["latte", "medium", "please"], model: "Hi! Can I get a medium latte, please?", modelFa: "سلام! یک لاتهٔ متوسط می‌خواستم، لطفاً." },
      { tutor: "For here or to go? And what kind of milk?", tutorFa: "اینجا یا بیرون‌بر؟ چه شیری؟", hint: "هر دو را در یک جمله جواب بده.", keywords: ["to go", "oat milk"], model: "To go, please. With oat milk.", modelFa: "بیرون‌بر، لطفاً. با شیر جو دوسر." },
      { tutor: "Anything else? That's six twenty.", tutorFa: "چیز دیگری؟ می‌شود شش و بیست.", hint: "مودبانه تمام کن و پرداخت را بگو.", keywords: ["that's all", "card"], model: "That's all, thanks. Can I pay by card?", modelFa: "همین، ممنون. می‌توانم با کارت پرداخت کنم؟" },
    ],
    tip: "«For here or to go?» را حفظ کن — اولین سؤال هر کافهٔ آمریکایی است.", link: "/situations#coffee-shop",
  },
  {
    id: "rp-first-day", titleFa: "اولین روز کاری", titleEn: "First day at work", level: "B1",
    setting: "دفتر شرکت، معرفی به تیم", role: "کارمند جدید", goal: "معرفی خود و پرسیدن سؤال‌های روز اول",
    turns: [
      { tutor: "Welcome aboard! How was your first morning?", tutorFa: "خوش آمدی! صبح اولت چطور بود؟", hint: "تشکر کن و حس مثبتت را بگو.", keywords: ["excited", "thanks"], model: "Thanks! Everyone is so friendly. I'm excited to start.", modelFa: "ممنون! همه خیلی صمیمی‌اند. از شروع هیجان دارم." },
      { tutor: "Let me show you around. Any questions so far?", tutorFa: "بگذار دفتر را نشانت بدهم. تا اینجا سؤالی داری؟", hint: "یک سؤال عملی دربارهٔ کمک گرفتن بپرس.", keywords: ["who", "questions", "ask"], model: "Yes — who should I ask if I get stuck on something?", modelFa: "بله — اگر جایی گیر کردم از چه کسی بپرسم؟" },
      { tutor: "Anyone on the team! Want to join us for lunch?", tutorFa: "هر کسی در تیم! برای ناهار با ما می‌آیی؟", hint: "دعوت را با اشتیاق بپذیر.", keywords: ["love to", "thanks"], model: "I'd love to, thanks! What time do you usually go?", modelFa: "خیلی دوست دارم، ممنون! معمولاً چه ساعتی می‌روید؟" },
    ],
    tip: "«get stuck» یعنی گیر کردن در کار — طبیعی‌تر از have a problem در محیط کاری است.", link: "/situations#job-first-day",
  },
  {
    id: "rp-immigration", titleFa: "کنترل گذرنامه", titleEn: "At immigration", level: "B1",
    setting: "باجهٔ کنترل گذرنامهٔ فرودگاه", role: "مسافر", goal: "پاسخ کوتاه و دقیق به افسر مرزی",
    turns: [
      { tutor: "Passport, please. What's the purpose of your visit?", tutorFa: "گذرنامه لطفاً. هدف سفرتان چیست؟", hint: "کوتاه و روشن: گردشگری + مدت.", keywords: ["tourism", "weeks"], model: "Tourism. I'm staying for two weeks.", modelFa: "گردشگری. دو هفته می‌مانم." },
      { tutor: "Where will you be staying?", tutorFa: "کجا اقامت دارید؟", hint: "نام هتل + مدرک رزرو.", keywords: ["hotel", "booking"], model: "At the Central Hotel. Here's my booking confirmation.", modelFa: "در هتل سنترال. این تأییدیهٔ رزرو من است." },
      { tutor: "Do you have a return ticket?", tutorFa: "بلیت برگشت دارید؟", hint: "تأیید + تاریخ + نشان دادن.", keywords: ["yes", "return", "here"], model: "Yes, on the twentieth. Here it is.", modelFa: "بله، بیستم. این هم بلیت." },
    ],
    tip: "در کنترل مرزی کوتاه و دقیق جواب بده؛ شوخی و توضیح اضافه نکن.", link: "/situations#airport-immigration",
  },
  {
    id: "rp-tech-help", titleFa: "تماس با پشتیبانی فنی", titleEn: "Calling tech support", level: "B1",
    setting: "تماس تلفنی با پشتیبانی اینترنت", role: "مشتری", goal: "توضیح مشکل و گرفتن زمان رفع",
    turns: [
      { tutor: "Tech support, how can I help?", tutorFa: "پشتیبانی فنی، چطور کمک کنم؟", hint: "مشکل + از کی شروع شده.", keywords: ["internet", "down", "since"], model: "My internet has been down since this morning.", modelFa: "اینترنتم از صبح قطع است." },
      { tutor: "Have you tried restarting the router?", tutorFa: "مودم را خاموش و روشن کرده‌اید؟", hint: "کاری که کردی + نتیجه‌اش را بگو.", keywords: ["yes", "twice", "still"], model: "Yes, twice. The lights are still red.", modelFa: "بله، دو بار. چراغ‌ها هنوز قرمز است." },
      { tutor: "There's an outage in your area. It should be fixed by six.", tutorFa: "در منطقه‌تان قطعی است. تا شش باید درست شود.", hint: "تشکر کن و دربارهٔ اطلاع‌رسانی بپرس.", keywords: ["thanks", "text", "back"], model: "Thanks. Will I get a text when it's back?", modelFa: "ممنون. وقتی وصل شد پیامک می‌گیرم؟" },
    ],
    tip: "«down» برای سرویس قطع‌شده و «outage» برای قطعی سراسری — دو واژهٔ طلایی پشتیبانی.", link: "/situations#tech-support",
  },
  {
    id: "rp-hotel-checkout", titleFa: "تسویهٔ هتل", titleEn: "Checking out of a hotel", level: "A2",
    setting: "پذیرش هتل، صبح روز خروج", role: "مهمان", goal: "تحویل اتاق، رسید و تاکسی",
    turns: [
      { tutor: "Good morning! Checking out?", tutorFa: "صبح بخیر! تسویه می‌کنید؟", hint: "شمارهٔ اتاق + کارت کلید.", keywords: ["room", "key card"], model: "Yes, room 312. Here's the key card.", modelFa: "بله، اتاق ۳۱۲. این کارت کلید." },
      { tutor: "Did you use anything from the minibar?", tutorFa: "از مینی‌بار چیزی استفاده کردید؟", hint: "صادقانه و کوتاه جواب بده.", keywords: ["just", "water"], model: "Just one bottle of water.", modelFa: "فقط یک بطری آب." },
      { tutor: "Here's your bill. Anything else I can do?", tutorFa: "این صورتحساب شماست. کار دیگری هست؟", hint: "رسید + درخواست تاکسی مؤدبانه.", keywords: ["receipt", "taxi", "could"], model: "A receipt, please. And could you call me a taxi?", modelFa: "رسید لطفاً. و ممکن است برایم تاکسی بگیرید؟" },
    ],
    tip: "«Could you…?» در هتل همیشه جواب می‌گیرد — مؤدبانه‌ترین درخواست.", link: "/situations#hotel-checkout",
  },
  {
    id: "rp-wedding-guest", titleFa: "مهمان عروسی", titleEn: "At a wedding", level: "B1",
    setting: "سالن عروسی، کنار زوج", role: "مهمان", goal: "تبریک گرم و آداب هدیه",
    turns: [
      { tutor: "You came! We're so happy to see you.", tutorFa: "آمدی! خیلی خوشحالیم می‌بینیمت.", hint: "تبریک + تعریف از ظاهر زوج.", keywords: ["congratulations", "amazing"], model: "Congratulations! You both look amazing.", modelFa: "تبریک! هر دوی شما فوق‌العاده شده‌اید." },
      { tutor: "Thank you! Did you enjoy the ceremony?", tutorFa: "ممنون! مراسم را دوست داشتی؟", hint: "احساس واقعی‌ات را با یک جزئیات بگو.", keywords: ["beautiful", "cried"], model: "It was beautiful — I almost cried during the vows!", modelFa: "زیبا بود — موقع سوگندها نزدیک بود گریه کنم!" },
      { tutor: "That means a lot. Did you find the gift table?", tutorFa: "خیلی ارزش دارد. میز هدیه‌ها را پیدا کردی؟", hint: "بپرس کجا بگذاری + آرزوی پایانی.", keywords: ["where", "gift", "happiness"], model: "Not yet — where should I leave it? Wishing you a lifetime of happiness!", modelFa: "هنوز نه — کجا بگذارمش؟ برایتان یک عمر خوشبختی آرزو می‌کنم!" },
    ],
    tip: "«vows» سوگندهای عروسی است؛ «That means a lot» پاسخ گرم به هر تعریف.", link: "/situations#wedding",
  },
  {
    id: "rp-hospital-visit", titleFa: "عیادت بیمار", titleEn: "Visiting a patient", level: "B1",
    setting: "اتاق بیمارستان، بعد از عمل دوست", role: "دوست", goal: "عیادت کوتاه، گرم و امیدبخش",
    turns: [
      { tutor: "Hey! You came all this way?", tutorFa: "هی! تا اینجا آمدی؟", hint: "حال بپرس و خبر خوب را جشن بگیر.", keywords: ["feeling", "glad"], model: "Of course! How are you feeling? I'm so glad the surgery went well.", modelFa: "معلوم است! چه حسی داری؟ خیلی خوشحالم عمل خوب پیش رفت." },
      { tutor: "Much better. The doctors are happy too.", tutorFa: "خیلی بهترم. دکترها هم راضی‌اند.", hint: "هدیه را با فروتنی تقدیم کن.", keywords: ["brought", "fruit", "book"], model: "I brought you some fruit and a book for boring hours.", modelFa: "کمی میوه و یک کتاب برای ساعت‌های کسل‌کننده آوردم." },
      { tutor: "You're the best. They say I can go home Thursday.", tutorFa: "تو بهترینی. می‌گویند پنجشنبه می‌توانم بروم خانه.", hint: "اشتیاق نشان بده و کمک پیشنهاد کن.", keywords: ["great", "anything", "need"], model: "That's great news! Call me if you need anything at home.", modelFa: "خبر عالی‌ای است! در خانه چیزی لازم داشتی زنگ بزن." },
    ],
    tip: "عیادت کوتاه و مثبت؛ از پرسیدن جزئیات ترسناک پزشکی پرهیز کن.", link: "/situations#hospital-visit",
  },
  {
    id: "rp-resignation", titleFa: "گفت‌وگوی استعفا", titleEn: "Resigning professionally", level: "B2",
    setting: "اتاق مدیر، جلسهٔ خصوصی", role: "کارمند", goal: "استعفای حرفه‌ای با اطلاع دو هفته‌ای",
    turns: [
      { tutor: "You wanted to talk? What's on your mind?", tutorFa: "می‌خواستی صحبت کنیم؟ چه فکری می‌کنی؟", hint: "مستقیم اما محترمانه خبر را بگو.", keywords: ["decided", "resign", "offer"], model: "I've decided to resign. I've accepted another offer.", modelFa: "تصمیم گرفته‌ام استعفا بدهم. پیشنهاد دیگری را پذیرفته‌ام." },
      { tutor: "I'm sorry to hear that. When would your last day be?", tutorFa: "متأسفم. آخرین روزت کی خواهد بود؟", hint: "عرف دو هفته اطلاع را رعایت کن.", keywords: ["two weeks", "notice", "fourteenth"], model: "I'd like to give two weeks' notice, so the fourteenth.", modelFa: "می‌خواهم دو هفته زودتر اطلاع بدهم، پس چهاردهم." },
      { tutor: "Thank you for telling me properly. What about your projects?", tutorFa: "ممنون که درست گفتی. پروژه‌هایت چه می‌شود؟", hint: "تحویل منظم + قدردانی پایانی.", keywords: ["handover", "notes", "appreciate"], model: "I'll prepare handover notes for the team. I appreciate everything I've learned here.", modelFa: "یادداشت‌های تحویل کار را برای تیم آماده می‌کنم. برای همه چیزهایی که اینجا یاد گرفتم سپاسگزارم." },
    ],
    tip: "«two weeks' notice» عرف حرفه‌ای است؛ آپاستروف بعد از weeks فراموش نشود.", link: "/situations#job-resignation",
  },
];