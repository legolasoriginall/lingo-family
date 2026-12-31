/** آزمون تطبیقی دورهٔ صفر تا صد: سؤال‌های سادهٔ مرور برای درس‌های ضعیف و سؤال‌های سخت‌تر برای درس‌های قوی. */
import type { HeroLesson, HeroQuiz } from "./hero-course";

export type HeroQuizAttempt = { correct: number; total: number; at?: number };
export type HeroQuizStat = HeroQuizAttempt & { history?: HeroQuizAttempt[] };
export type QuizMode = "none" | "normal" | "weak" | "strong";
export const HERO_QUIZ_HISTORY_LIMIT = 8;

/** برای هر درس: ۲ سؤال ساده (مرور) و ۲ سؤال سخت (چالش). */
export const HERO_QUIZ_EXTRAS: Record<string, { easy: HeroQuiz[]; hard: HeroQuiz[] }> = {
  "a1-hello": {
    easy: [
      { q: "«I am fine, thanks.» یعنی چه؟", options: ["حالم خوب است، ممنون", "اسم من سارا است", "او دوست من است", "خداحافظ"], answer: 0, explain: "fine یعنی خوب؛ thanks یعنی ممنون." },
      { q: "کدام کلمه یعنی «معلم»؟", options: ["student", "teacher", "friend", "name"], answer: 1, explain: "teacher یعنی معلم." },
    ],
    hard: [
      { q: "جای خالی: My friend ___ from Iran.", options: ["am", "is", "are", "be"], answer: 1, explain: "friend سوم‌شخص مفرد است → is." },
      { q: "کدام جمله برای معرفی دوست درست است؟", options: ["This is my friend. He is a doctor.", "This are my friend. He am a doctor.", "This is my friend. He are a doctor.", "This my friend is. He is doctor."], answer: 0, explain: "This is ... + He is ...." },
    ],
  },
  "a1-alphabet": {
    easy: [
      { q: "«How do you spell it?» یعنی چه؟", options: ["چطور هجی می‌شود؟", "قیمتش چند است؟", "اسمت چیست؟", "حالت چطور است؟"], answer: 0, explain: "spell یعنی هجی کردن." },
      { q: "کدام حرف صدادار است؟", options: ["B", "C", "E", "D"], answer: 2, explain: "A, E, I, O, U صدادارند." },
    ],
    hard: [
      { q: "کلمهٔ «book» چند حرف دارد؟", options: ["سه", "چهار", "پنج", "شش"], answer: 1, explain: "b-o-o-k چهار حرف دارد." },
      { q: "کدام جمله درست است؟ (پرسش املا)", options: ["How do you spell your name?", "How you spell your name?", "How do spell your name?", "How does you spell your name?"], answer: 0, explain: "الگو: How do you spell ...?" },
    ],
  },
  "a1-numbers": {
    easy: [
      { q: "«twenty» یعنی چه؟", options: ["دوازده", "بیست", "سی", "پنجاه"], answer: 1, explain: "twenty یعنی ۲۰." },
      { q: "کدام جمله برای سن درست است؟", options: ["I am ten years old.", "I have ten years old.", "I has ten years.", "I am ten years."], answer: 0, explain: "برای سن از am/is/are استفاده می‌کنیم." },
    ],
    hard: [
      { q: "املا درست ۵۰ کدام است؟", options: ["fifty", "fivety", "fiftey", "fivteen"], answer: 0, explain: "۵۰ = fifty." },
      { q: "جای خالی: My sister ___ fifteen years old.", options: ["am", "is", "are", "have"], answer: 1, explain: "sister سوم‌شخص مفرد است → is." },
    ],
  },
  "a1-family": {
    easy: [
      { q: "«sister» یعنی چه؟", options: ["برادر", "خواهر", "مادر", "پدر"], answer: 1, explain: "sister یعنی خواهر." },
      { q: "«I have a brother.» یعنی چه؟", options: ["یک برادر دارم.", "برادرم است.", "برادری ندارم.", "برادرم اینجاست."], answer: 0, explain: "have یعنی داشتن." },
    ],
    hard: [
      { q: "جای خالی: Does she ___ a car?", options: ["has", "have", "having", "is"], answer: 1, explain: "بعد از does فعل ساده می‌آید." },
      { q: "کدام جمله مالکیت را درست نشان می‌دهد؟", options: ["Their house is big.", "Theirs house is big.", "Them house is big.", "They house is big."], answer: 0, explain: "مالکیت با their + اسم." },
    ],
  },
  "a1-colors-objects": {
    easy: [
      { q: "«blue» یعنی چه؟", options: ["قرمز", "آبی", "سبز", "زرد"], answer: 1, explain: "blue یعنی آبی." },
      { q: "کدام جمله درست است؟ (a / an)", options: ["a orange bag", "an orange bag", "an blue bag", "a apple"], answer: 1, explain: "orange با صدادار شروع می‌شود → an." },
    ],
    hard: [
      { q: "جای خالی: What color ___ your shoes?", options: ["is", "are", "do", "does"], answer: 1, explain: "shoes جمع است → are." },
      { q: "ترجمهٔ «این مدادهای جدید من هستند.» کدام است؟", options: ["These are my new pencils.", "This are my new pencils.", "These is my new pencils.", "These my new pencils are."], answer: 0, explain: "These با جمع و are." },
    ],
  },
  "a2-routine": {
    easy: [
      { q: "«usually» یعنی چه؟", options: ["هرگز", "معمولاً", "همیشه", "گاهی"], answer: 1, explain: "usually یعنی معمولاً." },
      { q: "کدام کلمه یعنی «هرگز»؟", options: ["always", "sometimes", "never", "usually"], answer: 2, explain: "never یعنی هرگز." },
    ],
    hard: [
      { q: "جای خالی: She ___ (watch) TV every evening.", options: ["watch", "watches", "watching", "is watch"], answer: 1, explain: "با she فعل s می‌گیرد." },
      { q: "کدام جمله قید «never» را در جای درست دارد؟", options: ["He is never late.", "He never is late.", "Never he is late.", "He is late never."], answer: 0, explain: "قید تکرار بعد از to be می‌آید." },
    ],
  },
  "a2-past": {
    easy: [
      { q: "گذشتهٔ «go» کدام است؟", options: ["goed", "went", "gone", "goes"], answer: 1, explain: "go → went." },
      { q: "«Did you watch the match?» یعنی چه؟", options: ["مسابقه را دیدی؟", "مسابقه را می‌بینی؟", "مسابقه چند است؟", "کجا مسابقه است؟"], answer: 0, explain: "Did you ...? سؤال گذشته است." },
    ],
    hard: [
      { q: "جای خالی: We ___ (not / go) to school yesterday.", options: ["did not went", "did not go", "do not go", "was not go"], answer: 1, explain: "بعد از did not فعل ساده می‌آید." },
      { q: "کدام سؤال گذشته درست است؟", options: ["Where did you went?", "Where did you go?", "Where you did go?", "Where did went you?"], answer: 1, explain: "ترتیب: Where + did + فاعل + فعل ساده." },
    ],
  },
  "a2-shopping": {
    easy: [
      { q: "«How much is it?» یعنی چه؟", options: ["قیمتش چند است؟", "چند تا است؟", "کجاست؟", "چه رنگی است؟"], answer: 0, explain: "How much برای قیمت است." },
      { q: "کدام عبارت یعنی «پرداخت با کارت»؟", options: ["pay in cash", "pay by card", "pay now", "pay much"], answer: 1, explain: "pay by card = با کارت پرداخت کردن." },
    ],
    hard: [
      { q: "جای خالی: How much ___ this jacket?", options: ["is", "are", "do", "does"], answer: 0, explain: "jacket مفرد است → is." },
      { q: "کدام جمله مؤدبانه‌تر است؟", options: ["I want this.", "I would like this, please.", "Give me this.", "This, now."], answer: 1, explain: "I would like ... مؤدبانه‌تر از I want است." },
    ],
  },
  "a2-directions": {
    easy: [
      { q: "«turn left» یعنی چه؟", options: ["به راست بپیچ", "به چپ بپیچ", "مستقیم برو", "بایست"], answer: 1, explain: "left یعنی چپ." },
      { q: "کدام کلمه یعنی «کنار»؟", options: ["behind", "next to", "across", "between"], answer: 1, explain: "next to یعنی کنارِ." },
    ],
    hard: [
      { q: "جای خالی: The pharmacy is ___ to the bakery.", options: ["next", "across", "behind", "front"], answer: 0, explain: "next to = کنار." },
      { q: "برای پرسیدن مسیر کدام جمله درست است؟", options: ["How do I get to the bank?", "How I get to the bank?", "How do I getting to the bank?", "How get to the bank?"], answer: 0, explain: "الگو: How do I get to ...?" },
    ],
  },
  "a2-weather": {
    easy: [
      { q: "«It is rainy.» یعنی چه؟", options: ["بارانی است", "آفتابی است", "برفی است", "مه‌آلود است"], answer: 0, explain: "rainy یعنی بارانی." },
      { q: "کدام کلمه یعنی «باد»؟", options: ["cold", "windy", "foggy", "snowy"], answer: 1, explain: "windy یعنی بادی." },
    ],
    hard: [
      { q: "جای خالی: What is the weather ___ today?", options: ["like", "likes", "is like", "liking"], answer: 0, explain: "الگوی ثابت: What is the weather like?" },
      { q: "کدام جمله درست است؟ (when)", options: ["When it rains, we stay home.", "When it rain, we stay home.", "When it is rain, we stay home.", "When rains, we stay home."], answer: 0, explain: "با it فعل s می‌گیرد: rains." },
    ],
  },
  "b1-opinion": {
    easy: [
      { q: "«In my opinion» یعنی چه؟", options: ["به نظر من", "به هر حال", "در نتیجه", "برای مثال"], answer: 0, explain: "in my opinion یعنی به نظر من." },
      { q: "«because» چه چیزی را بیان می‌کند؟", options: ["دلیل", "نتیجه", "زمان", "تضاد"], answer: 0, explain: "because دلیل را بیان می‌کند." },
    ],
    hard: [
      { q: "جای خالی: I think ___ learning online saves time.", options: ["what", "that", "which", "who"], answer: 1, explain: "I think that + جمله." },
      { q: "کدام جمله دلیل را بیان می‌کند؟", options: ["I like it.", "I like it because it is cheap.", "I like it, but it is cheap.", "Do you like it?"], answer: 1, explain: "because دلیل را بیان می‌کند." },
    ],
  },
  "b1-present-perfect": {
    easy: [
      { q: "«Have you ever tried Japanese food?» یعنی چه؟", options: ["تا حالا غذای ژاپنی امتحان کرده‌ای؟", "غذای ژاپنی دوست داری؟", "غذای ژاپنی می‌خوری؟", "غذای ژاپنی چه قیمتی دارد؟"], answer: 0, explain: "ever یعنی تا حالا." },
      { q: "کدام کلمه یعنی «از (نقطهٔ شروع)»؟", options: ["for", "since", "ever", "never"], answer: 1, explain: "since نقطهٔ شروع را نشان می‌دهد." },
    ],
    hard: [
      { q: "جای خالی: She ___ been to Paris twice.", options: ["have", "has", "is", "was"], answer: 1, explain: "با she از has استفاده می‌کنیم." },
      { q: "جای خالی: I have known him ___ ten years.", options: ["since", "for", "from", "during"], answer: 1, explain: "for + مدت زمان." },
    ],
  },
  "b1-future": {
    easy: [
      { q: "«I will call you.» یعنی چه؟", options: ["بهت زنگ می‌زنم", "بهت زنگ زدم", "بهت زنگ نمی‌زنم", "در حال زنگ زدنم"], answer: 0, explain: "will برای آینده است." },
      { q: "«be going to» برای کدام مورد است؟", options: ["برنامهٔ قبلی", "تصمیم لحظه‌ای", "اتفاق گذشته", "عادت روزانه"], answer: 0, explain: "be going to برای برنامهٔ از قبل است." },
    ],
    hard: [
      { q: "جای خالی: Look at those clouds! It ___ rain.", options: ["will", "is going to", "goes to", "is"], answer: 1, explain: "شواهد فعلی → be going to." },
      { q: "کدام جمله برای قرار قطعی درست است؟", options: ["I am meeting him tomorrow.", "I meet him tomorrow.", "I am meet him tomorrow.", "I will meeting him tomorrow."], answer: 0, explain: "حال استمراری برای قرار قطعی." },
    ],
  },
  "b1-health": {
    easy: [
      { q: "«I have a headache.» یعنی چه؟", options: ["سردرد دارم", "گلودرد دارم", "تب دارم", "سرفه دارم"], answer: 0, explain: "headache یعنی سردرد." },
      { q: "کدام کلمه توصیه می‌کند؟", options: ["mustn't", "should", "never", "was"], answer: 1, explain: "should برای توصیه است." },
    ],
    hard: [
      { q: "جای خالی: I have had a sore throat ___ Tuesday.", options: ["for", "since", "from", "at"], answer: 1, explain: "since + نقطهٔ شروع." },
      { q: "کدام جمله با should درست است؟", options: ["You should to rest.", "You should rest.", "You should resting.", "You should rests."], answer: 1, explain: "بعد از should فعل ساده می‌آید." },
    ],
  },
  "b1-travel": {
    easy: [
      { q: "«trip» یعنی چه؟", options: ["سفر کوتاه", "مسیر طولانی", "بلیت", "هتل"], answer: 0, explain: "trip سفر کوتاه است؛ journey مسیر." },
      { q: "«book a room» یعنی چه؟", options: ["اتاق رزرو کردن", "اتاق تمیز کردن", "اتاق عوض کردن", "اتاق خریدن"], answer: 0, explain: "book یعنی رزرو کردن." },
    ],
    hard: [
      { q: "جای خالی: I would like to book a double room ___ three nights.", options: ["since", "for", "during", "at"], answer: 1, explain: "for + مدت." },
      { q: "جای خالی: Our flight was ___ , so we missed the last train.", options: ["delayed", "delay", "delaying", "delays"], answer: 0, explain: "was delayed = تأخیر داشت." },
    ],
  },
  "b2-conditionals": {
    easy: [
      { q: "کدام جمله شرطی نوع ۱ است؟", options: ["If it rains, we will stay home.", "If it rained, we would stay home.", "If it had rained, we would have stayed home.", "It rains yesterday."], answer: 0, explain: "نوع ۱: حال ساده + will." },
      { q: "«If I were you» یعنی چه؟", options: ["اگر جای تو بودم", "اگر تو بودی", "اگر من هستم", "اگر می‌شدم"], answer: 0, explain: "If I were you یعنی اگر جای تو بودم." },
    ],
    hard: [
      { q: "جای خالی: If I ___ more time, I would learn another language.", options: ["have", "had", "has", "will have"], answer: 1, explain: "نوع ۲: گذشتهٔ ساده + would." },
      { q: "جای خالی: If we had left earlier, we ___ missed the train.", options: ["would not have", "would not", "will not have", "did not"], answer: 0, explain: "نوع ۳: would have + قسمت سوم." },
    ],
  },
  "b2-passive": {
    easy: [
      { q: "«The bridge was built in 1920.» یعنی چه؟", options: ["پل در سال ۱۹۲۰ ساخته شد.", "پل در سال ۱۹۲۰ ساخته می‌شود.", "پل در سال 1920 ساخته خواهد شد.", "پل در سال ۱۹۲۰ خراب شد."], answer: 0, explain: "was built یعنی ساخته شد." },
      { q: "ساخت مجهول با چه چیزی ساخته می‌شود؟", options: ["have + فعل ساده", "be + قسمت سوم فعل", "will + ing", "to + فعل"], answer: 1, explain: "مجهول: be + past participle." },
    ],
    hard: [
      { q: "کدام جملهٔ مجهول درست است؟ (حال ساده)", options: ["Cars are made here.", "Cars is made here.", "Cars are make here.", "Cars made here are."], answer: 0, explain: "جمع + are + قسمت سوم." },
      { q: "کدام جملهٔ مجهول درست است؟ (آینده)", options: ["The results will announced on Monday.", "The results will be announced on Monday.", "The results will be announce on Monday.", "The results are will announced."], answer: 1, explain: "will + be + قسمت سوم." },
    ],
  },
  "b2-formal": {
    easy: [
      { q: "«I look forward to hearing from you.» یعنی چه؟", options: ["مشتاق شنیدن خبرت هستم.", "به شنیدن حرف تو فکر می‌کنم.", "از تو می‌شنوم.", "به جلو نگاه می‌کنم."], answer: 0, explain: "این عبارت پایان رسمی ایمیل است." },
      { q: "کدام شروع برای ایمیل رسمی مناسب است؟", options: ["Hey!", "Dear Mr Adams,", "What's up?", "Hi buddy,"], answer: 1, explain: "Dear + نام خانوادگی رسمی است." },
    ],
    hard: [
      { q: "جای خالی: I look forward to ___ from you.", options: ["hear", "hearing", "heard", "hears"], answer: 1, explain: "بعد از to فعل + ing." },
      { q: "کدام درخواست مؤدبانه‌تر است؟", options: ["Send the file.", "Send the file now.", "Could you please send me the file?", "You must send the file."], answer: 2, explain: "Could you please ... مؤدبانه‌ترین شکل است." },
    ],
  },
  "b2-reported": {
    easy: [
      { q: "«She said that she was tired.» یعنی چه؟", options: ["او گفت خسته است.", "او گفت خسته بود.", "او خسته است.", "او می‌گوید خسته شوم."], answer: 0, explain: "در فارسی نقل قول با زمان حال بیان می‌شود." },
      { q: "در نقل قول، فعل «is» چه می‌شود؟", options: ["می‌ماند is", "was", "will be", "has been"], answer: 1, explain: "is → was." },
    ],
    hard: [
      { q: "نقل قول جملهٔ «He said, 'I will come.'» کدام است؟", options: ["He said he will come.", "He said he would come.", "He said he comes.", "He said he coming."], answer: 1, explain: "will → would." },
      { q: "جای خالی: She asked ___ I was ready.", options: ["that", "if", "what", "who"], answer: 1, explain: "برای سؤال بله/خیر از if استفاده می‌کنیم." },
    ],
  },
  "b2-argument": {
    easy: [
      { q: "«In conclusion» یعنی چه؟", options: ["در نتیجه", "برای مثال", "در ابتدا", "از طرف دیگر"], answer: 0, explain: "in conclusion یعنی در نتیجه/جمع‌بندی." },
      { q: "مقالهٔ استدلالی به چه چیزی نیاز دارد؟", options: ["فقط نظر", "نظر + دلیل + مثال", "فقط مثال", "فقط نتیجه‌گیری"], answer: 1, explain: "نظر بدون دلیل کافی نیست." },
    ],
    hard: [
      { q: "کدام عبارت شروع دلیل اول است؟", options: ["Finally", "Firstly", "In conclusion", "However"], answer: 1, explain: "Firstly یعنی اول." },
      { q: "کدام جمله نتیجه‌گیری است؟", options: ["Firstly, buses are cheap.", "For example, more buses mean fewer cars.", "In conclusion, the benefits outweigh the costs.", "In my opinion, traffic is bad."], answer: 2, explain: "In conclusion جملهٔ نتیجه‌گیری است." },
    ],
  },
  "c1-linking": {
    easy: [
      { q: "«however» چه رابطه‌ای می‌سازد؟", options: ["تضاد", "نتیجه", "اضافه", "مثال"], answer: 0, explain: "however تضاد را نشان می‌دهد." },
      { q: "«therefore» یعنی چه؟", options: ["با این حال", "بنابراین", "علاوه بر این", "مثلاً"], answer: 1, explain: "therefore یعنی بنابراین." },
    ],
    hard: [
      { q: "جای خالی: The roads were blocked; ___, we arrived very late.", options: ["however", "consequently", "moreover", "whereas"], answer: 1, explain: "نتیجه → consequently." },
      { q: "کدام کلمه به «اضافه» اشاره دارد؟", options: ["nevertheless", "furthermore", "therefore", "whereas"], answer: 1, explain: "furthermore = علاوه بر این." },
    ],
  },
  "c1-hedging": {
    easy: [
      { q: "«The data suggest that ...» چه لحنی دارد؟", options: ["محتاطانه", "مطلق و قطعی", "شوخ", "رسمی و خشک"], answer: 0, explain: "suggest نشان می‌دهد ادعا قطعی نیست." },
      { q: "«It seems that» یعنی چه؟", options: ["به نظر می‌رسد که", "ثابت شده که", "هرگز", "باید"], answer: 0, explain: "It seems that یعنی به نظر می‌رسد." },
    ],
    hard: [
      { q: "جمله را نرم کن: This is wrong. → This ___ be wrong.", options: ["must", "might", "will", "is"], answer: 1, explain: "might احتمال را نرم می‌کند." },
      { q: "«tend to» در جمله چه نقشی دارد؟", options: ["بیان قطعیت", "نرم کردن ادعا", "منفی کردن", "سؤال ساختن"], answer: 1, explain: "tend to = گرایش دارد؛ ادعا را نرم می‌کند." },
    ],
  },
  "c1-phrasal": {
    easy: [
      { q: "«put off» یعنی چه؟", options: ["به تعویق انداختن", "لغو کردن", "روشن کردن", "هم‌سطح شدن"], answer: 0, explain: "put off یعنی به تعویق انداختن." },
      { q: "«catch up with» یعنی چه؟", options: ["هم‌سطح شدن با", "گرفتن و انداختن", "عقب افتادن از", "صبر کردن"], answer: 0, explain: "catch up with یعنی هم‌سطح شدن با." },
    ],
    hard: [
      { q: "کدام جمله با فعل عبارتی جداپذیر درست است؟", options: ["They called the meeting off.", "They called off it.", "They call off the meeting yesterday.", "They called off to the meeting."], answer: 0, explain: "با اسم می‌توان off را آخر آورد؛ با ضمیر: call it off." },
      { q: "جای خالی: It took me a while to ___ with the new system.", options: ["catch up", "call off", "turn off", "put off"], answer: 0, explain: "catch up with = هم‌سطح شدن با." },
    ],
  },
  "c1-collocations": {
    easy: [
      { q: "«make a decision» یعنی چه؟", options: ["تصمیم گرفتن", "تصمیم داشتن", "تصمیم دادن", "تصمیم خریدن"], answer: 0, explain: "make a decision = تصمیم گرفتن." },
      { q: "«heavy rain» یعنی چه؟", options: ["باران شدید", "باران سبک", "ابر سنگین", "هوای سرد"], answer: 0, explain: "heavy rain یعنی باران شدید." },
    ],
    hard: [
      { q: "کدام ترکیب طبیعی است؟ (مسئولیت)", options: ["take responsibility", "make responsibility", "do responsibility", "give responsibility"], answer: 0, explain: "take responsibility = مسئولیت پذیرفتن." },
      { q: "جای خالی: We need to ___ a decision before Friday.", options: ["do", "make", "take", "get"], answer: 1, explain: "make a decision ترکیب طبیعی است." },
    ],
  },
  "c1-argument": {
    easy: [
      { q: "«Critics argue that ...» یعنی چه؟", options: ["منتقدان می‌گویند که ...", "همه قبول دارند که ...", "هیچ‌کس نمی‌گوید ...", "مخالفان ساکت‌اند."], answer: 0, explain: "critics یعنی منتقدان؛ argue یعنی استدلال کردن." },
      { q: "«overlook» یعنی چه؟", options: ["نادیده گرفتن", "بررسی کردن", "تکرار کردن", "اثبات کردن"], answer: 0, explain: "overlook یعنی نادیده گرفتن." },
    ],
    hard: [
      { q: "جای خالی: Critics ___ that remote work reduces teamwork.", options: ["argue", "argues", "arguing", "argued"], answer: 0, explain: "Critics جمع است → argue." },
      { q: "جای خالی: While the cost is high, the long-term savings ___ significant.", options: ["remains", "remain", "is remaining", "remaining"], answer: 1, explain: "savings جمع است → remain." },
    ],
  },
  "c2-register": {
    easy: [
      { q: "«We regret to inform you ...» چه لحنی دارد؟", options: ["رسمی", "خودمانی", "شوخ", "محاوره‌ای"], answer: 0, explain: "این عبارت رسمی است." },
      { q: "«discover» معادل رسمی کدام واژه است؟", options: ["find out", "put off", "kids", "sorry"], answer: 0, explain: "discover رسمی‌تر از find out است." },
    ],
    hard: [
      { q: "معادل رسمی «put off» کدام است؟", options: ["postpone", "stop", "delay it", "push"], answer: 0, explain: "postpone رسمی‌تر است." },
      { q: "کدام جمله خودمانی‌تر است؟", options: ["We regret to inform you that the event has been postponed.", "Sorry, they've pushed the event back.", "The event has been cancelled.", "Please be advised of the change."], answer: 1, explain: "فعل عبارتی pushed back خودمانی است." },
    ],
  },
  "c2-idioms": {
    easy: [
      { q: "«break the ice» یعنی چه؟", options: ["شروع گفتگو در جمع", "شکستن یخ واقعی", "پایان مهمانی", "پختن غذا"], answer: 0, explain: "یعنی شکستن سکوت و شروع مکالمه." },
      { q: "کدام اصطلاح یعنی «راز را لو دادن»؟", options: ["break the ice", "let the cat out of the bag", "on the back burner", "catch up"], answer: 1, explain: "let the cat out of the bag = راز را لو دادن." },
    ],
    hard: [
      { q: "کدام جمله معنای «let the cat out of the bag» را دارد؟", options: ["She told everyone about the surprise.", "She bought a cat.", "She kept the secret.", "She forgot the bag."], answer: 0, explain: "یعنی راز را لو داد." },
      { q: "«She broke the ice at the meeting.» یعنی چه؟", options: ["او در جلسه سکوت را شکست و گفتگو را شروع کرد.", "او جلسه را بهم زد.", "او یخ جلسه را شکست.", "او جلسه را لغو کرد."], answer: 0, explain: "break the ice یعنی شروع کردن گفتگو." },
    ],
  },
  "c2-style": {
    easy: [
      { q: "وارونگی در «Never have I seen ...» با چه چیزی ساخته شده؟", options: ["فعل کمکی پیش از فاعل", "فاعل پیش از فعل", "قید در آخر جمله", "حذف فعل"], answer: 0, explain: "بعد از Never فعل کمکی پیش از فاعل می‌آید." },
      { q: "«Not only ... but also» چه معنایی می‌دهد؟", options: ["تأکید و افزودن", "مخالفت", "پرسش", "منفی کردن"], answer: 0, explain: "برای تأکید و افزودن نکتهٔ دوم است." },
    ],
    hard: [
      { q: "جای خالی: Never ___ I heard such a story.", options: ["have", "has", "had", "am"], answer: 0, explain: "بعد از Never فعل کمکی پیش از فاعل می‌آید." },
      { q: "کدام جمله درست است؟ (Not only ... but also)", options: ["Not only was he tired, but he was also hungry.", "Not only he was tired, but also hungry.", "Not only were he tired, but he was hungry.", "Not only he tired, but he hungry."], answer: 0, explain: "بعد از Not only وارونگی می‌آید: Not only was he ...." },
    ],
  },
  "c2-connotation": {
    easy: [
      { q: "کدام واژه بار مثبت دارد؟ (لاغر)", options: ["skinny", "slim", "stubborn", "careless"], answer: 1, explain: "slim خنثی/مثبت است؛ skinny منفی." },
      { q: "«small but cozy» یعنی چه؟", options: ["کوچک اما دنج", "کوچک و سرد", "بزرگ و شلوغ", "تاریک و ترسناک"], answer: 0, explain: "cozy یعنی دنج و گرم." },
    ],
    hard: [
      { q: "«He is confident, not arrogant.» یعنی چه؟", options: ["او با اعتماد به نفس است، نه متکبر.", "او متکبر است، نه با اعتماد به نفس.", "او خجالتی است.", "او مغرور است."], answer: 0, explain: "confident مثبت است و arrogant منفی." },
      { q: "کدام واژه بار مثبت دارد؟ (سرسخت/مصمم)", options: ["stubborn", "determined", "lazy", "careless"], answer: 1, explain: "determined مثبت است؛ stubborn منفی." },
    ],
  },
  "c2-humor": {
    easy: [
      { q: "کنایه یعنی چه؟", options: ["گفتن برعکس برای تأکید", "گفتن دقیق واقعیت", "پرسیدن سؤال", "تکرار جمله"], answer: 0, explain: "کنایه یعنی گفتن برعکس آنچه منظور است." },
      { q: "شوخی self-deprecating با چه کسی است؟", options: ["با خود گوینده", "با دوستان", "با رئیس", "با غریبه‌ها"], answer: 0, explain: "self-deprecating یعنی شوخی با خود." },
    ],
    hard: [
      { q: "در جملهٔ «Oh great, another meeting!» کدام کلمه کنایه را می‌سازد؟", options: ["great", "meeting", "another", "Oh"], answer: 0, explain: "great معنای مثبت دارد اما لحن منفی است." },
      { q: "لحن شوخ بیشتر با چه چیزی ساخته می‌شود؟", options: ["زمینه و مکث", "فقط کلمهٔ شوخ", "بلند صحبت کردن", "تکرار جمله"], answer: 0, explain: "زمینه و مکث لحن شوخ را می‌سازد." },
    ],
  },
};

