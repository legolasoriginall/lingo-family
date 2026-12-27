export type SentenceLevel = "A1" | "A2" | "B1" | "B2" | "C1";

export type SentenceBuilder = {
  id: string;
  level: SentenceLevel;
  cat: string;
  fa: string;
  formula: string;
  exEn: string;
  exFa: string;
  tip: string;
  wrongEn?: string;
};

export const SENTENCE_LEVELS = ["همه", "A1", "A2", "B1", "B2", "C1"] as const;

export const SENTENCE_CATS = [
  "🏗️ الگوهای پایه",
  "🎨 توصیف و مقایسه",
  "⏳ زمان و تداوم",
  "❓ سؤال و ابهام",
  "🔗 ترتیب و پیوند",
  "🎯 مجهول و تأکید",
  "🔀 شرطی و فرضی",
  "🎓 ساختارهای پیشرفته",
] as const;

let seq = 0;
const S = (
  level: SentenceLevel,
  cat: string,
  fa: string,
  formula: string,
  exEn: string,
  exFa: string,
  tip: string,
  wrongEn?: string,
): SentenceBuilder => ({
  id: `sb-${++seq}`,
  level, cat, fa, formula, exEn, exFa, tip, wrongEn,
});

export const SENTENCE_BUILDERS: SentenceBuilder[] = [
  // ---- الگوهای پایه ----
  S("A1", "🏗️ الگوهای پایه", "فاعل + فعل", "Subject + Verb", "Birds fly.", "پرنده‌ها پرواز می‌کنند.", "وقتی فعل لازم است، بتوانی مستقیم به مفعول برسی؛ «I am agree» غلط است چون agree فعل است، نه صفت."),
  S("A1", "🏗️ الگوهای پایه", "فاعل + فعل + مفعول", "Subject + Verb + Object", "I drink tea.", "من چای می‌خورم.", "ترتیب انگلیسی برعکس فارسی است: فعل قبل از مفعول می‌آید.", "I tea drink."),
  S("A1", "🏗️ الگوهای پایه", "فاعل + to be + صفت/اسم", "Subject + be + Complement", "She is a doctor.", "او پزشک است.", "با he/she/it در حال ساده «is» و با I «am» می‌آید: She is a doctor.", "She doctor."),
  S("A1", "🏗️ الگوهای پایه", "دو مفعول (کسی + چیزی)", "Subject + Verb + IO + DO", "He gave me a book.", "او یک کتاب به من داد.", "می‌توانی این را «He gave a book to me» هم بگویی؛ ترتیب «کسی» قبل از «چیزی» طبیعی‌تر است.", "He gave a book me."),
  S("A1", "🏗️ الگوهای پایه", "مفعول + متمم", "Subject + Verb + Object + Complement", "They call him Sam.", "او را سام صدا می‌زنند.", "متمم، مفعول را توصیف می‌کند: him = Sam.", "They call Sam him."),
  S("A1", "🏗️ الگوهای پایه", "وجود داشتن", "There is / There are + Noun", "There are three cats in the garden.", "در باغ سه گربه هست.", "با نزدیک‌ترین اسم بعد از there، is یا are را انتخاب کن.", "There have three cats."),
  S("A1", "🏗️ الگوهای پایه", "دستور و پیشنهاد", "(You) + Verb… / Let's + Verb", "Open the door, please. / Let's go.", "در را باز کن / بریم.", "در دستور، فاعل «you» پنهان است؛ برای منفی «Don't + فعل» می‌گویی.", "Let's to go."),
  S("A1", "🏗️ الگوهای پایه", "سؤال بله/خیر", "Do / Does / Did + Subject + Verb?", "Do you like tea?", "چای دوست داری؟", "وقتی do/does/did آمد، فعل اصلی به شکل ساده برمی‌گردد.", "Do you likes tea?"),
  S("A1", "🏗️ الگوهای پایه", "سؤال با کلمهٔ پرسشی", "Wh-word + Do / Does / Did + S + V?", "Where do you live?", "کجا زندگی می‌کنی؟", "اگر پرسش دربارهٔ فاعل است، کمکی لازم نیست: «Who lives here?»", "Where you live?"),
  S("A1", "🏗️ الگوهای پایه", "نفی ساده", "Subject + do / does / did + not + Verb", "He doesn't play football.", "او فوتبال بازی نمی‌کند.", "نفی با not پس از فعل کمکی و فعل اصلی ساده می‌ماند.", "He doesn't plays football."),
  S("A1", "🏗️ الگوهای پایه", "اتصال دو جمله", "Sentence + and / but / or + Sentence", "I like tea, but I don't like coffee.", "چای دوست دارم، ولی قهوه نه.", "«but» تضاد، «and» افزودن، «or» انتخاب است؛ قبل از آن‌ها معمولاً ویرگول می‌آید.", "I like tea but don't I coffee."),
  S("A2", "🏗️ الگوهای پایه", "جملهٔ پرشمار با there", "There was / There were…", "There was a problem yesterday.", "دیروز یک مشکل پیش آمد.", "برای زمان گذشتهٔ there، was/were را با اسم بعدش هماهنگ کن.", "There were a problem yesterday."),

  // ---- توصیف و مقایسه ----
  S("A1", "🎨 توصیف و مقایسه", "توصیف با صفت", "Noun + be + Adjective / Adjective + Noun", "The soup is hot. / hot soup", "سوپ داغ است / سوپ داغ", "صفت قبل از اسم و بعد از فعلِ «بودن» می‌آید.", "soup hot"),
  S("A2", "🎨 توصیف و مقایسه", "ترتیب چند صفت", "Opinion → Size → Age → Shape → Color → Origin → Material + Noun", "a lovely small old round blue Italian wooden table", "یک میز چوبی ایتالیاییِ آبیِ گردِ کهنهِ کوچکِ دوست‌داشتنی", "حفظ کن: «نظر، اندازه، سن، شکل، رنگ، ملیت، جنس» — مثلاً a beautiful big new red car.", "a wooden blue lovely small table"),
  S("A1", "🎨 توصیف و مقایسه", "بیش از حد / به اندازهٔ کافی", "too + Adjective / Adjective + enough", "It's too cold. / It's warm enough.", "خیلی سرد است / به اندازه کافی گرم است.", "too یعنی «بیش از حد» (منفی)، enough بعد از صفت می‌آید و قبل از اسم: enough time.", "It's enough warm."),
  S("A2", "🎨 توصیف و مقایسه", "همان‌قدر…", "as + Adjective / Adverb + as", "She is as tall as her brother.", "او به بلندی برادرش است.", "برای نفی: not as/so ... as؛ هر دو طرف باید هم‌جنس باشند.", "She is as tall than her brother."),
  S("A2", "🎨 توصیف و مقایسه", "مقایسهٔ دو چیز", "Adjective-er / more + Adjective + than", "This book is more interesting than that one.", "این کتاب از آن یکی جالب‌تر است.", "صفات کوتاه -er می‌گیرند، صفات بلند «more»؛ «than» را فراموش نکن.", "more interesting then that one"),
  S("A2", "🎨 توصیف و مقایسه", "برترین میان سه یا بیشتر", "the + Adjective-est / the most + Adjective", "This is the best day of my life.", "این بهترین روز زندگی من است.", "good → better → best و bad → worse → worst بی‌قاعده‌اند.", "the most best day"),
  S("B1", "🎨 توصیف و مقایسه", "هرچه…، هرچه…", "the + Comparative…, the + Comparative…", "The more you read, the better you write.", "هرچه بیشتر بخوانی، بهتر می‌نویسی.", "دو بخش با the شروع می‌شوند و رابطهٔ علت و نتیجه می‌سازند.", "More you read, better you write."),
  S("B1", "🎨 توصیف و مقایسه", "چقدر متفاوت", "much / a bit / far + Comparative", "This route is much shorter.", "این مسیر خیلی کوتاه‌تر است.", "برای تقویت مقایسه از much/far/a lot/a bit استفاده کن، نه «very»!", "This route is very shorter."),
  S("B2", "🎨 توصیف و مقایسه", "هر دو / هیچ‌کدام", "both A and B / either A or B / neither A nor B", "Neither the teacher nor the students were late.", "نه معلم و نه شاگردان دیر نکردند.", "با neither...nor، فعل را با نزدیک‌ترین فاعل هماهنگ کن (students → were).", "Neither the teacher nor the students was late."),
  S("B2", "🎨 توصیف و مقایسه", "چنان…که", "so + Adjective / Adverb + that… / such + (a) + Adj + Noun + that…", "It was such a good film that I watched it twice.", "آن‌قدر فیلم خوبی بود که دوباره دیدمش.", "so + صفت، ولی such + اسم (با صفت اختیاری): so hot / such a hot day.", "It was so a good film that…"),

  // ---- زمان و تداوم ----
  S("A1", "⏳ زمان و تداوم", "عادت و حقیقت", "Subject + Verb(s/es)…", "She works in a bank.", "او در بانک کار می‌کند.", "با he/she/it در حال ساده به فعل -s/-es اضافه می‌شود.", "She work in a bank."),
  S("A1", "⏳ زمان و تداوم", "همین الان جاری", "Subject + am/is/are + Verb-ing", "I am reading now.", "الان دارم می‌خوانم.", "فعل‌های حالتی (know, love, own) معمولاً با ing نمی‌آیند.", "I am knowing him."),
  S("A1", "⏳ زمان و تداوم", "گذشتهٔ یاک و تمام‌شده", "Subject + Verb-ed / V2…", "We visited Shiraz last year.", "پارسال به شیراز رفتیم.", "با زمان مشخصِ گذشته (yesterday, last week, in 2020) از past simple استفاده کن.", "We have visited Shiraz last year."),
  S("A2", "⏳ زمان و تداوم", "نقشه و قصد آینده", "Subject + am/is/are + going to + Verb", "It's going to rain tonight.", "امشب قرار است باران ببارد.", "برای تصمیم لحظه‌ای «will»، برای نقشه قبلی «going to» بهتر است.", "It's going to raining."),
  S("A2", "⏳ زمان و تداوم", "تصمیم و پیش‌بینی", "Subject + will + Verb", "I'll answer the phone.", "من گوشی را جواب می‌دهم.", "بعد از will همیشه فعل ساده بدون to می‌آید.", "I'll to answer the phone."),
  S("A2", "⏳ زمان و تداوم", "تجربه و نتیجه تا حالا", "Subject + have/has + V3…", "I have lost my keys.", "کلیدهایم را گم کرده‌ام (و هنوز پیدا نشده).", "بدون زمان مشخصِگذشته؛ «yesterday» با present perfect نمی‌آید.", "I have lost my keys yesterday."),
  S("A2", "⏳ زمان و تداوم", "کار در جریانِ گذشته", "Subject + was/were + Verb-ing", "I was cooking when you called.", "وقتی زنگ زدی داشتم آشپزی می‌کردم.", "کار طولانیِ قطع‌شده توسط یک رویداد کوتاه.", "I was cook when you called."),
  S("B1", "⏳ زمان و تداوم", "مدتِ جاری تا الان", "Subject + have/has + been + Verb-ing", "She has been studying for two hours.", "او دو ساعت است که مشغول مطالعه است.", "برای «مدت» با for/since و تأکید بر خودِ فعالیت.", "She has been study for two hours."),
  S("B1", "⏳ زمان و تداوم", "پیش از یک نقطهٔ گذشته", "Subject + had + V3…", "The train had left before we arrived.", "قطار پیش از رسیدن ما رفته بود.", "زمانِ «پیش‌تر از گذشته» را با had + V3 نشان ده.", "The train has left before we arrived."),
  S("B1", "⏳ زمان و تداوم", "عادتِ پیشین", "used to + Verb", "I used to live in Isfahan.", "قبلاً در اصفهان زندگی می‌کردم (حالا نه).", "«used to» فقط گذشته است؛ «be used to» یعنی «به چیزی عادت کرده بودن».", "I am used to live in Isfahan."),
  S("B2", "⏳ زمان و تداوم", "تا فلان وقت آینده تمام می‌شود", "Subject + will have + V3…", "By Friday, I will have finished the report.", "تا جمعه گزارش را تمام کرده خواهم بود.", "«by» = حداکثر تا آن زمان، نتیجه کامل‌شده.", "By Friday, I will finish the report already."),

  // ---- سؤال و ابهام ----
  S("A2", "❓ سؤال و ابهام", "سؤال کوتاه تأییدی", "Statement, + auxiliary + pronoun?", "You like tea, don't you?", "چای دوست داری، نه؟", "اگر جمله مثبت است، سؤالک منفی و بالعکس؛ فعل کمکی تکرار می‌شود.", "You like tea, aren't you?"),
  S("A2", "❓ سؤال و ابهام", "سؤال مؤدبانه", "Could / Would you + Verb…? / Would you mind + Verb-ing?", "Would you mind opening the window?", "پنجره را باز می‌کنی، مزاحمتی نیست؟", "بعد از mind حتماً فعل -ing می‌آید.", "Would you mind to open the window?"),
  S("B1", "❓ سؤال و ابهام", "سؤال داخل جمله (غیرمستقیم)", "Do you know / Can you tell me + Wh-word + Subject + Verb?", "Do you know where he lives?", "می‌دانی او کجا زندگی می‌کند؟", "در سؤال غیرمستقیم ترتیب جملهٔ خبری است: «where he lives»، نه «where does he live».", "Do you know where does he live?"),
  S("B1", "❓ سؤال و ابهام", "پیشنهاد و نصیحت", "Why don't you + Verb…? / How about + Verb-ing?", "Why don't you take a break?", "چرا استراحت نمی‌کنی؟", "«How about» و «What about» بعدش اسم یا -ing می‌خواهند.", "How about take a break?"),
  S("B1", "❓ سؤال و ابهام", "سؤال فرضی", "What if + Subject + Verb…?", "What if we miss the bus?", "اگر اتوبوس را از دست بدهیم چی؟", "برای موقعیت‌های واقعی در آینده از حال ساده استفاده می‌شود.", "What if we will miss the bus?"),
  S("B2", "❓ سؤال و ابهام", "تعجب و علاقه", "I wonder + Wh-word + S + V…", "I wonder why she left so early.", "تعجب می‌کنم چرا زود رفت.", "بعد از I wonder ترتیب خبری است و اغلب لحن نرم‌تری نسبت به سؤال مستقیم دارد.", "I wonder why did she leave."),
  S("B2", "❓ سؤال و ابهام", "سؤال منفی برای انتظار تأیید", "Isn't / Aren't / Doesn't + S + V…?", "Isn't she here yet?", "مگر او هنوز اینجا نیست؟", "اغلب نشان می‌دهد شنونده انتظار «بله» را دارد.", "Isn't she here already?"),
  S("C1", "❓ سؤال و ابهام", "سؤال کاملاً مؤدبانه", "I was wondering if + Subject + could / would…", "I was wondering if you could help me.", "فکر می‌کردم شاید بتوانی کمکم کنی.", "رسمی‌ترین و نرم‌ترین شکل درخواست در ایمیل و مکالمهٔ کاری.", "I was wondering if could you help me."),

  // ---- ترتیب و پیوند ----
  S("A2", "🔗 ترتیب و پیوند", "قید تکرار", "Subject + always / often / never + Verb (اما بعد از be)", "He always arrives late.", "او همیشه دیر می‌رسد.", "قید تکرار قبل از فعل اصلی و بعد از am/is/are/auxiliary می‌آید.", "He arrives always late."),
  S("A2", "🔗 ترتیب و پیوند", "جملهٔ وابستهٔ زمان", "When / After / Before / Until + Clause, + Main Clause", "When I got home, she was sleeping.", "وقتی به خانه رسیدم، او خواب بود.", "اگر عبارت زمانی جلو بیفتد، ویرگول می‌آید؛ اگر عقب بماند، معمولاً نه.", "When she was sleeping I got home."),
  S("B1", "🔗 ترتیب و پیوند", "تضاد با وجود…", "Although + Clause / Despite + Noun or -ing", "Although it rained, we went out. / Despite the rain, we went out.", "با اینکه باران بارید، بیرون رفتیم.", "«Although» بعدش جمله (فاعل+فعل)، «despite» بعدش اسم یا -ing؛ «despite of» غلط است.", "Despite of the rain, we went out."),
  S("B1", "🔗 ترتیب و پیوند", "علت و نتیجه", "Because + Clause / Because of + Noun", "We stayed home because it was cold.", "به خاطر سردی هوا در خانه ماندیم.", "«because» جمله کامل می‌خواهد، «because of» تنها اسم.", "Because of it was cold, we stayed home."),
  S("B1", "🔗 ترتیب و پیوند", "هدف و منظور", "in order to / so as to + Verb", "I study hard in order to pass the exam.", "برای قبولی در آزمون سخت درس می‌خوانم.", "منفی‌اش «in order not to» است؛ «for + فعل» غلط است.", "I study hard for pass the exam."),
  S("B1", "🔗 ترتیب و پیوند", "جملهٔ موصولی تعریف‌کننده", "Noun + who / which / that + Clause", "The man who called you is my uncle.", "مردی که به تو زنگ زد، دایی من است.", "برای انسان «who»، برای چیز «which» و «that» برای هر دو در جملهٔ تعریف‌کننده.", "The man which called you is my uncle."),
  S("B2", "🔗 ترتیب و پیوند", "جملهٔ موصولی غیرتعریف‌کننده", "Noun, + who / which + Clause, + …", "My brother, who lives in London, is a pilot.", "برادرم که در لندن زندگی می‌کند، خلبان است.", "اینجا «that» به کار نمی‌رود و حتماً ویرگول دو طرف لازم است.", "My brother, that lives in London, is a pilot."),
  S("B2", "🔗 ترتیب و پیوند", "قیدِ مکان و زمان در پایان", "Subject + Verb + Object + Place + Time", "She studied English at home last night.", "دیشب در خانه انگلیسی خواند.", "قاعدهٔ کلی «چگونه، کجا، کی» است: manner → place → time.", "She studied at home English last night."),
  S("B2", "🔗 ترتیب و پیوند", "جدا شدن فعل عبارتی", "Verb + Object + Particle / Verb + Particle + Object", "Turn off the light. / Turn the light off.", "چراغ را خاموش کن.", "اگر مفعول ضمیر است (it/them)، حتماً بین فعل و particle می‌آید: Turn it off.", "Turn off it."),
  S("C1", "🔗 ترتیب و پیوند", "جملهٔ شرکت‌کننده (Participle Clause)", "Having + V3…, + Main Clause / Verb-ing…, + Main Clause", "Having finished the work, she left.", "کار را که تمام کرد، رفت.", "فاعل دو بخش یکی است؛ «having done» یعنی پیش از فعل اصلی انجام شده.", "Having finished the work, the door was locked."),

  // ---- مجهول و تأکید ----
  S("B1", "🎯 مجهول و تأکید", "مجهول حال ساده", "am/is/are + V3 (+ by …)", "The room is cleaned every day.", "اتاق هر روز تمیز می‌شود.", "مفعولِ جملهٔ فعلی به فاعلِ جملهٔ مجهول تبدیل می‌شود.", "The room is clean every day."),
  S("B1", "🎯 مجهول و تأکید", "مجهول گذشته", "was/were + V3", "The window was broken yesterday.", "دیروز پنجره شکست.", "فقط Time است؛ فعلِ «broken» همان V3 است.", "The window was break yesterday."),
  S("B1", "🎯 مجهول و تأکید", "مجهول با فعل کمکی", "can / must / should / will + be + V3", "This form must be signed.", "این فرم حتماً باید امضا شود.", "بعد از فعل کمکی، «be» اضافه می‌شود؛ «must signed» غلط است.", "This form must signed."),
  S("B2", "🎯 مجهول و تأکید", "مجهول حال کامل", "have/has + been + V3", "The problem has been solved.", "مسئله حل شده است.", "نتیجهٔ کار مهم است، نه انجام‌دهنده‌اش.", "The problem has been solve."),
  S("B2", "🎯 مجهول و تأکید", "مجهول بدون فاعل مشخص", "It is said / believed / reported that…", "It is said that he speaks five languages.", "گفته می‌شود او پنج زبان حرف می‌زند.", "رسمی و پرکاربرد در خبر و نوشتار آکادمیک.", "It says that he speaks five languages."),
  S("B2", "🎯 مجهول و تأکید", "تأکید با do", "Subject + do/does/did + Base Verb", "I do like this song!", "من واقعاً این آهنگ را دوست دارم!", "وقتی کسی حرفت را باور نکرد یا برای تأکید، do/does/did می‌آوریم و فعل ساده می‌ماند.", "I do likes this song!"),
  S("B2", "🎯 مجهول و تأکید", "تأکید با جملهٔ شکافته (Cleft)", "It is / was + emphasized part + that / who + …", "It was Sara who found the keys.", "سارا بود که کلیدها را پیدا کرد.", "برای برجسته کردن یک جزء از جمله (فاعل، مفعول، زمان…).", "It was Sara which found the keys."),
  S("C1", "🎯 مجهول و تأکید", "وارونگی بعد از قید منفی", "Never / Rarely / Seldom / Not only + auxiliary + Subject + Verb", "Never have I seen such a view.", "هرگز چنین منظره‌ای ندیده‌ام.", "وقتی قید منفی در ابتدای جمله می‌آید، فعل کمکی قبل از فاعل می‌رود؛ لحن ادبی/رسمی دارد.", "Never I have seen such a view."),
  S("C1", "🎯 مجهول و تأکید", "وارونگی با so/such", "So + Adj + be + Subject + that…", "So tired was he that he fell asleep.", "آن‌قدر خسته بود که خوابش برد.", "وقتی so/such در آغاز جمله قرار گیرد، وارونگی لازم است.", "So tired he was that he fell asleep."),
  S("C1", "🎯 مجهول و تأکید", "مجهولِ getting", "get + V3", "He got injured during the match.", "در حین مسابقه مصدوم شد.", "«get-passive» بیشتر برای رویدادهای ناگهانی یا تغییر حالت به کار می‌رود.", "He got injure during the match."),

  // ---- شرطی و فرضی ----
  S("A2", "🔀 شرطی و فرضی", "شرطی نوع صفر (حقیقت)", "If + Present Simple, + Present Simple", "If you heat water to 100°C, it boils.", "آب را تا ۱۰۰ درجه گرم کنی، می‌جوشد.", "قوانین علمی و عادت‌ها؛ هر دو طرف حال ساده است.", "If you will heat water, it boils."),
  S("B1", "🔀 شرطی و فرضی", "شرطی نوع اول (واقعی آینده)", "If + Present Simple, + will + Verb", "If it rains, we will stay home.", "اگر باران ببارد، در خانه می‌مانیم.", "در بندِ if از will استفاده نکن: If it rains، نه If it will rain.", "If it will rain, we will stay home."),
  S("B1", "🔀 شرطی و فرضی", "شرطی نوع دوم (فرضی حال)", "If + Past Simple, + would + Verb", "If I had time, I would travel more.", "اگر وقت داشتم، بیشتر سفر می‌کردم.", "با «If I were you» برای نصیحت خیلی طبیعی است.", "If I would have time, I would travel more."),
  S("B2", "🔀 شرطی و فرضی", "شرطی نوع سوم (پشیمانی گذشته)", "If + had + V3, + would have + V3", "If I had studied harder, I would have passed.", "اگر سخت‌تر درس خوانده بودم، قبول می‌شدم.", "همان واقعیتِ قطعیِ گذشته است و نمی‌توان آن را عوض کرد.", "If I would have studied harder, I would have passed."),
  S("B2", "🔀 شرطی و فرضی", "شرطی مختلط", "If + Past Simple, + would have + V3 / If + had + V3, + would + Verb", "If I were more careful, I wouldn't have made that mistake.", "اگر دقیق‌تر بودم، آن اشتباه را نکرده بودم.", "یک طرف گذشته و یک طرف حال/نتیجهٔ حال؛ بستگی به معنی دارد.", "If I was more careful, I wouldn't have made that mistake."),
  S("B1", "🔀 شرطی و فرضی", "مگر اینکه / به شرطی که", "Unless + Clause / As long as + Clause / Provided that + Clause", "Unless you hurry, you'll miss the train.", "مگر عجله کنی، قطار را از دست می‌دهی.", "«Unless» خودش معنی «if ... not» دارد؛ بعدش دوباره not نگذار.", "Unless you don't hurry, you'll miss the train."),
  S("B2", "🔀 شرطی و فرضی", "آرزو و پشیمانی", "wish + Past Simple / had + V3 / would + Verb", "I wish I had learned English earlier.", "کاش زودتر انگلیسی یاد گرفته بودم.", "گذشته → had V3؛ حالِ غیرواقعی → Past Simple؛ شکایت از رفتار کسی → would.", "I wish I learn English earlier."),
  S("C1", "🔀 شرطی و فرضی", "شرطی بدون if (وارونگی)", "Had + Subject + V3, + would have + V3", "Had I known, I would have come.", "اگر می‌دانستم، می‌آمدم.", "رسمی‌تر از if و در نوشتار پیشرفته رایج است.", "Had I knew, I would have come."),
  S("C1", "🔀 شرطی و فرضی", "ترجیح و پشیمانی با would rather", "would rather + Base Verb / would rather + Subject + Past (for present)", "I'd rather you didn't smoke here.", "ترجیح می‌دهم اینجا سیگار نکشی.", "وقتی فاعلِ دوم متفاوت است، بعد از would rather از Past Simple استفاده می‌شود.", "I'd rather you don't smoke here."),
  S("C1", "🔀 شرطی و فرضی", "فرضِ محض", "Suppose / Supposing + Past Simple, + would + Verb", "Suppose you won the lottery, what would you do?", "فرض کن بخت‌آزمایی برنده شدی، چه می‌کردی؟", "شبیه شرطی نوع دوم است و گفت‌وگو را زنده می‌کند.", "Suppose you will win the lottery, what would you do?"),

  // ---- ساختارهای پیشرفته ----
  S("B1", "🎓 ساختارهای پیشرفته", "نقل قولِ خبر", "S + said / told + (that) + Clause", "She said that she was tired.", "گفت که خسته است.", "در نقل قول، زمان و ضمیرها معمولاً یک قدم به عقب می‌روند؛ «told» حتماً مفعول می‌خواهد.", "She told that she was tired."),
  S("B1", "🎓 ساختارهای پیشرفته", "نقل قولِ سؤال", "S + asked + Wh-word / if + S + V (ترتیب خبری)", "He asked me where I lived.", "از من پرسید کجا زندگی می‌کنم.", "علامت سؤال حذف می‌شود و ترتیب «فاعل + فعل» برقرار می‌ماند.", "He asked me where did I live."),
  S("B1", "🎓 ساختارهای پیشرفته", "نقل قولِ دستور", "S + told / asked + Object + (not) to + Verb", "The teacher told us to be quiet.", "معلم به ما گفت ساکت باشیم.", "برای منفی: «told us not to talk».", "The teacher told us be quiet."),
  S("B2", "🎓 ساختارهای پیشرفته", "فعل کمکی + کامل (حدس و پشیمانی)", "must / might / can't / should + have + V3", "He must have forgotten the meeting.", "حتماً جلسه را فراموش کرده است.", "must have = حدس قوی، might have = احتمال، should have = کاری که باید می‌کردی و نکردی.", "He must forgot the meeting."),
  S("B2", "🎓 ساختارهای پیشرفته", "مصدرِ فرضی بعد از فعل‌های تأثیر", "suggest / demand / insist / recommend + (that) + S + (should) + Base Verb", "I suggest that he (should) see a doctor.", "پیشنهاد می‌کنم به پزشک مراجعه کند.", "در انگلیسی رسمی فعلِ بندِ وابسته بدون to و بدون -s می‌ماند (subjunctive).", "I suggest him to see a doctor."),
  S("B2", "🎓 ساختارهای پیشرفته", "مقایسهٔ هم‌زمان", "while / whereas + Clause", "She loves cities, whereas I prefer the countryside.", "او عاشق شهر است، حالا من روستا را ترجیح می‌دهم.", "«whereas» کنتراست دو واقعیت را در نوشتار رسمی نشان می‌دهد.", "She loves cities, whereas I am prefer countryside."),
  S("C1", "🎓 ساختارهای پیشرفته", "نه تنها… بلکه", "Not only + auxiliary + S + V, but also…", "Not only did he arrive late, but he also forgot his ID.", "نه‌تنها دیر آمد، بلکه کارت شناسایی‌اش را هم فراموش کرد.", "وارونگی فقط در نیمهٔ اول و بعد از Not only رخ می‌دهد.", "Not only he arrived late, but also he forgot his ID."),
  S("C1", "🎓 ساختارهای پیشرفته", "به محض اینکه", "No sooner + had + S + V3 + than… / Hardly + had + S + V3 + when…", "No sooner had I sat down than the phone rang.", "یک نشسته بودم که تلفن زنگ زد.", "«no sooner» با than و «hardly» با when جفت می‌شود و هر دو وارونگی می‌خواهند.", "No sooner had I sat down when the phone rang."),
  S("C1", "🎓 ساختارهای پیشرفته", "تا … نشده است", "not until + time / clause + auxiliary + S + V", "Not until midnight did he finish the work.", "تا نیمه‌شب کار را تمام نکرد.", "وقتی «Not until» در ابتدای جمله آید، فعل کمکی به قبل از فاعل می‌رود.", "Not until midnight he finished the work."),
  S("C1", "🎓 ساختارهای پیشرفته", "با وجود آنکه (رسمی)", "In spite of / Notwithstanding + Noun or -ing", "In spite of his experience, he made a simple mistake.", "با وجود تجربه‌اش، یک اشتباه ساده کرد.", "«in spite of» و «despite» بعدش اسم یا -ing می‌خواهند، نه جملهٔ کامل.", "In spite of he was experienced, he made a mistake."),
  S("C1", "🎓 ساختارهای پیشرفته", "جملهٔ توضیحی (Appositive)", "Noun, + Noun Phrase, + Verb…", "London, the capital of the UK, is a historic city.", "لندن، پایتخت بریتانیا، شهری تاریخی است.", "توضیح کوتاه دربارهٔ اسم را بین دو ویرگول می‌گذاریم.", "London, is the capital of the UK, is a historic city."),
  S("C1", "🎓 ساختارهای پیشرفته", " تا جایی که … مربوط است", "As far as + Subject + be + concerned, …", "As far as I'm concerned, this is the best option.", "از نظر من، این بهترین گزینه است.", "عبارت ثابت و مؤدبانه برای بیان نظر در نوشتار و جلسات.", "As far as me concerned, this is the best option."),
];

