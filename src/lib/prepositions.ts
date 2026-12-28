import { PREPOSITIONS_EXTRA } from "./prepositions-extra";
import { PREPOSITIONS_MORE2 } from "./prepositions-more2";

export type PrepCat = "زمان" | "مکان" | "فعل + حرف اضافه" | "صفت + حرف اضافه" | "اسم + حرف اضافه";

export type PrepItem = {
  id: string;
  cat: PrepCat;
  head: string;
  fa: string;
  exEn: string;
  exFa: string;
  wrong?: string;
  tip?: string;
};

export const PREP_CATS: PrepCat[] = ["زمان", "مکان", "فعل + حرف اضافه", "صفت + حرف اضافه", "اسم + حرف اضافه"];

const P = (
  id: string, cat: PrepCat, head: string, fa: string,
  exEn: string, exFa: string, wrong?: string, tip?: string,
): PrepItem => ({ id, cat, head, fa, exEn, exFa, ...(wrong ? { wrong } : {}), ...(tip ? { tip } : {}) });

const PREPOSITIONS_BASE: PrepItem[] = [
  // ---- زمان ----
  P("t-in", "زمان", "in + ماه / سال / فصل", "در ماه، سال یا فصل", "We go to the beach in summer.", "تابستان به ساحل می‌رویم.", "We go to the beach on summer.", "برای ماه، سال، فصل و بخش‌های روز (in the morning) از in استفاده کن."),
  P("t-on", "زمان", "on + روز / تاریخ", "در روز یا تاریخ مشخص", "My birthday is on May 5.", "تولد من پنجم مه است.", "My birthday is in May 5.", "برای روزهای هفته و تاریخ دقیق on."),
  P("t-at", "زمان", "at + ساعت", "در ساعت مشخص", "The class starts at 8.", "کلاس ساعت ۸ شروع می‌شود.", "The class starts in 8.", "at برای ساعت و نقطهٔ زمان؛ at night استثناست."),
  P("t-night", "زمان", "at night / in the morning", "شب / صبح", "I read at night.", "شب‌ها مطالعه می‌کنم.", "I read in night.", "night با at، اما morning / afternoon / evening با in the."),
  P("t-since", "زمان", "since", "از (نقطهٔ شروع)", "I have lived here since 2020.", "از سال ۲۰۲۰ اینجا زندگی می‌کنم.", "I live here since 2020.", "since با حال کامل و نقطهٔ شروع زمان."),
  P("t-for", "زمان", "for", "به مدت (مدت زمان)", "She has studied English for two years.", "دو سال است انگلیسی می‌خواند.", "She has studied English since two years.", "for برای مدت زمان، since برای نقطهٔ شروع."),
  P("t-by", "زمان", "by", "تا (حداکثر تا آن زمان)", "Finish your homework by 9.", "تکلیفت را تا ساعت ۹ تمام کن.", "Finish your homework until 9.", "by یعنی حداکثر تا آن زمان؛ until یعنی تا آن زمان ادامه دادن."),
  P("t-until", "زمان", "until", "تا (ادامه تا آن زمان)", "The shop is open until 8 p.m.", "مغازه تا ۸ شب باز است.", "The shop is open by 8 p.m.", "until برای ادامهٔ کار تا یک زمان؛ by برای مهلت."),
  P("t-during", "زمان", "during", "در طول (اسم)", "I slept a lot during the holiday.", "در طول تعطیلات زیاد خوابیدم.", "I slept a lot while the holiday.", "during + اسم؛ while + جمله."),
  P("t-while", "زمان", "while", "وقتی که (جمله)", "The phone rang while I was reading.", "وقتی داشتم می‌خواندم تلفن زنگ زد.", "The phone rang during I was reading.", "while + جملهٔ کامل (فاعل + فعل)."),
  P("t-from-to", "زمان", "from ... to", "از ... تا", "We study from 8 to 10.", "از ۸ تا ۱۰ درس می‌خوانیم.", "We study from 8 at 10.", "الگو: from + شروع + to + پایان."),
  P("t-ago", "زمان", "ago", "پیش (با گذشته)", "We met two days ago.", "دو روز پیش همدیگر را دیدیم.", "We met since two days.", "ago بعد از مدت زمان و با گذشتهٔ ساده."),
  P("t-in-future", "زمان", "in + مدت (آینده)", "تا ... دیگر", "The train arrives in ten minutes.", "قطار ده دقیقهٔ دیگر می‌رسد.", "The train arrives at ten minutes.", "in + مدت = بعد از آن مدت (برای آینده)."),
  P("t-ontime", "زمان", "on time / in time", "سر وقت / قبل از دیر شدن", "The train arrived on time.", "قطار سر وقت رسید.", "The train arrived in time.", "on time = دقیقاً سر وقت؛ in time = با فاصله، قبل از دیر شدن."),
  P("t-before", "زمان", "before / after", "قبل از / بعد از", "Wash your hands before lunch.", "قبل از ناهار دست‌هایت را بشوی.", "Wash your hands before of lunch.", "before و after مستقیم با اسم می‌آیند، بدون of."),

  // ---- مکان ----
  P("p-in", "مکان", "in (شهر / کشور / فضای بسته)", "در", "She lives in Tehran.", "او در تهران زندگی می‌کند.", "She lives at Tehran.", "شهر، کشور و فضای بسته با in."),
  P("p-on", "مکان", "on (روی سطح)", "روی", "The book is on the table.", "کتاب روی میز است.", "The book is in the table.", "روی سطح با on."),
  P("p-at", "مکان", "at (نقطهٔ مشخص)", "در (نقطه)", "I am at the bus stop.", "در ایستگاه اتوبوس هستم.", "I am in the bus stop.", "نقطهٔ مشخص با at."),
  P("p-to", "مکان", "to (جهت)", "به سمت", "I go to school by bus.", "با اتوبوس به مدرسه می‌روم.", "I go at school by bus.", "go to + مکان؛ اما go home بدون to."),
  P("p-into", "مکان", "into", "به داخل", "She walked into the room.", "او وارد اتاق شد.", "She walked in the room.", "into برای حرکت به داخل؛ in برای بودن در داخل."),
  P("p-over", "مکان", "over / above", "بالای / بر فراز", "The plane flew over the city.", "هواپیما بر فراز شهر پرواز کرد.", "The plane flew on the city.", "over برای بالای چیزی یا عبور از روی آن."),
  P("p-under", "مکان", "under / below", "زیر", "The cat is under the table.", "گربه زیر میز است.", "The cat is under of the table.", "زیر با under، بدون of."),
  P("p-between", "مکان", "between / among", "بین (دو) / میان (چند)", "The ball is between the chairs.", "توپ بین دو صندلی است.", "The ball is among the two chairs.", "between برای دو چیز، among برای بیشتر از دو."),
  P("p-across", "مکان", "across / through", "از روی / از داخل", "We walked across the street.", "از خیابان عبور کردیم.", "We walked through the street.", "across از روی سطح، through از داخل چیزی."),
  P("p-along", "مکان", "along", "در طول / کنار", "We walked along the river.", "کنار رودخانه قدم زدیم.", "We walked along of the river.", "along بدون of."),
  P("p-nextto", "مکان", "next to / near", "کنار / نزدیک", "Sit next to me.", "کنار من بنشین.", "Sit next me.", "next to با to؛ near بدون to."),
  P("p-infront", "مکان", "behind / in front of", "پشت / جلوی", "I will wait in front of the school.", "جلوی مدرسه منتظر می‌مانم.", "I will wait in front the school.", "in front of کامل است؛ behind بدون of."),
  P("p-bus", "مکان", "on the bus / in the car", "در اتوبوس / در ماشین", "I met him on the bus.", "او را در اتوبوس دیدم.", "I met him in the bus.", "برای وسایل نقلیهٔ عمومی on؛ برای ماشین شخصی in."),
  P("p-home", "مکان", "at home / in bed", "خانه / در رختخواب", "She is at home now.", "او الان خانه است.", "She is in home now.", "at home, in bed, at work, at school — این‌ها را حفظ کن."),
  P("p-foot", "مکان", "on foot", "پیاده", "We go to school on foot.", "پیاده به مدرسه می‌رویم.", "We go to school by foot.", "پیاده با on foot؛ سواره با by bus / by car / by train."),

  // ---- فعل + حرف اضافه ----
  P("v-depend", "فعل + حرف اضافه", "depend on", "بستگی داشتن به", "It depends on the weather.", "به هوا بستگی دارد.", "It depends to the weather.", "depend همیشه با on."),
  P("v-listen", "فعل + حرف اضافه", "listen to", "گوش دادن به", "I listen to music every day.", "هر روز به موسیقی گوش می‌دهم.", "I listen music every day.", "listen بدون to غلط است."),
  P("v-wait", "فعل + حرف اضافه", "wait for", "منتظر ماندن", "We wait for the bus.", "منتظر اتوبوس می‌مانیم.", "We wait the bus.", "wait for + کسی یا چیزی."),
  P("v-lookfor", "فعل + حرف اضافه", "look for", "دنبال چیزی گشتن", "She is looking for her keys.", "او دنبال کلیدهایش می‌گردد.", "She is looking her keys.", "look for = جست‌وجو؛ look at = نگاه کردن."),
  P("v-lookafter", "فعل + حرف اضافه", "look after", "مراقبت کردن از", "Can you look after my dog?", "می‌شود از سگ من مراقبت کنی؟", "Can you look my dog after?", "look after قابل تفکیک نیست."),
  P("v-arrive", "فعل + حرف اضافه", "arrive in / at", "رسیدن به", "We arrived in Paris at 9.", "ساعت ۹ به پاریس رسیدیم.", "We arrived to Paris at 9.", "arrive in + شهر یا کشور؛ arrive at + مکان مشخص؛ arrive to غلط است."),
  P("v-agree", "فعل + حرف اضافه", "agree with", "موافق بودن با", "I agree with you.", "با تو موافقم.", "I am agree with you.", "agree فعل است؛ am agree غلط است."),
  P("v-believe", "فعل + حرف اضافه", "believe in", "باور داشتن به", "I believe in you.", "به تو باور دارم.", "I believe on you.", "believe in = اعتماد و باور به."),
  P("v-belong", "فعل + حرف اضافه", "belong to", "متعلق بودن به", "This book belongs to Sara.", "این کتاب مال سارا است.", "This book belongs with Sara.", "belong to."),
  P("v-apologise", "فعل + حرف اضافه", "apologise for", "عذرخواهی کردن برای", "He apologised for being late.", "او برای دیر آمدن عذرخواهی کرد.", "He apologised about being late.", "apologise for + کار یا اشتباه."),
  P("v-askfor", "فعل + حرف اضافه", "ask for", "درخواست کردن", "She asked for a glass of water.", "او یک لیوان آب خواست.", "She asked a glass of water.", "ask for = درخواست چیزی؛ ask someone = از کسی پرسیدن."),
  P("v-payfor", "فعل + حرف اضافه", "pay for", "پرداختن برای", "Who paid for the tickets?", "چه کسی بلیت‌ها را پرداخت؟", "Who paid to the tickets?", "pay for چیزی که می‌خری."),
  P("v-think", "فعل + حرف اضافه", "think about / of", "فکر کردن به", "I am thinking about the exam.", "دارم به امتحان فکر می‌کنم.", "I am thinking to the exam.", "think about یا think of؛ نه think to."),
  P("v-talk", "فعل + حرف اضافه", "talk to / about", "حرف زدن با / دربارهٔ", "I talked to my teacher about it.", "با معلمم دربارهٔ آن حرف زدم.", "I talked my teacher about it.", "talk to someone about something."),
  P("v-apply", "فعل + حرف اضافه", "apply for", "درخواست دادن برای", "She applied for a job.", "او برای یک شغل درخواست داد.", "She applied a job.", "apply for = درخواست دادن؛ apply to = اعمال کردن."),
  P("v-care", "فعل + حرف اضافه", "care about", "اهمیت دادن به", "I care about my friends.", "به دوستانم اهمیت می‌دهم.", "I care my friends.", "care about = اهمیت دادن؛ care for = مراقبت کردن."),
  P("v-deal", "فعل + حرف اضافه", "deal with", "سر و کار داشتن با", "I have to deal with this problem.", "باید با این مشکل کنار بیایم.", "I have to deal this problem with.", "deal with جدا نمی‌شود."),
  P("v-usedto", "فعل + حرف اضافه", "get used to", "عادت کردن به", "I am getting used to the new school.", "دارم به مدرسهٔ جدید عادت می‌کنم.", "I am getting used to go to school.", "get used to + اسم یا ing."),
  P("v-hear", "فعل + حرف اضافه", "hear about", "شنیدن دربارهٔ", "Did you hear about the party?", "دربارهٔ مهمانی شنیدی؟", "Did you hear from the party?", "hear about = شنیدن خبر؛ hear from = خبر گرفتن از کسی."),
  P("v-hope", "فعل + حرف اضافه", "hope for", "امید داشتن به", "We hope for good weather.", "به هوای خوب امید داریم.", "We hope good weather.", "hope for + اسم؛ hope + جمله."),
  P("v-laugh", "فعل + حرف اضافه", "laugh at", "خندیدن به", "Don't laugh at your brother.", "به برادرت نخند.", "Don't laugh to your brother.", "laugh at."),
  P("v-spend", "فعل + حرف اضافه", "spend on", "خرج کردن برای", "She spends money on books.", "او پولش را برای کتاب‌ها خرج می‌کند.", "She spends money in books.", "spend money / time on something."),
  P("v-lookforward", "فعل + حرف اضافه", "look forward to", "بی‌صبرانه منتظر بودن", "I look forward to seeing you.", "بی‌صبرانه منتظر دیدن تو هستم.", "I look forward to see you.", "look forward to + ing."),
  P("v-prepare", "فعل + حرف اضافه", "prepare for", "آماده شدن برای", "We are preparing for the exam.", "داریم برای امتحان آماده می‌شویم.", "We are preparing to the exam.", "prepare for."),
  P("v-remind", "فعل + حرف اضافه", "remind of", "یادآوری کردن چیزی به کسی", "This song reminds me of my childhood.", "این آهنگ مرا به کودکی‌ام می‌اندازد.", "This song reminds me my childhood.", "remind someone of something."),
  P("v-succeed", "فعل + حرف اضافه", "succeed in", "موفق شدن در", "She succeeded in passing the test.", "او در قبولی آزمون موفق شد.", "She succeeded to pass the test.", "succeed in + ing."),
  P("v-suffer", "فعل + حرف اضافه", "suffer from", "رنج بردن از", "He suffers from headaches.", "او از سردرد رنج می‌برد.", "He suffers of headaches.", "suffer from."),
  P("v-thank", "فعل + حرف اضافه", "thank for", "تشکر کردن برای", "Thank you for your help.", "برای کمکت ممنون.", "Thank you to your help.", "thank someone for something."),
  P("v-worry", "فعل + حرف اضافه", "worry about", "نگران بودن برای", "Don't worry about the test.", "برای آزمون نگران نباش.", "Don't worry on the test.", "worry about."),
  P("v-agreeon", "فعل + حرف اضافه", "agree on", "به توافق رسیدن روی", "They agreed on a price.", "روی قیمتی به توافق رسیدند.", "They agreed in a price.", "agree on = توافق روی چیزی؛ agree with = موافق کسی."),

  // ---- صفت + حرف اضافه ----
  P("a-good", "صفت + حرف اضافه", "good at", "خوب در", "She is good at math.", "او در ریاضی خوب است.", "She is good in math.", "good at + مهارت."),
  P("a-interested", "صفت + حرف اضافه", "interested in", "علاقه‌مند به", "I am interested in history.", "به تاریخ علاقه دارم.", "I am interested to history.", "interested in."),
  P("a-afraid", "صفت + حرف اضافه", "afraid of", "ترسیدن از", "My sister is afraid of dogs.", "خواهرم از سگ می‌ترسد.", "My sister is afraid from dogs.", "afraid of."),
  P("a-proud", "صفت + حرف اضافه", "proud of", "افتخار کردن به", "I am proud of you.", "به تو افتخار می‌کنم.", "I am proud on you.", "proud of."),
  P("a-angry", "صفت + حرف اضافه", "angry with / about", "عصبانی از", "She is angry with me.", "او از من عصبانی است.", "She is angry from me.", "angry with کسی، angry about چیزی."),
  P("a-excited", "صفت + حرف اضافه", "excited about", "هیجان‌زده برای", "We are excited about the trip.", "برای سفر هیجان‌زده‌ایم.", "We are excited from the trip.", "excited about."),
  P("a-famous", "صفت + حرف اضافه", "famous for", "معروف به", "Tehran is famous for its parks.", "تهران به پارک‌هایش معروف است.", "Tehran is famous with its parks.", "famous for."),
  P("a-full", "صفت + حرف اضافه", "full of", "پر از", "The box is full of toys.", "جعبه پر از اسباب‌بازی است.", "The box is full with toys.", "full of."),
  P("a-kind", "صفت + حرف اضافه", "kind to", "مهربان با", "Be kind to animals.", "با حیوانات مهربان باش.", "Be kind with animals.", "kind to."),
  P("a-married", "صفت + حرف اضافه", "married to", "متأهل با", "She is married to a doctor.", "او با یک پزشک ازدواج کرده.", "She is married with a doctor.", "married to."),
  P("a-worried", "صفت + حرف اضافه", "worried about", "نگران", "My mother is worried about me.", "مادرم نگران من است.", "My mother is worried from me.", "worried about."),
  P("a-similar", "صفت + حرف اضافه", "similar to", "شبیه", "Your bag is similar to mine.", "کیفت شبیه مال من است.", "Your bag is similar with mine.", "similar to."),
  P("a-different", "صفت + حرف اضافه", "different from", "متفاوت از", "This book is different from that one.", "این کتاب با آن یکی فرق دارد.", "This book is different with that one.", "different from."),
  P("a-ready", "صفت + حرف اضافه", "ready for", "آماده برای", "Are you ready for the exam?", "برای امتحان آماده‌ای؟", "Are you ready to the exam?", "ready for + اسم؛ ready to + فعل."),
  P("a-late", "صفت + حرف اضافه", "late for", "دیر برای", "Don't be late for school.", "برای مدرسه دیر نشو.", "Don't be late to school.", "late for."),
  P("a-responsible", "صفت + حرف اضافه", "responsible for", "مسئول", "Who is responsible for this class?", "چه کسی مسئول این کلاس است؟", "Who is responsible of this class?", "responsible for."),
  P("a-fond", "صفت + حرف اضافه", "fond of", "علاقه‌مند به", "She is fond of music.", "او به موسیقی علاقه دارد.", "She is fond in music.", "fond of."),
  P("a-bad", "صفت + حرف اضافه", "bad at", "ضعیف در", "He is bad at spelling.", "او در املا ضعیف است.", "He is bad in spelling.", "bad at."),
  P("a-surprised", "صفت + حرف اضافه", "surprised at / by", "شگفت‌زده از", "I was surprised at the news.", "از آن خبر شگفت‌زده شدم.", "I was surprised from the news.", "surprised at یا by."),
  P("a-tired", "صفت + حرف اضافه", "tired of", "خسته از", "I am tired of waiting.", "از منتظر ماندن خسته‌ام.", "I am tired of wait.", "tired of + ing."),
  P("a-keen", "صفت + حرف اضافه", "keen on", "مشتاق", "He is keen on football.", "او مشتاق فوتبال است.", "He is keen in football.", "keen on."),
  P("a-polite", "صفت + حرف اضافه", "polite to", "مؤدب با", "She is polite to everyone.", "او با همه مؤدب است.", "She is polite with everyone.", "polite to."),

  // ---- اسم + حرف اضافه ----
  P("n-reason", "اسم + حرف اضافه", "reason for", "دلیل برای", "What is the reason for your delay?", "دلیل تأخیرت چیست؟", "What is the reason of your delay?", "reason for."),
  P("n-solution", "اسم + حرف اضافه", "solution to", "راه‌حل برای", "We need a solution to this problem.", "به یک راه‌حل برای این مشکل نیاز داریم.", "We need a solution of this problem.", "solution to."),
  P("n-advantage", "اسم + حرف اضافه", "advantage of", "مزیت", "One advantage of online classes is time.", "یک مزیت کلاس‌های آنلاین زمان است.", "One advantage for online classes is time.", "advantage of."),
  P("n-increase", "اسم + حرف اضافه", "increase in", "افزایش در", "There was an increase in prices.", "قیمت‌ها افزایش داشت.", "There was an increase on prices.", "increase in چیزی که زیاد می‌شود."),
  P("n-effect", "اسم + حرف اضافه", "effect on", "اثر روی", "Sugar has a bad effect on teeth.", "شکر اثر بدی روی دندان‌ها دارد.", "Sugar has a bad effect for teeth.", "effect on."),
  P("n-key", "اسم + حرف اضافه", "key to", "کلید", "Practice is the key to success.", "تمرین کلید موفقیت است.", "Practice is the key of success.", "key to."),
  P("n-chance", "اسم + حرف اضافه", "chance of", "شانس", "There is a chance of rain.", "احتمال باران هست.", "There is a chance for rain.", "chance of + اسم یا ing."),
  P("n-problem", "اسم + حرف اضافه", "problem with", "مشکل با", "I have a problem with my computer.", "با کامپیوترم مشکل دارم.", "I have a problem in my computer.", "problem with."),
  P("n-need", "اسم + حرف اضافه", "need for", "نیاز به", "There is no need for a car.", "نیازی به ماشین نیست.", "There is no need of a car.", "need for."),
  P("n-trip", "اسم + حرف اضافه", "trip to", "سفر به", "We are planning a trip to Shiraz.", "داریم برای سفری به شیراز برنامه می‌ریزیم.", "We are planning a trip for Shiraz.", "trip to."),
];

