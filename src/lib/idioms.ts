import { seededPick, dailySeed } from "./advanced";
import { IDIOMS_EXTRA } from "./idioms-extra";
import { IDIOMS_THEMES } from "./idioms-themes";

export type Idiom = {
  en: string;
  fa: string;
  literal: string;
  exEn: string;
  exFa: string;
  emoji: string;
  level: "پایه" | "متوسط" | "پیشرفته";
  kind: "اصطلاح" | "فعل عبارتی";
};

export const IDIOM_LEVELS = ["همه", "پایه", "متوسط", "پیشرفته"] as const;
export const IDIOM_KINDS = ["همه", "اصطلاح", "فعل عبارتی"] as const;

const I = (
  en: string, fa: string, literal: string, exEn: string, exFa: string,
  emoji: string, level: Idiom["level"], kind: Idiom["kind"] = "اصطلاح",
): Idiom => ({ en, fa, literal, exEn, exFa, emoji, level, kind });

const IDIOMS_BASE: Idiom[] = [
  I("a piece of cake", "خیلی آسان", "یک تکه کیک", "This test is a piece of cake.", "این آزمون خیلی آسان است.", "🍰", "پایه"),
  I("break a leg", "موفق باشی", "پا را بشکن", "Break a leg in your exam!", "در امتحانت موفق باشی!", "🎭", "پایه"),
  I("under the weather", "کسل یا بیمار", "زیر هوا", "I feel under the weather today.", "امروز حالم خوب نیست.", "🤒", "متوسط"),
  I("once in a blue moon", "هر چند وقت یک‌بار", "یک‌بار در ماه آبی", "We eat out once in a blue moon.", "هر چند وقت یک‌بار بیرون غذا می‌خوریم.", "🌙", "متوسط"),
  I("hit the books", "درس خواندن", "به کتاب‌ها ضربه بزن", "I must hit the books tonight.", "امشب باید درس بخوانم.", "📚", "پایه"),
  I("in hot water", "در دردسر", "در آب گرم", "He is in hot water at school.", "او در مدرسه دردسر پیدا کرده.", "🥵", "متوسط"),
  I("raining cats and dogs", "باران شدید", "گربه و سگ می‌بارد", "It's raining cats and dogs.", "باران شدیدی می‌بارد.", "🌧️", "پایه"),
  I("see eye to eye", "توافق داشتن", "چشم به چشم دیدن", "We see eye to eye on this.", "ما در این باره توافق داریم.", "👀", "پیشرفته"),
  I("cost an arm and a leg", "خیلی گران بودن", "یک دست و یک پا هزینه داشتن", "That toy costs an arm and a leg.", "آن اسباب‌بازی خیلی گران است.", "💸", "متوسط"),
  I("let the cat out of the bag", "راز را لو دادن", "گربه را از کیسه بیرون گذاشتن", "Don't let the cat out of the bag!", "راز را لو نده!", "🐱", "متوسط"),
  I("kill two birds with one stone", "با یک تیر دو نشان زدن", "دو پرنده با یک سنگ", "I killed two birds with one stone.", "با یک تیر دو نشان زدم.", "🪨", "متوسط"),
  I("when pigs fly", "هرگز", "وقتی خوک‌ها پرواز کنند", "He will clean his room when pigs fly.", "او هرگز اتاقش را تمیز نمی‌کند.", "🐷", "پیشرفته"),
  I("a blessing in disguise", "نعمت پنهان", "برکتی در لباس مبدل", "Losing that game was a blessing in disguise.", "باختن آن بازی نعمت پنهانی بود.", "🎁", "پیشرفته"),
  I("better late than never", "دیر رسیدن بهتر از هرگز نرسیدن", "بهتر دیر تا هرگز", "You came at last — better late than never!", "بالاخره آمدی — دیر رسیدن بهتر از هرگز نرسیدن!", "⏰", "پایه"),
  I("practice makes perfect", "تمرین باعث کمال می‌شود", "تمرین کامل می‌سازد", "Practice makes perfect, so keep going!", "تمرین باعث کمال می‌شود، پس ادامه بده!", "🎯", "پایه"),
  I("the early bird catches the worm", "سحرخیز باش تا کامروا باشی", "پرنده زودرس کرم را می‌گیرد", "Wake up early — the early bird catches the worm.", "زود بیدار شو — سحرخیز باش تا کامروا باشی.", "🐦", "متوسط"),
  I("actions speak louder than words", "کارها از حرف بلندترند", "عمل‌ها بلندتر از کلمات حرف می‌زنند", "Show me; actions speak louder than words.", "نشانم بده؛ کارها از حرف بلندترند.", "🗣️", "پیشرفته"),
  I("all ears", "تمام‌گوش", "همه گوش", "Tell me the story — I'm all ears!", "داستان را بگو — من تمام‌گوشم!", "👂", "پایه"),
  I("peace of mind", "آرامش خاطر", "صلح ذهن", "Reading gives me peace of mind.", "خواندن به من آرامش خاطر می‌دهد.", "🧘", "متوسط"),
  I("hold your horses", "صبر کن", "اسب‌هایت را نگه دار", "Hold your horses! We are not ready.", "صبر کن! ما آماده نیستیم.", "🐴", "متوسط"),
  I("hit the nail on the head", "دقیقاً درست گفتن", "میخ را روی سرش زدن", "You hit the nail on the head.", "دقیقاً درست گفتی.", "🔨", "پیشرفته"),
  I("spill the beans", "راز را لو دادن", "لوبیاها را ریختن", "Who spilled the beans about the party?", "چه کسی راز مهمانی را لو داد؟", "🫘", "متوسط"),
  I("a couch potato", "آدم تلویزیون‌بین و تنبل", "سیب‌زمینی مبل", "Don't be a couch potato; let's play!", "تلویزیون‌بین تنبل نباش؛ بیا بازی کنیم!", "🥔", "پایه"),
  I("on cloud nine", "خیلی خوشحال", "روی ابر نُه", "She is on cloud nine today.", "او امروز خیلی خوشحال است.", "☁️", "متوسط"),
  I("face the music", "با عواقب روبه‌رو شدن", "با موسیقی روبه‌رو شو", "You must face the music and say sorry.", "باید با عواقب روبه‌رو شوی و عذرخواهی کنی.", "🎵", "پیشرفته"),
  I("cold feet", "ترس و دودلی", "پاهای سرد", "I got cold feet before the show.", "قبل از نمایش ترسیدم و دودل شدم.", "🧊", "متوسط"),
  I("a bookworm", "کتاب‌خوان حرفه‌ای", "کرم کتاب", "My sister is a real bookworm.", "خواهرم واقعاً کتاب‌خوان است.", "🐛", "پایه"),
  I("butterflies in my stomach", "دلشوره داشتن", "پروانه در شکمم", "I have butterflies in my stomach.", "دلشوره دارم.", "🦋", "متوسط"),
  I("two heads are better than one", "دو عقل بهتر از یکی", "دو سر بهتر از یک سر", "Let's work together; two heads are better than one.", "بیا با هم کار کنیم؛ دو عقل بهتر از یکی است.", "🧠", "متوسط"),
  I("make a long story short", "خلاصه‌اش کنم", "داستان بلند را کوتاه کن", "To make a long story short, we won.", "خلاصه‌اش کنم، ما بردیم.", "📖", "پیشرفته"),
  I("better safe than sorry", "احتیاط شرط عقل است", "بهتر ایمن تا پشیمان", "Take your umbrella — better safe than sorry.", "چترت را بردار — احتیاط شرط عقل است.", "☂️", "متوسط"),
  I("no pain, no gain", "نابرده رنج گنج میسر نمی‌شود", "بدون درد، بدون دستاورد", "Study a little every day: no pain, no gain!", "هر روز کمی بخوان: نابرده رنج گنج میسر نمی‌شود!", "💪", "متوسط"),
  I("out of the blue", "ناگهانی", "از دل آبی", "A friend called me out of the blue.", "یک دوست ناگهانی به من زنگ زد.", "💙", "پیشرفته"),
  I("step by step", "قدم‌به‌قدم", "قدم به قدم", "Learn it step by step.", "قدم‌به‌قدم یادش بگیر.", "👣", "پایه"),
  I("time flies", "زمان زود می‌گذرد", "زمان پرواز می‌کند", "Time flies when we play.", "وقتی بازی می‌کنیم زمان زود می‌گذرد.", "⏳", "پایه"),
  I("a small world", "دنیا کوچک است", "دنیای کوچک", "You know her too? What a small world!", "تو هم او را می‌شناسی؟ چه دنیای کوچکی!", "🌍", "پایه"),
  I("go the extra mile", "بیشتر از انتظار تلاش کردن", "یک مایل اضافه برو", "Good students go the extra mile.", "دانش‌آموزان خوب بیشتر از انتظار تلاش می‌کنند.", "🏃", "پیشرفته"),
  I("keep an eye on", "مراقب بودن", "یک چشم روی آن نگه دار", "Keep an eye on the baby, please.", "لطفاً مراقب نوزاد باش.", "👁️", "متوسط"),
  I("look on the bright side", "نیمه پر لیوان را دیدن", "به سمت روشن نگاه کن", "Look on the bright side: we learned a lot.", "نیمه پر لیوان را ببین: چیزهای زیادی یاد گرفتیم.", "🌞", "پیشرفته"),
  I("give it a try", "امتحانش کن", "به آن یک تلاش بده", "Don't be afraid — give it a try!", "نترس — امتحانش کن!", "🙌", "پایه"),

  I("get up", "از خواب بلند شدن", "بالا آمدن", "I get up at seven.", "من ساعت هفت بلند می‌شوم.", "⏰", "پایه", "فعل عبارتی"),
  I("wake up", "بیدار شدن", "بیدار بالا آمدن", "Wake up! It's morning.", "بیدار شو! صبح است.", "🌅", "پایه", "فعل عبارتی"),
  I("put on", "پوشیدن", "روی خود گذاشتن", "Put on your shoes.", "کفش‌هایت را بپوش.", "👟", "پایه", "فعل عبارتی"),
  I("take off", "درآوردن؛ بلند شدن هواپیما", "برداشتن", "Take off your hat.", "کلاهت را دربیار.", "🧢", "پایه", "فعل عبارتی"),
  I("turn on", "روشن کردن", "روی آوردن", "Turn on the light.", "چراغ را روشن کن.", "💡", "پایه", "فعل عبارتی"),
  I("turn off", "خاموش کردن", "خاموش کردن", "Turn off the TV, please.", "لطفاً تلویزیون را خاموش کن.", "📺", "پایه", "فعل عبارتی"),
  I("pick up", "برداشتن؛ سوار کردن", "بالا برداشتن", "Pick up the toys.", "اسباب‌بازی‌ها را جمع کن.", "🧸", "پایه", "فعل عبارتی"),
  I("put away", "سر جایش گذاشتن", "دور گذاشتن", "Put away your books.", "کتاب‌هایت را سر جایشان بگذار.", "📚", "پایه", "فعل عبارتی"),
  I("look for", "جست‌وجو کردن", "دنبال چیزی نگاه کردن", "I'm looking for my pen.", "دنبال خودکارم می‌گردم.", "🔍", "پایه", "فعل عبارتی"),
  I("look after", "مراقبت کردن", "بعد از چیزی نگاه کردن", "She looks after her sister.", "او مراقب خواهرش است.", "🧒", "متوسط", "فعل عبارتی"),
  I("find out", "کشف کردن", "بیرون پیدا کردن", "Let's find out the answer.", "بیا جواب را پیدا کنیم.", "🕵️", "متوسط", "فعل عبارتی"),
  I("give up", "تسلیم شدن", "بالا دادن", "Don't give up!", "تسلیم نشو!", "🚫", "پایه", "فعل عبارتی"),
  I("grow up", "بزرگ شدن", "بالا رشد کردن", "I want to grow up fast.", "می‌خواهم زود بزرگ شوم.", "🌱", "پایه", "فعل عبارتی"),
  I("hurry up", "عجله کردن", "عجله بالا", "Hurry up, we're late!", "عجله کن، دیر شد!", "🏃", "پایه", "فعل عبارتی"),
  I("clean up", "تمیز کردن", "بالا تمیز کردن", "Clean up your room.", "اتاقت را تمیز کن.", "🧹", "پایه", "فعل عبارتی"),
  I("come in", "وارد شدن", "داخل آمدن", "Come in, please.", "لطفاً بیا داخل.", "🚪", "پایه", "فعل عبارتی"),
  I("go out", "بیرون رفتن", "بیرون رفتن", "We go out on Fridays.", "جمعه‌ها بیرون می‌رویم.", "🚶", "پایه", "فعل عبارتی"),
  I("sit down", "نشستن", "پایین نشستن", "Sit down and listen.", "بنشین و گوش بده.", "🪑", "پایه", "فعل عبارتی"),
  I("stand up", "ایستادن", "بالا ایستادن", "Stand up, please.", "لطفاً بایست.", "🧍", "پایه", "فعل عبارتی"),
  I("write down", "یادداشت کردن", "پایین نوشتن", "Write down the new words.", "کلمات جدید را یادداشت کن.", "✍️", "پایه", "فعل عبارتی"),
  I("run out of", "تمام کردن", "از چیزی بیرون دویدن", "We ran out of milk.", "شیر تمام کردیم.", "🥛", "متوسط", "فعل عبارتی"),
  I("get along with", "کنار آمدن با", "با کسی راه آمدن", "I get along with my friends.", "من با دوستانم کنار می‌آیم.", "🤝", "متوسط", "فعل عبارتی"),
  I("take care of", "مراقبت کردن از", "مراقبت گرفتن از", "Take care of your pet.", "مراقب حیوان خانگی‌ات باش.", "🐾", "پایه", "فعل عبارتی"),
  I("look forward to", "بی‌صبرانه منتظر بودن", "به جلو نگاه کردن به", "I look forward to the trip.", "بی‌صبرانه منتظر سفر هستم.", "🎒", "پیشرفته", "فعل عبارتی"),
  I("check in", "ثبت ورود کردن", "داخل بررسی کردن", "Check in at the hotel.", "در هتل ثبت ورود کن.", "🏨", "متوسط", "فعل عبارتی"),
  I("check out", "بررسی کردن؛ تسویه کردن", "بیرون بررسی کردن", "Check out this book!", "این کتاب را ببین!", "📖", "متوسط", "فعل عبارتی"),
  I("break down", "خراب شدن", "پایین شکستن", "The car broke down.", "ماشین خراب شد.", "🚗", "متوسط", "فعل عبارتی"),
  I("turn around", "چرخیدن؛ برگشتن", "دور چرخیدن", "Turn around and look.", "بچرخ و نگاه کن.", "🔄", "پایه", "فعل عبارتی"),
  I("work out", "ورزش کردن؛ حل شدن", "بیرون کار کردن", "I work out every day.", "هر روز ورزش می‌کنم.", "🏋️", "متوسط", "فعل عبارتی"),
  I("figure out", "سر در آوردن", "بیرون شکل دادن", "I can't figure out this puzzle.", "نمی‌توانم این پازل را حل کنم.", "🧩", "پیشرفته", "فعل عبارتی"),
  I("hang out", "وقت گذراندن", "بیرون آویزان بودن", "Let's hang out after school.", "بیا بعد از مدرسه وقت بگذرانیم.", "🎈", "متوسط", "فعل عبارتی"),
  I("set up", "راه‌اندازی کردن", "بالا گذاشتن", "Set up the tent.", "چادر را برپا کن.", "⛺", "متوسط", "فعل عبارتی"),
  I("hit the road", "راه افتادن", "به جاده زدن", "It is late; let's hit the road.", "دیر شده؛ بیا راه بیفتیم.", "🚗", "پایه"),
  I("by the way", "راستی؛ ضمناً", "از راه", "By the way, I found your pen.", "راستی، خودکارت را پیدا کردم.", "💬", "پایه"),
  I("keep in touch", "در ارتباط ماندن", "در تماس بمان", "Let's keep in touch after the trip.", "بیا بعد از سفر در ارتباط بمانیم.", "📱", "متوسط"),
  I("make up your mind", "تصمیم گرفتن", "ذهنت را بساز", "Make up your mind: juice or milk?", "تصمیم بگیر: آب‌میوه یا شیر؟", "🤔", "متوسط"),
  I("as soon as possible", "هرچه زودتر", "به‌زودیِ ممکن", "Please call me as soon as possible.", "لطفاً هرچه زودتر به من زنگ بزن.", "⏱️", "متوسط"),
  I("long time no see", "خیلی وقت است ندیدمت", "زمان طولانی، ندیدن", "Long time no see, my friend!", "خیلی وقت است ندیدمت، دوستم!", "🙋", "پایه"),
  I("never mind", "مهم نیست؛ فراموشش کن", "هرگز ذهن", "Never mind, we can try again.", "مهم نیست، می‌توانیم دوباره تلاش کنیم.", "🤷", "پایه"),
  I("a piece of advice", "یک نصیحت", "یک تکه نصیحت", "Here is a piece of advice: sleep early.", "یک نصیحت: زود بخواب.", "💡", "متوسط"),
  I("be proud of", "افتخار کردن به", "مغرور بودن از", "I am proud of my sister.", "به خواهرم افتخار می‌کنم.", "🏅", "پایه"),
  I("be afraid of", "ترسیدن از", "ترسیده از", "My brother is afraid of the dark.", "برادرم از تاریکی می‌ترسد.", "😨", "پایه"),
  I("be good at", "در چیزی خوب بودن", "خوب در", "She is good at drawing.", "او در نقاشی خوب است.", "🎨", "پایه"),
  I("at least", "حداقل", "در کمترین", "At least say thank you.", "حداقل بگو متشکرم.", "🙏", "پایه"),
  I("in the end", "در نهایت", "در پایان", "In the end, we won the game.", "در نهایت بازی را بردیم.", "🏁", "پایه"),
  I("so far", "تا به حال", "تا دور", "So far I have read three books.", "تا به حال سه کتاب خوانده‌ام.", "📈", "متوسط"),
];

const IDIOM_SEEN = new Set<string>();
/** همهٔ اصطلاح‌ها — با حذف تکراری‌ها در زمان اجرا تا هیچ عبارت دوباری نمایش داده نشود. */
export const IDIOMS: Idiom[] = [...IDIOMS_BASE, ...IDIOMS_EXTRA, ...IDIOMS_THEMES].filter((i) => {
  const key = i.en.trim().toLowerCase();
  if (IDIOM_SEEN.has(key)) return false;
  IDIOM_SEEN.add(key);
  return true;
});

export function idiomOfDay(): Idiom {
  const list = seededPick(IDIOMS, 1, dailySeed() + "-idiom");
  return list[0] ?? IDIOMS[0];
}
