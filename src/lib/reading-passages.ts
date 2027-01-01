import { READING_PASSAGES_MORE } from "./reading-passages-more";
import { READING_PASSAGES_ADVANCED } from "./reading-passages-advanced";
import { READING_PASSAGES_BRIDGE } from "./reading-passages-bridge";
import { READING_PASSAGES_MORE2 } from "./reading-passages-more2";
import { READING_PASSAGES_EXTRA } from "./reading-passages-extra";
import { READING_PASSAGES_EXTRA2 } from "./reading-passages-extra2";
import { READING_PASSAGES_EXTRA3 } from "./reading-passages-extra3";
import { READING_PASSAGES_EXTRA4 } from "./reading-passages-extra4";
import { READING_PASSAGES_EXTRA5 } from "./reading-passages-extra5";
export type ReadingLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export type ReadingQ = {
  qEn: string;
  qFa: string;
  options: string[];
  answer: number;
  explainFa: string;
};

export type ReadingPassage = {
  id: string;
  level: ReadingLevel;
  topic: string;
  title: string;
  titleFa: string;
  text: string;
  textFa: string;
  gloss: { en: string; fa: string }[];
  questions: ReadingQ[];
};

const R = (
  id: string, level: ReadingLevel, topic: string, title: string, titleFa: string,
  text: string, textFa: string, gloss: [string, string][], questions: ReadingQ[],
): ReadingPassage => ({ id, level, topic, title, titleFa, text, textFa, gloss: gloss.map(([en, fa]) => ({ en, fa })), questions });

export const READING_LEVELS: ReadingLevel[] = ["A1", "A2", "B1", "B2", "C1", "C2"];