function attemptRatio(a: HeroQuizAttempt | undefined): number | null {
  if (!a || !Number.isFinite(a.correct) || !Number.isFinite(a.total) || a.total <= 0) return null;
  return Math.min(1, Math.max(0, a.correct / a.total));
}

/** همهٔ تلاش‌های ثبت‌شدهٔ یک درس؛ آمار قدیمی بدون تاریخچه هم به‌عنوان یک تلاش خوانده می‌شود. */
export function quizAttempts(stat?: HeroQuizStat): HeroQuizAttempt[] {
  if (!stat) return [];
  const list = Array.isArray(stat.history) ? stat.history.filter((a) => attemptRatio(a) !== null) : [];
  const top = attemptRatio(stat) !== null ? stat : null;
  if (top) {
    const last = list[list.length - 1];
    const same = last && last.correct === top.correct && last.total === top.total && (top.at === undefined || last.at === top.at);
    if (!same) list.push(top);
  }
  return list.slice(-HERO_QUIZ_HISTORY_LIMIT);
}

/** ثبت یک تلاش تازه و نگه داشتن چند تلاش آخر برای سنجش روند. */
export function recordQuizStat(prev: HeroQuizStat | undefined, correct: number, total: number, at = Date.now()): HeroQuizStat {
  const history = [...quizAttempts(prev), { correct, total, at }].slice(-HERO_QUIZ_HISTORY_LIMIT);
  return { correct, total, at, history };
}