export function searchSentenceBuilders(q: string, level = "همه", cat = "همه"): SentenceBuilder[] {
  const s = q.trim().toLowerCase();
  return SENTENCE_BUILDERS.filter((b) => {
    if (level !== "همه" && b.level !== level) return false;
    if (cat !== "همه" && b.cat !== cat) return false;
    if (!s) return true;
    return `${b.fa} ${b.formula} ${b.exEn} ${b.exFa} ${b.tip} ${b.cat} ${b.level}`.toLowerCase().includes(s);
  });
}

/** پیدا کردن الگوی مرتبط با پرسش کاربر در معلم هوشمند. */
export function findSentenceBuilder(q: string): SentenceBuilder | undefined {
  const low = q.toLowerCase();
  const exact = SENTENCE_BUILDERS.find((b) => b.formula.toLowerCase().length > 6 && low.includes(b.formula.toLowerCase()));
  if (exact) return exact;
  const keys: [RegExp, string][] = [
    [/شرطی.*(?:صفر|zero)/i, "شرطی نوع صفر"],
    [/شرطی.*(?:اول|first)/i, "شرطی نوع اول"],
    [/شرطی.*(?:دوم|second)/i, "شرطی نوع دوم"],
    [/شرطی.*(?:سوم|third)/i, "شرطی نوع سوم"],
    [/شرطی.*مختلط|mixed conditional/i, "شرطی مختلط"],
    [/مجهول.*(?:حال|ساده)|passive.*present/i, "مجهول حال ساده"],
    [/مجهول.*(?:گذشته|past)|passive.*past/i, "مجهول گذشته"],
    [/مجهول|passive/i, "مجهول با فعل کمکی"],
    [/ترتیب.*صفت| adjective order/i, "ترتیب چند صفت"],
    [/سؤال.*غیر.?مستقیم|indirect question/i, "سؤال داخل جمله"],
    [/سؤال.?کوتاه|question tag/i, "سؤال کوتاه تأییدی"],
    [/موصولی.*غیر|non.?defining/i, "جملهٔ موصولی غیرتعریف‌کننده"],
    [/موصولی|relative clause/i, "جملهٔ موصولی تعریف‌کننده"],
    [/nقل.*سؤال|نقل قول.*سؤال/i, "نقل قولِ سؤال"],
    [/نقل قول|reported speech/i, "نقل قولِ خبر"],
    [/وارونگی|inversion/i, "وارونگی بعد از قید منفی"],
    [/جمله.*شکافته|cleft/i, "تأکید با جملهٔ شکافته"],
    [/تأکید.*do|do.?support/i, "تأکید با do"],
    [/قید.*تکرار|adverb of frequency/i, "قید تکرار"],
    [/فعل.*عبارتی.*جدا|separable/i, "جدا شدن فعل عبارتی"],
    [/مقایسه.*دو|comparative/i, "مقایسهٔ دو چیز"],
    [/برترین|superlative/i, "برترین میان سه یا بیشتر"],
    [/also.*و.*not only|not only/i, "نه تنها… بلکه"],
    [/no sooner|hardly.*when/i, "به محض اینکه"],
    [/wish|آرزو.*پشیمانی/i, "آرزو و پشیمانی"],
    [/used to/i, "عادتِ پیشین"],
  ];
  for (const [re, fa] of keys) {
    if (re.test(q)) {
      const hit = SENTENCE_BUILDERS.find((b) => b.fa.includes(fa));
      if (hit) return hit;
    }
  }
  return undefined;
}
