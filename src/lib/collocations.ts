import { COLLOCATIONS_EXTRA, COLLOCATION_GROUPS_EXTRA } from "./collocations-extra";
import { COLLOCATIONS_MORE2, COLLOCATION_GROUPS_MORE2 } from "./collocations-more2";

export type CollocationLevel = "پایه" | "متوسط" | "پیشرفته";
import { COLLOCATIONS_MORE } from "./collocations-more";

export type Collocation = {
  id: string;
  verb: string;
  en: string;
  fa: string;
  exEn: string;
  exFa: string;
  level: CollocationLevel;
  note?: string;
};

export type CollocationGroup = { verb: string; fa: string; emoji: string; tip: string };

export const COLLOCATION_LEVELS: ("همه" | CollocationLevel)[] = ["همه", "پایه", "متوسط", "پیشرفته"];

export const COLLOCATION_GROUPS: CollocationGroup[] = [
  { verb: "make", fa: "ساختن / ایجاد کردن", emoji: "🛠️", tip: "make وقتی چیزی را می‌سازی یا ایجاد می‌کنی: make a mistake, make a plan" },
  { verb: "do", fa: "انجام دادن", emoji: "✅", tip: "do برای کارها و فعالیت‌ها: do homework, do the dishes" },
  { verb: "take", fa: "گرفتن / انجام دادن", emoji: "✋", tip: "take برای برداشتن، سوار شدن و کارهای روزمره: take a bus, take a photo" },
  { verb: "have", fa: "داشتن / خوردن", emoji: "🍽️", tip: "have برای مالکیت، خوردن و تجربه کردن: have breakfast, have a cold" },
  { verb: "get", fa: "گرفتن / شدن", emoji: "📥", tip: "get برای رسیدن، گرفتن و تغییر حالت: get home, get angry" },
  { verb: "give", fa: "دادن", emoji: "🎁", tip: "give برای دادن چیز یا انجام کار: give a hand, give advice" },
  { verb: "go", fa: "رفتن", emoji: "🚶", tip: "go برای حرکت و فعالیت‌های بیرون: go shopping, go home" },
  { verb: "keep", fa: "نگه داشتن / ادامه دادن", emoji: "🔒", tip: "keep برای حفظ کردن یا ادامه دادن: keep a promise, keep calm" },
  { verb: "break", fa: "شکستن / نقض کردن", emoji: "💔", tip: "break برای شکستن چیز یا نقض قانون و قول: break a promise" },
  { verb: "catch", fa: "گرفتن (چیز در حرکت)", emoji: "🎣", tip: "catch برای گرفتن چیزی که حرکت می‌کند: catch a bus, catch a cold" },
  { verb: "pay", fa: "پرداختن / توجه کردن", emoji: "💳", tip: "pay برای پول و توجه: pay attention, pay the bill" },
  { verb: "come", fa: "آمدن", emoji: "🚪", tip: "come برای آمدن و رسیدن: come home, come true" },
  ...COLLOCATION_GROUPS_EXTRA,
  ...COLLOCATION_GROUPS_MORE2,
];

const C = (
  verb: string, en: string, fa: string, exEn: string, exFa: string,
  level: CollocationLevel, note?: string,
): Collocation => ({
  id: `${verb}-${en.replace(/\s+/g, "-")}`,
  verb, en, fa, exEn, exFa, level, ...(note ? { note } : {}),
});