const READING_PASSAGES_BASE: ReadingPassage[] = [
  // ───────────────── A1 ─────────────────
  R("r-a1-morning", "A1", "زندگی روزمره", "My Morning", "صبح من",
    "I get up at seven o'clock. I drink a glass of water and brush my teeth. Then I have bread and tea for breakfast. I leave home at eight and take the bus to school. My first lesson starts at eight thirty. I like Monday because I have English.",
    "ساعت هفت بیدار می‌شوم. یک لیوان آب می‌نوشم و دندان‌هایم را مسواک می‌زنم. سپس برای صبحانه نان و چای می‌خورم. ساعت هشت خانه را ترک می‌کنم و با اتوبوس به مدرسه می‌روم. اولین درس ساعت هشت و نیم شروع می‌شود. دوشنبه را دوست دارم، چون درس انگلیسی دارم.",
    [["get up", "بیدار شدن"], ["brush", "مسواک زدن"], ["breakfast", "صبحانه"], ["leave", "ترک کردن"]],
    [
      { qEn: "What time does the writer get up?", qFa: "نویسنده ساعت چند بیدار می‌شود؟", options: ["Six", "Seven", "Eight", "Eight thirty"], answer: 1, explainFa: "جملهٔ اول: «I get up at seven o'clock»." },
      { qEn: "What does the writer have for breakfast?", qFa: "برای صبحانه چی می‌خورد؟", options: ["Milk and eggs", "Rice and tea", "Bread and tea", "Only water"], answer: 2, explainFa: "«I have bread and tea for breakfast»." },
      { qEn: "Why does the writer like Monday?", qFa: "چرا دوشنبه را دوست دارد؟", options: ["There is no school", "There is an English lesson", "The bus is free", "The lesson starts late"], answer: 1, explainFa: "آخر متن: «because I have English»." },
    ]),

  R("r-a1-family", "A1", "خانواده", "My Sister's Cat", "گربهٔ خواهرم",
    "My sister has a small cat. Its name is Mimi. Mimi is white and black. She sleeps on the chair in the afternoon. She likes fish, but she does not like milk. Every evening my sister plays with her in the garden.",
    "خواهرم یک گربهٔ کوچک دارد. نامش میمی است. میمی سفید و سیاه است. بعدازظهر روی صندلی می‌خوابد. ماهی دوست دارد، ولی شیر را دوست ندارد. هر عصر خواهرم با او در باغ بازی می‌کند.",
    [["small", "کوچک"], ["afternoon", "بعدازظهر"], ["garden", "باغ"], ["every evening", "هر عصر"]],
    [
      { qEn: "What colour is Mimi?", qFa: "میمی چه رنگی است؟", options: ["Only white", "Only black", "White and black", "Brown"], answer: 2, explainFa: "«Mimi is white and black»." },
      { qEn: "What does Mimi not like?", qFa: "میمی چه را دوست ندارد؟", options: ["Fish", "Milk", "The chair", "The garden"], answer: 1, explainFa: "«she does not like milk»." },
      { qEn: "Where does Mimi sleep in the afternoon?", qFa: "بعدازظهر کجا می‌خوابد؟", options: ["On the chair", "In the garden", "Under the bed", "In the kitchen"], answer: 0, explainFa: "«She sleeps on the chair in the afternoon»." },
    ]),

  R("r-a1-shop", "A1", "خرید", "At the Market", "در بازار",
    "Today I go to the market with my mother. We buy apples, oranges and bread. The apples are red and sweet. My mother buys two bags of rice, too. I carry the bread. We are tired but happy.",
    "امروز با مادرم به بازار می‌روم. سیب، پرتقال و نان می‌خریم. سیب‌ها قرمز و شیرین‌اند. مادرم دو کیسه برنج هم می‌خرد. من نان را حمل می‌کنم. خسته‌ایم ولی خوشحالیم.",
    [["market", "بازار"], ["sweet", "شیرین"], ["carry", "حمل کردن"], ["tired", "خسته"]],
    [
      { qEn: "Who goes to the market with the writer?", qFa: "چه کسی با نویسنده به بازار می‌رود؟", options: ["The father", "The sister", "The mother", "A friend"], answer: 2, explainFa: "جملهٔ اول: «with my mother»." },
      { qEn: "How many bags of rice do they buy?", qFa: "چند کیسه برنج می‌خرند؟", options: ["One", "Two", "Three", "Four"], answer: 1, explainFa: "«two bags of rice»." },
      { qEn: "What does the writer carry?", qFa: "نویسنده چه را حمل می‌کند؟", options: ["The rice", "The apples", "The bread", "The oranges"], answer: 2, explainFa: "«I carry the bread»." },
    ]),

  // ───────────────── A2 ─────────────────
  R("r-a2-rainy", "A2", "سفر", "A Rainy Day in the Park", "یک روز بارانی در پارک",
    "Last Saturday, Tom planned a picnic in the park. In the morning, the sky was blue, but at noon dark clouds appeared. He quickly put the food in his bag and opened his umbrella. Soon it began to rain heavily. Instead of going home, he sat under a big tree and read a book. By four o'clock, the rain stopped and a bright sun came out. Tom walked home feeling glad that he had brought his book.",
    "شنبه گذشته تام برنامهٔ پیک‌نیک در پارک داشت. صبح آسمان آبی بود، ولی ظهر ابرهای تیره پدیدار شدند. او سریع غذاها را در کیفش گذاشت و چترش را باز کرد. به‌زودی باران شدید شروع شد. تام به جای رفتن به خانه، زیر درخت بزرگی نشست و کتاب خواند. تا ساعت چهار باران بند آمد و آفتاب درخشان بیرون آمد. تام با خوشحالی به خانه رفت، چون کتابش را همراه آورده بود.",
    [["picnic", "پیک‌نیک"], ["appear", "پدیدار شدن"], ["umbrella", "چتر"], ["instead of", "به جای"]],
    [
      { qEn: "What did Tom do when the rain started?", qFa: "وقتی باران شروع شد تام چه کرد؟", options: ["He ran home at once", "He sat under a tree and read", "He ate the food quickly", "He closed his bag"], answer: 1, explainFa: "«he sat under a big tree and read a book»." },
      { qEn: "Why was Tom glad?", qFa: "چرا تام خوشحال بود؟", options: ["The food was free", "He had brought a book", "The tree was small", "His umbrella was new"], answer: 1, explainFa: "آخر متن: «glad that he had brought his book»." },
      { qEn: "What happened at four o'clock?", qFa: "ساعت چهار چه رخ داد؟", options: ["It began to rain", "The clouds returned", "The rain stopped and the sun came out", "Tom left the park"], answer: 2, explainFa: "«By four o'clock, the rain stopped and a bright sun came out»." },
    ]),

  R("r-a2-library", "A2", "مطالعه", "The Little Library", "کتابخانهٔ کوچک",
    "There is a small library near my house. It has only three rooms, but it is always quiet and warm. On Saturdays, a volunteer reads stories to children in the corner. I started going there two years ago when I needed a place to do my homework. Now I borrow one book every week. The librarian knows my name and often recommends something new. For me, the library is more than a building; it is a friendly place to think.",
    "نزدیک خانهٔ ما کتابخانهٔ کوچکی هست. فقط سه اتاق دارد، ولی همیشه آرام و گرم است. شنبه‌ها یک داوطلب برای بچه‌ها در گوشه‌ای قصه می‌خواند. دو سال پیش وقتی جایی برای تکالیفم لازم داشتم، به آنجا رفتم. حالا هر هفته یک کتاب امانت می‌گیرم. کتابدار نامم را می‌داند و اغلب کتاب تازه‌ای پیشنهاد می‌کند. برای من کتابخانه فقط یک ساختمان نیست؛ جای دوستانه‌ای برای اندیشیدن است.",
    [["volunteer", "داوطلب"], ["borrow", "امانت گرفتن"], ["librarian", "کتابدار"], ["recommend", "پیشنهاد کردن"]],
    [
      { qEn: "Why did the writer first visit the library?", qFa: "نویسنده نخستین بار چرا به کتابخانه رفت؟", options: ["To hear stories", "To do homework", "To meet a volunteer", "To buy a book"], answer: 1, explainFa: "«when I needed a place to do my homework»." },
      { qEn: "How often does the writer borrow a book?", qFa: "هر چند وقت یک کتاب امانت می‌گیرد؟", options: ["Every day", "Twice a week", "Every week", "Once a month"], answer: 2, explainFa: "«I borrow one book every week»." },
      { qEn: "What happens on Saturdays?", qFa: "شنبه‌ها چه اتفاقی می‌افتد؟", options: ["A volunteer reads stories", "The library closes early", "There is a writing class", "Books are sold"], answer: 0, explainFa: "«a volunteer reads stories to children»." },
    ]),

  R("r-a2-cooking", "A2", "غذا", "Learning to Cook", "یادگرفتن آشپزی",
    "When I was ten, I wanted to make dinner for my family. My mother gave me a simple recipe for pasta. First, I boiled water and added a little salt. Then I cooked the pasta for ten minutes and stirred it from time to time. I also made a quick tomato sauce. The kitchen was messy, and I burnt my finger slightly, but everyone said the food was delicious. That evening I learned that cooking takes patience, and I have enjoyed it ever since.",
    "وقتی ده ساله بودم، می‌خواستم برای خانواده‌ام شام درست کنم. مادرم یک دستور سادهٔ پاستا به من داد. اول آب را جوشاندم و کمی نمک اضافه کردم. سپس پاستا را ده دقیقه پختم و گاه‌به‌گاه هم زدم. یک سس گوجهٔ سریع هم درست کردم. آشپزخانه به‌هم ریخته شد و انگشتم کمی سوخت، ولی همه گفتند غذا خوشمزه است. آن عصر فهمیدم آشپزی صبر می‌خواهد و از آن به بعد به آن علاقه‌مند شدم.",
    [["recipe", "دستور پخت"], ["stir", "هم زدن"], ["messy", "به‌هم ریخته"], ["ever since", "از آن زمان به بعد"]],
    [
      { qEn: "What did the writer cook?", qFa: "نویسنده چه پخت؟", options: ["Rice", "Pasta", "Soup", "Bread"], answer: 1, explainFa: "«a simple recipe for pasta»." },
      { qEn: "What small accident happened?", qFa: "چه حادثهٔ کوچکی پیش آمد؟", options: ["The pot broke", "The sauce boiled over", "The writer burnt a finger", "The water ran out"], answer: 2, explainFa: "«I burnt my finger slightly»." },
      { qEn: "What did the writer learn?", qFa: "نویسنده چه آموخت؟", options: ["Cooking needs patience", "Pasta is easy to burn", "Family never help", "Salt is unnecessary"], answer: 0, explainFa: "«cooking takes patience»." },
    ]),

  // ───────────────── B1 ─────────────────
  R("r-b1-habit", "B1", "یادگیری", "Why Small Habits Win", "چرا عادت‌های کوچک برنده‌اند",
    "Many learners believe that progress requires long, exhausting study sessions. In practice, the opposite is often true. A fifteen-minute routine repeated every day beats a three-hour session once a month. The reason is simple: the brain connects repetition with safety and starts to treat the activity as automatic. Once a habit becomes automatic, it needs far less willpower. Instead of asking 'Do I feel like studying?', you simply open your book at the usual time. Small steps also make mistakes easier to notice and fix. If you learn five words a day and review them a week later, you can adjust your method quickly. Big, rushed sessions hide weak spots behind fatigue. Consistency, not intensity, is the quiet engine of fluency.",
    "بسیاری از زبان‌آموزان باور دارند پیشرفت نیازمند جلسات طولانی و خسته‌کننده است. در عمل اغلب برعکس است. یک روتین پانزده‌دقیقه‌ای که هرروز تکرار می‌شود، از یک جلسهٔ سه‌ساعتهٔ ماهانه بهتر است. دلیل ساده است: مغز تکرار را با امنیت پیوند می‌زند و کم‌کم آن کار را خودکار می‌انگارد. وقتی عادت خودکار شد، به ارادهٔ خیلی کمتری نیاز دارد. به جای آنکه بپرسی «حوصلهٔ درس خواندن دارم؟»، ساعت معمول کتابت را باز می‌کنی. گام‌های کوچک تشخیص و اصلاح اشتباه‌ها را هم آسان‌تر می‌کنند. اگر روزی پنج واژه یاد بگیری و یک هفته بعد مرورشان کنی، می‌توانی روشت را سریع اصلاح کنی. جلسات بزرگ و شتاب‌زده، نقاط ضعف را پشت خستگی پنهان می‌کنند. استمرار، نه شدت، موتور آرام روانی است.",
    [["exhausting", "خسته‌کننده"], ["willpower", "اراده"], ["automatic", "خودکار"], ["consistency", "استمرار"], ["fluency", "روانی"]],
    [
      { qEn: "What does the author compare?", qFa: "نویسنده چه دو چیز را مقایسه می‌کند؟", options: ["Two languages", "Daily short routines vs rare long sessions", "Reading vs writing", "Children vs adults"], answer: 1, explainFa: "«A fifteen-minute routine… beats a three-hour session once a month»." },
      { qEn: "Why do small steps help with mistakes?", qFa: "چرا گام‌های کوچک به اصلاح اشتباه کمک می‌کنند؟", options: ["They need no review", "They hide weak spots", "They make weak spots easier to notice", "They remove all errors"], answer: 2, explainFa: "«Small steps also make mistakes easier to notice and fix»." },
      { qEn: "What is the 'quiet engine of fluency'?", qFa: "«موتور آرام روانی» چیست؟", options: ["Consistency", "Expensive books", "Long holidays", "Natural talent"], answer: 0, explainFa: "جملهٔ آخر: «Consistency, not intensity…»." },
    ]),

  R("r-b1-city", "B1", "شهر و زندگی", "The City That Walks", "شهری که پیاده می‌رود",
    "In several European cities, planners have recently closed parts of the centre to cars. At first, shop owners worried that fewer customers would arrive. However, foot traffic actually increased, and street cafés became busier. Air quality improved as well, and children began to cycle to school again. The change was not easy: delivery vans needed new schedules, and parking had to be moved outside the centre. Still, a survey two years later showed that most residents would not go back to the old system. The lesson is that a city designed for people, rather than only for vehicles, can be both calmer and more economical.",
    "در چند شهر اروپایی، برنامه‌ریزان اخیراً بخش‌هایی از مرکز شهر را به روی خودروها بستند. در ابتدا صاحبان مغازه‌ها نگران کاهش مشتری بودند. اما رفت‌وآمد پیاده در واقع بیشتر شد و کافه‌های خیابانی شلوغ‌تر شدند. کیفیت هوا نیز بهبود یافت و کودکان دوباره به مدرسه دوچرخه‌سواری کردند. این تغییر آسان نبود: ون‌های تحویل کالا نیاز به برنامهٔ تازه داشتند و پارکینگ‌ها باید به بیرون مرکز منتقل می‌شدند. با این حال، نظرسنجی دو سال بعد نشان داد اکثر ساکنان به سیستم قدیم بازنمی‌گردند. درس این تجربه آن است که شهری برای انسان طراحی شود، نه فقط برای خودرو، می‌تواند هم آرام‌تر و هم کم‌هزینه‌تر باشد.",
    [["foot traffic", "رفت‌وآمد پیاده"], ["residents", "ساکنان"], ["delivery vans", "ون‌های تحویل"], ["economical", "مقرون‌به‌صرفه"]],
    [
      { qEn: "What was the shop owners' initial concern?", qFa: "نگرانی نخست صاحبان مغازه‌ها چه بود؟", options: ["Higher rents", "Fewer customers", "More noise", "Less parking for staff"], answer: 1, explainFa: "«worried that fewer customers would arrive»." },
      { qEn: "What happened after the change?", qFa: "پس از تغییر چه رخ داد؟", options: ["Foot traffic increased", "Cafés closed", "Air quality worsened", "All shops moved out"], answer: 0, explainFa: "«foot traffic actually increased»." },
      { qEn: "What did the survey show?", qFa: "نظرسنجی چه نشان داد؟", options: ["Most residents wanted cars back", "Most residents preferred the new system", "Children stopped cycling", "Delivery vans were banned"], answer: 1, explainFa: "«most residents would not go back to the old system»." },
    ]),

  R("r-b1-friend", "B1", "دوستی", "A Letter from an Old Friend", "نامهٔ یک دوست قدیمی",
    "Dear Ali,\n\nIt has been three years since we left school, and I still remember our lunchtime conversations about books and futuristic machines. Life has taken me to a new city, where I work as a nurse in a busy hospital. The shifts are long, but I have learned to value quiet mornings more than ever. Last week I found an old notebook of ours in a drawer, full of silly English sentences we invented. It made me smile for an hour.\n\nIf you ever pass through this city, please call me. I would love to show you the small park where I read on my days off.\n\nWarmly,\nSara",
    "علی عزیز،\\\nسه سال از ترک مدرسه می‌گذرد و هنوز گفتگوهای ناهارمان دربارهٔ کتاب و ماشین‌های آینده را به یاد دارم. زندگی مرا به شهری تازه کشاند، جایی که پرستار بیمارستانی شلوغم. شیفت‌ها طولانی‌اند، ولی یاد گرفته‌ام صبح‌های آرام را بیش از پیش قدر بدانم. هفتهٔ پیش یک دفترچهٔ قدیمی‌مان را در کشویی پیدا کردم، پر از جمله‌های انگلیسی مسخره‌ای که می‌ساختیم. یک ساعت مرا به خنداند.\\\nاگر روزی از این شهر عبور کردی، حتماً زنگ بزن. دلم می‌خواهد پارک کوچکی را که روزهای تعطیل در آن می‌خوانم نشانت بدهم.\\\nبا گرمی، سارا",
    [["shift", "شیفت کاری"], ["value", "قدر دانستن"], ["drawer", "کشو"], ["days off", "روزهای تعطیل"]],
    [
      { qEn: "What does Sara do now?", qFa: "سارا اکنون چه کاری انجام می‌دهد؟", options: ["A teacher", "A nurse", "A writer", "A planner"], answer: 1, explainFa: "«I work as a nurse in a busy hospital»." },
      { qEn: "What made her smile for an hour?", qFa: "چه چیز او را یک ساعت به خنداند؟", options: ["A new book", "A hospital letter", "An old notebook of their silly sentences", "A park"], answer: 2, explainFa: "«an old notebook… full of silly English sentences… made me smile»." },
      { qEn: "What does she invite Ali to do?", qFa: "از علی چه دعوتی می‌کند؟", options: ["Call her if he visits the city", "Send her a notebook", "Move to the same city", "Send an English sentence"], answer: 0, explainFa: "«If you ever pass through this city, please call me»." },
    ]),

  // ───────────────── B2 ─────────────────
  R("r-b2-sleep", "B2", "سلامت و علم", "The Hidden Cost of Late Screens", "هزینهٔ پنهان صفحه‌نمایش‌های دیرهنگام",
    "It is tempting to believe that the hour before midnight is 'free time' that can be spent without consequences. Sleep researchers, however, show that the last hour of the day is unusually sensitive to light and mental stimulation. Bright screens suppress melatonin, the hormone that prepares the body for rest, while rapid notifications keep the brain in a state of alert. The result is not only a longer time to fall asleep, but also less deep sleep, which is when memory consolidation takes place. For language learners this matters twice: vocabulary reviewed late at night is often stored less firmly, and the next morning's attention span shrinks. A modest change — charging the phone outside the bedroom and reading a paper book for twenty minutes — can improve both recall and mood within a fortnight.",
    "وسوسه‌انگیز است باور کنیم یک ساعت پیش از نیمه‌شب «وقت آزاد» است که می‌توان بی‌هیچ عاقبتی آن را گذراند. اما پژوهشگران خواب نشان می‌دهند آخرین ساعت روز به نور و تحریک ذهنی حساسیت ویژه‌ای دارد. صفحه‌های روشن ملاتونین را سرکوب می‌کنند، هورمونی که بدن را برای استراحت آماده می‌سازد، و اعلان‌های پی‌درپی مغز را در حالت هشیاری نگه می‌دارند. نتیجه فقط تأخیر در به خواب رفتن نیست، بلکه کاهش خواب عمیق است؛ همان مرحله‌ای که تثبیت حافظه در آن رخ می‌دهد. برای زبان‌آموزان این موضوع دو برابر اهمیت دارد: واژگانی که دیرهنگام مرور می‌شوند معمولاً کمتر محکم ذخیره می‌شوند و تمرکز صبحگاهی هم کمتر می‌شود. تغییری کوچک — شارژ گوشی بیرون از اتاق خواب و بیست دقیقه کتاب کاغذی — می‌تواند ظرف دو هفته هم یادآوری و هم خلق‌وخو را بهبود دهد.",
    [["suppress", "سرکوب کردن"], ["melatonin", "ملاتونین"], ["consolidation", "تثبیت"], ["recall", "یادآوری"], ["fortnight", "دو هفته"]],
    [
      { qEn: "Why does the last hour before sleep matter?", qFa: "چرا آخرین ساعت پیش از خواب اهمیت دارد؟", options: ["The body is unusually sensitive to light and stimulation", "Melatonin rises sharply then", "Deep sleep happens before midnight only", "Phones charge faster then"], answer: 0, explainFa: "«the last hour of the day is unusually sensitive to light and mental stimulation»." },
      { qEn: "Why is deep sleep important for learners?", qFa: "چرا خواب عمیق برای زبان‌آموز مهم است؟", options: ["It replaces review", "It is when memory consolidation happens", "It makes screens brighter", "It increases notification speed"], answer: 1, explainFa: "«less deep sleep, which is when memory consolidation takes place»." },
      { qEn: "What change does the author suggest?", qFa: "نویسنده چه تغییری پیشنهاد می‌دهد؟", options: ["Study later at night", "Charge the phone outside the bedroom", "Turn off all lights at noon", "Read notifications quickly"], answer: 1, explainFa: "«charging the phone outside the bedroom and reading a paper book»." },
    ]),

  R("r-b2-translation", "B2", "زبان و ترجمه", "Why Word-for-Word Translation Fails", "چرا ترجمهٔ کلمه‌به‌کلمه کار نمی‌کند",
    "A beginner often translates sentence by sentence, treating English words as labels for Persian words. This works for 'The book is on the table', but collapses as soon as idioms or verb patterns appear. 'Make a decision' is not 'do a decision', and 'I am interested in' requires a preposition that Persian does not use in the same place. More importantly, translation keeps the learner's mind inside Persian grammar, so producing English stays slow and effortful. A better route is to meet words inside short, repeated contexts: hear a sentence, see it in a story, then reuse it with your own subject. Over time the learner builds direct links between meaning and English form, and the internal translator gradually falls silent. Translation is still useful as a checkpoint, but it should not be the main engine of learning.",
    "مبتدی اغلب جمله‌به‌جمله ترجمه می‌کند و واژه‌های انگلیسی را برچسبی برای واژه‌های فارسی می‌انگارد. این روش برای «The book is on the table» کار می‌کند، ولی همین‌که اصطلاح یا الگوی فعل پیش آید، فرو می‌ریزد. «Make a decision» همان «do a decision» نیست و «I am interested in» حرف اضافه‌ای می‌خواهد که فارسی در همان جایگاه به کار نمی‌برد. مهم‌تر آنکه ترجمه ذهن زبان‌آموز را درون گرامر فارسی نگه می‌دارد، پس ساختن انگلیسی کند و پرتلاش می‌ماند. راه بهتر، دیدن واژه‌ها در بسترهای کوتاه و تکراری است: یک جمله بشنوی، در داستانی ببینی، سپس با فاعل خودت دوباره بسازی. کم‌کم پیوند مستقیم میان معنی و شکل انگلیسی شکل می‌گیرد و مترجم درونی آرام‌آرام خاموش می‌شود. ترجمه هنوز برای ایستِ بازبینی مفید است، ولی نباید موتور اصلی یادگیری باشد.",
    [["collapse", "فروپاشیدن"], ["internal translator", "مترجم درونی"], ["checkpoint", "نقطهٔ بازبینی"], ["effortful", "پرتلاش"]],
    [
      { qEn: "When does word-for-word translation fail?", qFa: "ترجمهٔ کلمه‌به‌کلمه چه وقت شکست می‌خورد؟", options: ["With very short sentences", "With idioms and verb patterns", "Only in writing", "Only with children"], answer: 1, explainFa: "«collapses as soon as idioms or verb patterns appear»." },
      { qEn: "What is the suggested alternative?", qFa: "روش جایگزین پیشنهادی چیست؟", options: ["Memorising dictionaries", "Meeting words in repeated contexts", "Avoiding prepositions", "Translating faster"], answer: 1, explainFa: "«meet words inside short, repeated contexts»." },
      { qEn: "What role does translation still play?", qFa: "ترجمه هنوز چه نقشی دارد؟", options: ["It is the main engine", "It is a useful checkpoint", "It should be banned", "It replaces listening"], answer: 1, explainFa: "«Translation is still useful as a checkpoint»." },
    ]),

  R("r-b2-remote", "B2", "کار و فناوری", "The Office After the Pandemic", "دفتر کار پس از همه‌گیری",
    "Before 2020, many companies treated the office as the default place for serious work. The sudden shift to remote arrangements forced managers to measure output rather than presence, and the results surprised them. Productivity did not fall in most teams; in some cases it rose, because uninterrupted hours replaced endless corridor conversations. Yet the same period revealed hidden costs. New employees struggled to absorb informal knowledge, and spontaneous mentoring became rare. As a result, a hybrid model has emerged in many sectors: shared days for discussion and mentoring, solo days for focused tasks. The real question is no longer 'remote or office?', but 'which activities deserve which setting?' Answering that question honestly is what separates flexible organisations from merely inconsistent ones.",
    "پیش از ۲۰۲۰، بسیاری از شرکت‌ها دفتر را محل پیش‌فرض کار جدی می‌دانستند. جابه‌جایی ناگهانی به کار از راه دور، مدیران را واداشت عملکرد را به جای حضور فیزیکی بسنجند و نتیجه آن‌ها را شگفت‌زده کرد. بهره‌وری در اکثر تیم‌ها کاهش نیافت و در مواردی بالا رفت، چون ساعات بی‌وقفه جای گفتگوهای مداوم راهرو را گرفت. با این حال همان دوره هزینه‌های پنهانی را آشکار ساخت: کارمندان تازه‌کار در جذب دانش غیررسمی دچار مشکل شدند و راهنمایی خودجوش کمیاب شد. در نتیجه مدل ترکیبی در بسیاری از حوزه‌ها پدید آمد: روزهای مشترک برای بحث و مربیگری، روزهای انفرادی برای کار متمرکز. پرسش واقعی دیگر «از دور یا دفتر؟» نیست، بلکه «کدام کارها شایستهٔ کدام محیط‌اند؟» پاسخ صادقانه به این پرسش است که سازمان‌های انعطاف‌پذیر را از سازمان‌های صرفاً ناهماهنگ جدا می‌کند.",
    [["default", "پیش‌فرض"], ["output", "عملکرد/برون‌داد"], ["spontaneous", "خودجوش"], ["hybrid", "ترکیبی"], ["inconsistent", "ناهماهنگ"]],
    [
      { qEn: "What did managers start measuring during remote work?", qFa: "مدیران در کار از راه دور چه را اندازه‌گیری کردند؟", options: ["Presence", "Output", "Corridor conversations", "Office hours"], answer: 1, explainFa: "«measure output rather than presence»." },
      { qEn: "What was a hidden cost of remote work?", qFa: "هزینهٔ پنهان کار از راه دور چه بود؟", options: ["Higher rent", "Less informal mentoring", "More uninterrupted hours", "Faster tools"], answer: 1, explainFa: "«spontaneous mentoring became rare»." },
      { qEn: "What does the hybrid model separate?", qFa: "مدل ترکیبی چه را از هم جدا می‌کند؟", options: ["Discussion days and focused solo days", "Managers and employees", "Morning and evening shifts", "Remote and foreign teams"], answer: 0, explainFa: "«shared days for discussion… solo days for focused tasks»." },
    ]),

  // ───────────────── C1 ─────────────────
  R("r-c1-memory", "C1", "ذهن و حافظه", "The Illusion of Knowing", "توهمِ دانستن",
    "Few study habits are as seductive as rereading. The page feels familiar, the sentences seem obvious, and the learner concludes that the material has been mastered. Cognitive scientists call this the illusion of knowing: fluency during recognition is mistaken for durability in recall. When the book is closed, the memory often evaporates, because recognition requires far less mental effort than retrieval. Deliberately attempting to produce an answer before checking it — through a short quiz, a blank page, or a spoken summary — creates a productive difficulty. That struggle strengthens the memory trace and exposes gaps that rereading conveniently conceals. The practical implication is counterintuitive: the study method that feels hardest in the moment is frequently the one that lasts longest.",
    "کمتر عادت مطالعه‌ای به اندازهٔ بازخوانی فریبنده است. صفحه آشناست، جمله‌ها بدیهی می‌نمایند و زبان‌آموز نتیجه می‌گیرد مطلب را مسلط شده است. دانشمندان علوم شناختی این را «توهمِ دانستن» می‌نامند: روانی در شناسایی، با ماندگاری در یادآوری اشتباه گرفته می‌شود. همین‌که کتاب بسته می‌شود، حافظه اغلب تبخیر می‌شود، چون شناسایی تلاش ذهنی بسیار کمتری از بازیابی می‌خواهد. تلاش آگاهانه برای ساختن پاسخ پیش از چک‌کردن — با یک آزمون کوتاه، صفحهٔ خالی یا خلاصهٔ شفاهی — دشواریِ مثمری پدید می‌آورد. آن تقلا ردّ حافظه را تقویت می‌کند و شکاف‌هایی را آشکار می‌سازد که بازخوانی به راحتی پنهانشان می‌کند. نتیجهٔ عملی، خلافِ شهود است: روشی که در لحظه سخت‌تر احساس می‌شود، غالباً همانی است که دوام بیشتری دارد.",
    [["seductive", "فریبنده"], ["durability", "ماندگاری"], ["retrieval", "بازیابی"], ["counterintuitive", "خلاف شهود"], ["trace", "ردّ حافظه"]],
    [
      { qEn: "What is the 'illusion of knowing'?", qFa: "«توهمِ دانستن» چیست؟", options: ["Forgetting a language quickly", "Mistaking recognition fluency for lasting recall", "Knowing too many words", "Reading too slowly"], answer: 1, explainFa: "«fluency during recognition is mistaken for durability in recall»." },
      { qEn: "Why does rereading feel easy?", qFa: "چرا بازخوانی آسان احساس می‌شود؟", options: ["It needs less effort than retrieval", "It prints the text in memory", "It removes all gaps", "It is always shorter"], answer: 0, explainFa: "«recognition requires far less mental effort than retrieval»." },
      { qEn: "What does the author recommend?", qFa: "نویسنده چه توصیه می‌کند؟", options: ["Reread more slowly", "Test yourself before checking", "Avoid writing summaries", "Read only familiar texts"], answer: 1, explainFa: "«attempting to produce an answer before checking it»." },
    ]),

  R("r-c1-language", "C1", "زبان و فرهنگ", "Untranslatable Doesn't Mean Unthinkable", "ترجمه‌ناپذیر به معنای اندیشه‌ناپذیر نیست",
    "It is fashionable to claim that certain words capture emotions no other language can express. While such words do reveal cultural priorities, the stronger claim — that their speakers feel something unavailable to everyone else — is difficult to defend. Human biology gives all speakers roughly the same emotional range; languages merely carve it into different categories. Persian draws distinctions of politeness and hospitality that English packages differently, just as English separates 'commitment' from 'obligation' in ways a Persian speaker must learn through context rather than a single noun. The practical lesson for learners is liberating: a gap in vocabulary is not a gap in experience. When no single word fits, a sentence, a gesture, or an example can carry the meaning, and in time the target language supplies its own neat boundary around that feeling.",
    "مد است که بگویند برخی واژه‌ها احساساتی را دربرمی‌گیرند که هیچ زبان دیگری نمی‌تواند بیان کند. گرچه چنین واژه‌هایی اولویت‌های فرهنگی را آشکار می‌کنند، ادعای قوی‌تر — اینکه گویندگانشان احساسی را تجربه می‌کنند که برای دیگران ممکن نیست — دفاع‌پذیر نیست. زیست‌شناسی انسان به همهٔ گویندگان تقریباً همان دامنهٔ عاطفی را می‌دهد؛ زبان‌ها فقط آن را به دسته‌بندی‌های گوناگون برش می‌زنند. فارسی تمایزهایی در ادب و مهمان‌نوازی قائل است که انگلیسی به گونه‌ای دیگر بسته‌بندی می‌کند، همان‌طور که انگلیسی «commitment» و «obligation» را جدا می‌کند و فارسی‌زبان باید آن را از بستر یاد بگیرد، نه از یک اسم واحد. درس عملی برای زبان‌آموز آزادکننده است: خلأ در واژگان، خلأ در تجربه نیست. وقتی یک واژهٔ تنها مناسب نیفتد، یک جمله، اشاره یا مثال می‌تواند معنا را برساند و کم‌کم زبانِ مقصد مرز مرتبی خود را پیرامون آن احساس ترسیم می‌کند.",
    [["fashionable", "رایج/مدرن"], ["priorities", "اولویت‌ها"], ["carve", "برش زدن/دسته‌بندی کردن"], ["liberating", "آزادکننده"], ["target language", "زبان مقصد"]],
    [
      { qEn: "What does the author accept about culture-specific words?", qFa: "نویسنده دربارهٔ واژه‌های فرهنگی چه را می‌پذیرد؟", options: ["They reveal cultural priorities", "They prove other languages lack emotions", "They cannot be explained", "They should not be translated"], answer: 0, explainFa: "«such words do reveal cultural priorities»." },
      { qEn: "How does the author describe emotional range?", qFa: "نویسنده دامنهٔ عاطفی انسان را چگونه توصیف می‌کند؟", options: ["Created entirely by grammar", "Roughly shared by all humans", "Limited to native speakers", "Expanding only through vocabulary"], answer: 1, explainFa: "«Human biology gives all speakers roughly the same emotional range»." },
      { qEn: "What is the practical advice to learners?", qFa: "توصیهٔ عملی به زبان‌آموز چیست؟", options: ["Wait for a single perfect word", "Use a sentence, gesture or example", "Avoid discussing feelings", "Translate every noun"], answer: 1, explainFa: "«a sentence, a gesture, or an example can carry the meaning»." },
    ]),

  R("r-c1-evidence", "C1", "تفکر انتقادی", "Reading a Claim with Care", "با دقت خواندن یک ادعا",
    "A confident headline is not evidence. When a text announces that 'students who study abroad are twice as likely to succeed', the thoughtful reader asks three questions before accepting it. First, what exactly is measured by 'succeed' — salary, grades, or self-reported satisfaction? Second, who was compared, and were the two groups similar before the trip? Selection effects are notorious: families who can afford overseas study often differ in income, schooling, and social capital long before departure. Third, could the direction of causation run the other way, with already confident students being more likely to go abroad? None of this proves the claim false, but it turns a slogan into a hypothesis. Critical reading is not cynicism; it is the habit of asking what would have to be true for a statement to deserve our trust.",
    "یک تیتر مطمئن، سند نیست. وقتی متنی اعلام می‌کند «دانشجویانی که خارج از کشور تحصیل می‌کنند، دو برابر احتمال موفقیت دارند»، خوانندهٔ اندیشمند پیش از پذیرفتنش سه پرسش می‌پرسد. نخست، منظور دقیق از «موفقیت» چیست — حقوق، نمرات، یا رضایت خودگزارش‌شده؟ دوم، چه کسانی مقایسه شده‌اند و آیا دو گروه پیش از سفر شبیه هم بودند؟ اثرات انتخاب بدنام‌اند: خانواده‌هایی که توان مالی تحصیل خارج از کشور را دارند، مدت‌ها پیش از عزیمت از نظر درآمد، تحصیلات و سرمایهٔ اجتماعی متفاوت‌اند. سوم، آیا جهت علّیت می‌تواند برعکس باشد، یعنی دانشجویانی که پیش‌تر اعتمادبه‌نفس بیشتری داشتند، احتمالاً بیشتر به خارج رفتند؟ هیچ‌یک از این‌ها ادعا را نادرست نمی‌سازد، بلکه آن را از شعار به فرضیه تبدیل می‌کند. خواندن انتقادی، بدبینی نیست؛ عادت پرسیدن این است که برای باور کردن یک گزاره، چه چیزی باید درست باشد.",
    [["selection effects", "اثرات انتخاب"], ["causation", "علّیت"], ["hypothesis", "فرضیه"], ["cynicism", "بدبینی"], ["self-reported", "خودگزارش‌شده"]],
    [
      { qEn: "What does the author ask about 'succeed'?", qFa: "نویسنده دربارهٔ «موفقیت» چه می‌پرسد؟", options: ["How it is defined and measured", "Whether it is popular", "How many students travel", "Whether salaries are high"], answer: 0, explainFa: "«what exactly is measured by 'succeed'»." },
      { qEn: "What is a 'selection effect' in this example?", qFa: "«اثر انتخاب» در این مثال چیست؟", options: ["Groups differed before the trip", "The flight was delayed", "Grades were unfair", "The headline was short"], answer: 0, explainFa: "«families who can afford overseas study often differ… long before departure»." },
      { qEn: "How does the author define critical reading?", qFa: "نویسنده خواندن انتقادی را چگونه تعریف می‌کند؟", options: ["Rejecting every claim", "Asking what must be true for a claim to deserve trust", "Reading only academic books", "Memorising statistics"], answer: 1, explainFa: "«asking what would have to be true for a statement to deserve our trust»." },
    ]),
];

