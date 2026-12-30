/** دورهٔ کامل صفر تا صد (A1 تا C2): ۱۸ درس با تمرین و آزمون کوتاه. */

export type HeroLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export type HeroPractice = { prompt: string; answer: string; hint: string };
export type HeroQuiz = { q: string; options: string[]; answer: number; explain: string };
export type HeroLesson = {
  id: string;
  level: HeroLevel;
  titleFa: string;
  titleEn: string;
  goal: string;
  points: string[];
  examples: { en: string; fa: string }[];
  practice: HeroPractice[];
  quiz: HeroQuiz[];
};

export const HERO_LEVELS: { level: HeroLevel; label: string; emoji: string; desc: string }[] = [
  { level: "A1", label: "شروع از صفر", emoji: "🌱", desc: "الفبا، سلام، معرفی خود و جمله‌های ساده" },
  { level: "A2", label: "پایه", emoji: "🌿", desc: "زندگی روزمره، گذشتهٔ ساده و خرید" },
  { level: "B1", label: "متوسط", emoji: "🚀", desc: "نظر دادن، داستان گفتن و برنامه‌ریزی" },
  { level: "B2", label: "بالاتر از متوسط", emoji: "🏆", desc: "بحث، شرطی‌ها و نوشتن رسمی" },
  { level: "C1", label: "پیشرفته", emoji: "🎯", desc: "زبان دقیق، ایده‌های پیچیده و مکالمهٔ روان" },
  { level: "C2", label: "تسلط", emoji: "👑", desc: "لحن، اصطلاح و بیان نزدیک به زبان مادری" },
];

