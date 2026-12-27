import type { Roleplay } from "./roleplay-types";

/** ۱۰ نقش‌آفرینی تازه — مکمل ۳۰ نقش‌آفرینی فعلی. */
export const ROLEPLAYS_MORE3: Roleplay[] = [
  {
    id: "supermarket-checkout", titleFa: "پرداخت در سوپرمارکت", titleEn: "At the supermarket checkout", level: "A1",
    setting: "صندوق پرداخت سوپرمارکت", role: "خریدار", goal: "خریدها را پرداخت کنی و پول خرد بگیری",
    turns: [
      { tutor: "Hi! Do you need a bag?", tutorFa: "سلام! کیسه لازم دارید؟", hint: "جواب بده و تعداد را بگو.", keywords: ["yes", "no", "bag", "two"], model: "Yes, two bags, please.", modelFa: "بله، دو کیسه لطفاً." },
      { tutor: "That's 12 dollars and 40 cents.", tutorFa: "دوازده دلار و چهل سنت می‌شود.", hint: "روش پرداخت را بگو.", keywords: ["card", "cash", "pay"], model: "I'll pay by card.", modelFa: "با کارت پرداخت می‌کنم." },
      { tutor: "Here is your receipt. Have a nice day!", tutorFa: "این هم رسید. روز خوبی داشته باشید!", hint: "تشکر کن و خداحافظی کن.", keywords: ["thank you", "you too", "goodbye"], model: "Thank you! You too. Goodbye!", modelFa: "ممنون! شما هم. خداحافظ!" },
    ],
    tip: "«checkout» یعنی صندوق پرداخت؛ «receipt» رسید است. هر دو را در فروشگاه زیاد می‌شنوی.", link: "/situations",
  },
  {
    id: "pizza-phone", titleFa: "سفارش تلفنی پیتزا", titleEn: "Ordering pizza on the phone", level: "A1",
    setting: "تلفن آشپزخانه، عصر جمعه", role: "مشتری", goal: "یک پیتزا و نوشیدنی سفارش بدهی",
    turns: [
      { tutor: "Pizza Palace! What can I get you?", tutorFa: "پیتزا پالاس! چه سفارشی دارید؟", hint: "با «I'd like…» سفارش بده.", keywords: ["like", "pizza", "large", "please"], model: "I'd like a large cheese pizza, please.", modelFa: "یک پیتزای پنیر بزرگ لطفاً." },
      { tutor: "Anything to drink?", tutorFa: "نوشیدنی هم می‌خواهید؟", hint: "نوشیدنی اضافه کن یا بگو نه.", keywords: ["orange juice", "cola", "no", "yes"], model: "Yes, one orange juice, please.", modelFa: "بله، یک آب‌پرتقال لطفاً." },
      { tutor: "Your address, please?", tutorFa: "آدرس‌تان لطفاً؟", hint: "آدرس کوتاه و شمارهٔ خانه را بگو.", keywords: ["street", "number", "flat"], model: "It's 12 Rose Street, flat 3.", modelFa: "خیابان رز، پلاک ۱۲، واحد ۳." },
    ],
    tip: "برای سفارش تلفنی، اول اسم و شمارهٔ تماس را هم بگو تا سفارش گم نشود.", link: "/situations",
  },
  {
    id: "dentist-rp", titleFa: "در دندان‌پزشکی", titleEn: "At the dentist", level: "A2",
    setting: "اتاق معاینهٔ دندان‌پزشکی", role: "بیمار", goal: "درد دندان را توضیح بدهی و وقت بگیری",
    turns: [
      { tutor: "What seems to be the problem?", tutorFa: "مشکل چیست؟", hint: "درد را با «It hurts when…» توضیح بده.", keywords: ["tooth", "hurt", "cold", "sweet"], model: "My tooth hurts when I eat something sweet.", modelFa: "دندانم وقتی شیرینی می‌خورم درد می‌گیرد." },
      { tutor: "Does it hurt when you drink cold water?", tutorFa: "وقتی آب سرد می‌نوشید درد می‌گیرد؟", hint: "جواب کوتاه بده و سؤال بعدی را بپرس.", keywords: ["yes", "a little", "fix", "today"], model: "Yes, a little. Can you fix it today?", modelFa: "بله، کمی. می‌توانید امروز درستش کنید؟" },
      { tutor: "We need an X-ray first. Are you nervous?", tutorFa: "اول باید عکس بگیریم. نگران هستید؟", hint: "احساست را بگو و آرامش بخواه.", keywords: ["nervous", "relax", "okay"], model: "I'm a bit nervous, but I'm okay.", modelFa: "کمی نگرانم، ولی حالم خوب است." },
    ],
    tip: "کلمهٔ «cavity» یعنی «پوسیدگی دندان»؛ «filling» یعنی «پر کردن دندان».", link: "/situations",
  },
  {
    id: "library-card", titleFa: "گرفتن کارت کتابخانه", titleEn: "Getting a library card", level: "A2",
    setting: "میز امانت کتابخانهٔ محله", role: "عضو جدید", goal: "کارت عضویت بگیری و کتاب امانت ببری",
    turns: [
      { tutor: "Welcome! How can I help you?", tutorFa: "خوش آمدید! چطور کمکتان کنم؟", hint: "بگو کارت می‌خواهی.", keywords: ["card", "join", "library"], model: "I'd like to join the library and get a card.", modelFa: "می‌خواهم عضو کتابخانه شوم و کارت بگیرم." },
      { tutor: "Sure. Can I see your ID and a proof of address?", tutorFa: "حتماً. کارت شناسایی و مدرک آدرس دارید؟", hint: "مدارک را بده و سؤال بعدی را بپرس.", keywords: ["here", "ID", "address", "yes"], model: "Here you are. How many books can I borrow?", modelFa: "بفرمایید. چند کتاب می‌توانم امانت بگیرم؟" },
      { tutor: "Up to five books for two weeks. Do you need help finding anything?", tutorFa: "تا پنج کتاب برای دو هفته. کمکی برای پیدا کردن چیزی لازم دارید؟", hint: "یک بخش را بپرس و تشکر کن.", keywords: ["children", "section", "story", "thank you"], model: "Yes, where is the children's story section? Thank you!", modelFa: "بله، بخش داستان کودکان کجاست؟ ممنون!" },
    ],
    tip: "«borrow» یعنی گرفتن امانی، «lend» یعنی دادن امانی — این دو را با هم قاطی نکن.", link: "/situations",
  },
  {
    id: "refund", titleFa: "درخواست بازگشت پول", titleEn: "Asking for a refund", level: "B1",
    setting: "پیشخوان فروشگاه لباس", role: "مشتری", goal: "لباس معیوب را برگردانی و پول بگیری",
    turns: [
      { tutor: "Hello, how can I help you today?", tutorFa: "سلام، امروز چطور کمکتان کنم؟", hint: "مشکل را کوتاه و روشن بگو.", keywords: ["return", "shirt", "hole", "yesterday"], model: "I'd like to return this shirt; it has a hole in it.", modelFa: "می‌خواهم این پیراهن را برگردانم؛ یک سوراخ دارد." },
      { tutor: "Do you have the receipt?", tutorFa: "رسید دارید؟", hint: "رسید را نشان بده و درخواستت را بگو.", keywords: ["receipt", "here", "refund", "exchange"], model: "Here is the receipt. I'd prefer a refund, please.", modelFa: "این هم رسید. ترجیح می‌دهم پولم برگردد، لطفاً." },
      { tutor: "Of course. Would you like cash or a card refund?", tutorFa: "البته. پول نقد یا برگشت به کارت؟", hint: "انتخاب کن و تشکر کن.", keywords: ["card", "cash", "thank you"], model: "To my card, please. Thank you for your help!", modelFa: "به کارتم، لطفاً. ممنون از کمکتان!" },
    ],
    tip: "در فروشگاه‌های بریتانیا «refund» و در آمریکا «return» رایج‌تر است؛ رسید را همیشه نگه دار.", link: "/situations",
  },
  {
    id: "new-classmate", titleFa: "آشنایی با همکلاسی جدید", titleEn: "Meeting a new classmate", level: "A1",
    setting: "اولین زنگ در کلاس جدید", role: "دانش‌آموز جدید", goal: "با همکلاسی‌ات دوست شوی",
    turns: [
      { tutor: "Hi! Are you new here?", tutorFa: "سلام! تو تازه‌ای اینجا؟", hint: "خودت را معرفی کن.", keywords: ["yes", "new", "name"], model: "I'm new. My name is Amir.", modelFa: "من تازه‌ام. اسم من امیر است." },
      { tutor: "Nice to meet you, Amir! Where are you from?", tutorFa: "از آشنایی خوشحالم امیر! اهل کجایی؟", hint: "شهر و زبانت را بگو.", keywords: ["from", "city", "speak"], model: "I'm from Shiraz. I speak Persian.", modelFa: "من اهل شیرازم. فارسی صحبت می‌کنم." },
      { tutor: "Cool! Do you like football?", tutorFa: "عالی! فوتبال دوست داری؟", hint: "علاقه‌ات را بگو و پیشنهاد بازی بده.", keywords: ["like", "football", "play", "yes"], model: "Yes, I love football! Shall we play at break?", modelFa: "بله، فوتبال را خیلی دوست دارم! زنگ تفریح بازی کنیم؟" },
    ],
    tip: "برای شروع دوستی، سؤال‌های ساده («Where are you from?» / «Do you like…?») بهترین راه است.", link: "/situations",
  },
  {
    id: "airport-checkin", titleFa: "تحویل بار در فرودگاه", titleEn: "Airport check-in", level: "B1",
    setting: "پیشخوان هواپیمایی در فرودگاه", role: "مسافر", goal: "بار را تحویل بدهی و کارت پرواز بگیری",
    turns: [
      { tutor: "Good afternoon. May I see your passport and ticket?", tutorFa: "عصر بخیر. پاسپورت و بلیت‌تان را می‌بینم؟", hint: "مدارک را بده و مقصد را بگو.", keywords: ["passport", "here", "flight"], model: "Here is my passport. I'm flying to Istanbul.", modelFa: "این پاسپورت من است. به استانبول پرواز می‌کنم." },
      { tutor: "Are you checking any bags?", tutorFa: "چمدانی تحویل می‌دهید؟", hint: "تعداد چمدان و وزن را بگو.", keywords: ["one bag", "suitcase", "kilos"], model: "Yes, one suitcase, about 20 kilos.", modelFa: "بله، یک چمدان، حدود بیست کیلو." },
      { tutor: "Here is your boarding pass. Gate 12, boarding at 4:30.", tutorFa: "این کارت پرواز شما. دروازهٔ ۱۲، سوار شدن ساعت ۴:۳۰.", hint: "اطلاعات را تکرار کن و تشکر کن.", keywords: ["gate", "boarding", "thank you"], model: "Gate 12 at 4:30 — thank you very much!", modelFa: "دروازهٔ ۱۲ ساعت ۴:۳۰ — خیلی ممنون!" },
    ],
    tip: "«boarding pass» کارت پرواز است؛ «gate» دروازهٔ سوار شدن. این دو کلمه را در فرودگاه زیاد می‌شنوی.", link: "/situations",
  },
  {
    id: "call-in-sick", titleFa: "زنگ زدن برای مرخصی", titleEn: "Calling in sick", level: "B1",
    setting: "تلفن خانه، صبح زود", role: "کارمند", goal: "به رئیس اطلاع بدهی که امروز نمی‌آیی",
    turns: [
      { tutor: "Good morning, this is Mr. Karimi's office.", tutorFa: "صبح بخیر، دفتر آقای کریمی.", hint: "سلام کن و موضوع را بگو.", keywords: ["hello", "speak", "could"], model: "Hello, could I speak to Mr. Karimi, please?", modelFa: "سلام، می‌توانم با آقای کریمی صحبت کنم؟" },
      { tutor: "Speaking. Are you coming in today?", tutorFa: "خودم هستم. امروز می‌آیی؟", hint: "بگو مریضی و امروز نمی‌آیی.", keywords: ["sick", "fever", "stay", "home"], model: "I'm afraid I'm sick with a fever and have to stay home today.", modelFa: "متأسفانه تب دارم و باید امروز خانه بمانم." },
      { tutor: "I see. Please send a doctor's note tomorrow.", tutorFa: "متوجه شدم. لطفاً فردا گواهی پزشک بفرست.", hint: "قبول کن و تشکر کن.", keywords: ["note", "tomorrow", "thank you"], model: "Of course. I'll send the note tomorrow. Thank you!", modelFa: "البته. فردا گواهی را می‌فرستم. ممنون!" },
    ],
    tip: "«I'm afraid…» در انگلیسی مؤدبانه یعنی «متأسفانه…» و برای خبر بد استفاده می‌شود.", link: "/situations",
  },
  {
    id: "movie-tickets", titleFa: "خرید بلیت سینما", titleEn: "Buying movie tickets", level: "A2",
    setting: "باجهٔ فروش بلیت سینما", role: "تماشاگر", goal: "دو بلیت برای فیلم کودک بخری",
    turns: [
      { tutor: "Hi! Which film would you like?", tutorFa: "سلام! کدام فیلم را می‌خواهید؟", hint: "اسم فیلم و تعداد بلیت را بگو.", keywords: ["two", "tickets", "film", "please"], model: "Two tickets for the cartoon, please.", modelFa: "دو بلیت برای کارتون، لطفاً." },
      { tutor: "What time? We have 4 and 6 o'clock.", tutorFa: "چه ساعتی؟ ساعت ۴ و ۶ داریم.", hint: "ساعت را انتخاب کن و صندلی بپرس.", keywords: ["six", "seat", "where"], model: "Six o'clock, please. Where are the seats?", modelFa: "ساعت شش، لطفاً. صندلی‌ها کجا هستند؟" },
      { tutor: "Row F, in the middle. Enjoy the film!", tutorFa: "ردیف F، وسط. فیلم خوبی ببینید!", hint: "تشکر کن و سؤال کوچک بپرس.", keywords: ["popcorn", "thank you", "where"], model: "Thank you! Can we buy popcorn here?", modelFa: "ممنون! می‌توانیم اینجا پاپ‌کورن بخریم؟" },
    ],
    tip: "«Row F» یعنی ردیف F؛ برای پرسیدن جای صندلی از «Where is my seat?» استفاده کن.", link: "/situations",
  },
  {
    id: "bike-rental", titleFa: "اجارهٔ دوچرخه", titleEn: "Renting a bike", level: "A2",
    setting: "کیوسک اجارهٔ دوچرخه در پارک", role: "گردشگر", goal: "یک دوچرخه برای دو ساعت کرایه کنی",
    turns: [
      { tutor: "Hi! Would you like to rent a bike?", tutorFa: "سلام! دوست دارید دوچرخه کرایه کنید؟", hint: "مدت و نوع دوچرخه را بگو.", keywords: ["rent", "bike", "hours"], model: "Yes, one bike for two hours, please.", modelFa: "بله، یک دوچرخه برای دو ساعت لطفاً." },
      { tutor: "We have city bikes and mountain bikes. Which one?", tutorFa: "دوچرخهٔ شهری و کوهستان داریم. کدام؟", hint: "انتخاب کن و قیمت را بپرس.", keywords: ["city", "mountain", "how much"], model: "A city bike, please. How much is it?", modelFa: "دوچرخهٔ شهری لطفاً. چقدر می‌شود؟" },
      { tutor: "Ten thousand tomans an hour. I need your ID.", tutorFa: "ساعتی ده هزار تومان. کارت شناسایی‌تان را لازم دارم.", hint: "قبول کن و بگو کجا برمی‌گردانی.", keywords: ["here", "return", "where"], model: "Here you are. Where should I return it?", modelFa: "بفرمایید. کجا باید تحویلش بدهم؟" },
    ],
    tip: "«rent» کرایه کردن، «return» برگرداندن است؛ ساعت تحویل را یادت باشد.", link: "/situations",
  },
];