const COLLOCATIONS_BASE: Collocation[] = [
  // ---- make ----
  C("make", "make a mistake", "اشتباه کردن", "I made a mistake in the test.", "در آزمون اشتباه کردم.", "پایه", "هرگز do a mistake نگو؛ همیشه make a mistake."),
  C("make", "make a decision", "تصمیم گرفتن", "She made a decision to study English.", "او تصمیم گرفت انگلیسی بخواند.", "پایه"),
  C("make", "make a plan", "برنامه ریختن", "Let's make a plan for the weekend.", "بیا برای آخر هفته برنامه بریزیم.", "پایه"),
  C("make", "make a friend", "دوست پیدا کردن", "He made a new friend at school.", "او در مدرسه یک دوست تازه پیدا کرد.", "پایه"),
  C("make", "make money", "پول درآوردن", "My uncle makes money by selling fruit.", "عمویم از فروش میوه پول درمی‌آورد.", "متوسط"),
  C("make", "make breakfast", "صبحانه درست کردن", "My mother makes breakfast every morning.", "مادرم هر صبح صبحانه درست می‌کند.", "پایه"),
  C("make", "make a phone call", "تلفن زدن", "I need to make a phone call.", "باید یک تلفن بزنم.", "پایه"),
  C("make", "make an effort", "تلاش کردن", "Please make an effort to speak English.", "لطفاً برای انگلیسی حرف زدن تلاش کن.", "متوسط"),
  C("make", "make progress", "پیشرفت کردن", "You are making great progress.", "داری پیشرفت خوبی می‌کنی.", "متوسط"),
  C("make", "make sure", "مطمئن شدن", "Make sure you lock the door.", "مطمئن شو در را قفل کرده‌ای.", "پایه"),

  // ---- do ----
  C("do", "do homework", "تکلیف انجام دادن", "I do my homework after dinner.", "بعد از شام تکلیفم را انجام می‌دهم.", "پایه", "تکلیف را do می‌کنیم، نه make."),
  C("do", "do housework", "کار خانه انجام دادن", "We do housework on Fridays.", "جمعه‌ها کار خانه را انجام می‌دهیم.", "پایه"),
  C("do", "do a favour", "لطف کردن", "Can you do me a favour?", "می‌شود یک لطفی به من بکنی؟", "پایه"),
  C("do", "do business", "تجارت کردن", "They do business with many countries.", "آن‌ها با کشورهای زیادی تجارت می‌کنند.", "متوسط"),
  C("do", "do research", "تحقیق کردن", "I am doing research about birds.", "دارم دربارهٔ پرنده‌ها تحقیق می‌کنم.", "متوسط"),
  C("do", "do exercise", "ورزش کردن", "You should do exercise every day.", "باید هر روز ورزش کنی.", "پایه"),
  C("do", "do the dishes", "ظرف شستن", "My brother does the dishes.", "برادرم ظرف‌ها را می‌شوید.", "پایه"),
  C("do", "do your best", "بهترین تلاشت را کردن", "Just do your best in the exam.", "فقط در آزمون بهترین تلاشت را بکن.", "پایه"),
  C("do", "do damage", "آسیب زدن", "The storm did a lot of damage.", "طوفان آسیب زیادی زد.", "متوسط"),
  C("do", "do a course", "دوره گذراندن", "She is doing a computer course.", "او دارد یک دورهٔ کامپیوتر می‌گذراند.", "متوسط"),

  // ---- take ----
  C("take", "take a bus", "سوار اتوبوس شدن", "I take a bus to school.", "با اتوبوس به مدرسه می‌روم.", "پایه"),
  C("take", "take a photo", "عکس گرفتن", "Take a photo of the flowers.", "از گل‌ها عکس بگیر.", "پایه", "عکس گرفتن take a photo است، نه make a photo."),
  C("take", "take a break", "استراحت کردن", "Let's take a break for ten minutes.", "بیا ده دقیقه استراحت کنیم.", "پایه"),
  C("take", "take a shower", "دوش گرفتن", "He takes a shower before bed.", "او قبل از خواب دوش می‌گیرد.", "پایه"),
  C("take", "take medicine", "دارو خوردن", "Take this medicine after lunch.", "این دارو را بعد از ناهار بخور.", "پایه"),
  C("take", "take an exam", "امتحان دادن", "We take an exam every month.", "هر ماه امتحان می‌دهیم.", "پایه"),
  C("take", "take notes", "یادداشت برداشتن", "Take notes during the class.", "در کلاس یادداشت بردار.", "متوسط"),
  C("take", "take care", "مراقب بودن", "Take care of your little sister.", "مراقب خواهر کوچکت باش.", "پایه"),
  C("take", "take a seat", "نشستن", "Please take a seat.", "لطفاً بنشینید.", "پایه"),
  C("take", "take a risk", "ریسک کردن", "Sometimes you must take a risk.", "گاهی باید ریسک کنی.", "متوسط"),

  // ---- have ----
  C("have", "have breakfast", "صبحانه خوردن", "I have breakfast at seven.", "من ساعت هفت صبحانه می‌خورم.", "پایه", "برای وعده‌ها have طبیعی‌تر از eat است."),
  C("have", "have a shower", "دوش گرفتن", "She has a shower after the game.", "او بعد از بازی دوش می‌گیرد.", "پایه"),
  C("have", "have a party", "مهمانی گرفتن", "We had a party for her birthday.", "برای تولدش مهمانی گرفتیم.", "پایه"),
  C("have", "have a cold", "سرما خوردن", "I have a cold today.", "امروز سرما خورده‌ام.", "پایه"),
  C("have", "have a rest", "استراحت کردن", "Let's have a rest under the tree.", "بیا زیر درخت استراحت کنیم.", "پایه"),
  C("have", "have a look", "نگاهی انداختن", "Have a look at this picture.", "یک نگاهی به این عکس بینداز.", "پایه"),
  C("have", "have a chat", "گپ زدن", "We had a chat about school.", "دربارهٔ مدرسه گپ زدیم.", "متوسط"),
  C("have", "have a problem", "مشکل داشتن", "Do you have a problem with this question?", "با این سؤال مشکلی داری؟", "پایه"),
  C("have", "have fun", "خوش گذراندن", "We had fun at the park.", "در پارک خوش گذراندیم.", "پایه"),
  C("have", "have a baby", "بچه دار شدن", "My aunt is going to have a baby.", "عمه‌ام قرار است بچه دار شود.", "متوسط"),

  // ---- get ----
  C("get", "get married", "ازدواج کردن", "They got married last year.", "آن‌ها سال پیش ازدواج کردند.", "پایه", "get married درست است، نه marry with."),
  C("get", "get dressed", "لباس پوشیدن", "I get dressed and go to school.", "لباس می‌پوشم و به مدرسه می‌روم.", "پایه"),
  C("get", "get lost", "گم شدن", "We got lost in the city.", "در شهر گم شدیم.", "پایه"),
  C("get", "get ready", "آماده شدن", "Get ready for the trip.", "برای سفر آماده شو.", "پایه"),
  C("get", "get a job", "کار پیدا کردن", "He got a job at a bakery.", "او در یک نانوایی کار پیدا کرد.", "پایه"),
  C("get", "get angry", "عصبانی شدن", "Don't get angry at your friend.", "از دوستت عصبانی نشو.", "پایه"),
  C("get", "get better", "بهتر شدن", "She is getting better every day.", "او هر روز بهتر می‌شود.", "پایه"),
  C("get", "get home", "به خانه رسیدن", "I get home at five.", "ساعت پنج به خانه می‌رسم.", "پایه"),
  C("get", "get a chance", "فرصت پیدا کردن", "I got a chance to travel.", "فرصت پیدا کردم سفر کنم.", "متوسط"),
  C("get", "get in touch", "تماس گرفتن", "Get in touch with me later.", "بعداً با من تماس بگیر.", "متوسط"),

  // ---- give ----
  C("give", "give advice", "نصیحت کردن", "My father gave me good advice.", "پدرم نصیحت خوبی به من کرد.", "پایه", "advice غیرقابل شمارش است؛ a advice نگو."),
  C("give", "give a gift", "هدیه دادن", "We give gifts on birthdays.", "ما در تولدها هدیه می‌دهیم.", "پایه"),
  C("give", "give a hand", "کمک کردن", "Can you give me a hand?", "می‌شود یک کمک به من بکنی؟", "پایه"),
  C("give", "give a call", "تلفن زدن", "Give me a call tonight.", "امشب به من تلفن بزن.", "پایه"),
  C("give", "give permission", "اجازه دادن", "The teacher gave permission to go.", "معلم اجازهٔ رفتن داد.", "متوسط"),
  C("give", "give a talk", "سخنرانی کردن", "She gave a talk about space.", "او دربارهٔ فضا سخنرانی کرد.", "متوسط"),
  C("give", "give an example", "مثال زدن", "Can you give an example?", "می‌شود یک مثال بزنی؟", "پایه"),
  C("give", "give a chance", "فرصت دادن", "Give him a chance to try.", "به او فرصت بده امتحان کند.", "پایه"),
  C("give", "give a smile", "لبخند زدن", "She gave me a big smile.", "او به من لبخند بزرگی زد.", "متوسط"),
  C("give", "give a prize", "جایزه دادن", "They gave a prize to the winner.", "به برنده جایزه دادند.", "پایه"),

  // ---- go ----
  C("go", "go shopping", "به خرید رفتن", "We go shopping on Saturdays.", "شنبه‌ها به خرید می‌رویم.", "پایه"),
  C("go", "go swimming", "به شنا رفتن", "Let's go swimming in the lake.", "بیا در دریاچه شنا کنیم.", "پایه"),
  C("go", "go on holiday", "به تعطیلات رفتن", "They go on holiday in summer.", "آن‌ها تابستان به تعطیلات می‌روند.", "پایه"),
  C("go", "go home", "به خانه رفتن", "I go home at three.", "ساعت سه به خانه می‌روم.", "پایه", "go home بدون to است؛ go to home غلط است."),
  C("go", "go to bed", "به رختخواب رفتن", "Children go to bed early.", "بچه‌ها زود به رختخواب می‌روند.", "پایه"),
  C("go", "go abroad", "به خارج رفتن", "She wants to go abroad for university.", "او می‌خواهد برای دانشگاه به خارج برود.", "متوسط"),
  C("go", "go crazy", "دیوانه شدن", "The noise made me go crazy.", "صدا مرا دیوانه کرد.", "متوسط"),
  C("go", "go wrong", "خراب شدن / اشتباه پیش رفتن", "Something went wrong with the plan.", "چیزی در برنامه اشتباه پیش رفت.", "متوسط"),
  C("go", "go fishing", "به ماهیگیری رفتن", "My grandfather goes fishing on Fridays.", "پدربزرگم جمعه‌ها به ماهیگیری می‌رود.", "پایه"),
  C("go", "go for a walk", "قدم زدن", "Let's go for a walk after dinner.", "بیا بعد از شام قدم بزنیم.", "پایه"),

  // ---- keep ----
  C("keep", "keep a promise", "به قول عمل کردن", "Always keep your promises.", "همیشه به قولت عمل کن.", "پایه"),
  C("keep", "keep a secret", "راز نگه داشتن", "Can you keep a secret?", "می‌توانی راز نگه داری؟", "پایه"),
  C("keep", "keep calm", "آرام ماندن", "Keep calm and think.", "آرام بمان و فکر کن.", "پایه"),
  C("keep", "keep in touch", "در تماس ماندن", "Let's keep in touch after school.", "بعد از مدرسه در تماس بمانیم.", "پایه"),
  C("keep", "keep a diary", "دفتر خاطرات نوشتن", "She keeps a diary in English.", "او دفتر خاطراتش را انگلیسی می‌نویسد.", "متوسط"),
  C("keep", "keep quiet", "ساکت ماندن", "Please keep quiet in the library.", "لطفاً در کتابخانه ساکت بمانید.", "پایه"),
  C("keep", "keep fit", "تناسب اندام حفظ کردن", "He keeps fit by running.", "او با دویدن تناسب اندامش را حفظ می‌کند.", "متوسط"),
  C("keep", "keep an eye on", "چشم از چیزی برنداشتن", "Keep an eye on the baby.", "چشمت به بچه باشد.", "متوسط"),
  C("keep", "keep a record", "ثبت کردن", "Keep a record of your study hours.", "ساعت‌های مطالعه‌ات را ثبت کن.", "متوسط"),
  C("keep", "keep the change", "بقیهٔ پول را نگه داشتن", "You can keep the change.", "بقیهٔ پول را می‌توانی نگه داری.", "پایه"),

  // ---- break ----
  C("break", "break a promise", "قول را شکستن", "He broke his promise.", "او قولش را شکست.", "پایه"),
  C("break", "break the law", "قانون را شکستن", "Nobody should break the law.", "هیچ‌کس نباید قانون را بشکند.", "متوسط"),
  C("break", "break a record", "رکورد شکستن", "She broke the world record.", "او رکورد جهانی را شکست.", "متوسط"),
  C("break", "break the ice", "یخ جمع را شکستن", "A joke can break the ice.", "یک جوک می‌تواند یخ جمع را بشکند.", "پیشرفته"),
  C("break", "break the news", "خبر را گفتن", "She broke the news to her parents.", "او خبر را به پدر و مادرش گفت.", "متوسط"),
  C("break", "break a habit", "عادت را ترک کردن", "It is hard to break a bad habit.", "ترک عادت بد سخت است.", "متوسط"),
  C("break", "break a leg", "موفق باشی!", "Break a leg in the show!", "در نمایش موفق باشی!", "متوسط", "در انگلیسی یعنی «موفق باشی»، نه «پایت را بشکن»!"),
  C("break", "break even", "سر به سر شدن", "The shop broke even this month.", "مغازه این ماه سر به سر شد.", "پیشرفته"),
  C("break", "break the rules", "قوانین را زیر پا گذاشتن", "Players must not break the rules.", "بازیکنان نباید قوانین را زیر پا بگذارند.", "پایه"),
  C("break", "break a window", "پنجره را شکستن", "The ball broke a window.", "توپ یک پنجره را شکست.", "پایه"),

  // ---- catch ----
  C("catch", "catch a bus", "به اتوبوس رسیدن", "Run to catch the bus!", "بدو تا به اتوبوس برسی!", "پایه"),
  C("catch", "catch a cold", "سرما خوردن", "I caught a cold in the rain.", "در باران سرما خوردم.", "پایه"),
  C("catch", "catch a fish", "ماهی گرفتن", "He caught a big fish.", "او یک ماهی بزرگ گرفت.", "پایه"),
  C("catch", "catch fire", "آتش گرفتن", "The dry grass caught fire.", "علف خشک آتش گرفت.", "متوسط"),
  C("catch", "catch someone's eye", "جلب توجه کردن", "The red dress caught my eye.", "لباس قرمز توجهم را جلب کرد.", "پیشرفته"),
  C("catch", "catch a movie", "فیلم دیدن", "Let's catch a movie tonight.", "بیا امشب یک فیلم ببینیم.", "متوسط"),
  C("catch", "catch your breath", "نفسی تازه کردن", "Wait a minute to catch your breath.", "یک دقیقه صبر کن تا نفست جا بیاید.", "متوسط"),
  C("catch", "catch a taxi", "تاکسی گرفتن", "We caught a taxi to the airport.", "تا فرودگاه تاکسی گرفتیم.", "پایه"),
  C("catch", "catch a glimpse", "یک نگاه کوتاه دیدن", "I caught a glimpse of the singer.", "یک نگاه کوتاه به خواننده دیدم.", "پیشرفته"),
  C("catch", "catch the flu", "آنفولانزا گرفتن", "Half the class caught the flu.", "نصف کلاس آنفولانزا گرفتند.", "متوسط"),

  // ---- pay ----
  C("pay", "pay attention", "توجه کردن", "Pay attention to the teacher.", "به معلم توجه کن.", "پایه", "pay attention to + کسی/چیزی؛ نه listen attention."),
  C("pay", "pay a bill", "صورت‌حساب پرداختن", "We paid the bill at the restaurant.", "در رستوران صورت‌حساب را پرداختیم.", "پایه"),
  C("pay", "pay cash", "نقد پرداختن", "Can I pay cash here?", "می‌توانم اینجا نقد پرداخت کنم؟", "پایه"),
  C("pay", "pay a visit", "سر زدن", "We paid a visit to our grandmother.", "به مادربزرگمان سر زدیم.", "متوسط"),
  C("pay", "pay the rent", "اجاره پرداختن", "They pay the rent every month.", "آن‌ها هر ماه اجاره می‌پردازند.", "متوسط"),
  C("pay", "pay a compliment", "تعریف کردن", "He paid her a nice compliment.", "او تعریف قشنگی از او کرد.", "پیشرفته"),
  C("pay", "pay the price", "تاوان دادن", "Now he is paying the price for his lie.", "حالا تاوان دروغش را می‌دهد.", "پیشرفته"),
  C("pay", "pay interest", "بهره پرداختن", "You pay interest on the loan.", "تو روی وام بهره می‌پردازی.", "متوسط"),
  C("pay", "pay taxes", "مالیات دادن", "Everyone must pay taxes.", "همه باید مالیات بدهند.", "متوسط"),
  C("pay", "pay by card", "با کارت پرداختن", "You can pay by card online.", "می‌توانی آنلاین با کارت پرداخت کنی.", "پایه"),

  // ---- come ----
  C("come", "come home", "به خانه آمدن", "My father comes home at six.", "پدرم ساعت شش به خانه می‌آید.", "پایه"),
  C("come", "come late", "دیر آمدن", "Don't come late to class.", "سر کلاس دیر نیا.", "پایه"),
  C("come", "come first", "اول شدن", "Our team came first in the race.", "تیم ما در مسابقه اول شد.", "پایه"),
  C("come", "come true", "به حقیقت پیوستن", "Your dream will come true.", "رؤیایت به حقیقت می‌پیوندد.", "پایه"),
  C("come", "come to a decision", "به تصمیم رسیدن", "We came to a decision after lunch.", "بعد از ناهار به تصمیم رسیدیم.", "متوسط"),
  C("come", "come close", "نزدیک شدن", "The cat came close to the bird.", "گربه به پرنده نزدیک شد.", "پایه"),
  C("come", "come prepared", "آماده آمدن", "Come prepared for the test.", "برای آزمون آماده بیا.", "متوسط"),
  C("come", "come to mind", "به ذهن آمدن", "A good idea came to mind.", "یک ایدهٔ خوب به ذهنم آمد.", "متوسط"),
  C("come", "come in handy", "به درد خوردن", "A flashlight comes in handy at night.", "چراغ‌قوه شب‌ها به درد می‌خورد.", "پیشرفته"),
  C("come", "come to an end", "به پایان رسیدن", "The holiday came to an end.", "تعطیلات به پایان رسید.", "متوسط"),
]