/**
 * میانگین وزنی تلاش‌ها: تلاش‌های تازه‌تر وزن بیشتری دارند (به‌جز وقتی فقط دو تلاش هست).
 * در کارنامه‌های سه‌تلاشی یا بیشتر، یک بهترین و یک بدترین تلاش کنار گذاشته می‌شود
 * تا یک نتیجهٔ شانسی یا یک روز بد، تصویر کل کارنامه را عوض نکند.
 */
export function quizAverage(stat?: HeroQuizStat): number | null {
  const scored = quizAttempts(stat)
    .map((a, i) => ({ ratio: attemptRatio(a), weight: i + 1 }))
    .filter((x): x is { ratio: number; weight: number } => x.ratio !== null);
  if (!scored.length) return null;
  let used = scored;
  if (used.length >= 3) {
    const sorted = [...used].sort((a, b) => a.ratio - b.ratio || a.weight - b.weight);
    const drop = new Set([sorted[0], sorted[sorted.length - 1]]);
    used = used.filter((x) => !drop.has(x));
  } else {
    // با فقط دو تلاش، بهترین و بدترین حذف نمی‌شود؛ هر دو وزن برابر دارند.
    used = used.map((x) => ({ ratio: x.ratio, weight: 1 }));
  }
  const totalWeight = used.reduce((n, x) => n + x.weight, 0);
  return used.reduce((n, x) => n + x.ratio * x.weight, 0) / totalWeight;
}