export const HERO_LESSONS: HeroLesson[] = [
  // ---------------- A1 ----------------
  {
    id: "a1-hello", level: "A1", titleFa: "سلام و معرفی", titleEn: "Hello and introductions",
    goal: "خودت را در سه جمله معرفی کنی و حال کسی را بپرسی.",
    points: ["I am + نام/صفت برای معرفی.", "You are / He is / She is برای دیگران.", "How are you? و پاسخ‌های ساده: I am fine, thanks."],
    examples: [
      { en: "Hi, I am Sara. I am a student.", fa: "سلام، من سارا هستم. دانش‌آموزم." },
      { en: "This is my friend. He is from Iran.", fa: "این دوست من است. اهل ایران است." },
    ],
    practice: [
      { prompt: "جای خالی را پر کن: I ___ a teacher.", answer: "am", hint: "فعل to be با I" },
      { prompt: "به انگلیسی بنویس: «او (مرد) از کاناداست.»", answer: "He is from Canada.", hint: "He + is + from + کشور" },
    ],
    quiz: [
      { q: "کدام جمله درست است؟", options: ["She are my sister.", "She is my sister.", "She am my sister.", "She be my sister."], answer: 1, explain: "با she از is استفاده می‌کنیم." },
      { q: "پاسخ مناسب «How are you?» کدام است؟", options: ["I am twelve.", "I am fine, thanks.", "This is Sara.", "Yes, please."], answer: 1, explain: "How are you یعنی حالت چطور است؛ پاسخ I am fine, thanks است." },
    ],
  },
  {
    id: "a1-alphabet", level: "A1", titleFa: "الفبا و صداها", titleEn: "Alphabet and sounds",
    goal: "واژه‌های ساده را هجی کنی و نام حرف‌ها را بشناسی.",
    points: ["هجی کردن یعنی گفتن حرف‌به‌حرف نام (مثلاً B-O-O-K).", "حرف‌های صدادار: A, E, I, O, U.", "برای پرسیدن املا بگو: How do you spell it?"],
    examples: [
      { en: "How do you spell your name? — A-L-I.", fa: "اسمت را چطور هجی می‌کنی؟ — الف-ال-آی." },
      { en: "The word has five letters.", fa: "این کلمه پنج حرف دارد." },
    ],
    practice: [
      { prompt: "کلمهٔ «cat» را حرف‌به‌حرف بنویس (با خط تیره).", answer: "c-a-t", hint: "سه حرف" },
      { prompt: "به انگلیسی بنویس: «چطور هجی می‌شود؟»", answer: "How do you spell it?", hint: "How do you spell ...?" },
    ],
    quiz: [
      { q: "کدام حرف صدادار نیست؟", options: ["A", "E", "B", "O"], answer: 2, explain: "B یک حرف بی‌صدا است." },
      { q: "«A-L-I» چه چیزی را نشان می‌دهد؟", options: ["یک عدد", "یک املا", "یک رنگ", "یک ساعت"], answer: 1, explain: "حرف‌به‌حرف نوشتن نام، املا است." },
    ],
  },
  {
    id: "a1-numbers", level: "A1", titleFa: "عددها و سن", titleEn: "Numbers and age",
    goal: "عددهای ۱ تا ۱۰۰ را بگویی و سن خود را بیان کنی.",
    points: ["برای سن از am/is/are استفاده کن، نه have.", "عددهای ۱۳ تا ۱۹ پسوند -teen دارند؛ دهگان‌ها -ty.", "پرسش سن: How old are you?"],
    examples: [
      { en: "I am twenty years old.", fa: "من بیست سال دارم." },
      { en: "My brother is thirteen.", fa: "برادرم سیزده ساله است." },
    ],
    practice: [
      { prompt: "جای خالی را پر کن: She ___ twelve years old.", answer: "is", hint: "فعل to be با she" },
      { prompt: "عدد ۴۰ را به انگلیسی بنویس.", answer: "forty", hint: "نه fourty" },
    ],
    quiz: [
      { q: "کدام جمله درست است؟", options: ["I have 20 years old.", "I am 20 years old.", "I has 20 years.", "I am 20 years."], answer: 1, explain: "برای سن از am/is/are استفاده می‌کنیم." },
      { q: "املا درست «۳۰» کدام است؟", options: ["thirty", "thirteen", "threety", "thirthy"], answer: 0, explain: "۳۰ = thirty، ۱۳ = thirteen." },
    ],
  },
  // ---------------- A2 ----------------
  {
    id: "a2-routine", level: "A2", titleFa: "کارهای روزانه", titleEn: "Daily routine",
    goal: "برنامهٔ روزانه‌ات را با حال ساده و قید تکرار بگویی.",
    points: ["حال ساده برای کارهای تکرارشونده: I get up at seven.", "با he/she/it به فعل s اضافه می‌شود: She works.", "قیدها: always, usually, sometimes, never — پیش از فعل اصلی."],
    examples: [
      { en: "I usually walk to work, but today I am taking the bus.", fa: "معمولاً پیاده سر کار می‌روم، اما امروز با اتوبوس می‌روم." },
      { en: "She never drinks coffee at night.", fa: "او هرگز شب‌ها قهوه نمی‌نوشد." },
    ],
    practice: [
      { prompt: "جای خالی را پر کن: He ___ (go) to school by bike.", answer: "goes", hint: "سوم‌شخص مفرد" },
      { prompt: "به انگلیسی بنویس: «من معمولاً ساعت ۷ بیدار می‌شوم.»", answer: "I usually get up at 7.", hint: "usually + get up at" },
    ],
    quiz: [
      { q: "جای قید درست کجاست؟", options: ["She always is late.", "She is always late.", "Always she is late.", "She is late always."], answer: 1, explain: "قید تکرار بعد از فعل to be می‌آید." },
      { q: "کدام جمله درست است؟", options: ["My father work at a bank.", "My father works at a bank.", "My father working at a bank.", "My father is work at a bank."], answer: 1, explain: "با he/she/it فعل s می‌گیرد." },
    ],
  },
  {
    id: "a2-past", level: "A2", titleFa: "گذشتهٔ ساده", titleEn: "Simple past",
    goal: "دربارهٔ دیروز و آخر هفتهٔ گذشته صحبت کنی.",
    points: ["گذشتهٔ افعال باقاعده: فعل + ed (worked, played).", "افعال بی‌قاعده را جدا حفظ کن: go → went, see → saw.", "سؤال و منفی با did: Did you go? / I did not go."],
    examples: [
      { en: "We visited our grandparents last Friday.", fa: "جمعهٔ گذشته به دیدن پدربزرگ و مادربزرگ رفتیم." },
      { en: "Did you watch the match? — No, I did not.", fa: "مسابقه را دیدی؟ — نه، ندیدم." },
    ],
    practice: [
      { prompt: "گذشتهٔ فعل «buy» را بنویس.", answer: "bought", hint: "بی‌قاعده" },
      { prompt: "جای خالی را پر کن: I ___ (not / like) the film.", answer: "did not like", hint: "منفی گذشته با did not" },
    ],
    quiz: [
      { q: "کدام جمله درست است؟", options: ["Did you saw him?", "Did you see him?", "Did you seen him?", "You did saw him?"], answer: 1, explain: "بعد از did فعل ساده می‌آید." },
      { q: "گذشتهٔ «teach» کدام است؟", options: ["teached", "taught", "teached", "tought"], answer: 1, explain: "teach → taught." },
    ],
  },
  {
    id: "a2-shopping", level: "A2", titleFa: "خرید و قیمت", titleEn: "Shopping and prices",
    goal: "در فروشگاه سفارش بدهی، قیمت بپرسی و پرداخت کنی.",
    points: ["How much is it? برای قیمت یک چیز؛ How much are they? برای چند چیز.", "I would like ... مؤدبانه‌تر از I want است.", "pay by card / pay in cash"],
    examples: [
      { en: "Excuse me, how much is this jacket?", fa: "ببخشید، قیمت این کاپشن چند است؟" },
      { en: "I would like to pay by card, please.", fa: "لطفاً می‌خواهم با کارت پرداخت کنم." },
    ],
    practice: [
      { prompt: "جای خالی را پر کن: How much ___ these shoes?", answer: "are", hint: "shoes جمع است" },
      { prompt: "به انگلیسی بنویس: «می‌خواهم این را بخرم.» (مؤدبانه)", answer: "I would like to buy this.", hint: "I would like to ..." },
    ],
    quiz: [
      { q: "کدام پرسش برای قیمت درست است؟", options: ["How many is it?", "How much is it?", "What much is it?", "How price is it?"], answer: 1, explain: "برای قیمت How much به کار می‌رود." },
      { q: "«pay in cash» یعنی چه؟", options: ["پرداخت با کارت", "پرداخت نقدی", "پرداخت قسطی", "پرداخت آنلاین"], answer: 1, explain: "cash یعنی پول نقد." },
    ],
  },
  // ---------------- B1 ----------------
  {
    id: "b1-opinion", level: "B1", titleFa: "نظر دادن", titleEn: "Giving opinions",
    goal: "نظرت را بگویی، دلیل بیاوری و با احترام مخالفت کنی.",
    points: ["In my opinion, ... / I think that ... برای شروع.", "دلیل با because / since / that is why.", "مخالفت مؤدبانه: I see your point, but ..."],
    examples: [
      { en: "In my opinion, learning online saves time, but it needs discipline.", fa: "به نظر من یادگیری آنلاین وقت را ذخیره می‌کند، اما نظم می‌خواهد." },
      { en: "I see your point, but I disagree with the last part.", fa: "منظورت را می‌فهمم، اما با بخش آخر موافق نیستم." },
    ],
    practice: [
      { prompt: "جمله را کامل کن: I think ___ this book is useful.", answer: "that", hint: "حرف ربط جمله‌واره" },
      { prompt: "به انگلیسی بنویس: «به نظر من، ورزش برای سلامت مهم است.»", answer: "In my opinion, exercise is important for health.", hint: "In my opinion, ..." },
    ],
    quiz: [
      { q: "کدام عبارت برای مخالفت مؤدبانه مناسب‌تر است؟", options: ["You are wrong.", "I see your point, but I disagree.", "That is nonsense.", "No, no, no."], answer: 1, explain: "اول شنیدن نظر طرف مقابل، بعد مخالفت." },
      { q: "«That is why» چه کاربردی دارد؟", options: ["پرسیدن سؤال", "بیان نتیجه", "منفی کردن جمله", "بیان زمان"], answer: 1, explain: "That is why نتیجه را بیان می‌کند." },
    ],
  },
  {
    id: "b1-present-perfect", level: "B1", titleFa: "حال کامل", titleEn: "Present perfect",
    goal: "تجربه‌ها و اتفاق‌های تا حالا را با have/has + قسمت سوم بگویی.",
    points: ["have/has + past participle: I have finished.", "for + مدت (for three years) و since + نقطهٔ شروع (since 2020).", "ever/never برای تجربه."],
    examples: [
      { en: "I have lived in this city since 2019.", fa: "از سال ۲۰۱۹ در این شهر زندگی می‌کنم." },
      { en: "Have you ever tried Japanese food?", fa: "تا حالا غذای ژاپنی امتحان کرده‌ای؟" },
    ],
    practice: [
      { prompt: "جای خالی را پر کن: She ___ (be) to Paris twice.", answer: "has been", hint: "has + قسمت سوم be" },
      { prompt: "بین for و since یکی را انتخاب کن: I have known him ___ ten years.", answer: "for", hint: "مدت زمان" },
    ],
    quiz: [
      { q: "کدام جمله درست است؟", options: ["I have saw that film.", "I have seen that film.", "I have see that film.", "I has seen that film."], answer: 1, explain: "see → seen." },
      { q: "«since 2021» یعنی ...", options: ["به مدت دو سال", "از سال ۲۰۲۱ تا حالا", "در سال ۲۰۲۱ فقط", "در آینده"], answer: 1, explain: "since نقطهٔ شروع را نشان می‌دهد." },
    ],
  },
  {
    id: "b1-future", level: "B1", titleFa: "آینده و برنامه", titleEn: "Future plans",
    goal: "برنامه‌های قطعی و پیش‌بینی‌ها را بیان کنی.",
    points: ["will برای تصمیم لحظه‌ای و پیش‌بینی: I will call you.", "be going to برای برنامهٔ قبلی: We are going to travel.", "حال استمراری برای قرار قطعی: I am meeting him tomorrow."],
    examples: [
      { en: "We are going to move to a bigger flat next spring.", fa: "بهار آینده به آپارتمانی بزرگ‌تر نقل مکان می‌کنیم." },
      { en: "I will help you with that bag.", fa: "با آن کیسه کمکت می‌کنم." },
    ],
    practice: [
      { prompt: "جای خالی را پر کن: Look at those clouds! It ___ rain.", answer: "is going to", hint: "شواهد در حال حاضر" },
      { prompt: "به انگلیسی بنویس: «فردا او را می‌بینم.» (قرار قطعی)", answer: "I am seeing him tomorrow.", hint: "حال استمراری برای قرار" },
    ],
    quiz: [
      { q: "کدام جمله برای برنامهٔ قبلی درست است؟", options: ["I will go to the doctor at five. (برنامهٔ قبلی)", "I am going to the doctor at five. (برنامهٔ قبلی)", "I go to the doctor at five tomorrow.", "I am go to the doctor at five."], answer: 1, explain: "برای برنامهٔ قبلی از be going to یا حال استمراری استفاده می‌کنیم." },
      { q: "«will» برای کدام مورد مناسب‌تر است؟", options: ["برنامهٔ قبلی", "تصمیم لحظه‌ای", "عادت روزانه", "اتفاق گذشته"], answer: 1, explain: "will برای تصمیم در همان لحظه است." },
    ],
  },
  // ---------------- B2 ----------------
  {
    id: "b2-conditionals", level: "B2", titleFa: "شرطی‌ها", titleEn: "Conditionals",
    goal: "شرطی نوع ۱، ۲ و ۳ را درست بسازی.",
    points: ["نوع ۱ (واقعی): If + حال ساده, will + ساده.", "نوع ۲ (خیالی): If + گذشته, would + ساده.", "نوع ۳ (گذشتهٔ خیالی): If + had + قسمت سوم, would have + قسمت سوم."],
    examples: [
      { en: "If I had more time, I would learn another language.", fa: "اگر وقت بیشتری داشتم، زبان دیگری یاد می‌گرفتم." },
      { en: "If we had left earlier, we would not have missed the train.", fa: "اگر زودتر حرکت کرده بودیم، قطار را از دست نمی‌دادیم." },
    ],
    practice: [
      { prompt: "کامل کن: If it ___ (rain) tomorrow, we will stay home.", answer: "rains", hint: "نوع ۱" },
      { prompt: "کامل کن: If I ___ (be) you, I would take the offer.", answer: "were", hint: "نوع ۲" },
    ],
    quiz: [
      { q: "کدام جمله نوع دوم است؟", options: ["If I see him, I will tell him.", "If I saw him, I would tell him.", "If I had seen him, I would have told him.", "If I see him, I tell him."], answer: 1, explain: "نوع دوم: گذشتهٔ ساده + would." },
      { q: "جملهٔ «If she had studied, she ___ the exam.» کدام است؟", options: ["would pass", "would have passed", "will pass", "passed"], answer: 1, explain: "نوع سوم: would have + قسمت سوم." },
    ],
  },
  {
    id: "b2-passive", level: "B2", titleFa: "مجهول", titleEn: "Passive voice",
    goal: "وقتی مهم‌تر است «چه شد» تا «چه کسی»، از مجهول استفاده کنی.",
    points: ["ساخت کلی: be + past participle.", "زمان جمله با be نشان داده می‌شود: is made, was built, has been done.", "فاعل را فقط وقتی بیاور که مهم باشد: by + فاعل."],
    examples: [
      { en: "The bridge was built in 1920.", fa: "پل در سال ۱۹۲۰ ساخته شد." },
      { en: "The results will be announced on Monday.", fa: "نتایج دوشنبه اعلام می‌شود." },
    ],
    practice: [
      { prompt: "مجهول کن: They make cars here. → Cars ___ here.", answer: "are made", hint: "حال سادهٔ مجهول" },
      { prompt: "مجهول کن: Someone has stolen my bike. → My bike ___ stolen.", answer: "has been", hint: "حال کامل مجهول" },
    ],
    quiz: [
      { q: "کدام مجهول درست است؟", options: ["The letter was wrote yesterday.", "The letter was written yesterday.", "The letter was write yesterday.", "The letter is wrote yesterday."], answer: 1, explain: "write → written." },
      { q: "«by» در جملهٔ مجهول چه کاری می‌کند؟", options: ["زمان را نشان می‌دهد", "فاعل را معرفی می‌کند", "جمله را منفی می‌کند", "سؤال می‌سازد"], answer: 1, explain: "by + فاعل، یعنی توسط چه کسی." },
    ],
  },
  {
    id: "b2-formal", level: "B2", titleFa: "نوشتن رسمی", titleEn: "Formal writing",
    goal: "ایمیل و نامهٔ رسمی با لحن مناسب بنویسی.",
    points: ["سلام رسمی: Dear Mr/Ms + نام خانوادگی.", "درخواست مؤدبانه: I would appreciate it if you could ...", "پایان: I look forward to hearing from you."],
    examples: [
      { en: "Dear Ms Brown, I am writing to ask about the training course.", fa: "خانم براون عزیز، می‌نویسم تا دربارهٔ دورهٔ آموزشی بپرسم." },
      { en: "I would appreciate it if you could send the details by Friday.", fa: "ممنون می‌شوم اگر جزئیات را تا جمعه بفرستید." },
    ],
    practice: [
      { prompt: "پایان رسمی ایمیل را کامل کن: I look forward to ___ from you.", answer: "hearing", hint: "بعد از to فعل + ing" },
      { prompt: "به انگلیسی رسمی بنویس: «ممنون می‌شوم اگر کمک کنید.»", answer: "I would appreciate it if you could help.", hint: "I would appreciate it if ..." },
    ],
    quiz: [
      { q: "کدام شروع برای ایمیل رسمی مناسب‌تر است؟", options: ["Hey dude,", "Dear Mr Adams,", "Hi!", "What's up?"], answer: 1, explain: "Dear + نام خانوادگی رسمی است." },
      { q: "کدام جمله مؤدبانه‌تر است؟", options: ["Send me the file.", "You must send the file.", "Could you please send me the file?", "Send the file now!"], answer: 2, explain: "Could you please ... مؤدبانه‌ترین شکل است." },
    ],
  },
  // ---------------- C1 ----------------
  {
    id: "c1-linking", level: "C1", titleFa: "پیوند ایده‌ها", titleEn: "Linking ideas",
    goal: "متن و گفتار را با کلمه‌های ربط پیشرفته روان و منسجم کنی.",
    points: ["برای تضاد: however, nevertheless, whereas.", "برای نتیجه: therefore, consequently, as a result.", "برای اضافه: furthermore, moreover, in addition."],
    examples: [
      { en: "The plan was cheap; however, it carried serious risks.", fa: "این طرح ارزان بود؛ با این حال، خطرهای جدی داشت." },
      { en: "The roads were blocked; consequently, we arrived very late.", fa: "جاده‌ها بسته بود؛ در نتیجه، خیلی دیر رسیدیم." },
    ],
    practice: [
      { prompt: "کلمهٔ ربط مناسب بگذار: I was tired; ___, I finished the report.", answer: "however", hint: "تضاد" },
      { prompt: "کلمهٔ ربط مناسب بگذار: It rained heavily; ___, the match was cancelled.", answer: "therefore", hint: "نتیجه" },
    ],
    quiz: [
      { q: "کدام کلمه تضاد را نشان می‌دهد؟", options: ["moreover", "whereas", "therefore", "consequently"], answer: 1, explain: "whereas معنای «در حالی که» دارد و تضاد می‌سازد." },
      { q: "«as a result» چه رابطه‌ای می‌سازد؟", options: ["تضاد", "نتیجه", "جمع‌بندی", "مثال"], answer: 1, explain: "as a result نتیجه را نشان می‌دهد." },
    ],
  },
  {
    id: "c1-hedging", level: "C1", titleFa: "لحن محتاطانه", titleEn: "Hedging and softening",
    goal: "بیان را محتاطانه و حرفه‌ای کنی تا مطلق و خشن نباشد.",
    points: ["توجه: may, might, could, tend to به جمله نرمی می‌دهند.", "عبارت‌های نرم: It seems that ... / It appears to be ...", "برای نقد: This may be partly due to ..."],
    examples: [
      { en: "The data suggest that the policy might not work as intended.", fa: "داده‌ها نشان می‌دهند که سیاست ممکن است آن‌طور که می‌خواستیم کار نکند." },
      { en: "This may be partly due to limited funding.", fa: "این ممکن است تا حدی به دلیل بودجهٔ محدود باشد." },
    ],
    practice: [
      { prompt: "جمله را محتاطانه‌تر کن: This is wrong. → This ___ be wrong.", answer: "might", hint: "فعل کمکی احتمال" },
      { prompt: "به انگلیسی بنویس: «به نظر می‌رسد قیمت‌ها بالا می‌روند.»", answer: "It seems that prices are rising.", hint: "It seems that ..." },
    ],
    quiz: [
      { q: "کدام جمله محتاطانه‌تر است؟", options: ["That is completely false.", "That may not be accurate.", "You are wrong.", "That is nonsense."], answer: 1, explain: "may not be accurate ادعا را نرم می‌کند." },
      { q: "«tend to» چه معنایی دارد؟", options: ["باید", "گرایش دارد به", "هرگز", "قصد دارد"], answer: 1, explain: "tend to = معمولاً/گرایش دارد." },
    ],
  },
  {
    id: "c1-phrasal", level: "C1", titleFa: "فعل‌های عبارتی و اصطلاح", titleEn: "Phrasal verbs and idioms",
    goal: "در مکالمهٔ روان از فعل‌های عبارتی و اصطلاح‌ها درست استفاده کنی.",
    points: ["معنا را از کل عبارت بفهم، نه از کلمه‌های تنها.", "افعال عبارتی جداپذیر: turn the light off / turn it off.", "اصطلاح را در جمله و با لحن یاد بگیر."],
    examples: [
      { en: "They called off the meeting at the last minute.", fa: "جلسه را در آخرین لحظه لغو کردند." },
      { en: "It took me a while to catch up with the new system.", fa: "کمی طول کشید تا با سیستم جدید هم‌سطح شوم." },
    ],
    practice: [
      { prompt: "جای خالی را با فعل عبارتی پر کن: The meeting was ___ off because of the storm.", answer: "called", hint: "call off = لغو کردن" },
      { prompt: "به انگلیسی بنویس: «لطفاً چراغ را خاموش کن.» (فعل عبارتی جداپذیر)", answer: "Please turn off the light. / Please turn the light off.", hint: "turn off" },
    ],
    quiz: [
      { q: "«call off» یعنی چه؟", options: ["زنگ زدن", "لغو کردن", "صدا زدن", "بازگشت"], answer: 1, explain: "call off یعنی لغو کردن." },
      { q: "کدام جمله درست است؟", options: ["Turn off it.", "Turn it off.", "Turn off them.", "Off turn it."], answer: 1, explain: "با ضمیر، آن را بین فعل و حرف اضافه می‌گذاریم." },
    ],
  },
  // ---------------- C2 ----------------
  {
    id: "c2-register", level: "C2", titleFa: "لحن و بافت", titleEn: "Register and context",
    goal: "در موقعیت رسمی یا صمیمی، واژه و ساختار مناسب همان موقعیت را انتخاب کنی.",
    points: ["لحن رسمی: واژه‌های لاتین‌تبار و جمله‌های کامل.", "لحن صمیمی: فعل‌های عبارتی و جمله‌های کوتاه.", "یک معنای یکسان را می‌توان رسمی یا خودمانی گفت."],
    examples: [
      { en: "Formal: We regret to inform you that the event has been postponed.", fa: "رسمی: متأسفانه به اطلاع می‌رسانیم که رویداد به تعویق افتاده است." },
      { en: "Informal: Sorry, they've pushed the event back.", fa: "خودمانی: ببخشید، رویداد را عقب انداخته‌اند." },
    ],
    practice: [
      { prompt: "معادل رسمی‌تر «find out» را بنویس.", answer: "discover", hint: "یک فعل" },
      { prompt: "معادل خودمانی‌تر «postpone» را بنویس.", answer: "put off", hint: "فعل عبارتی" },
    ],
    quiz: [
      { q: "کدام جمله برای ایمیل رسمی مناسب‌تر است؟", options: ["We're sorry, the event got pushed back.", "We regret to inform you that the event has been postponed.", "Sorry, no event.", "They moved the thing."], answer: 1, explain: "جملهٔ دوم رسمی و کامل است." },
      { q: "«children» در برابر «kids» چه تفاوتی دارند؟", options: ["هیچ تفاوتی", "children رسمی‌تر است", "kids رسمی‌تر است", "children فقط برای حیوانات"], answer: 1, explain: "children رسمی‌تر و kids خودمانی‌تر است." },
    ],
  },
  {
    id: "c2-idioms", level: "C2", titleFa: "اصطلاح و کنایه", titleEn: "Idioms and nuance",
    goal: "معنی کنایی اصطلاح‌ها را بفهمی و طبیعی به کار ببری.",
    points: ["اصطلاح را کلمه‌به‌کلمه ترجمه نکن.", "زمینه و لحن اصطلاح مهم است.", "برای یادگیری، اصطلاح را در یک داستان کوتاه ببین."],
    examples: [
      { en: "She let the cat out of the bag and told everyone about the surprise.", fa: "او راز را لو داد و همه را از سورپرایز باخبر کرد." },
      { en: "The project is on the back burner for now.", fa: "این پروژه فعلاً در اولویت پایین است." },
    ],
    practice: [
      { prompt: "معنی «break the ice» را به فارسی بنویس.", answer: "یخ جمع کردن / شروع کردن گفتگو", hint: "شروع مکالمه" },
      { prompt: "اصطلاح انگلیسی برای «راز را لو دادن» را بنویس.", answer: "let the cat out of the bag", hint: "cat" },
    ],
    quiz: [
      { q: "«on the back burner» یعنی چه؟", options: ["روی شعلهٔ گاز", "اولویت پایین", "خیلی فوری", "پایان کار"], answer: 1, explain: "یعنی فعلاً اولویت پایین است." },
      { q: "«break the ice» در چه موقعیتی به کار می‌رود؟", options: ["شکستن یخ واقعی", "شروع گفتگو در جمع", "پایان دادن به مهمانی", "پختن غذا"], answer: 1, explain: "یعنی شکستن سکوت و شروع مکالمه." },
    ],
  },
  {
    id: "c2-style", level: "C2", titleFa: "سبک و بلاغت", titleEn: "Style and rhetoric",
    goal: "در نوشتار و سخن، با ساختارهای تأکیدی و متوازن تأثیر بیشتری بگذاری.",
    points: ["تأکید با وارونگی: Never have I seen such a result.", "توازن: easy to learn, hard to forget.", "استعاره و تمثیل را کوتاه و به‌جا به کار ببر."],
    examples: [
      { en: "Not only did she finish first, but she also helped the others.", fa: "نه تنها اول شد، بلکه به دیگران هم کمک کرد." },
      { en: "The book is easy to start and hard to put down.", fa: "شروع این کتاب راحت است و زمین گذاشتنش سخت." },
    ],
    practice: [
      { prompt: "وارونگی را کامل کن: Never ___ I heard such a story.", answer: "have", hint: "فعل کمکی حال کامل" },
      { prompt: "به انگلیسی بنویس: «نه تنها خسته بود، بلکه گرسنه هم بود.»", answer: "Not only was he tired, but he was also hungry.", hint: "Not only ... but also ..." },
    ],
    quiz: [
      { q: "کدام جمله وارونگی درست دارد؟", options: ["Never I have seen so many people.", "Never have I seen so many people.", "Never seen I have so many people.", "I never have seen so many people."], answer: 1, explain: "بعد از Never فعل کمکی پیش از فاعل می‌آید." },
      { q: "«Not only ... but also» چه کاربردی دارد؟", options: ["مخالفت", "تأکید و افزودن", "پرسیدن", "منفی کردن"], answer: 1, explain: "برای تأکید و افزودن نکتهٔ دوم است." },
    ],
  },
  {
    id: "a1-family", level: "A1", titleFa: "خانواده و مالکیت", titleEn: "Family and possession",
    goal: "اعضای خانواده‌ات را معرفی کنی و بگویی چه چیزی مال توست.",
    points: ["مالکیت با my/your/his/her/our/their.", "داشتن با have/has: I have a sister.", "پرسش: Do you have ...? / How many ...?"] ,
    examples: [
      { en: "I have two brothers and one sister. This is my mother.", fa: "دو برادر و یک خواهر دارم. این مادرم است." },
      { en: "Does she have a car? — Yes, she does.", fa: "او ماشین دارد؟ — بله، دارد." },
    ],
    practice: [
      { prompt: "کامل کن: My sister ___ (have) a new phone.", answer: "has", hint: "سوم‌شخص مفرد" },
      { prompt: "به انگلیسی بنویس: «این کتاب مال من است.»", answer: "This is my book.", hint: "my book" },
    ],
    quiz: [
      { q: "کدام جمله درست است؟", options: ["She have a brother.", "She has a brother.", "She haves a brother.", "She is a brother."], answer: 1, explain: "با she از has استفاده می‌کنیم." },
      { q: "پاسخ «Do you have a bike?» کدام است؟", options: ["Yes, I do.", "Yes, I am.", "Yes, I have.", "Yes, I does."], answer: 0, explain: "پاسخ کوتاه با do می‌آید." },
    ],
  },
  {
    id: "a2-directions", level: "A2", titleFa: "مسیر و جهت", titleEn: "Directions",
    goal: "مسیر بپرسی و مسیر بدهی، و در شهر گم نشوی.",
    points: ["پرسش مسیر: How do I get to ...? / Where is ...?", "دستور مسیر با امر: Go straight, turn left, take the second right.", "موقعیت: next to, across from, behind, in front of."],
    examples: [
      { en: "How do I get to the station? — Go straight and turn left at the bank.", fa: "چطور به ایستگاه بروم؟ — مستقیم برو و سر بانک به چپ بپیچ." },
      { en: "The pharmacy is next to the bakery.", fa: "داروخانه کنار نانوایی است." },
    ],
    practice: [
      { prompt: "به انگلیسی بنویس: «مستقیم برو.»", answer: "Go straight.", hint: "امر ساده" },
      { prompt: "جای خالی را پر کن: The bank is ___ to the park.", answer: "next", hint: "next to = کنار" },
    ],
    quiz: [
      { q: "«turn right» یعنی چه؟", options: ["به راست بپیچ", "مستقیم برو", "به چپ بپیچ", "بایست"], answer: 0, explain: "right یعنی راست." },
      { q: "کدام پرسش برای مسیر درست است؟", options: ["How do I get to the zoo?", "How much is the zoo?", "Who is the zoo?", "When the zoo?"], answer: 0, explain: "How do I get to ... یعنی چطور به ... بروم." },
    ],
  },
  {
    id: "b1-health", level: "B1", titleFa: "سلامت و پزشک", titleEn: "Health and the doctor",
    goal: "دربارهٔ بیماری و درد حرف بزنی و به پزشک توضیح بدهی.",
    points: ["درد: I have a headache / a sore throat.", "مدت: for two days / since Monday.", "توصیه: You should rest. / You had better see a doctor."],
    examples: [
      { en: "I have had a sore throat since Tuesday.", fa: "از سه‌شنبه گلودرد دارم." },
      { en: "You should drink more water and rest.", fa: "بهتر است آب بیشتر بنوشی و استراحت کنی." },
    ],
    practice: [
      { prompt: "کامل کن: You ___ (should) see a doctor.", answer: "should", hint: "فعل کمکی توصیه" },
      { prompt: "به انگلیسی بنویس: «سردرد دارم.»", answer: "I have a headache.", hint: "a headache" },
    ],
    quiz: [
      { q: "«I have a fever» یعنی چه؟", options: ["تب دارم", "سرم درد می‌کند", "خسته‌ام", "گرسنه‌ام"], answer: 0, explain: "fever یعنی تب." },
      { q: "کدام جمله توصیه است؟", options: ["I had a cold last week.", "You should rest for two days.", "He is ill.", "She has a cough."], answer: 1, explain: "should برای توصیه است." },
    ],
  },
  {
    id: "b2-reported", level: "B2", titleFa: "نقل قول", titleEn: "Reported speech",
    goal: "حرف دیگران را درست و بدون تغییر معنا نقل کنی.",
    points: ["زمان یک قدم به گذشته می‌رود: am → was, will → would, have → had.", "ضمیرها را با گوینده هماهنگ کن.", "سؤال با if/whether یا کلمهٔ پرسش نقل می‌شود و ترتیب جمله عادی می‌شود."],
    examples: [
      { en: "She said that she was tired.", fa: "او گفت که خسته است." },
      { en: "He asked me where I lived.", fa: "او از من پرسید کجا زندگی می‌کنم." },
    ],
    practice: [
      { prompt: "نقل قول کن: He said, \"I will come.\" → He said he ___ come.", answer: "would", hint: "will → ?" },
      { prompt: "نقل قول کن: She asked, \"Are you ready?\" → She asked ___ I was ready.", answer: "if", hint: "برای سؤال بله/خیر" },
    ],
    quiz: [
      { q: "کدام نقل قول درست است؟", options: ["He said he is happy.", "He said he was happy.", "He said he are happy.", "He said he be happy."], answer: 1, explain: "زمان به گذشته می‌رود: is → was." },
      { q: "«He asked me where I lived.» چه نوع جمله‌ای است؟", options: ["امر", "نقل قول سؤال", "شرط", "مجهول"], answer: 1, explain: "سؤال به شکل جملهٔ عادی نقل شده است." },
    ],
  },
  {
    id: "c1-collocations", level: "C1", titleFa: "ترکیب‌های طبیعی", titleEn: "Natural collocations",
    goal: "واژه‌ها را جفت‌شده و طبیعی به کار ببری، نه ترجمهٔ کلمه‌به‌کلمه.",
    points: ["make a decision (نه do a decision).", "take responsibility / take a risk.", "heavy rain (نه strong rain)."],
    examples: [
      { en: "We need to make a decision before Friday.", fa: "باید تا جمعه تصمیمی بگیریم." },
      { en: "She took full responsibility for the mistake.", fa: "او مسئولیت کامل اشتباه را پذیرفت." },
    ],
    practice: [
      { prompt: "فعل درست را بگذار: ___ a decision", answer: "make", hint: "نه do" },
      { prompt: "فعل درست را بگذار: ___ responsibility", answer: "take", hint: "پذیرفتن" },
    ],
    quiz: [
      { q: "کدام ترکیب درست است؟", options: ["do a decision", "make a decision", "take a decision", "give a decision"], answer: 1, explain: "make a decision ترکیب طبیعی است." },
      { q: "کدام ترکیب با «rain» طبیعی است؟", options: ["strong rain", "heavy rain", "big rain", "hard rain"], answer: 1, explain: "heavy rain یعنی باران شدید." },
    ],
  },
  {
    id: "c2-connotation", level: "C2", titleFa: "بار معنایی واژه", titleEn: "Connotation",
    goal: "واژه‌هایی را انتخاب کنی که بار مثبت یا منفی درستی دارند.",
    points: ["thin (مثبت/خنثی) در برابر skinny (منفی).", "confident (مثبت) در برابر arrogant (منفی).", "واژهٔ خنثی را در متن رسمی ترجیح بده."],
    examples: [
      { en: "He is confident, not arrogant.", fa: "او با اعتماد به نفس است، نه متکبر." },
      { en: "The room was small but cozy.", fa: "اتاق کوچک بود، اما دنج." },
    ],
    practice: [
      { prompt: "واژهٔ با بار منفی را انتخاب کن: thin / skinny", answer: "skinny", hint: "یکی توهین‌آمیز است" },
      { prompt: "واژهٔ با بار مثبت را انتخاب کن: stubborn / determined", answer: "determined", hint: "پشتکار" },
    ],
    quiz: [
      { q: "کدام واژه بار منفی دارد؟", options: ["slim", "slender", "skinny", "lean"], answer: 2, explain: "skinny بار منفی دارد." },
      { q: "«cozy» چه حسی می‌دهد؟", options: ["منفی و سرد", "مثبت و گرم", "خنثی", "رسمی"], answer: 1, explain: "cozy یعنی دنج و گرم." },
    ],
  },
  {
    id: "a1-colors-objects", level: "A1", titleFa: "رنگ‌ها و چیزهای اطراف", titleEn: "Colors and everyday objects",
    goal: "رنگ و چیزهای کلاس و خانه را با صفت و a/an توصیف کنی.",
    points: ["صفت پیش از اسم می‌آید: a red pen.", "a پیش از صامت، an پیش از حرف صدادار: an apple.", "پرسش: What color is it? / What is this?"],
    examples: [
      { en: "This is a blue bag and an orange pencil.", fa: "این یک کیسهٔ آبی و یک مدادِ نارنجی است." },
      { en: "What color is your car? — It is white.", fa: "رنگ ماشینت چیست؟ — سفید است." },
    ],
    practice: [
      { prompt: "a یا an؟ ___ book", answer: "a", hint: "صامت" },
      { prompt: "به انگلیسی بنویس: «یک سیب قرمز»", answer: "a red apple", hint: "صفت + اسم" },
    ],
    quiz: [
      { q: "کدام جمله درست است؟", options: ["an red pen", "a red pen", "red a pen", "pen red a"], answer: 1, explain: "صفت پیش از اسم می‌آید و a پیش از صامت." },
      { q: "کدام درست است؟", options: ["a apple", "an apple", "an car", "a hour"], answer: 1, explain: "apple با حرف صدادار شروع می‌شود: an apple." },
    ],
  },
  {
    id: "a2-weather", level: "A2", titleFa: "هوا و فصل", titleEn: "Weather and seasons",
    goal: "دربارهٔ هوا بپرسی و برنامه‌ات را با آن تطبیق بدهی.",
    points: ["فعل هوا: It is sunny / rainy / cold. / It is raining.", "پرسش: What is the weather like?", "وقتی: when it rains... / if it is cold..."],
    examples: [
      { en: "What is the weather like today? — It is windy and cold.", fa: "هوا امروز چطور است؟ — باد است و سرد." },
      { en: "When it rains, we stay at home.", fa: "وقتی باران می‌آید، خانه می‌مانیم." },
    ],
    practice: [
      { prompt: "به انگلیسی بنویس: «هوا آفتابی است.»", answer: "It is sunny.", hint: "It is + sunny" },
      { prompt: "جای خالی را پر کن: When it ___ (rain), the streets get wet.", answer: "rains", hint: "سوم‌شخص مفرد" },
    ],
    quiz: [
      { q: "«It is foggy» یعنی چه؟", options: ["مه‌آلود است", "آفتابی است", "برفی است", "باد است"], answer: 0, explain: "fog یعنی مه." },
      { q: "کدام پرسش دربارهٔ هوا درست است؟", options: ["How is weather like?", "What is the weather like?", "What weather it is?", "How weather is?"], answer: 1, explain: "الگوی ثابت: What is the weather like?" },
    ],
  },
  {
    id: "b1-travel", level: "B1", titleFa: "سفر و رزرو", titleEn: "Travel and booking",
    goal: "بلیت و هتل رزرو کنی و دربارهٔ سفرت حرف بزنی.",
    points: ["رزرو: I would like to book a room for two nights.", "مقصد: I am going to Shiraz on Friday.", "تفاوت trip (کوتاه) و journey (مسیر)."],
    examples: [
      { en: "I would like to book a double room for three nights.", fa: "می‌خواهم یک اتاق دو تخته برای سه شب رزرو کنم." },
      { en: "Our flight was delayed, so we missed the last train.", fa: "پرواز ما تأخیر داشت، پس قطار آخر را از دست دادیم." },
    ],
    practice: [
      { prompt: "کامل کن: I would like to ___ a table for two.", answer: "book", hint: "رزرو کردن" },
      { prompt: "به انگلیسی بنویس: «دو شب می‌مانم.»", answer: "I am staying for two nights.", hint: "for + مدت" },
    ],
    quiz: [
      { q: "«The flight was delayed» یعنی چه؟", options: ["پرواز لغو شد", "پرواز تأخیر داشت", "پرواز ارزان شد", "پرواز زود رسید"], answer: 1, explain: "delay یعنی تأخیر." },
      { q: "کدام جمله برای رزرو مؤدبانه‌تر است؟", options: ["Give me a room.", "I would like to book a room.", "I want room now.", "Room!"], answer: 1, explain: "I would like to ... مؤدبانه است." },
    ],
  },
  {
    id: "b2-argument", level: "B2", titleFa: "مقالهٔ استدلالی", titleEn: "Argument essay",
    goal: "یک نظر را با دلیل و مثال در چند پاراگراف بنویسی.",
    points: ["ساختار: مقدمه و نظر، دو پاراگراف دلیل، نتیجه‌گیری.", "هر پاراگراف یک ایدهٔ اصلی داشته باشد.", "از مثال و آمار ساختگی و گمراه‌کننده استفاده نکن؛ مثال واقعی و ساده بیاور."],
    examples: [
      { en: "Firstly, public transport reduces traffic. For example, more buses mean fewer cars.", fa: "اول، حمل‌ونقل عمومی ترافیک را کم می‌کند. مثلاً اتوبوس بیشتر یعنی ماشین کمتر." },
      { en: "In conclusion, the benefits outweigh the costs.", fa: "در نتیجه، سودها بیشتر از هزینه‌هاست." },
    ],
    practice: [
      { prompt: "عبارت نتیجه‌گیری را کامل کن: In ___, the plan is useful.", answer: "conclusion", hint: "در نتیجه" },
      { prompt: "عبارت شروع دلیل اول را بنویس.", answer: "Firstly", hint: "اول" },
    ],
    quiz: [
      { q: "کدام بخش در مقالهٔ استدلالی لازم است؟", options: ["فقط نظر بدون دلیل", "نظر + دلیل + مثال", "فقط مثال", "فقط نتیجه‌گیری"], answer: 1, explain: "نظر بدون دلیل کافی نیست." },
      { q: "«outweigh» چه معنایی دارد؟", options: ["کمتر بودن", "بیشتر بودن از نظر اهمیت", "تساوی", "حذف شدن"], answer: 1, explain: "outweigh یعنی سنگین‌تر/مهم‌تر بودن." },
    ],
  },
  {
    id: "c1-argument", level: "C1", titleFa: "نقد و بحث", titleEn: "Critique and debate",
    goal: "نظر مخالف را خلاصه کنی، نقد کنی و پاسخ قوی بدهی.",
    points: ["اول نظر مخالف را منصفانه خلاصه کن: Critics argue that ...", "نقد با دلیل: This argument overlooks ...", "پاسخ متعادل: While X is true, Y remains ..."],
    examples: [
      { en: "Critics argue that remote work reduces teamwork; however, this overlooks the value of focused time.", fa: "منتقدان می‌گویند دورکاری کار تیمی را کم می‌کند؛ اما این نکته ارزش تمرکز را نادیده می‌گیرد." },
      { en: "While the cost is high, the long-term savings remain significant.", fa: "با اینکه هزینه زیاد است، صرفه‌جویی بلندمدت همچنان چشمگیر است." },
    ],
    practice: [
      { prompt: "کامل کن: Critics ___ that the plan is too costly.", answer: "argue", hint: "استدلال کردن" },
      { prompt: "کامل کن: This argument ___ (overlook) the real cause.", answer: "overlooks", hint: "سوم‌شخص مفرد" },
    ],
    quiz: [
      { q: "«This argument overlooks ...» یعنی چه؟", options: ["این استدلال ... را نادیده می‌گیرد", "این استدلال ... را ثابت می‌کند", "این استدلال ... را رد می‌کند", "این استدلال ... را تکرار می‌کند"], answer: 0, explain: "overlook یعنی نادیده گرفتن." },
      { q: "کدام جمله نظر مخالف را منصفانه بیان می‌کند؟", options: ["They are totally wrong.", "Critics argue that the policy is too expensive.", "Nobody says anything.", "I do not care."], answer: 1, explain: "اول نظر مخالف را بی‌طرفانه خلاصه کن." },
    ],
  },
  {
    id: "c2-humor", level: "C2", titleFa: "شوخی و کنایه", titleEn: "Humor and irony",
    goal: "لحن شوخ و کنایی را در متن و گفتار تشخیص بدهی و به کار ببری.",
    points: ["کنایه: گفتن برعکس برای تأکید (Great, another meeting!).", "شوخی با خود (self-deprecating) امن‌تر است.", "لحن شوخ با زمینه و مکث ساخته می‌شود، نه فقط با کلمه."],
    examples: [
      { en: "Oh great, another meeting that could have been an email.", fa: "عالی شد، یک جلسهٔ دیگر که می‌توانست یک ایمیل باشد! (کنایه)" },
      { en: "I am not saying I am slow; I just like to think in extra detail.", fa: "نمی‌گویم کندم؛ فقط جزئیات بیشتری را دوست دارم (شوخی با خود)." },
    ],
    practice: [
      { prompt: "کلمه‌ای که کنایه را می‌سازد در جملهٔ «Great, another deadline!» کدام است؟", answer: "great", hint: "معنای مثبت، لحن منفی" },
      { prompt: "به انگلیسی بنویس: «چه غافلگیری خوبی! (کنایه)»", answer: "What a nice surprise!", hint: "What a nice ..." },
    ],
    quiz: [
      { q: "«Great, another deadline!» در واقع چه حسی را نشان می‌دهد؟", options: ["خوشحالی", "ناراحتی و نارضایتی", "ترس", "غرور"], answer: 1, explain: "این جمله کنایه است و نارضایتی را نشان می‌دهد." },
      { q: "کدام شوخی امن‌تر است؟", options: ["توهین به یک قوم", "شوخی با خودت", "مسخره کردن ظاهر دیگران", "تمسخر لهجهٔ کسی"], answer: 1, explain: "شوخی با خودت کسی را نمی‌رنجاند." },
    ],
  },
];

export const HERO_TOTAL_LESSONS = HERO_LESSONS.length;
export const HERO_TOTAL_MINUTES = HERO_LESSONS.length * 15;