const COLLOCATION_SEEN = new Set<string>();
export const COLLOCATIONS: Collocation[] = [...COLLOCATIONS_BASE, ...COLLOCATIONS_EXTRA, ...COLLOCATIONS_MORE2, ...COLLOCATIONS_MORE].filter((c) => {
  if (COLLOCATION_SEEN.has(c.id)) return false;
  COLLOCATION_SEEN.add(c.id);
  return true;
});

export function searchCollocations(q: string): Collocation[] {
  const s = q.trim().toLowerCase();
  if (!s) return COLLOCATIONS;
  return COLLOCATIONS.filter((c) => `${c.en} ${c.fa} ${c.verb} ${c.note ?? ""}`.toLowerCase().includes(s));
}

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Find a collocation mentioned in a query, e.g. "معنی make a mistake". */
export function findCollocation(q: string): Collocation | undefined {
  const low = q.toLowerCase().replace(/[^a-z' ]/g, " ").replace(/\s+/g, " ").trim();
  if (!low) return undefined;
  return [...COLLOCATIONS]
    .sort((a, b) => b.en.length - a.en.length)
    .find((c) => new RegExp(`(^| )${escapeRe(c.en)}( |$)`).test(low));
}

/** Find the base verb of a collocation mentioned in a query, e.g. "ترکیب‌های make". */
export function findCollocationByVerb(q: string): Collocation | undefined {
  const low = q.toLowerCase();
  const verb = [...COLLOCATION_GROUPS]
    .sort((a, b) => b.verb.length - a.verb.length)
    .find((g) => new RegExp(`(^|[^a-z])${g.verb}([^a-z]|$)`).test(low))?.verb;
  return verb ? COLLOCATIONS.find((c) => c.verb === verb) : undefined;
}