/** حالت آزمون بر اساس کل کارنامهٔ درس، نه فقط آخرین نتیجه. */
export function quizMode(stat?: HeroQuizStat): QuizMode {
  const ratio = quizAverage(stat);
  if (ratio === null) return "none";
  if (ratio < 0.6) return "weak";
  if (ratio >= 0.85) return "strong";
  return "normal";
}

function dedupeQuiz(qs: HeroQuiz[]): HeroQuiz[] {
  const seen = new Set<string>();
  return qs.filter((q) => {
    if (seen.has(q.q)) return false;
    seen.add(q.q);
    return true;
  });
}

/** همهٔ سؤال‌های یک درس: سؤال‌های اصلی + ساده + سخت، بدون تکرار. */
export function allLessonQuestions(lesson: HeroLesson): HeroQuiz[] {
  const ex = HERO_QUIZ_EXTRAS[lesson.id];
  return dedupeQuiz([...lesson.quiz, ...(ex?.easy ?? []), ...(ex?.hard ?? [])]);
}

/**
 * سؤال‌های آزمون درس: ضعیف → سؤال‌های ساده اول، قوی → سؤال‌های سخت اول، معمولی → سؤال‌های اصلی.
 * سؤال‌هایی که در asked هستند دوباره نمی‌آیند؛ اگر سؤال تازهٔ کافی برای یک دور کامل نمانده باشد،
 * دور جدید با ترتیب همان حالت (ساده‌ها یا سخت‌ها اول) شروع می‌شود تا دور کوتاه و بی‌ربط نداشته باشیم.
 */
