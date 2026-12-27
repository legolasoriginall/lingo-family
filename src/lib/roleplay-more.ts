import type { Roleplay } from "./roleplay-types";

/**
 * ۱۰ نقش‌آفرینی تازه، مکمل ۱۲ نقش‌آفرینی موجود.
 * تمرکز: موقعیت‌های روزمره‌ای که تا حالا پوشش داده نشده بودند
 * (معرفی خود، خرید نان، کتابخانه، تاکسی، رستوران، هتل، بانک، باشگاه،
 * گم‌شدن در شهر، و یک گفت‌وگوی دوستانهٔ سطح A1).
 */
export const ROLEPLAYS_MORE: Roleplay[] = [
  {
    id: "meet", titleFa: "اولین آشنایی", titleEn: "Meeting someone new", level: "A1",
    setting: "اولین روز کلاس زبان", role: "زبان‌آموز تازه", goal: "معرفی خود و پرسیدن اسم و شهر طرف مقابل",
    turns: [
      { tutor: "Hi! I'm Maya. What's your name?", tutorFa: "سلام! من مایا هستم. اسم تو چیه؟", hint: "با «My name is…» یا «I'm…» جواب بده.", keywords: ["my name", "i'm", "i am", "name"], model: "Hi Maya! My name is Ali.", modelFa: "سلام مایا! اسم من علی است." },
      { tutor: "Nice to meet you, Ali. Where are you from?", tutorFa: "از آشنایی با تو خوشحالم علی. اهل کجایی؟", hint: "با «I'm from…» شهرت را بگو و «Nice to meet you too» اضافه کن.", keywords: ["from", "nice to meet you", "too"], model: "Nice to meet you too. I'm from Shiraz.", modelFa: "من هم از آشنایی با تو خوشحالم. اهل شیرازم." },
      { tutor: "Shiraz! That's a beautiful city. Why are you learning English?", tutorFa: "شیراز! شهر قشنگی است. چرا انگلیسی یاد می‌گیری؟", hint: "یک دلیل ساده بگو: برای کار، سفر یا مدرسه.", keywords: ["because", "work", "travel", "school", "want"], model: "I want to travel, so I'm learning English.", modelFa: "می‌خواهم سفر کنم، برای همین انگلیسی یاد می‌گیرم." },
    ],
    tip: "در آشنایی اول، سه جملهٔ کوتاه کافی است: اسم، شهر، دلیل. لازم نیست جملهٔ پیچیده بسازی.",
    link: "/situations",
  },
  {
    id: "bakery", titleFa: "در نانوایی", titleEn: "At the bakery", level: "A1",
    setting: "نانوایی محله، صبح زود", role: "مشتری", goal: "خرید نان و پرسیدن قیمت",
    turns: [
      { tutor: "Good morning! What would you like?", tutorFa: "صبح بخیر! چه چیزی می‌خواهید؟", hint: "با «I'd like…» یا «Can I have…» سفارش بده.", keywords: ["like", "can i have", "bread", "please"], model: "Good morning. Can I have two loaves of bread, please?", modelFa: "صبح بخیر. دو تا نان لطفاً؟" },
      { tutor: "Of course. Anything else?", tutorFa: "حتماً. چیز دیگری هم می‌خواهید؟", hint: "یا چیزی اضافه کن یا بگو «That's all».", keywords: ["that's all", "no", "yes", "thanks"], model: "That's all, thank you.", modelFa: "همین، ممنون." },
      { tutor: "That's 20,000 tomans. Cash or card?", tutorFa: "۲۰ هزار تومان شد. نقد یا کارت؟", hint: "روش پرداخت را بگو و تشکر کن.", keywords: ["cash", "card", "here", "thank"], model: "Card, please. Here you are.", modelFa: "کارت لطفاً. بفرمایید." },
    ],
    tip: "«loaf» برای نان کامل و «slice» برای برش است: a loaf of bread / a slice of bread.",
    link: "/phrases",
  },
  {
    id: "library", titleFa: "در کتابخانه", titleEn: "At the library", level: "A2",
    setting: "کتابخانهٔ شهر", role: "دانش‌آموز", goal: "پیدا کردن یک کتاب و گرفتن کارت عضویت",
    turns: [
      { tutor: "Welcome to the library! How can I help you?", tutorFa: "به کتابخانه خوش آمدید! چطور می‌توانم کمکتان کنم؟", hint: "بگو دنبال چه کتابی هستی.", keywords: ["looking for", "book", "find", "need"], model: "Hi! I'm looking for an English storybook for beginners.", modelFa: "سلام! دنبال یک کتاب داستان انگلیسی برای مبتدی‌ها هستم." },
      { tutor: "Sure, they're on the second floor. Do you have a library card?", tutorFa: "حتماً، طبقهٔ دوم هستند. کارت کتابخانه دارید؟", hint: "بگو کارت داری یا نه و اگر نداری چطور بگیریم.", keywords: ["no", "yes", "how", "get", "card", "make"], model: "No, I don't. How can I get a card?", modelFa: "نه، ندارم. چطور می‌توانم کارت بگیرم؟" },
      { tutor: "Just fill in this form and bring your ID.", tutorFa: "فقط این فرم را پر کنید و کارت شناسایی‌تان را بیاورید.", hint: "تشکر کن و یک سوال کوتاه بپرس.", keywords: ["thank", "how long", "free", "cost"], model: "Thank you. Is it free?", modelFa: "ممنون. رایگان است؟" },
    ],
    tip: "«fill in a form» بریتانیایی و «fill out a form» آمریکایی است؛ هر دو درست‌اند.",
    link: "/situations",
  },
  {
    id: "taxi", titleFa: "سوار تاکسی شدن", titleEn: "Taking a taxi", level: "A2",
    setting: "خیابان شلوغ شهر", role: "مسافر", goal: "گفتن مقصد، پرسیدن زمان و پرداخت کرایه",
    turns: [
      { tutor: "Where to, sir?", tutorFa: "کجا می‌روید، قربان؟", hint: "مقصدت را با «To…» یا «I need to go to…» بگو.", keywords: ["to", "go", "station", "hotel", "airport", "need"], model: "To the train station, please.", modelFa: "به ایستگاه قطار، لطفاً." },
      { tutor: "No problem. It will take about 15 minutes.", tutorFa: "مشکلی نیست. حدود ۱۵ دقیقه طول می‌کشد.", hint: "زمان را تأیید کن یا بپرس چقدر کرایه می‌شود.", keywords: ["how much", "cost", "ok", "fine", "time"], model: "OK. How much will it cost?", modelFa: "باشه. چقدر می‌شود؟" },
      { tutor: "About 100,000 tomans. Here we are.", tutorFa: "حدود ۱۰۰ هزار تومان. رسیدیم.", hint: "پرداخت کن و تشکر کن.", keywords: ["here", "keep", "change", "thank"], model: "Here you are. Keep the change, thank you!", modelFa: "بفرمایید. بقیه‌اش برای خودتان، ممنون!" },
    ],
    tip: "«Keep the change» یعنی بقیهٔ پول را نگه دار — یک عبارت مؤدبانه و رایج در تاکسی.",
    link: "/situations",
  },
  {
    id: "restaurant", titleFa: "سفارش در رستوران", titleEn: "Ordering at a restaurant", level: "A2",
    setting: "رستورانی در مرکز شهر، وقت ناهار", role: "مشتری", goal: "خواندن منو، سفارش غذا و پرسیدن صورت‌حساب",
    turns: [
      { tutor: "Good afternoon! Are you ready to order?", tutorFa: "بعدازظهر بخیر! آماده‌اید سفارش بدهید؟", hint: "با «I'd like…» سفارش بده یا بگو «Can I see the menu?».", keywords: ["like", "menu", "order", "ready", "please"], model: "Yes, I'd like a chicken sandwich, please.", modelFa: "بله، یک ساندویچ مرغ لطفاً." },
      { tutor: "Would you like anything to drink?", tutorFa: "نوشیدنی هم میل دارید؟", hint: "یک نوشیدنی سفارش بده یا بگو «Just water».", keywords: ["water", "juice", "tea", "coke", "just", "please"], model: "Just a glass of water, please.", modelFa: "فقط یک لیوان آب، لطفاً." },
      { tutor: "Great. Anything else?", tutorFa: "عالی. چیز دیگری هم هست؟", hint: "سفارش را ببند و بعداً صورت‌حساب بخواه.", keywords: ["no", "that's all", "bill", "check", "thank"], model: "That's all. Can I have the bill, please?", modelFa: "همین کافی است. می‌شود صورت‌حساب را بیاورید؟" },
    ],
    tip: "«bill» بریتانیایی و «check» آمریکایی است. در هر دو کشور «Can I have the …?» مؤدبانه‌ترین شکل است.",
    link: "/phrases",
  },
  {
    id: "hotel-checkin", titleFa: "ورود به هتل", titleEn: "Checking in at a hotel", level: "B1",
    setting: "پذیرش هتل، بعد از یک سفر طولانی", role: "مهمان", goal: "گرفتن اتاق، پرسیدن ساعت صبحانه و وای‌فای",
    turns: [
      { tutor: "Welcome! Do you have a reservation?", tutorFa: "خوش آمدید! رزرو دارید؟", hint: "بگو رزرو داری و به نام کی است.", keywords: ["yes", "reservation", "name", "booked"], model: "Yes, I booked a room for two nights. The name is Rezaei.", modelFa: "بله، برای دو شب اتاق رزرو کرده‌ام. به نام رضایی." },
      { tutor: "Here's your key. Room 302 on the third floor.", tutorFa: "این کلید شما. اتاق ۳۰۲ در طبقهٔ سوم.", hint: "تشکر کن و دربارهٔ صبحانه یا وای‌فای بپرس.", keywords: ["breakfast", "time", "wifi", "wi-fi", "what", "when", "thank"], model: "Thank you. What time is breakfast?", modelFa: "ممنون. صبحانه چه ساعتی است؟" },
      { tutor: "From 7 to 10 in the restaurant. Is there anything else?", tutorFa: "از ۷ تا ۱۰ در رستوران. چیز دیگری هست؟", hint: "دربارهٔ وای‌فای یا ساعت خروج بپرس.", keywords: ["wifi", "wi-fi", "password", "check-out", "checkout", "no", "thanks"], model: "Is there free Wi-Fi in the room?", modelFa: "وای‌فای رایگان در اتاق هست؟" },
    ],
    tip: "«check in» (ورود) و «check out» (خروج) دو فعل عبارتی پرکاربرد در سفر هستند.",
    link: "/situations",
  },
  {
    id: "bank", titleFa: "در بانک", titleEn: "At the bank", level: "B1",
    setting: "شعبهٔ بانک، صبح روز کاری", role: "مشتری", goal: "باز کردن حساب و پرسیدن کارمزد",
    turns: [
      { tutor: "Good morning. How can I help you today?", tutorFa: "صبح بخیر. امروز چطور می‌توانم کمکتان کنم؟", hint: "بگو می‌خواهی حساب باز کنی.", keywords: ["open", "account", "like", "want"], model: "Good morning. I'd like to open a bank account.", modelFa: "صبح بخیر. می‌خواهم حساب بانکی باز کنم." },
      { tutor: "Sure. Do you have your ID and proof of address?", tutorFa: "حتماً. کارت شناسایی و مدرک آدرس دارید؟", hint: "بگو داری و یک سوال دربارهٔ مدارک بپرس.", keywords: ["yes", "have", "here", "need", "what"], model: "Yes, I have them here. What else do I need?", modelFa: "بله، اینجا دارم. چیز دیگری هم لازم است؟" },
      { tutor: "That's all. There's a small monthly fee.", tutorFa: "همین. یک کارمزد ماهانهٔ کوچک دارد.", hint: "دربارهٔ کارمزد بپرس یا قبول کن.", keywords: ["how much", "fee", "ok", "fine", "understand"], model: "How much is the monthly fee?", modelFa: "کارمزد ماهانه چقدر است؟" },
    ],
    tip: "«account» هم حساب بانکی است و هم «حساب کاربری»؛ با «bank account» دقیق‌ترش کن.",
    link: "/situations",
  },
  {
    id: "gym", titleFa: "ثبت‌نام باشگاه", titleEn: "Joining a gym", level: "B1",
    setting: "باشگاه ورزشی محله", role: "عضو تازه", goal: "پرسیدن قیمت، ساعات کاری و امکانات",
    turns: [
      { tutor: "Hi! Are you interested in joining our gym?", tutorFa: "سلام! به عضویت در باشگاه ما علاقه دارید؟", hint: "بگو بله و بپرس قیمت چقدر است.", keywords: ["yes", "how much", "price", "cost", "interested"], model: "Yes, I am. How much is a monthly membership?", modelFa: "بله. عضویت ماهانه چقدر است؟" },
      { tutor: "It's 500,000 tomans a month. We're open from 6 a.m. to 10 p.m.", tutorFa: "ماهی ۵۰۰ هزار تومان. از ۶ صبح تا ۱۰ شب باز هستیم.", hint: "دربارهٔ امکانات یا کلاس‌ها بپرس.", keywords: ["classes", "pool", "equipment", "what", "do you have"], model: "What classes do you have?", modelFa: "چه کلاس‌هایی دارید؟" },
      { tutor: "We have yoga, spinning and a swimming pool.", tutorFa: "یوگا، اسپینینگ و استخر داریم.", hint: "تصمیمت را بگو و تشکر کن.", keywords: ["great", "i'll take", "sign up", "join", "thank"], model: "Great! I'd like to sign up for yoga.", modelFa: "عالی! می‌خواهم برای یوگا ثبت‌نام کنم." },
    ],
    tip: "«sign up for» یعنی ثبت‌نام کردن در یک کلاس یا دوره؛ «join» برای عضویت در باشگاه.",
    link: "/situations",
  },
  {
    id: "lost", titleFa: "گم شدن در شهر", titleEn: "Getting lost in a city", level: "A2",
    setting: "خیابانی ناآشنا در شهر جدید", role: "گردشگر", goal: "پیدا کردن ایستگاه مترو با کمک رهگذر",
    turns: [
      { tutor: "You look lost. Do you need help?", tutorFa: "گیج به نظر می‌رسید. کمک لازم دارید؟", hint: "با «Excuse me» شروع کن و بپرس مترو کجاست.", keywords: ["excuse me", "where", "metro", "subway", "station"], model: "Excuse me, where is the nearest metro station?", modelFa: "ببخشید، نزدیک‌ترین ایستگاه مترو کجاست؟" },
      { tutor: "Go straight for two blocks, then turn right.", tutorFa: "دو بلوک مستقیم بروید، بعد به راست بپیچید.", hint: "مسیر را تکرار کن و بپرس چقدر دور است.", keywords: ["straight", "right", "far", "how long", "blocks"], model: "Straight for two blocks, then right. Is it far?", modelFa: "دو بلوک مستقیم، بعد راست. دور است؟" },
      { tutor: "No, about five minutes on foot.", tutorFa: "نه، حدود پنج دقیقه پیاده.", hint: "تشکر کن و خداحافظی کن.", keywords: ["thank", "great", "helpful", "bye"], model: "Great, thank you so much for your help!", modelFa: "عالی، خیلی از کمکتان ممنونم!" },
    ],
    tip: "«block» یعنی فاصلهٔ بین دو خیابان؛ «two blocks» یعنی دو چهارراه جلوتر.",
    link: "/situations",
  },
  {
    id: "weekend-chat", titleFa: "گپ آخر هفته", titleEn: "Weekend small talk", level: "A2",
    setting: "دوشنبه صبح، کنار آب‌سردکن اداره", role: "همکار", goal: "پرسیدن دربارهٔ آخر هفته و تعریف کوتاه از خودت",
    turns: [
      { tutor: "Morning! How was your weekend?", tutorFa: "صبح بخیر! آخر هفته‌ات چطور بود؟", hint: "با «It was…» جواب بده و یک کار ساده بگو.", keywords: ["was", "good", "great", "went", "stayed"], model: "It was great, thanks. I went to the park with my family.", modelFa: "عالی بود، ممنون. با خانواده‌ام به پارک رفتم." },
      { tutor: "Nice! Did you do anything else?", tutorFa: "چه خوب! کار دیگری هم کردی؟", hint: "یک فعالیت دیگر بگو یا بگو استراحت کردم.", keywords: ["yes", "watched", "played", "read", "rested", "stayed"], model: "Yes, I watched a movie and cooked dinner.", modelFa: "بله، یک فیلم دیدم و شام پختم." },
      { tutor: "Sounds fun. What about you?", tutorFa: "به نظر باحال می‌آید. تو چطور؟", hint: "حالا تو از او بپرس.", keywords: ["how about you", "what about you", "and you", "you"], model: "It was relaxing. How about you?", modelFa: "آرام‌بخش بود. تو چطور؟" },
    ],
    tip: "«How about you?» کوتاه‌ترین راه برای برگرداندن سوال است و در گپ روزمره خیلی طبیعی است.",
    link: "/phrases",
  },
];
