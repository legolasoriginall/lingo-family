import type { Roleplay } from "./roleplay-types";

/** ۲۰ نقش‌آفرینی تازه — مکمل ۴۰ نقش‌آفرینی فعلی. */
export const ROLEPLAYS_MORE4: Roleplay[] = [
  {
    id: "laundry-drop", titleFa: "در خشکشویی", titleEn: "At the dry cleaner", level: "A2",
    setting: "خشکشویی محله، صبح", role: "مشتری", goal: "تحویل پیراهن و پرسیدن زمان آماده شدن",
    turns: [
      { tutor: "Good morning! How can I help you?", tutorFa: "صبح بخیر! چطور کمکتان کنم؟", hint: "با درخواست روشن شروع کن و بگو چه چیزی داری.", keywords: [], model: "I have a shirt to dry-clean, please.", modelFa: "یک پیراهن برای خشکشویی دارم، لطفاً." },
      { tutor: "It will be ready on Thursday. Anything else?", tutorFa: "پنجشنبه آماده می‌شود. چیز دیگری هست؟", hint: "یک لکه را نشان بده و هزینه را بپرس.", keywords: [], model: "There is a stain here. Is there an extra charge?", modelFa: "اینجا یک لکه هست. هزینهٔ اضافه دارد؟" },
      { tutor: "No, it is included. See you Thursday!", tutorFa: "نه، شامل قیمت است. پنجشنبه می‌بینمتان!", hint: "با تشکر تمام کن.", keywords: [], model: "Great, thank you very much!", modelFa: "عالی، خیلی ممنونم!" },
    ],
    tip: "«dry-clean» فعل است؛ «dry cleaning» اسم. برای لکه از «remove a stain» استفاده کن.", link: "/situations",
  },
  {
    id: "vet-visit", titleFa: "پیش دامپزشک", titleEn: "At the vet", level: "A2",
    setting: "مطب دامپزشکی", role: "صاحب حیوان", goal: "توضیح مشکل سگ و پرسیدن دستور دارو",
    turns: [
      { tutor: "Hello! What is the problem with your dog?", tutorFa: "سلام! مشکل سگتان چیست؟", hint: "علامت را ساده بگو و مدت آن را اضافه کن.", keywords: [], model: "He is not eating well since Monday.", modelFa: "از دوشنبه خوب غذا نمی‌خورد." },
      { tutor: "Does he have a fever?", tutorFa: "تب دارد؟", hint: "حدس خودت را با «I think» بگو.", keywords: [], model: "I think so; he feels warm.", modelFa: "فکر می‌کنم بله؛ بدنش گرم است." },
      { tutor: "Give him this medicine twice a day.", tutorFa: "این دارو را دو بار در روز بدهید.", hint: "دستور را تکرار کن و تشکر کن.", keywords: [], model: "Twice a day after food — thank you, doctor.", modelFa: "دو بار در روز بعد از غذا — ممنون، دکتر." },
    ],
    tip: "«twice a day» یعنی دو بار در روز؛ «two times in day» غلط است.", link: "/situations",
  },
  {
    id: "optician-rp", titleFa: "در عینک‌فروشی", titleEn: "At the optician", level: "A2",
    setting: "عینک‌فروشی", role: "مشتری", goal: "سفارش عینک تازه با نسخه",
    turns: [
      { tutor: "Good afternoon! How can I help?", tutorFa: "بعدازظهر بخیر! چطور کمک کنم؟", hint: "بگو عینک لازم داری و نسخه را نشان بده.", keywords: [], model: "I need new glasses; here is my prescription.", modelFa: "عینک تازه لازم دارم؛ این هم نسخه‌ام." },
      { tutor: "Plastic or metal frames?", tutorFa: "فریم پلاستیکی یا فلزی؟", hint: "انتخاب کن و یک دلیل بده.", keywords: [], model: "Plastic, please — they are lighter.", modelFa: "پلاستیکی لطفاً — سبک‌ترند." },
      { tutor: "Try these on. How do they feel?", tutorFa: "این‌ها را امتحان کنید. چطور است؟", hint: "نظرت را بگو و زمان آماده شدن را بپرس.", keywords: [], model: "They feel comfortable. When will they be ready?", modelFa: "راحت‌اند. کِی آماده می‌شوند؟" },
    ],
    tip: "«frames» برای فریم عینک جمع است؛ «a pair of glasses» واحد شمارش عینک است.", link: "/situations",
  },
  {
    id: "post-parcel", titleFa: "تحویل بستهٔ پستی", titleEn: "Picking up a parcel", level: "A2",
    setting: "دفتر پست", role: "مشتری", goal: "تحویل گرفتن بسته با شمارهٔ رهگیری",
    turns: [
      { tutor: "Good morning! Can I help you?", tutorFa: "صبح بخیر! کمکی لازم است؟", hint: "هدف را واضح بگو.", keywords: [], model: "I am here to pick up a parcel.", modelFa: "آمده‌ام بسته‌ای تحویل بگیرم." },
      { tutor: "Do you have the tracking number?", tutorFa: "شمارهٔ رهگیری دارید؟", hint: "شماره را بده و کارت شناسایی را آماده کن.", keywords: [], model: "Yes, it is in this message. Here is my ID.", modelFa: "بله، در این پیام است. این هم کارت شناسایی‌ام." },
      { tutor: "Please sign here.", tutorFa: "لطفاً اینجا امضا کنید.", hint: "امضا کن و بپرس بسته سنگین است یا نه.", keywords: [], model: "Sure. Is it heavy?", modelFa: "حتماً. سنگین است؟" },
    ],
    tip: "«pick up» برای تحویل گرفتن بسته؛ «take up» معنای دیگری دارد.", link: "/situations",
  },
  {
    id: "lost-backpack", titleFa: "کولهٔ گم‌شده", titleEn: "Lost backpack", level: "A2",
    setting: "دفتر گمشده‌ها", role: "مسافر", goal: "توصیف کوله و پیدا کردن آن",
    turns: [
      { tutor: "Hello! Can I help you?", tutorFa: "سلام! کمکی کنم؟", hint: "مشکل را با گذشتهٔ ساده بگو.", keywords: [], model: "I lost my backpack on the bus.", modelFa: "کوله‌پشتی‌ام را در اتوبوس گم کردم." },
      { tutor: "Can you describe it?", tutorFa: "می‌توانید توصیفش کنید؟", hint: "رنگ و یک جزئیات مشخص بگو.", keywords: [], model: "It is blue with a white zip.", modelFa: "آبی است با زیپ سفید." },
      { tutor: "We found one this morning. Fill in this form, please.", tutorFa: "امروز صبح یکی پیدا کردیم. لطفاً این فرم را پر کنید.", hint: "تشکر کن و بگو حتماً پر می‌کنی.", keywords: [], model: "That must be mine! Thank you so much.", modelFa: "آن باید مال من باشد! خیلی ممنون." },
    ],
    tip: "برای توصیف، ترتیب صفت را رعایت کن: رنگ + جزئیات (a blue bag with a white zip).", link: "/situations",
  },
  {
    id: "fitness-class", titleFa: "ثبت‌نام کلاس ورزشی", titleEn: "Joining a fitness class", level: "B1",
    setting: "باشگاه ورزشی", role: "علاقه‌مند", goal: "انتخاب کلاس و پرسیدن شهریه",
    turns: [
      { tutor: "Welcome! Are you here to join?", tutorFa: "خوش آمدید! برای عضویت آمده‌اید؟", hint: "هدف و سطحت را بگو.", keywords: [], model: "Yes, I would like to join a beginner class.", modelFa: "بله، می‌خواهم در کلاس مبتدی ثبت‌نام کنم." },
      { tutor: "Our beginner class is on Tuesdays. How much is the fee?", tutorFa: "کلاس مبتدی سه‌شنبه‌هاست. شهریه چقدر است؟", hint: "سؤال را با «Could you tell me» مؤدبانه بپرس.", keywords: [], model: "Could you tell me the monthly fee?", modelFa: "می‌شود بگویید شهریهٔ ماهانه چقدر است؟" },
      { tutor: "Thirty dollars a month, trainer included.", tutorFa: "ماهی سی دلار، با مربی.", hint: "تصمیمت را بگو و تشکر کن.", keywords: [], model: "That sounds good. I will take it.", modelFa: "خوب به نظر می‌رسد. ثبت‌نام می‌کنم." },
    ],
    tip: "«fee» برای شهریه؛ «cost» عمومی‌تر است. «sounds good» طبیعی‌تر از «is good» است.", link: "/situations",
  },
  {
    id: "music-lesson-rp", titleFa: "کلاس موسیقی", titleEn: "Music lesson", level: "A2",
    setting: "آموزشگاه موسیقی", role: "هنرجو", goal: "شروع یادگیری پیانو",
    turns: [
      { tutor: "Which instrument would you like to learn?", tutorFa: "کدام ساز را می‌خواهید یاد بگیرید؟", hint: "ساز و تجربه‌ات را بگو.", keywords: [], model: "I want to learn the piano. This is my first time.", modelFa: "می‌خواهم پیانو یاد بگیرم. اولین بارم است." },
      { tutor: "We start with simple songs. Do you have a keyboard?", tutorFa: "با آهنگ‌های ساده شروع می‌کنیم. کیبورد دارید؟", hint: "نه بگو و بپرس چه چیزی لازم است.", keywords: [], model: "Not yet. Do I need to buy one?", modelFa: "هنوز نه. باید بخرم؟" },
      { tutor: "A small one is enough.", tutorFa: "یک کوچک کافی است.", hint: "تشکر کن و قرار بعدی را بگذار.", keywords: [], model: "Great, see you next Saturday!", modelFa: "عالی، شنبهٔ آینده می‌بینمتان!" },
    ],
    tip: "برای سازها «the» می‌آید: play the piano / the violin.", link: "/situations",
  },
  {
    id: "parent-teacher", titleFa: "جلسهٔ اولیا و مربیان", titleEn: "Parent-teacher meeting", level: "B1",
    setting: "کلاس درس", role: "والد", goal: "پرسیدن وضعیت درسی فرزند",
    turns: [
      { tutor: "Thank you for coming. How can I help?", tutorFa: "ممنون که آمدید. چطور کمک کنم؟", hint: "سؤال اصلی را بپرس.", keywords: [], model: "How is my daughter doing in class?", modelFa: "دخترم در کلاس چطور پیش می‌رود؟" },
      { tutor: "She is doing well in maths, but reading needs work.", tutorFa: "در ریاضی خوب است، ولی خواندن کار می‌خواهد.", hint: "راه‌حل خانگی پیشنهاد بده.", keywords: [], model: "We will read together every night.", modelFa: "هر شب با هم می‌خوانیم." },
      { tutor: "That will help a lot.", tutorFa: "خیلی کمک می‌کند.", hint: "تشکر کن و خداحافظی کن.", keywords: [], model: "Thank you for your time. Goodbye!", modelFa: "از وقتی که گذاشتید ممنونم. خداحافظ!" },
    ],
    tip: "«doing well in» + درس؛ «needs work» یعنی نیاز به تمرین دارد.", link: "/situations",
  },
  {
    id: "school-office-rp", titleFa: "دفتر مدرسه", titleEn: "School office", level: "A1",
    setting: "دفتر مدرسه", role: "والد", goal: "گزارش غیبت فرزند",
    turns: [
      { tutor: "Good morning! How can I help?", tutorFa: "صبح بخیر! چطور کمک کنم؟", hint: "غیبت را با زمان مشخص بگو.", keywords: [], model: "My son was absent yesterday.", modelFa: "پسرم دیروز غایب بود." },
      { tutor: "What is his name? Was he ill?", tutorFa: "اسمش چیست؟ مریض بود؟", hint: "اسم و دلیل را بگو.", keywords: [], model: "His name is Reza. He had a cold.", modelFa: "اسمش رضاست. سرما خورده بود." },
      { tutor: "I will note it. Thank you.", tutorFa: "ثبت می‌کنم. ممنون.", hint: "تشکر کن و برو.", keywords: [], model: "Thank you very much.", modelFa: "خیلی ممنون." },
    ],
    tip: "«absent» صفت است؛ «he was absent» نه «he absented».", link: "/situations",
  },
  {
    id: "moving-help", titleFa: "کمک در اسباب‌کشی", titleEn: "Help with moving", level: "B1",
    setting: "خانهٔ قدیمی", role: "همسایه", goal: "درخواست کارتون و کمک",
    turns: [
      { tutor: "You look busy! Are you moving?", tutorFa: "خیلی مشغول به نظر می‌رسی! اسباب‌کشی می‌کنی؟", hint: "تأیید کن و کمک بخواه.", keywords: [], model: "Yes, we are moving on Friday. Could you help us?", modelFa: "بله، جمعه اسباب‌کشی می‌کنیم. می‌توانی کمک کنی؟" },
      { tutor: "Of course. Do you need boxes?", tutorFa: "البته. کارتون لازم داری؟", hint: "تعداد تقریبی بگو.", keywords: [], model: "Yes, about twenty, please.", modelFa: "بله، حدود بیست تا لطفاً." },
      { tutor: "I can bring them tomorrow.", tutorFa: "می‌توانم فردا بیاورم.", hint: "تشکر کن.", keywords: [], model: "That would be great, thanks!", modelFa: "عالی می‌شود، ممنون!" },
    ],
    tip: "«Could you help me?» مؤدبانه‌تر از «Can you help me?» است.", link: "/situations",
  },
  {
    id: "power-outage", titleFa: "قطع برق", titleEn: "Power outage", level: "A2",
    setting: "خانه، شب", role: "ساکن", goal: "هماهنگی با همسایه در قطع برق",
    turns: [
      { tutor: "Did your lights go out too?", tutorFa: "چراغ‌های شما هم خاموش شد؟", hint: "تأیید کن و وضعیت را بگو.", keywords: [], model: "Yes, the whole street is dark.", modelFa: "بله، تمام خیابان تاریک است." },
      { tutor: "Do you have a torch?", tutorFa: "چراغ‌قوه دارید؟", hint: "بگو داری و پیشنهاد کمک بده.", keywords: [], model: "Yes, and some candles. Do you need one?", modelFa: "بله، و چند شمع. شما یکی لازم دارید؟" },
      { tutor: "Thanks! The company says two hours.", tutorFa: "ممنون! شرکت می‌گوید دو ساعت.", hint: "خبر را بپذیر و آرام کن.", keywords: [], model: "Okay, let's unplug the fridge.", modelFa: "باشه، بیایید یخچال را از برق بکشیم." },
    ],
    tip: "«go out» برای چراغ و برق؛ «cut off» هم رایج است (the power was cut off).", link: "/situations",
  },
  {
    id: "plumber-call", titleFa: "لوله‌کش", titleEn: "Calling a plumber", level: "B1",
    setting: "آشپزخانه", role: "ساکن", goal: "گزارش نشتی آب و هماهنگی وقت",
    turns: [
      { tutor: "Hello, plumbing service. How can I help?", tutorFa: "سلام، خدمات لوله‌کشی. چطور کمک کنم؟", hint: "مشکل را دقیق و کوتاه بگو.", keywords: [], model: "There is water under my sink; the tap is leaking.", modelFa: "زیر سینک آب جمع شده؛ شیر آب نشتی دارد." },
      { tutor: "Can you turn off the main valve?", tutorFa: "می‌توانید شیر اصلی را ببندید؟", hint: "تأیید کن و وقت بخواه.", keywords: [], model: "Yes, I did. When can you come?", modelFa: "بله، بستم. کِی می‌توانید بیایید؟" },
      { tutor: "Tomorrow at ten.", tutorFa: "فردا ساعت ده.", hint: "قبول کن و آدرس بده.", keywords: [], model: "Perfect, see you then.", modelFa: "عالی، پس می‌بینمتان." },
    ],
    tip: "«leaking» صفت/فعل ing است؛ «the tap leaks» هم درست است.", link: "/situations",
  },
  {
    id: "recycling-center", titleFa: "مرکز بازیافت", titleEn: "At the recycling centre", level: "A2",
    setting: "مرکز بازیافت", role: "شهروند", goal: "پرسیدن جای هر نوع زباله",
    turns: [
      { tutor: "Hi! Where should I put glass bottles?", tutorFa: "سلام! بطری‌های شیشه‌ای را کجا بگذارم؟", hint: "سؤال را با «Where should I…» بپرس.", keywords: [], model: "Where should I put glass bottles?", modelFa: "بطری‌های شیشه‌ای را کجا بگذارم؟" },
      { tutor: "In the green bin. Paper goes in the blue one.", tutorFa: "در سطل سبز. کاغذ در سطل آبی.", hint: "برای پلاستیک هم بپرس.", keywords: [], model: "And plastic bags?", modelFa: "و کیسه‌های پلاستیکی؟" },
      { tutor: "Only clean ones.", tutorFa: "فقط تمیزها.", hint: "تشکر کن و یک جملهٔ محیط‌زیستی بگو.", keywords: [], model: "Thanks! It is good for the planet.", modelFa: "ممنون! برای سیاره خوب است." },
    ],
    tip: "«bin» سطل زباله است؛ «trash can» آمریکایی و «rubbish bin» بریتانیایی.", link: "/situations",
  },
  {
    id: "video-call-rp", titleFa: "تماس تصویری", titleEn: "Video call", level: "A2",
    setting: "اتاق، قبل از کلاس آنلاین", role: "دانش‌آموز", goal: "حل مشکل صدا و تصویر در تماس",
    turns: [
      { tutor: "Hi! Can you hear me?", tutorFa: "سلام! صدایم را می‌شنوی؟", hint: "جواب بده و مشکل را بگو.", keywords: [], model: "Yes, but your video is frozen.", modelFa: "بله، ولی تصویرت ثابت مانده." },
      { tutor: "Sorry, my internet is slow.", tutorFa: "ببخشید، اینترنتم کند است.", hint: "راه‌حل پیشنهاد بده.", keywords: [], model: "Turn off your camera for a minute.", modelFa: "یک دقیقه دوربینت را خاموش کن." },
      { tutor: "Okay, is it better now?", tutorFa: "باشه، حالا بهتر است؟", hint: "تأیید کن و شروع کن.", keywords: [], model: "Yes, much better. Let's start.", modelFa: "بله، خیلی بهتر. شروع کنیم." },
    ],
    tip: "«frozen» یعنی تصویر ثابت شده؛ «lagging» برای تأخیر صدا رایج است.", link: "/situations",
  },
  {
    id: "online-game-rp", titleFa: "بازی آنلاین", titleEn: "Online game", level: "A1",
    setting: "خانه، بعدازظهر", role: "بازیکن", goal: "دعوت دوست به بازی و رد و بدل نام کاربری",
    turns: [
      { tutor: "Do you want to play with me?", tutorFa: "می‌خواهی با من بازی کنی؟", hint: "قبول کن و بازی را انتخاب کن.", keywords: [], model: "Sure! Which game?", modelFa: "حتماً! کدام بازی؟" },
      { tutor: "The racing game.", tutorFa: "بازی مسابقه‌ای.", hint: "بگو خوب نیستی و پیشنهاد تمرین بده.", keywords: [], model: "I am not good at it, but we can practise.", modelFa: "در آن خوب نیستم، ولی می‌توانیم تمرین کنیم." },
      { tutor: "What is your username?", tutorFa: "نام کاربری‌ات چیست؟", hint: "نام کاربری بده و بگو دعوت می‌کنی.", keywords: [], model: "It is Ali2026. I will invite you now.", modelFa: "علی۲۰۲۶ است. الان دعوتت می‌کنم." },
    ],
    tip: "«good at» + اسم یا ing؛ نه «good in».", link: "/situations",
  },
  {
    id: "food-delivery", titleFa: "تحویل غذا", titleEn: "Food delivery", level: "A1",
    setting: "دم در خانه", role: "مشتری", goal: "دریافت سفارش و پرداخت",
    turns: [
      { tutor: "Your food is here!", tutorFa: "غذایتان رسید!", hint: "تشکر کن و قیمت را بپرس.", keywords: [], model: "Thank you! How much is it?", modelFa: "ممنون! چقدر شد؟" },
      { tutor: "Twenty dollars, please.", tutorFa: "بیست دلار لطفاً.", hint: "بپرس کارت قبول می‌کند یا نه.", keywords: [], model: "Can I pay by card?", modelFa: "می‌توانم با کارت پرداخت کنم؟" },
      { tutor: "Yes, of course.", tutorFa: "بله، البته.", hint: "پرداخت کن و انعام بده.", keywords: [], model: "Here you are. Keep the change.", modelFa: "بفرمایید. بقیه‌اش برای شما." },
    ],
    tip: "«keep the change» یعنی بقیهٔ پول برای تو؛ جملهٔ ثابت و مؤدبانه.", link: "/situations",
  },
  {
    id: "exchange-item", titleFa: "تعویض کالا", titleEn: "Exchanging an item", level: "B1",
    setting: "فروشگاه پوشاک", role: "مشتری", goal: "تعویض کاپشن کوچک با سایز بزرگ‌تر",
    turns: [
      { tutor: "Hello! How can I help?", tutorFa: "سلام! چطور کمک کنم؟", hint: "هدف را بگو.", keywords: [], model: "I would like to exchange this jacket.", modelFa: "می‌خواهم این کاپشن را تعویض کنم." },
      { tutor: "Do you have the receipt?", tutorFa: "رسید دارید؟", hint: "رسید را بده و مشکل را توضیح بده.", keywords: [], model: "Yes. It is too small for me.", modelFa: "بله. برای من کوچک است." },
      { tutor: "Would you like a bigger size?", tutorFa: "سایز بزرگ‌تر می‌خواهید؟", hint: "سایز را بگو و تشکر کن.", keywords: [], model: "Yes, medium please. Thanks!", modelFa: "بله، متوسط لطفاً. ممنون!" },
    ],
    tip: "«exchange» برای تعویض کالا؛ «change» برای پول خرد.", link: "/situations",
  },
  {
    id: "camping-trip", titleFa: "کمپینگ", titleEn: "Camping trip", level: "B1",
    setting: "جنگل، غروب", role: "کمپر", goal: "چیدن چادر و آماده کردن آتش",
    turns: [
      { tutor: "Where should we put the tent?", tutorFa: "چادر را کجا بزنیم؟", hint: "مکان امن پیشنهاد بده.", keywords: [], model: "Near the trees, away from the river.", modelFa: "نزدیک درخت‌ها، دور از رودخانه." },
      { tutor: "Good idea. It will be cold tonight.", tutorFa: "فکر خوبی است. امشب سرد می‌شود.", hint: "پیشنهاد آتش بده.", keywords: [], model: "Let's make a fire.", modelFa: "بیا آتش درست کنیم." },
      { tutor: "Do you have matches?", tutorFa: "کبریت داری؟", hint: "بگو کجاست.", keywords: [], model: "Yes, in the red bag.", modelFa: "بله، در کیف قرمز." },
    ],
    tip: "«make a fire» درست است، نه «do a fire»؛ «light a fire» هم رایج است.", link: "/situations",
  },
  {
    id: "beach-day", titleFa: "روز ساحل", titleEn: "A day at the beach", level: "A1",
    setting: "ساحل، ظهر", role: "گردشگر", goal: "شنا و ساختن قلعهٔ شنی",
    turns: [
      { tutor: "The sea is beautiful today.", tutorFa: "دریا امروز قشنگ است.", hint: "پیشنهاد شنا بده.", keywords: [], model: "Can we swim here?", modelFa: "می‌توانیم اینجا شنا کنیم؟" },
      { tutor: "Yes, but stay near the shore.", tutorFa: "بله، ولی نزدیک ساحل بمان.", hint: "قبول کن و بپرس آب سرد است یا نه.", keywords: [], model: "Okay. Is the water cold?", modelFa: "باشه. آب سرد است؟" },
      { tutor: "A little. Try it!", tutorFa: "کمی. امتحان کن!", hint: "بگو اول ضدآفتاب لازم داری.", keywords: [], model: "I need sunscreen first.", modelFa: "اول کرم ضدآفتاب لازم دارم." },
    ],
    tip: "«sunscreen» غیرقابل شمارش است؛ «a sunscreen» نگو.", link: "/situations",
  },
  {
    id: "farewell-party", titleFa: "مهمانی خداحافظی", titleEn: "Farewell party", level: "B1",
    setting: "کلاس درس", role: "همکلاسی", goal: "خداحافظی با دوست مهاجر و دادن هدیه",
    turns: [
      { tutor: "I can't believe you are leaving.", tutorFa: "باورم نمی‌شود که می‌روی.", hint: "احساست را بگو.", keywords: [], model: "I will miss this class so much.", modelFa: "دلم برای این کلاس خیلی تنگ می‌شود." },
      { tutor: "Here is a small gift from us.", tutorFa: "این هدیهٔ کوچکی از ماست.", hint: "تشکر کن.", keywords: [], model: "You didn't have to! Thank you.", modelFa: "لازم نبود! ممنونم." },
      { tutor: "Write to us when you arrive.", tutorFa: "وقتی رسیدی برایمان بنویس.", hint: "قول بده و خداحافظی کن.", keywords: [], model: "I will, I promise. Goodbye!", modelFa: "می‌نویسم، قول می‌دهم. خداحافظ!" },
    ],
    tip: "«You didn't have to!» تعارف طبیعی برای هدیه گرفتن است.", link: "/situations",
  },
];