export function adaptiveLessonQuiz(lesson: HeroLesson, stat?: HeroQuizStat, asked: string[] = []): HeroQuiz[] {
  const mode = quizMode(stat);
  const extras = HERO_QUIZ_EXTRAS[lesson.id];
  const base = dedupeQuiz(lesson.quiz);
  const easy = dedupeQuiz(extras?.easy ?? []);
  const hard = dedupeQuiz(extras?.hard ?? []);
  const ordered = dedupeQuiz(
    mode === "weak" ? [...easy, ...base, ...hard]
      : mode === "strong" ? [...hard, ...base, ...easy]
        : [...base, ...easy, ...hard],
  );
  const limit = mode === "weak" ? Math.min(3, ordered.length)
    : mode === "strong" ? Math.min(4, ordered.length)
      : Math.min(base.length || ordered.length, ordered.length);
  const askedSet = new Set(asked);
  const fresh = ordered.filter((q) => !askedSet.has(q.q));
  // اگر برای یک دور کامل سؤال تازه نمانده، از اول شروع کن تا ترتیب ساده/سخت درست بماند.
  const pool = fresh.length >= limit ? fresh : ordered;
  return pool.slice(0, limit);
}

export const HERO_ASKED_KEY = "lf-hero-quiz-asked-v1";

/** سؤال‌هایی که برای هر درس پرسیده شده‌اند (برای جلوگیری از تکرار). */
export function readHeroAsked(): Record<string, string[]> {
  try {
    const raw = typeof window !== "undefined" ? localStorage.getItem(HERO_ASKED_KEY) : null;
    const obj = raw ? JSON.parse(raw) : {};
    return obj && typeof obj === "object" ? (obj as Record<string, string[]>) : {};
  } catch {
    return {};
  }
}

/** ثبت سؤال‌های یک دور آزمون تا در دورهای بعد تکرار نشوند. */
export function recordHeroAsked(lesson: HeroLesson, qs: HeroQuiz[]): void {
  if (typeof window === "undefined") return;
  try {
    const all = readHeroAsked();
    const prev = Array.isArray(all[lesson.id]) ? all[lesson.id] : [];
    const merged = Array.from(new Set([...prev, ...qs.map((q) => q.q)]));
    const total = allLessonQuestions(lesson).length;
    all[lesson.id] = merged.length >= total ? qs.map((q) => q.q) : merged;
    localStorage.setItem(HERO_ASKED_KEY, JSON.stringify(all));
  } catch { /* ignore */ }
}