/** ۱۸ متن اصلی + ۱۶ متن تازه + ۴ متن پیشرفتهٔ C2 = ۴۲ متن از A1 تا C2. */
export const READING_PASSAGES: ReadingPassage[] = [...READING_PASSAGES_BASE, ...READING_PASSAGES_MORE, ...READING_PASSAGES_ADVANCED, ...READING_PASSAGES_BRIDGE, ...READING_PASSAGES_MORE2, ...READING_PASSAGES_EXTRA, ...READING_PASSAGES_EXTRA2, ...READING_PASSAGES_EXTRA3, ...READING_PASSAGES_EXTRA4, ...READING_PASSAGES_EXTRA5];

export function readingByLevel(level: ReadingLevel | "همه" = "همه"): ReadingPassage[] {
  return level === "همه" ? READING_PASSAGES : READING_PASSAGES.filter((p) => p.level === level);
}

export function findPassage(q: string): ReadingPassage | undefined {
  const low = q.toLowerCase().replace(/^(?:متن|داستان|خواندن)\s+/, "").trim();
  if (low.length < 3) return undefined;
  return READING_PASSAGES.find((p) =>
    p.title.toLowerCase().includes(low) || p.titleFa.includes(low) || p.topic.includes(low) ||
    (low.length >= 6 && p.text.toLowerCase().includes(low)),
  );
}
