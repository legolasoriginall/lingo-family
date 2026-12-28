import type { ReadingPassage, ReadingQ } from "./reading-passages";

const R = (
  id: string, level: ReadingPassage["level"], topic: string, title: string, titleFa: string,
  text: string, textFa: string, gloss: [string, string][], questions: ReadingQ[],
): ReadingPassage => ({ id, level, topic, title, titleFa, text, textFa, gloss: gloss.map(([en, fa]) => ({ en, fa })), questions });

/** ۶ متن خواندنی تازه — یکی برای هر سطح (A1 تا C2) — مکمل ۴۲ متن فعلی. */
export const READING_PASSAGES_MORE2: ReadingPassage[] = [
  // ── A1 ────────────────────────────────────────────────────────────────
  R("r-a1-daily-bus", "A1", "حمل‌ونقل", "The Bus Number 5", "اتوبوس شمارهٔ ۵",
    "Every morning I take the bus number 5 to work. The bus stop is near my house. I wait ten minutes and then the bus comes. The driver is friendly. He says good morning to everyone. The ride takes twenty minutes. I read a book on the bus.",
    "هر صبح با اتوبوس شمارهٔ ۵ سر کار می‌روم. ایستگاه اتوبوس نزدیک خانه‌ام است. ده دقیقه صبر می‌کنم و بعد اتوبوس می‌آید. راننده خوش‌برخورد است. به همه صبح بخیر می‌گوید. مسیر بیست دقیقه طول می‌کشد. در اتوبوس کتاب می‌خوانم.",
    [["bus stop", "ایستگاه اتوبوس"], ["driver", "راننده"], ["friendly", "خوش‌برخورد"], ["ride", "مسیر/سواری"]],
    [
      { qEn: "Which bus does the writer take?", qFa: "نویسنده با چه اتوبوسی می‌رود؟", options: ["Number 3", "Number 5", "Number 10", "Number 15"], answer: 1, explainFa: "جملهٔ اول: «I take the bus number 5»." },
      { qEn: "How long does the ride take?", qFa: "مسیر چقدر طول می‌کشد؟", options: ["Ten minutes", "Fifteen minutes", "Twenty minutes", "Thirty minutes"], answer: 2, explainFa: "«The ride takes twenty minutes»." },
      { qEn: "What does the writer do on the bus?", qFa: "نویسنده در اتوبوس چه می‌کند؟", options: ["Sleeps", "Reads a book", "Calls a friend", "Eats lunch"], answer: 1, explainFa: "آخر متن: «I read a book on the bus»." },
    ]),

  // ── A2 ────────────────────────────────────────────────────────────────
  R("r-a2-weekend-market", "A2", "خرید", "The Saturday Market", "بازار شنبه",
    "On Saturdays there is a big market in our town. Farmers bring fresh fruit and vegetables from their farms. My mother always buys tomatoes, cucumbers and a big watermelon. The prices are lower than in the supermarket. Sometimes we buy bread from an old woman who makes it at home.",
    "شنبه‌ها در شهر ما بازار بزرگی برپا می‌شود. کشاورزان میوه و سبزی تازه از مزرعه‌هایشان می‌آورند. مادرم همیشه گوجه، خیار و یک هندوانهٔ بزرگ می‌خرد. قیمت‌ها از سوپرمارکت کمتر است. گاهی از پیرزنی که در خانه نان می‌پزد نان می‌خریم.",
    [["market", "بازار"], ["fresh", "تازه"], ["lower", "کمتر/پایین‌تر"], ["supermarket", "سوپرمارکت"]],
    [
      { qEn: "Where does the market take place?", qFa: "بازار کجا برپا می‌شود؟", options: ["In a supermarket", "In the town", "At school", "In a hospital"], answer: 1, explainFa: "«there is a big market in our town»." },
      { qEn: "Who makes the bread the family buys?", qFa: "نان را چه کسی می‌پزد؟", options: ["A baker at the supermarket", "An old woman at home", "The farmers", "The writer's mother"], answer: 1, explainFa: "«an old woman who makes it at home»." },
      { qEn: "How are the prices compared with the supermarket?", qFa: "قیمت‌ها در مقایسه با سوپرمارکت چطورند؟", options: ["Higher", "Lower", "The same", "Not mentioned"], answer: 1, explainFa: "«The prices are lower than in the supermarket»." },
    ]),

  // ── B1 ────────────────────────────────────────────────────────────────
  R("r-b1-remote-work", "B1", "کار", "Working from Home", "کار از خانه",
    "Since 2020, many companies have allowed their employees to work from home. Some people love it because they save time on commuting. Others find it difficult to separate work from private life. Experts say the best solution is a hybrid model: two or three days in the office and the rest at home.",
    "از سال ۲۰۲۰، بسیاری از شرکت‌ها به کارمندانشان اجازه داده‌اند از خانه کار کنند. بعضی‌ها این را دوست دارند چون در رفت‌وآمد صرفه‌جویی می‌کنند. بعضی‌ها جداسازی کار از زندگی خصوصی را دشوار می‌دانند. کارشناسان می‌گویند بهترین راه‌حل مدل ترکیبی است: دو یا سه روز در دفتر و بقیه در خانه.",
    [["employee", "کارمند"], ["commuting", "رفت‌وآمد روزانه"], ["separate", "جدا کردن"], ["hybrid", "ترکیبی"]],
    [
      { qEn: "Why do some people like working from home?", qFa: "چرا بعضی‌ها کار از خانه را دوست دارند؟", options: ["They earn more money", "They save time on commuting", "They meet more people", "They have longer holidays"], answer: 1, explainFa: "«because they save time on commuting»." },
      { qEn: "What is the problem mentioned?", qFa: "چه مشکلی گفته می‌شود؟", options: ["Slow internet", "Difficult to separate work from private life", "Loud neighbours", "No office equipment"], answer: 1, explainFa: "«difficult to separate work from private life»." },
      { qEn: "What do experts recommend?", qFa: "کارشناسان چه چیزی را پیشنهاد می‌کنند؟", options: ["Working only from home", "Working only in the office", "A hybrid model", "Longer working hours"], answer: 2, explainFa: "«the best solution is a hybrid model»." },
    ]),

  // ── B2 ────────────────────────────────────────────────────────────────
  R("r-b2-sleep-research", "B2", "علم", "Why Sleep Matters: What Research Says", "چرا خواب مهم است: پژوهش‌ها چه می‌گویند",
    "Research over the past decade has shown that sleep is not simply a period of rest. During deep sleep, the brain removes waste products that build up during the day and strengthens the memories formed earlier. People who regularly sleep less than six hours have a higher risk of both physical and mental health problems. Yet many students and workers still treat sleep as a luxury they can cut back on.",
    "پژوهش‌های یک دههٔ گذشته نشان داده‌اند که خواب فقط یک دورهٔ استراحت نیست. در خواب عمیق، مغز مواد زائدی را که در طول روز انباشته شده‌اند بیرون می‌برد و خاطراتی را که پیش‌تر ساخته شده‌اند تقویت می‌کند. کسانی که به‌طور منظم کمتر از شش ساعت می‌خوابند، خطر بیشتری برای مشکلات جسمی و روانی دارند. با این حال، بسیاری از دانش‌آموزان و کارمندان هنوز خواب را تجملی می‌دانند که می‌توان از آن کاست.",
    [["decade", "دهه"], ["waste products", "مواد زائد"], ["strengthens", "تقویت می‌کند"], ["luxury", "تجملی/لوکس"]],
    [
      { qEn: "What happens during deep sleep according to the text?", qFa: "طبق متن در خواب عمیق چه اتفاقی می‌افتد؟", options: ["The body grows taller", "The brain removes waste products", "The heart beats faster", "People dream more"], answer: 1, explainFa: "«the brain removes waste products»." },
      { qEn: "What is the risk of sleeping less than six hours?", qFa: "خطر خواب کمتر از شش ساعت چیست؟", options: ["Better memory", "Higher risk of health problems", "More energy", "Faster learning"], answer: 1, explainFa: "«a higher risk of both physical and mental health problems»." },
      { qEn: "What does 'cut back on' mean in the last sentence?", qFa: "«cut back on» در جملهٔ آخر یعنی چه؟", options: ["Increase", "Reduce", "Sleep more", "Ignore completely"], answer: 1, explainFa: "«cut back on» = کاهش دادن؛ یعنی خواب را چیزی می‌دانند که می‌توان کمش کرد." },
    ]),

  // ── C1 ────────────────────────────────────────────────────────────────
  R("r-c1-urban-green", "C1", "محیط زیست", "The Case for Urban Trees", "مزیت درختان شهری",
    "Cities are increasingly turning to urban trees as a low-cost answer to rising temperatures. A mature tree can cool the air around it by several degrees through shade and evaporation, and a well-planted street can lower surface temperatures enough to reduce the demand for air conditioning. Beyond temperature, studies associate greener neighbourhoods with better mental health and lower crime rates, although researchers caution that such correlations do not prove cause and effect. The main obstacle is maintenance: trees require water, pruning and space, and cash-strapped municipalities often neglect them.",
    "شهرها به‌طور فزاینده‌ای به درختان شهری به‌عنوان راه‌حلی کم‌هزینه برای دماهای فزاینده روی می‌آورند. یک درخت بالغ می‌تواند با سایه و تبخیر، هوای اطرافش را چند درجه خنک کند و یک خیابانِ خوب‌کاشته‌شده می‌تواند دمای سطح را آن‌قدر پایین بیاورد که تقاضای کولر را کم کند. فراتر از دما، پژوهش‌ها محله‌های سبزتر را با سلامت روانی بهتر و نرخ جرم کمتر مرتبط می‌دانند، هرچند پژوهشگران هشدار می‌دهند که این همبستگی‌ها علت و معلول را ثابت نمی‌کنند. مانع اصلی نگهداری است: درختان آب، هرس و فضا می‌خواهند و شهرداری‌های کم‌بودجه اغلب از آن‌ها غافل می‌شوند.",
    [["mature", "بالغ"], ["evaporation", "تبخیر"], ["correlation", "همبستگی"], ["cash-strapped", "کم‌بودجه"]],
    [
      { qEn: "How do trees cool the air?", qFa: "درختان چطور هوا را خنک می‌کنند؟", options: ["By blocking wind", "Through shade and evaporation", "By producing oxygen", "By absorbing rain"], answer: 1, explainFa: "«through shade and evaporation»." },
      { qEn: "What do researchers warn about the links to health and crime?", qFa: "پژوهشگران دربارهٔ ارتباط با سلامت و جرم چه هشدار می‌دهند؟", options: ["They are completely false", "Correlations do not prove cause and effect", "They apply only to rich cities", "They cannot be measured"], answer: 1, explainFa: "«correlations do not prove cause and effect»." },
      { qEn: "What is the main obstacle mentioned?", qFa: "مانع اصلی که گفته می‌شود چیست؟", options: ["Lack of species", "Maintenance", "Public opposition", "Soil quality"], answer: 1, explainFa: "«The main obstacle is maintenance»." },
    ]),

  // ── C2 ────────────────────────────────────────────────────────────────
  R("r-c2-irony-language", "C2", "زبان", "The Subtle Art of Irony", "هنر ظریف کنایه",
    "Irony is among the most elusive features of language: a speaker says precisely the opposite of what is meant, and yet the listener rarely hesitates. What makes this possible is not the words themselves but the shared context — the tone, the timing and the mutual assumption that both parties understand the situation. Linguists have long noted that irony flourishes where there is an established bond of familiarity; strangers are far more likely to take a sarcastic remark at face value. For the language learner, this presents a particular difficulty, since irony is learned not from dictionaries but from sustained exposure to real conversation.",
    "کنایه یکی از گریزپاترین ویژگی‌های زبان است: گوینده دقیقاً برعکس منظور خود را می‌گوید و با این حال شنونده به‌ندرت تردید می‌کند. چیزی که این را ممکن می‌کند خودِ کلمات نیست بلکه بافت مشترک است — لحن، زمان‌بندی و این فرض متقابل که هر دو طرف موقعیت را می‌فهمند. زبان‌شناسان دیرباز گفته‌اند که کنایه جایی شکوفا می‌شود که پیوند آشنایی برقرار است؛ غریبه‌ها بسیار بیشتر احتمال دارد یک جملهٔ طعنه‌آمیز را جدی بگیرند. برای زبان‌آموز، این دشواری ویژه‌ای می‌سازد، چون کنایه نه از فرهنگ‌نامه‌ها بلکه از مواجههٔ پیوسته با مکالمهٔ واقعی آموخته می‌شود.",
    [["elusive", "گریزپا/دیریاب"], ["mutual", "متقابل"], ["sarcastic", "طعنه‌آمیز"], ["at face value", "در ظاهر/جدی"]],
    [
      { qEn: "What makes irony understandable, according to the text?", qFa: "طبق متن چه چیزی کنایه را قابل فهم می‌کند؟", options: ["The exact words", "Shared context", "The grammar", "The speaker's age"], answer: 1, explainFa: "«not the words themselves but the shared context»." },
      { qEn: "Who is more likely to take sarcasm literally?", qFa: "چه کسی بیشتر احتمال دارد طعنه را جدی بگیرد؟", options: ["Close friends", "Strangers", "Linguists", "Teachers"], answer: 1, explainFa: "«strangers are far more likely to take a sarcastic remark at face value»." },
      { qEn: "How do language learners best acquire irony?", qFa: "زبان‌آموزان بهترین راه یادگیری کنایه چیست؟", options: ["From dictionaries", "From real conversation", "From grammar books", "From written tests"], answer: 1, explainFa: "«learned not from dictionaries but from sustained exposure to real conversation»." },
    ]),
];