const PREP_SEEN = new Set<string>();
export const PREPOSITIONS: PrepItem[] = [...PREPOSITIONS_BASE, ...PREPOSITIONS_EXTRA, ...PREPOSITIONS_MORE2].filter((p) => {
  const key = p.head.trim().toLowerCase();
  if (PREP_SEEN.has(key)) return false;
  PREP_SEEN.add(key);
  return true;
});

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function searchPrepositions(q: string, cat: string = "همه"): PrepItem[] {
  const s = q.trim().toLowerCase();
  return PREPOSITIONS.filter((p) => {
    if (cat !== "همه" && p.cat !== cat) return false;
    if (!s) return true;
    return `${p.head} ${p.fa} ${p.exEn} ${p.exFa} ${p.tip ?? ""}`.toLowerCase().includes(s);
  });
}

/** Find a verb/adjective/noun + preposition item mentioned in a query. */
export function findPreposition(q: string): PrepItem | undefined {
  const low = q.toLowerCase();
  const sorted = [...PREPOSITIONS].sort((a, b) => b.head.length - a.head.length);
  // exact phrase like "depend on" or "good at"
  for (const p of sorted) {
    if (p.cat === "زمان" || p.cat === "مکان") continue;
    if (new RegExp(`(^|[^a-z])${escapeRe(p.head.toLowerCase())}([^a-z]|$)`).test(low)) return p;
  }
  // just the verb/adjective/noun: "حرف اضافهٔ depend"
  for (const p of sorted) {
    if (p.cat === "زمان" || p.cat === "مکان") continue;
    const first = p.head.split(" ")[0].toLowerCase();
    if (first.length > 3 && new RegExp(`(^|[^a-z])${escapeRe(first)}([^a-z]|$)`).test(low)) return p;
  }
  return undefined;
}
