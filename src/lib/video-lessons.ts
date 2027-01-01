import { KIDS_ALPHABET, KIDS_COLORS, KIDS_NUMBERS, KIDS_FAMILY } from "./kids";

/**
 * ویدیوهای آموزشی متحرک — هر قسمت یک خط زمانی از گام‌هاست که با انیمیشن،
 * زیرنویس دوزبانه و گویندگی (TTS) پخش می‌شود. کاملاً آفلاین و بدون فایل ویدیویی.
 */
export type VideoStep = {
  /** جمله‌ای که گوینده می‌گوید */
  say: string;
  /** زیرنویس فارسی */
  fa: string;
  emoji: string;
  /** نمایش بزرگ (حرف/عدد) — اختیاری */
  big?: string;
  /** رنگ پس‌زمینهٔ صحنه — اختیاری */
  color?: string;
};

export type VideoLesson = {
  id: string;
  titleFa: string;
  emoji: string;
  descFa: string;
  level: string;
  steps: VideoStep[];
};

const S = (say: string, fa: string, emoji: string, big?: string, color?: string): VideoStep =>
  ({ say, fa, emoji, big, color });

export const VIDEO_LESSONS: VideoLesson[] = [
  {
    id: "alphabet", titleFa: "الفبای انگلیسی A تا Z", emoji: "🔤", level: "Pre-A1",
    descFa: "۲۶ حرف با واژه و تصویر — مثل آهنگ الفبای کتاب استارتر",
    steps: KIDS_ALPHABET.map((k) => S(k.exEn, `${k.letter} برای ${k.fa} است`, k.emoji, k.letter)),
  },
  {
    id: "colors", titleFa: "رنگ‌ها", emoji: "🌈", level: "Pre-A1",
    descFa: "۱۱ رنگ با جملهٔ نمونه — صحنه با هر رنگ عوض می‌شود",
    steps: KIDS_COLORS.map((c) => S(`${c.en}. ${c.exEn}`, `${c.fa} — ${c.exFa}`, "🎨", c.en, c.hex)),
  },
  {
    id: "numbers", titleFa: "اعداد ۱ تا ۱۰", emoji: "🔢", level: "Pre-A1",
    descFa: "شمارش با تصویر و جمله — همراه با تلفظ",
    steps: KIDS_NUMBERS.slice(0, 10).map((n) => S(`${n.en}. ${n.exEn}`, `${n.fa} — ${n.exFa}`, "🔢", String(n.n))),
  },
  {
    id: "family", titleFa: "خانوادهٔ من", emoji: "👨‍👩‍👧", level: "A1",
    descFa: "اعضای خانواده با جملهٔ کوتاه — مثل درس My Family کتاب",
    steps: KIDS_FAMILY.map((f) => S(`${f.en}. ${f.exEn}`, `${f.fa} — ${f.exFa}`, f.emoji)),
  },
  {
    id: "greetings", titleFa: "سلام و احوال‌پرسی", emoji: "👋", level: "A1",
    descFa: "اولین مکالمهٔ کامل: سلام، اسم، حال و خداحافظی",
    steps: [
      S("Hello!", "سلام!", "👋"),
      S("Hi! How are you?", "سلام! حالت چطور است؟", "😊"),
      S("I'm fine, thank you.", "خوبم، ممنون.", "👍"),
      S("What's your name?", "اسمت چیست؟", "🏷️"),
      S("My name is Sara.", "اسم من ساراست.", "🙋"),
      S("Nice to meet you!", "از آشناییت خوشحالم!", "🤝"),
      S("How old are you?", "چند سالته؟", "🎂"),
      S("I'm seven years old.", "من هفت سال دارم.", "7️⃣"),
      S("Goodbye! See you tomorrow!", "خداحافظ! فردا می‌بینمت!", "👋"),
    ],
  },
  {
    id: "animals", titleFa: "حیوانات", emoji: "🦁", level: "A1",
    descFa: "۱۰ حیوان با جملهٔ ساده — مثل درس Animals کتاب",
    steps: [
      S("A lion is big.", "شیر بزرگ است.", "🦁"),
      S("A monkey can climb.", "میمون می‌تواند بالا برود.", "🐵"),
      S("An elephant has a long nose.", "فیل بینی بلند دارد.", "🐘"),
      S("A bird can fly.", "پرنده می‌تواند پرواز کند.", "🐦"),
      S("A fish can swim.", "ماهی می‌تواند شنا کند.", "🐟"),
      S("A snake is long.", "مار بلند است.", "🐍"),
      S("A tiger has stripes.", "ببر راه‌راه است.", "🐯"),
      S("A frog can jump.", "قورباغه می‌تواند بپرد.", "🐸"),
      S("A zebra is black and white.", "گورخر سیاه و سفید است.", "🦓"),
      S("I like animals!", "حیوانات را دوست دارم!", "❤️"),
    ],
  },
  {
    id: "body", titleFa: "اعضای بدن", emoji: "🧍", level: "A1",
    descFa: "سر تا پا — با فرمان‌های حرکتی مثل کلاس کتاب",
    steps: [
      S("This is my head.", "این سر من است.", "🗣️"),
      S("These are my eyes.", "این‌ها چشم‌های من هستند.", "👀"),
      S("This is my nose.", "این بینی من است.", "👃"),
      S("This is my mouth.", "این دهان من است.", "👄"),
      S("These are my ears.", "این‌ها گوش‌های من هستند.", "👂"),
      S("These are my hands.", "این‌ها دست‌های من هستند.", "🖐️"),
      S("These are my legs.", "این‌ها پاهای من هستند.", "🦵"),
      S("Touch your head!", "سرت را لمس کن!", "🙆"),
      S("Clap your hands!", "دست بزن!", "👏"),
      S("Stamp your feet!", "پاهایت را بکوب!", "🦶"),
    ],
  },
  {
    id: "fruit", titleFa: "میوه‌های خوشمزه", emoji: "🍓", level: "A1",
    descFa: "میوه‌ها با جملهٔ دوست داشتن — مثل درس Yummy Fruit",
    steps: [
      S("An apple is red.", "سیب قرمز است.", "🍎"),
      S("A banana is yellow.", "موز زرد است.", "🍌"),
      S("Grapes are purple.", "انگور بنفش است.", "🍇"),
      S("An orange is orange!", "پرتقال نارنجی است!", "🍊"),
      S("A melon is big.", "خربزه بزرگ است.", "🍈"),
      S("A pear is sweet.", "گلابی شیرین است.", "🍐"),
      S("A peach is soft.", "هلو نرم است.", "🍑"),
      S("I like strawberries.", "توت‌فرنگی دوست دارم.", "🍓"),
      S("Fruit is yummy!", "میوه خوشمزه است!", "😋"),
    ],
  },
  {
    id: "numbers20", titleFa: "اعداد ۱۱ تا ۲۰", emoji: "🔟", level: "A1",
    descFa: "ادامهٔ شمارش تا ۲۰ با جمله — پایهٔ شمارش و سن",
    steps: [
      S("Eleven.", "یازده.", "1️⃣1️⃣", "11"), S("Twelve.", "دوازده.", "1️⃣2️⃣", "12"),
      S("Thirteen.", "سیزده.", "1️⃣3️⃣", "13"), S("Fourteen.", "چهارده.", "1️⃣4️⃣", "14"),
      S("Fifteen.", "پانزده.", "1️⃣5️⃣", "15"), S("Sixteen.", "شانزده.", "1️⃣6️⃣", "16"),
      S("Seventeen.", "هفده.", "1️⃣7️⃣", "17"), S("Eighteen.", "هجده.", "1️⃣8️⃣", "18"),
      S("Nineteen.", "نوزده.", "1️⃣9️⃣", "19"), S("Twenty.", "بیست.", "2️⃣0️⃣", "20"),
      S("I am twenty years old.", "من بیست سال دارم.", "🎂"),
    ],
  },
  {
    id: "shapes", titleFa: "اشکال", emoji: "🔷", level: "Pre-A1",
    descFa: "۸ شکل با جملهٔ ساده — مثل درس Shapes کتاب",
    steps: [
      S("This is a circle.", "این یک دایره است.", "⭕"), S("This is a square.", "این یک مربع است.", "⬛"),
      S("This is a triangle.", "این یک مثلث است.", "🔺"), S("This is a star.", "این یک ستاره است.", "⭐"),
      S("This is a heart.", "این یک قلب است.", "❤️"), S("This is a rectangle.", "این یک مستطیل است.", "oblong"),
      S("This is an oval.", "این یک بیضی است.", "🥚"), S("Shapes are everywhere!", "اشکال همه‌جا هستند!", "🔍"),
    ],
  },
  {
    id: "days", titleFa: "روزهای هفته", emoji: "📅", level: "A1",
    descFa: "۷ روز هفته با جملهٔ نمونه",
    steps: [
      S("Sunday", "یکشنبه", "1️⃣"), S("Monday", "دوشنبه", "2️⃣"), S("Tuesday", "سه‌شنبه", "3️⃣"),
      S("Wednesday", "چهارشنبه", "4️⃣"), S("Thursday", "پنجشنبه", "5️⃣"), S("Friday", "جمعه", "6️⃣"),
      S("Saturday", "شنبه", "7️⃣"), S("Today is Monday.", "امروز دوشنبه است.", "📅"),
      S("See you on Friday!", "جمعه می‌بینمت!", "👋"),
    ],
  },
  {
    id: "months", titleFa: "ماه‌های سال", emoji: "🗓️", level: "A1",
    descFa: "۱۲ ماه سال با تلفظ و جمله",
    steps: [
      S("January", "ژانویه", "❄️"), S("February", "فوریه", "❄️"), S("March", "مارس", "🌸"),
      S("April", "آوریل", "🌸"), S("May", "مه", "☀️"), S("June", "ژوئن", "☀️"),
      S("July", "ژوئیه", "🌞"), S("August", "اوت", "🌞"), S("September", "سپتامبر", "🍂"),
      S("October", "اکتبر", "🍂"), S("November", "نوامبر", "🍂"), S("December", "دسامبر", "❄️"),
      S("My birthday is in May.", "تولدم در مه است.", "🎂"),
    ],
  },
  {
    id: "school", titleFa: "در مدرسه", emoji: "🏫", level: "A1",
    descFa: "واژه‌ها و جمله‌های مدرسه — مثل درس At School کتاب",
    steps: [
      S("This is a classroom.", "این یک کلاس درس است.", "🏫"), S("I have a book.", "من یک کتاب دارم.", "📘"),
      S("I have a pencil.", "من یک مداد دارم.", "✏️"), S("I have a bag.", "من یک کیف دارم.", "🎒"),
      S("Open your book, please.", "لطفاً کتابت را باز کن.", "📖"), S("Close your book.", "کتابت را ببند.", "📕"),
      S("Stand up.", "بلند شو.", "🧍"), S("Sit down.", "بنشین.", "🪑"), S("Listen to the teacher.", "به معلم گوش بده.", "👂"),
      S("I like school!", "مدرسه را دوست دارم!", "❤️"),
    ],
  },
  {
    id: "food", titleFa: "غذاها", emoji: "🍽️", level: "A1",
    descFa: "غذاها و جملهٔ دوست داشتن/نداشتن",
    steps: [
      S("I like rice.", "برنج دوست دارم.", "🍚"), S("I don't like fish.", "ماهی دوست ندارم.", "🐟"),
      S("This is bread.", "این نان است.", "🍞"), S("This is cheese.", "این پنیر است.", "🧀"),
      S("I drink milk.", "شیر می‌نوشم.", "🥛"), S("I eat an egg.", "تخم‌مرغ می‌خورم.", "🥚"),
      S("I drink water.", "آب می‌نوشم.", "💧"), S("I like pizza!", "پیتزا دوست دارم!", "🍕"),
      S("Yummy food!", "غذای خوشمزه!", "😋"),
    ],
  },
  {
    id: "home", titleFa: "در خانه", emoji: "🏠", level: "A1",
    descFa: "اتاق‌ها و وسایل خانه",
    steps: [
      S("This is the kitchen.", "این آشپزخانه است.", "🍳"), S("This is the bedroom.", "این اتاق خواب است.", "🛏️"),
      S("This is the living room.", "این پذیرایی است.", "🛋️"), S("This is the bathroom.", "این حمام است.", "🛁"),
      S("I sleep in my bed.", "در تخت خودم می‌خوابم.", "🛌"), S("I watch TV.", "تلویزیون می‌بینم.", "📺"),
      S("I play in the garden.", "در باغ بازی می‌کنم.", "🌳"), S("I love my home!", "خانه‌ام را دوست دارم!", "❤️"),
    ],
  },
  {
    id: "weather", titleFa: "هوا", emoji: "☀️", level: "A1",
    descFa: "صفت‌های هوا با جملهٔ نمونه",
    steps: [
      S("It is sunny.", "آفتابی است.", "☀️"), S("It is rainy.", "بارانی است.", "🌧️"),
      S("It is cloudy.", "ابری است.", "☁️"), S("It is windy.", "بادی است.", "🌬️"),
      S("It is snowy.", "برفی است.", "🌨️"), S("It is hot.", "گرم است.", "🔥"),
      S("It is cold.", "سرد است.", "🥶"), S("What's the weather today?", "امروز هوا چطور است؟", "❓"),
      S("It is a nice day!", "روز خوبی است!", "😊"),
    ],
  },
  {
    id: "commands", titleFa: "فرمان‌ها (Imperatives)", emoji: "📢", level: "A1",
    descFa: "فرمان‌های پرکاربرد کلاس و خانه",
    steps: [
      S("Come here!", "بیا اینجا!", "👉"), S("Go away!", "برو کنار!", "🚶"),
      S("Sit down.", "بنشین.", "🪑"), S("Stand up.", "بلند شو.", "🧍"),
      S("Look at me.", "به من نگاه کن.", "👀"), S("Listen.", "گوش بده.", "👂"),
      S("Open the door.", "در را باز کن.", "🚪"), S("Close the window.", "پنجره را ببند.", "🪟"),
      S("Be quiet.", "ساکت باش.", "🤫"), S("Help me, please.", "لطفاً کمکم کن.", "🤝"),
    ],
  },
  {
    id: "questions", titleFa: "پرسش‌های پرکاربرد", emoji: "❓", level: "A1",
    descFa: "پرسش‌های روزمره با جملهٔ پاسخ",
    steps: [
      S("What is your name?", "اسم شما چیست؟", "🏷️"), S("How old are you?", "چند سالت است؟", "🎂"),
      S("Where do you live?", "کجا زندگی می‌کنی؟", "🏠"), S("What time is it?", "ساعت چند است؟", "⏰"),
      S("How are you?", "حالت چطور است؟", "😊"), S("Do you like English?", "انگلیسی دوست داری؟", "❤️"),
      S("Can you help me?", "می‌توانی کمکم کنی؟", "🤝"), S("Where is the toilet?", "دستشویی کجاست؟", "🚻"),
      S("How much is this?", "این چند است؟", "💰"), S("What does this mean?", "این یعنی چه؟", "🤔"),
    ],
  },
  {
    id: "travel", titleFa: "سفر", emoji: "✈️", level: "A2",
    descFa: "واژه‌ها و جمله‌های سفر",
    steps: [
      S("I need a passport.", "به گذرنامه نیاز دارم.", "🛂"), S("Where is the airport?", "فرودگاه کجاست؟", "✈️"),
      S("I have a ticket.", "یک بلیت دارم.", "🎫"), S("One ticket, please.", "یک بلیت لطفاً.", "🙏"),
      S("Where is my gate?", "گیت من کجاست؟", "🚪"), S("I want to check in.", "می‌خواهم چک‌این کنم.", "🧳"),
      S("How long is the flight?", "پرواز چقدر طول می‌کشد؟", "⏱️"), S("I need a taxi.", "به تاکسی نیاز دارم.", "🚕"),
      S("Have a nice trip!", "سفر خوبی داشته باش!", "🌍"),
    ],
  },
  {
    id: "jobs", titleFa: "شغل‌ها", emoji: "👨‍⚕️", level: "A1",
    descFa: "شغل‌های پرکاربرد با جملهٔ نمونه",
    steps: [
      S("I am a teacher.", "من معلم هستم.", "👩‍🏫"), S("I am a doctor.", "من پزشک هستم.", "👨‍⚕️"),
      S("I am a nurse.", "من پرستار هستم.", "👩‍⚕️"), S("I am an engineer.", "من مهندس هستم.", "👨‍💻"),
      S("I am a driver.", "من راننده هستم.", "🚗"), S("I am a cook.", "من آشپز هستم.", "👨‍🍳"),
      S("I am a student.", "من دانش‌آموز هستم.", "🎓"), S("What do you do?", "چه کار می‌کنی؟", "❓"),
      S("I work in a hospital.", "در بیمارستان کار می‌کنم.", "🏥"),
    ],
  },
  {
    id: "feelings", titleFa: "احساسات", emoji: "😊", level: "A1",
    descFa: "احساسات پرکاربرد با جملهٔ نمونه",
    steps: [
      S("I am happy.", "خوشحالم.", "😊"), S("I am sad.", "ناراحتم.", "😢"),
      S("I am angry.", "عصبانی‌ام.", "😠"), S("I am tired.", "خسته‌ام.", "😴"),
      S("I am hungry.", "گرسنه‌ام.", "🍽️"), S("I am thirsty.", "تشنه‌ام.", "💧"),
      S("I am scared.", "ترسیده‌ام.", "😨"), S("I am excited.", "هیجان‌زده‌ام.", "🤩"),
      S("How do you feel?", "چه حسی داری؟", "❓"), S("I feel great!", "احساس عالی دارم!", "🌟"),
    ],
  },
  {
    id: "sports", titleFa: "ورزش‌ها", emoji: "⚽", level: "A1",
    descFa: "ورزش‌های پرکاربرد با جملهٔ نمونه",
    steps: [
      S("I play football.", "فوتبال بازی می‌کنم.", "⚽"), S("I play basketball.", "بسکتبال بازی می‌کنم.", "🏀"),
      S("I swim.", "شنا می‌کنم.", "🏊"), S("I run.", "می‌دوم.", "🏃"),
      S("I ride a bike.", "دوچرخه سواری می‌کنم.", "🚴"), S("I play tennis.", "تنیس بازی می‌کنم.", "🎾"),
      S("Do you like sports?", "ورزش دوست داری؟", "❓"), S("I love sports!", "ورزش را دوست دارم!", "❤️"),
    ],
  },
  {
    id: "pronouns", titleFa: "ضمایر", emoji: "🙋", level: "A1",
    descFa: "ضمایر شخصی و ملکی با جملهٔ نمونه",
    steps: [
      S("I am happy.", "من خوشحالم.", "🙋"), S("You are kind.", "تو مهربانی.", "👉"),
      S("He is a doctor.", "او (مرد) پزشک است.", "👨‍⚕️"), S("She is a teacher.", "او (زن) معلم است.", "👩‍🏫"),
      S("It is a cat.", "آن (چیز) گربه است.", "🐱"), S("We are friends.", "ما دوست هستیم.", "🤝"),
      S("They are students.", "آن‌ها دانش‌آموز هستند.", "🎓"), S("This is my book.", "این کتاب من است.", "📘"),
      S("That is your pen.", "آن مداد توست.", "✏️"), S("Pronouns make sentences short!", "ضمایر جمله را کوتاه می‌کنند!", "✨"),
    ],
  },
  {
    id: "prepositions", titleFa: "حرف اضافهٔ مکان", emoji: "📍", level: "A1",
    descFa: "in, on, under, next to, between با جملهٔ نمونه",
    steps: [
      S("The book is on the table.", "کتاب روی میز است.", "📘"), S("The cat is under the chair.", "گربه زیر صندلی است.", "🐱"),
      S("The apple is in the box.", "سیب داخل جعبه است.", "🍎"), S("The dog is next to the door.", "سگ کنار در است.", "🐕"),
      S("The ball is between the boxes.", "توپ بین جعبه‌هاست.", "⚽"), S("The bird is above the tree.", "پرنده بالای درخت است.", "🐦"),
      S("The fish is below the bridge.", "ماهی زیر پل است.", "🐟"), S("Where is the key?", "کلید کجاست؟", "🔑"),
      S("Prepositions show place!", "حرف اضافهٔ مکان را نشان می‌دهد!", "📍"),
    ],
  },
  {
    id: "time", titleFa: "ساعت و زمان", emoji: "⏰", level: "A1",
    descFa: "پرسش و پاسخ ساعت با جملهٔ نمونه",
    steps: [
      S("What time is it?", "ساعت چند است؟", "❓"), S("It is one o'clock.", "ساعت یک است.", "1️⃣"),
      S("It is half past two.", "ساعت دو و نیم است.", "2️⃣"), S("It is quarter to three.", "ساعت سه کم ربع است.", "3️⃣"),
      S("It is ten past four.", "ساعت چهار و ده دقیقه است.", "4️⃣"), S("It is noon.", "ظهر است.", "☀️"),
      S("It is midnight.", "نیمه‌شب است.", "🌙"), S("I wake up at seven.", "ساعت هفت بیدار می‌شوم.", "⏰"),
      S("Time is important!", "زمان مهم است!", "⏱️"),
    ],
  },
  {
    id: "family2", titleFa: "خانوادهٔ گسترده", emoji: "👨‍👩‍👧‍👦", level: "A1",
    descFa: "اعضای گستردهٔ خانواده با جملهٔ نمونه",
    steps: [
      S("This is my grandmother.", "این مادربزرگ من است.", "👵"), S("This is my grandfather.", "این پدربزرگ من است.", "👴"),
      S("This is my aunt.", "این عمه/خالهٔ من است.", "👩"), S("This is my uncle.", "این عمو/دایی من است.", "👨"),
      S("This is my cousin.", "این پسرعمو/دخترعموی من است.", "🧒"), S("I have a big family.", "من خانوادهٔ بزرگی دارم.", "👨‍👩‍👧‍👦"),
      S("I love my family.", "خانواده‌ام را دوست دارم.", "❤️"),
    ],
  },
];

export const VIDEO_TOTAL_STEPS = VIDEO_LESSONS.reduce((n, v) => n + v.steps.length, 0);