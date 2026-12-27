import type { ReadingLevel, ReadingPassage, ReadingQ } from "./reading-passages";

const R = (
  id: string, level: ReadingLevel, topic: string, title: string, titleFa: string,
  text: string, textFa: string, gloss: [string, string][], questions: ReadingQ[],
): ReadingPassage => ({ id, level, topic, title, titleFa, text, textFa, gloss: gloss.map(([en, fa]) => ({ en, fa })), questions });

/** ۸ متن خواندنی تازه (A1 تا B2) — مکمل ۴۸ متن فعلی. */
export const READING_PASSAGES_EXTRA: ReadingPassage[] = [
  R("r-a1-cat", "A1", "حیوانات", "My Cat Mimi", "گربهٔ من میمی",
    "I have a small grey cat. Her name is Mimi. She is two years old. Mimi likes milk and fish. In the morning she sleeps on my bed. In the afternoon she plays with a red ball. She is afraid of water, so she never goes near the bath. When I come home from school, Mimi runs to the door. She is my best friend.",
    "من یک گربهٔ خاکستری کوچک دارم. اسمش میمی است. او دو سال دارد. میمی شیر و ماهی دوست دارد. صبح روی تخت من می‌خوابد. بعدازظهر با یک توپ قرمز بازی می‌کند. از آب می‌ترسد، پس هرگز نزدیک وان حمام نمی‌رود. وقتی از مدرسه به خانه می‌آیم، میمی به سمت در می‌دود. او بهترین دوست من است.",
    [["grey", "خاکستری"], ["afraid of", "ترسیده از"], ["never", "هرگز"], ["runs to", "به سمت … می‌دود"]],
    [
      { qEn: "How old is Mimi?", qFa: "میمی چند سال دارد؟", options: ["One", "Two", "Three", "Five"], answer: 1, explainFa: "متن می‌گوید «She is two years old»." },
      { qEn: "What does Mimi like to eat?", qFa: "میمی چه چیزی دوست دارد بخورد؟", options: ["Bread and tea", "Milk and fish", "Rice and meat", "Fruit"], answer: 1, explainFa: "«Mimi likes milk and fish»." },
      { qEn: "Why does Mimi stay away from the bath?", qFa: "چرا میمی از وان حمام دور می‌ماند؟", options: ["She is tired", "She is afraid of water", "She is hungry", "She is cold"], answer: 1, explainFa: "«She is afraid of water, so she never goes near the bath»." },
    ]),
  R("r-a1-rain", "A1", "هوا", "The Rainy Day", "روز بارانی",
    "Today it is raining. I cannot play outside, so I stay at home. I draw a big yellow sun on a piece of paper. My sister makes a paper boat. We put the boat in a bowl of water. Then we drink hot chocolate and read a story about a bear. In the evening the rain stops and a rainbow appears. Tomorrow we can play in the park.",
    "امروز باران می‌بارد. نمی‌توانم بیرون بازی کنم، پس خانه می‌مانم. روی یک کاغذ خورشید زرد بزرگی می‌کشم. خواهرم قایق کاغذی می‌سازد. قایق را در کاسه‌ای آب می‌گذاریم. بعد شکلات گرم می‌نوشیم و داستانی دربارهٔ یک خرس می‌خوانیم. عصر باران بند می‌آید و رنگین‌کمانی پیدا می‌شود. فردا می‌توانیم در پارک بازی کنیم.",
    [["rain", "باران"], ["draw", "نقاشی کشیدن"], ["bowl", "کاسه"], ["rainbow", "رنگین‌کمان"]],
    [
      { qEn: "Why does the writer stay at home?", qFa: "چرا نویسنده خانه می‌ماند؟", options: ["It is snowing", "It is raining", "It is late", "It is hot"], answer: 1, explainFa: "«Today it is raining… so I stay at home»." },
      { qEn: "What does the sister make?", qFa: "خواهر چه می‌سازد؟", options: ["A cake", "A paper boat", "A kite", "A card"], answer: 1, explainFa: "«My sister makes a paper boat»." },
      { qEn: "What appears in the evening?", qFa: "عصر چه چیزی پیدا می‌شود؟", options: ["A rainbow", "The moon", "A bus", "A bird"], answer: 0, explainFa: "«a rainbow appears»." },
    ]),
  R("r-a2-museum", "A2", "گردش", "A Trip to the Museum", "سفر به موزه",
    "Last Friday our class visited the city museum. We went by bus and arrived at nine o'clock. A guide showed us three big rooms. In the first room we saw old coins and letters. In the second room there were dinosaur bones. I was surprised how long a dinosaur's tail can be. In the last room we made a small clay pot with our hands. The guide told us not to touch anything without permission. We came back at two o'clock, tired but happy.",
    "جمعهٔ گذشته کلاس ما از موزهٔ شهر بازدید کرد. با اتوبوس رفتیم و ساعت نه رسیدیم. یک راهنما سه اتاق بزرگ را نشانمان داد. در اتاق اول سکه‌ها و نامه‌های قدیمی دیدیم. در اتاق دوم استخوان‌های دایناسور بود. تعجب کردم که دم دایناسور چقدر می‌تواند بلند باشد. در اتاق آخر با دست‌هایمان کوزهٔ گلی کوچکی ساختیم. راهنما گفت بدون اجازه به چیزی دست نزنیم. ساعت دو برگشتیم، خسته ولی خوشحال.",
    [["guide", "راهنما"], ["coins", "سکه‌ها"], ["bones", "استخوان‌ها"], ["permission", "اجازه"]],
    [
      { qEn: "How did the class go to the museum?", qFa: "کلاس چطور به موزه رفت؟", options: ["By train", "By bus", "On foot", "By car"], answer: 1, explainFa: "«We went by bus»." },
      { qEn: "What did they see in the second room?", qFa: "در اتاق دوم چه دیدند؟", options: ["Old coins", "Dinosaur bones", "Paintings", "Clay pots"], answer: 1, explainFa: "«In the second room there were dinosaur bones»." },
      { qEn: "What were they told not to do?", qFa: "به آن‌ها گفتند چه کاری نکنند؟", options: ["Take photos", "Touch anything without permission", "Talk loudly", "Run"], answer: 1, explainFa: "«not to touch anything without permission»." },
    ]),
  R("r-a2-garden", "A2", "خانواده", "Grandma's Garden", "باغ مادربزرگ",
    "My grandmother lives in a village. She has a small garden behind her house. In spring she plants tomatoes, cucumbers and mint. Every morning she waters the plants before breakfast. I help her in summer when I visit. My favourite job is picking strawberries, because I can eat a few! Grandma says plants need three things: sun, water and love. In autumn we collect apples and make jam. Her jam is sweeter than any jam in the shop.",
    "مادربزرگم در روستا زندگی می‌کند. پشت خانه‌اش باغ کوچکی دارد. در بهار گوجه، خیار و نعنا می‌کارد. هر صبح قبل از صبحانه به گیاهان آب می‌دهد. تابستان که به دیدنش می‌روم کمکش می‌کنم. کار مورد علاقه‌ام چیدن توت‌فرنگی است، چون می‌توانم چندتا بخورم! مادربزرگ می‌گوید گیاهان سه چیز لازم دارند: خورشید، آب و عشق. پاییز سیب جمع می‌کنیم و مربا می‌سازیم. مربای او از هر مربای فروشگاه شیرین‌تر است.",
    [["village", "روستا"], ["plants", "می‌کارد"], ["waters", "آب می‌دهد"], ["jam", "مربا"]],
    [
      { qEn: "When does Grandma plant vegetables?", qFa: "مادربزرگ کِی سبزیجات می‌کارد؟", options: ["In spring", "In summer", "In autumn", "In winter"], answer: 0, explainFa: "«In spring she plants tomatoes…»." },
      { qEn: "Why does the writer like picking strawberries?", qFa: "چرا نویسنده چیدن توت‌فرنگی را دوست دارد؟", options: ["It is easy", "He can eat a few", "They are heavy", "Grandma pays him"], answer: 1, explainFa: "«because I can eat a few!»." },
      { qEn: "What do they make in autumn?", qFa: "پاییز چه درست می‌کنند؟", options: ["Bread", "Jam", "Juice", "Soup"], answer: 1, explainFa: "«we collect apples and make jam»." },
    ]),
  R("r-b1-code", "B1", "فناوری", "Learning to Code", "یادگیری برنامه‌نویسی",
    "Two years ago I thought coding was only for scientists. Then my school started a weekly club, and I joined out of curiosity. At first my programs did not work, and I wanted to quit. My teacher told me that mistakes are part of the process: every error message is a clue, not a punishment. I learned to read those messages slowly and to test one small change at a time. Last month I built a simple app that reminds my family to water the plants. It is not perfect, but it works, and I made it myself.",
    "دو سال پیش فکر می‌کردم برنامه‌نویسی فقط برای دانشمندان است. بعد مدرسه‌ام باشگاه هفتگی راه انداخت و من از روی کنجکاوی عضو شدم. اول برنامه‌هایم کار نمی‌کرد و می‌خواستم رها کنم. معلمم گفت اشتباه‌ها بخشی از مسیرند: هر پیام خطا یک سرنخ است، نه یک تنبیه. یاد گرفتم آن پیام‌ها را آهسته بخوانم و هر بار یک تغییر کوچک را آزمایش کنم. ماه گذشته برنامه‌ای ساده ساختم که به خانواده‌ام یادآوری می‌کند به گیاهان آب بدهند. بی‌عیب نیست، ولی کار می‌کند و خودم ساختمش.",
    [["curiosity", "کنجکاوی"], ["quit", "رها کردن"], ["clue", "سرنخ"], ["reminds", "یادآوری می‌کند"]],
    [
      { qEn: "Why did the writer join the coding club?", qFa: "چرا نویسنده به باشگاه برنامه‌نویسی پیوست؟", options: ["To get a prize", "Out of curiosity", "Because a friend asked", "To avoid homework"], answer: 1, explainFa: "«I joined out of curiosity»." },
      { qEn: "What did the teacher say about mistakes?", qFa: "معلم دربارهٔ اشتباه‌ها چه گفت؟", options: ["They should be avoided", "They are a waste of time", "Every error message is a clue", "Only clever people make them"], answer: 2, explainFa: "«every error message is a clue, not a punishment»." },
      { qEn: "What does the app the writer built do?", qFa: "برنامه‌ای که ساخت چه کاری می‌کند؟", options: ["Plays music", "Reminds the family to water plants", "Teaches maths", "Sends emails"], answer: 1, explainFa: "«reminds my family to water the plants»." },
    ]),
  R("r-b1-penfriend", "B1", "فرهنگ", "A Letter from a Pen Friend", "نامه‌ای از دوست مکاتبه‌ای",
    "Dear Sara, Thank you for your letter and the photo of your school. Life here in Kyoto is busy but calm. I go to school by bicycle, and in spring the streets are full of pink blossoms. You asked about our food. My favourite dish is ramen; my father makes it on Sundays, and the kitchen smells wonderful for hours. Next month our class will hold an international day. Each student will present a country, and I have chosen Iran. Could you tell me three things that surprise visitors about your city? I want to be accurate, not just repeat what I read online. Write soon, Yuki.",
    "سارای عزیز، ممنون از نامه‌ات و عکس مدرسه‌ات. زندگی اینجا در کیوتو پرمشغله ولی آرام است. با دوچرخه به مدرسه می‌روم و در بهار خیابان‌ها پر از شکوفه‌های صورتی است. دربارهٔ غذای ما پرسیدی. غذای مورد علاقه‌ام رامن است؛ پدرم یکشنبه‌ها درستش می‌کند و آشپزخانه ساعت‌ها بوی خوب می‌دهد. ماه بعد کلاسمان روز بین‌المللی برگزار می‌کند. هر دانش‌آموز یک کشور را معرفی می‌کند و من ایران را انتخاب کرده‌ام. می‌توانی سه چیزی بگویی که بازدیدکنندگان را در شهرت شگفت‌زده می‌کند؟ می‌خواهم دقیق باشم، نه فقط چیزی که آنلاین خوانده‌ام را تکرار کنم. زود بنویس، یوکی.",
    [["blossoms", "شکوفه‌ها"], ["dish", "غذا"], ["accurate", "دقیق"], ["visitors", "بازدیدکنندگان"]],
    [
      { qEn: "How does Yuki go to school?", qFa: "یوکی چطور به مدرسه می‌رود؟", options: ["By bus", "By bicycle", "On foot", "By train"], answer: 1, explainFa: "«I go to school by bicycle»." },
      { qEn: "Why does Yuki write about ramen?", qFa: "چرا یوکی دربارهٔ رامن می‌نویسد؟", options: ["Sara asked about food", "It is cheap", "He cooks it daily", "It is a school project"], answer: 0, explainFa: "«You asked about our food»." },
      { qEn: "What does Yuki ask Sara to do?", qFa: "یوکی از سارا چه می‌خواهد؟", options: ["Send a photo", "Describe three surprising things about her city", "Visit Kyoto", "Write in Japanese"], answer: 1, explainFa: "«Could you tell me three things that surprise visitors about your city?»." },
    ]),
  R("r-b2-fashion", "B2", "محیط زیست", "The Cost of Fast Fashion", "هزینهٔ مد سریع",
    "Cheap clothes have never been easier to buy. A new T-shirt may cost less than a sandwich, yet someone, somewhere, pays the real price. Producing a single cotton shirt can require thousands of litres of water, and dyeing it may pollute rivers near factories. When the trend changes, many of these clothes are thrown away after a few months. Campaigners argue that the solution is not simply to stop shopping, but to buy less and keep things longer. Repairing a jacket or swapping clothes with friends reduces waste and often saves money too. The question is whether shoppers are willing to change habits that feel convenient.",
    "خرید لباس ارزان هرگز این‌قدر آسان نبوده است. یک تی‌شرت نو ممکن است از یک ساندویچ ارزان‌تر باشد، اما کسی، جایی، بهای واقعی را می‌پردازد. تولید یک پیراهن نخی می‌تواند هزاران لیتر آب بخواهد و رنگ کردنش ممکن است رودخانه‌های نزدیک کارخانه‌ها را آلوده کند. وقتی مد عوض می‌شود، بسیاری از این لباس‌ها بعد از چند ماه دور ریخته می‌شوند. فعالان می‌گویند راه‌حل فقط دست کشیدن از خرید نیست، بلکه کمتر خریدن و بیشتر نگه داشتن است. تعمیر یک کاپشن یا تبادل لباس با دوستان، دورریز را کم می‌کند و اغلب در پول هم صرفه‌جویی می‌کند. پرسش این است که آیا خریداران حاضرند عادت‌هایی را که راحت به نظر می‌رسند تغییر دهند.",
    [["dyeing", "رنگ کردن"], ["pollute", "آلوده کردن"], ["campaigners", "فعالان"], ["swapping", "تبادل کردن"]],
    [
      { qEn: "What is the main problem described in the text?", qFa: "مشکل اصلی متن چیست؟", options: ["Clothes are too expensive", "Fast fashion harms water and creates waste", "Factories are too slow", "Cotton is hard to find"], answer: 1, explainFa: "متن به مصرف آب، آلودگی و دورریز اشاره می‌کند." },
      { qEn: "What solution do campaigners suggest?", qFa: "فعالان چه راه‌حلی پیشنهاد می‌کنند؟", options: ["Never buy clothes again", "Buy less and keep clothes longer", "Buy only foreign brands", "Close all factories"], answer: 1, explainFa: "«buy less and keep things longer»." },
      { qEn: "What does the last sentence suggest?", qFa: "جملهٔ آخر چه چیزی را نشان می‌دهد؟", options: ["Change is easy", "Habits are hard to change even when people know the cost", "Shopping is always wrong", "Repairing is impossible"], answer: 1, explainFa: "«whether shoppers are willing to change habits that feel convenient»." },
    ]),
  R("r-b2-sleep-matters", "B2", "سلامت", "Why Sleep Matters", "چرا خواب مهم است",
    "Students often treat sleep as something they can borrow against, like money. They stay up late to study and promise to catch up at the weekend. Research suggests this trade is a poor one. During deep sleep the brain replays what we learned, moving information into long-term memory; without it, hours of revision can vanish. Lack of sleep also weakens attention and patience, which explains why tired people snap at friends over small things. Experts recommend a regular schedule, dim light in the evening and no screens for an hour before bed. None of this is exciting advice, but it is far cheaper than the alternatives.",
    "دانش‌آموزان اغلب با خواب مثل پولی رفتار می‌کنند که می‌توانند قرض بگیرند. تا دیروقت بیدار می‌مانند تا درس بخوانند و قول می‌دهند آخر هفته جبران کنند. پژوهش‌ها نشان می‌دهد این معامله بدی است. در خواب عمیق، مغز آنچه را یاد گرفته‌ایم بازپخش می‌کند و اطلاعات را به حافظهٔ بلندمدت می‌برد؛ بدون آن، ساعت‌ها مرور می‌تواند از بین برود. کم‌خوابی توجه و صبر را هم ضعیف می‌کند، و همین توضیح می‌دهد چرا آدم‌های خسته سر چیزهای کوچک به دوستانشان تند می‌شوند. کارشناسان برنامهٔ منظم، نور کم در عصر و دوری از نمایشگرها یک ساعت قبل از خواب را توصیه می‌کنند. هیچ‌کدام از این توصیه‌ها هیجان‌انگیز نیست، اما بسیار ارزان‌تر از جایگزین‌هایش است.",
    [["borrow against", "قرض گرفتن در برابر"], ["revision", "مرور"], ["snap at", "تند شدن با"], ["dim", "کم‌نور"]],
    [
      { qEn: "What comparison does the text make in the first sentence?", qFa: "متن در جملهٔ اول چه مقایسه‌ای می‌کند؟", options: ["Sleep and food", "Sleep and money", "Study and sport", "Memory and light"], answer: 1, explainFa: "«treat sleep as something they can borrow against, like money»." },
      { qEn: "What happens during deep sleep?", qFa: "در خواب عمیق چه اتفاقی می‌افتد؟", options: ["The brain replays what we learned", "The body stops working", "Memory disappears", "We dream about money"], answer: 0, explainFa: "«the brain replays what we learned, moving information into long-term memory»." },
      { qEn: "Which advice is NOT mentioned?", qFa: "کدام توصیه ذکر نشده است؟", options: ["A regular schedule", "Dim light in the evening", "No screens before bed", "Sleeping in on weekends"], answer: 3, explainFa: "متن به برنامهٔ منظم، نور کم و دوری از نمایشگر اشاره می‌کند، نه خوابیدن تا دیروقت آخر هفته." },
    ]),
];
