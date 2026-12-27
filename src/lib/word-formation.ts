export type WordFormKind = "پیشوند" | "پسوند" | "ریشه";

export type WordForm = {
  id: string;
  kind: WordFormKind;
  en: string;
  fa: string;
  pos: string;
  base: string;
  derived: string;
  derivedFa: string;
  exEn: string;
  exFa: string;
  note?: string;
};

export const WORD_FORM_KINDS = ["همه", "پیشوند", "پسوند", "ریشه"] as const;

let seq = 0;
const W = (
  kind: WordFormKind,
  en: string,
  fa: string,
  pos: string,
  base: string,
  derived: string,
  derivedFa: string,
  exEn: string,
  exFa: string,
  note?: string,
): WordForm => ({
  id: `wf-${++seq}`,
  kind, en, fa, pos, base, derived, derivedFa, exEn, exFa, note,
});

export const WORD_FORMS: WordForm[] = [
  // ---- پیشوندها ----
  W("پیشوند", "un-", "نفی / برعکس", "صفت، فعل، اسم", "happy", "unhappy", "ناشاد", "He looked unhappy after the news.", "پس از شنیدن خبر ناشاد به نظر می‌رسید.", "رایج‌ترین پیشوند نفی؛ با صفات و فعل‌ها می‌آید: unlock, unfair."),
  W("پیشوند", "in-", "نفی", "صفت،اسم", "visible", "invisible", "نامرئی", "Tiny germs are invisible.", "میکروب‌های ریز نامرئی‌اند.", "پیش از b/m/p به im-، پیش از l به il- و پیش از r به ir- تبدیل می‌شود."),
  W("پیشوند", "im-", "نفی (پیش از b/m/p)", "صفت", "possible", "impossible", "غیرممکن", "Nothing is impossible.", "هیچ چیز غیرممکن نیست.", "impatient، immature، improper هم همین قاعده را دارند."),
  W("پیشوند", "il-", "نفی (پیش از l)", "صفت", "legal", "illegal", "غیرقانونی", "Parking here is illegal.", "پارک کردن اینجا غیرقانونی است.", "مثال: illegal، illiterate، impossible."),
  W("پیشوند", "ir-", "نفی (پیش از r)", "صفت", "regular", "irregular", "بی‌قاعده", "English has many irregular verbs.", "انگلیسی فعل‌های بی‌قاعدهٔ زیادی دارد.", "irresponsible، irreversible."),
  W("پیشوند", "dis-", "نفی / جدا کردن", "فعل، اسم، صفت", "agree", "disagree", "موافق نبودن", "I disagree with that idea.", "با آن ایده موافق نیستم.", "disappear، discover، dishonest، disadvantage."),
  W("پیشوند", "mis-", "اشتباه / بد", "فعل، اسم", "understand", "misunderstand", "سوءتفاهم کردن", "Don't misunderstand my question.", "سؤال مرا سوءتفاهم نکن.", "mistake، mislead، mismatch، mispronounce."),
  W("پیشوند", "re-", "دوباره / بازگشت", "فعل، اسم", "write", "rewrite", "بازنویسی کردن", "Please rewrite the last paragraph.", "پاراگراف آخر را بازنویسی کن.", "return، rebuild، review، reunite."),
  W("پیشوند", "pre-", "پیش از", "اسم، صفت، فعل", "view", "preview", "پیش‌نمایش", "Let's preview the lesson before class.", "پیش از کلاس درس را مرور کنیم.", "predict، prepare، prehistoric، prerequisite."),
  W("پیشوند", "post-", "پس از", "اسم، صفت", "war", "postwar", "پس از جنگ", "The postwar years were difficult.", "سال‌های پس از جنگ سخت بود.", "postpone (به تعویق انداختن)، postgraduate."),
  W("پیشوند", "fore-", "جلو / پیش", "اسم، فعل", "see", "foresee", "پیش‌بینی کردن", "It's hard to foresee the future.", "پیش‌بینی آینده سخت است.", "forecast، forehead، forewarn."),
  W("پیشوند", "over-", "بیش از حد / بالا", "فعل، صفت، اسم", "cook", "overcook", "زیاد پختن", "Don't overcook the pasta.", "پاستا را زیاد نپز.", "overwork، oversleep، overcome (غلبه کردن)."),
  W("پیشوند", "under-", "کمتر از حد / زیر", "فعل، اسم، صفت", "pay", "underpay", "کمتر پرداخت کردن", "Workers were underpaid.", "به کارگران کمتر پرداخت می‌شد.", "understand، underestimate، underground."),
  W("پیشوند", "out-", "بیرون / برتر", "فعل، اسم", "run", "outrun", "سریع‌تر از کسی دویدن", "No one can outrun him.", "هیچ‌کس نتوانست از او سریع‌تر بدود.", "outlive، outdo، outdoor، outcome."),
  W("پیشوند", "up-", "بالا / بهبود", "فعل، اسم", "grade", "upgrade", "ارتقا دادن", "I upgraded my phone.", "گوشی‌ام را ارتقا دادم.", "update، uphold، upset (ناراحت کردن)."),
  W("پیشوند", "sub-", "زیر / فرعی", "اسم، صفت، فعل", "way", "subway", "مترو / راه زیرزمینی", "I take the subway to work.", "با مترو به سر کار می‌روم.", "subtitle، submarine، substitute."),
  W("پیشوند", "inter-", "میان / هم", "فعل، صفت، اسم", "national", "international", "بین‌المللی", "English is an international language.", "انگلیسی زبانی بین‌المللی است.", "interview، interact، internet (interconnected network)."),
  W("پیشوند", "trans-", "از یک سو به سوی دیگر", "فعل، اسم، صفت", "port", "transport", "حمل‌ونقل", "Public transport is cheap here.", "حمل‌ونقل عمومی اینجا ارزان است.", "translate، transform، transfer، transparent."),
  W("پیشوند", "anti-", "ضد / مخالف", "صفت، اسم", "social", "antisocial", "ضداجتماعی", "He isn't antisocial; he's just shy.", "او ضداجتماعی نیست، فقط خجالتی است.", "antidote، antiwar، antibody."),
  W("پیشوند", "auto-", "خود / خودکار", "اسم، صفت", "matic", "automatic", "خودکار", "The door is automatic.", "در خودکار است.", "autobiography، autonomy، autopilot."),
  W("پیشوند", "bi-", "دو", "صفت، اسم", "cycle", "bicycle", "دوچرخه", "She rides a bicycle to school.", "او با دوچرخه به مدرسه می‌رود.", "bilingual (دوزبانه)، bimonthly."),
  W("پیشوند", "tri-", "سه", "صفت، اسم", "angle", "triangle", "مثلث", "Draw a triangle on the board.", "روی تخته یک مثلث بکش.", "trilingual، tricycle، triathlon."),
  W("پیشوند", "multi-", "بسیار / چند", "صفت، اسم", "cultural", "multicultural", "چندفرهنگی", "London is a multicultural city.", "لندن شهری چندفرهنگی است.", "multimedia، multitask، multilingual."),
  W("پیشوند", "semi-", "نیم / نیمه", "صفت، اسم", "final", "semifinal", "نیمه‌نهایی", "We reached the semifinal.", "به نیمه‌نهایی رسیدیم.", "semicircle، semiformal."),
  W("پیشوند", "non-", "غیر / بی", "صفت، اسم", "fiction", "nonfiction", "غیرداستانی", "I prefer nonfiction books.", "کتاب‌های غیرداستانی را ترجیح می‌دهم.", "nonstop، nonsmoker، nonverbal."),
  W("پیشوند", "co-", "با هم / همکار", "فعل، اسم", "operate", "cooperate", "همکاری کردن", "We need to cooperate.", "باید همکاری کنیم.", "colleague، coworker، coexist."),
  W("پیشوند", "en-", "وارد کردن / ساختن", "فعل", "large", "enlarge", "بزرگ کردن", "Could you enlarge this photo?", "می‌توانی این عکس را بزرگ کنی؟", "enable، encourage، enclose؛ پیش از b/m/p → em-."),
  W("پیشوند", "em-", "وارد کردن / ساختن", "فعل", "power", "empower", "توانمند کردن", "Education empowers people.", "تحصیلات افراد را توانمند می‌کند.", "employ، embrace، embody."),
  W("پیشوند", "be-", "فراگرفتن / ساختن صفت", "فعل، صفت", "friend", "befriend", "دوستی کردن با", "He befriended a new student.", "او با یک دانش‌آموز تازه دوست شد.", "believe، become، beside."),
  W("پیشوند", "de-", "حذف / کاستن / برعکس", "فعل، اسم", "forest", "deforest", "جنگل‌زدایی کردن", "Deforestation harms wildlife.", "جنگل‌زدایی به حیات وحش آسیب می‌زند.", "decrease، decode، defrost، decorate (تزئین کنید، نفی نیست!)"),

  // ---- پسوندها ----
  W("پسوند", "-ness", "حالت / کیفیت", "اسم", "kind", "kindness", "مهربانی", "Thank you for your kindness.", "ممنون از مهربانیت.", "با صفات می‌آید: happiness، darkness، weakness."),
  W("پسوند", "-tion", "عمل / نتیجه", "اسم", "educate", "education", "آموزش", "Education changes lives.", "آموزش زندگی‌ها را تغییر می‌دهد.", "information، communication، invitation."),
  W("پسوند", "-sion", "عمل / نتیجه", "اسم", "decide", "decision", "تصمیم", "It was a difficult decision.", "تصمیم سختی بود.", "discussion، expansion، permission."),
  W("پسوند", "-ment", "عمل / نتیجه / حالت", "اسم", "develop", "development", "توسعه", "Vocabulary development takes time.", "توسعهٔ واژگان زمان می‌برد.", "agreement، government، improvement، enjoyment."),
  W("پسوند", "-ance", "عمل / حالت", "اسم", "perform", "performance", "اجرا / عملکرد", "Her performance was excellent.", "اجرایش عالی بود.", "importance، distance، tolerance."),
  W("پسوند", "-ence", "عمل / حالت", "اسم", "differ", "difference", "تفاوت", "What is the difference between them?", "فرق آن‌ها چیست؟", "experience، patience، confidence."),
  W("پسوند", "-er", "انجام‌دهنده / ابزار", "اسم", "teach", "teacher", "معلم", "She is a great teacher.", "او معلم خوبی است.", "player، worker، computer، beginner."),
  W("پسوند", "-or", "انجام‌دهنده", "اسم", "act", "actor", "بازیگر", "He wants to be an actor.", "او می‌خواهد بازیگر شود.", "doctor، professor، inventor، visitor."),
  W("پسوند", "-ist", "پیرو / متخصص", "اسم", "science", "scientist", "دانشمند", "A scientist tested the theory.", "یک دانشمند نظریه را آزمود.", "artist، pianist، tourist، linguist."),
  W("پسوند", "-ism", "مکتب / باور / هنر", "اسم", "tour", "tourism", "گردشگری", "Tourism is important here.", "گردشگری اینجا مهم است.", "capitalism، racism، criticism."),
  W("پسوند", "-ity", "حالت / کیفیت", "اسم", "able", "ability", "توانایی", "She has the ability to learn fast.", "او توانایی یادگیری سریع دارد.", "reality، security، quality، majority."),
  W("پسوند", "-ship", "حالت / مقام / گروه", "اسم", "friend", "friendship", "دوستی", "Friendship needs trust.", "دوستی به اعتماد نیاز دارد.", "leadership، scholarship، relationship."),
  W("پسوند", "-hood", "دوره / حالت", "اسم", "child", "childhood", "کودکی", "He remembers his childhood.", "کودکی‌اش را به یاد می‌آورد.", "neighborhood، brotherhood، likelihood."),
  W("پسوند", "-age", "مجموعه / عمل / نتیجه", "اسم", "pack", "package", "بسته", "I sent a package yesterday.", "دیروز یک بسته فرستادم.", "marriage، usage، shortage، percentage."),
  W("پسوند", "-dom", "قلمرو / حالت", "اسم", "free", "freedom", "آزادی", "Freedom of speech matters.", "آزادی بیان اهمیت دارد.", "kingdom، wisdom، boredom."),
  W("پسوند", "-cy", "حالت / مقام", "اسم", "accurate", "accuracy", "دقت", "Check the accuracy of the data.", "دقت داده‌ها را بررسی کن.", "privacy، democracy، emergency."),
  W("پسوند", "-ee", "کسی که کار بر او انجام می‌شود", "اسم", "employ", "employee", "کارمند", "The company has 50 employees.", "این شرکت ۵۰ کارمند دارد.", "trainee، interviewee، refugee؛ مقابل -er: employer / employee."),
  W("پسوند", "-eer", "پیشه‌ور / مهندس", "اسم", "engine", "engineer", "مهندس", "My uncle is an engineer.", "دایی من مهندس است.", "volunteer، pioneer، technician (با -ician)."),
  W("پسوند", "-able", "توانا / شایستهٔ", "صفت", "comfort", "comfortable", "راحت", "This chair is comfortable.", "این صندلی راحت است.", "readable، acceptable، breakable."),
  W("پسوند", "-ible", "توانا / شایستهٔ", "صفت", "access", "accessible", "قابل دسترس", "The site is accessible on mobile.", "این سایت روی موبایل قابل دسترس است.", "possible، flexible، responsible."),
  W("پسوند", "-ful", "دارای / پر از", "صفت", "hope", "hopeful", "امیدوار", "She feels hopeful about the exam.", "نسبت به آزمون امیدوار است.", "useful، careful، beautiful، powerful."),
  W("پسوند", "-less", "بدون / فاقد", "صفت", "care", "careless", "بی‌دقت", "A careless mistake cost him the job.", "یک اشتباه بی‌دقتی شغلش را از دست داد.", "homeless، useless، endless، fearless."),
  W("پسوند", "-ous", "دارای / پر از", "صفت", "danger", "dangerous", "خطرناک", "Driving in snow is dangerous.", "رانندگی در برف خطرناک است.", "famous، curious، nervous، generous."),
  W("پسوند", "-ive", "دارای تمایل / اثر", "صفت", "create", "creative", "خلاق", "Children are naturally creative.", "کودکان ذاتاً خلاق‌اند.", "active، sensitive، effective، competitive."),
  W("پسوند", "-al", "مربوط به", "صفت", "nation", "national", "ملی", "It is a national holiday.", "یک تعطیلات ملی است.", "personal، natural، official، musical."),
  W("پسوند", "-ic", "مربوط به / ویژهٔ", "صفت", "science", "scientific", "علمی", "We need a scientific method.", "به یک روش علمی نیاز داریم.", "historic، economic، academic؛ music → musical (صفت، نه music)."),
  W("پسوند", "-ical", "مربوط به (پس از کلمات بلند)", "صفت", "history", "historical", "تاریخی", "This is a historical document.", "این سند تاریخی است.", "economical، political، technical."),
  W("پسوند", "-ish", "تا حدی / شبیه", "صفت", "child", "childish", "بچگانه", "Don't be childish.", "بچگانه رفتار نکن.", "foolish، reddish، selfish، bookish."),
  W("پسوند", "-y", "دارای / پر از", "صفت", "rain", "rainy", "بارانی", "It's a rainy day.", "امروز هوا بارانی است.", "windy، cloudy، dusty، lucky، sleepy."),
  W("پسوند", "-ary", "مربوط به / جای", "صفت، اسم", "primary", "primary", "ابتدایی", "She teaches primary school.", "او در دبستان تدریس می‌کند.", "library، necessary، ordinary، revolutionary."),
  W("پسوند", "-en", "ساختن / ساخته‌شده از", "فعل، صفت", "wide", "widen", "پهن‌تر کردن", "We should widen the road.", "باید خیابان را پهن‌تر کنیم.", "strengthen، darken، wooden، golden."),
  W("پسوند", "-like", "شبیه", "صفت", "child", "childlike", "کودکانه (به معنی خوب)", "She has a childlike curiosity.", "کنجکاوی کودکانه دارد.", "lifelike، dreamlike؛ فرق childish (منفی) و childlike (مثبت)."),
  W("پسوند", "-proof", "در برابر… مقاوم", "صفت", "water", "waterproof", "ضدآب", "This jacket is waterproof.", "این کاپشن ضدآب است.", "bulletproof، fireproof، waterproof."),
  W("پسوند", "-free", "بدون / عاری از", "صفت", "sugar", "sugar-free", "بدون شکر", "I'd like a sugar-free tea.", "یک چای بدون شکر می‌خواهم.", "duty-free، stress-free، gluten-free."),
  W("پسوند", "-ly", "به شکلِ / هر", "قید، صفت", "quick", "quickly", "سریعاً", "He answered quickly.", "او سریع جواب داد.", "carefully، happily؛ friends → friendly (صفت، نه قید!)."),
  W("پسوند", "-ward(s)", "به سمت", "قید، صفت", "for", "forward(s)", "به جلو", "Step forward, please.", "یک قدم به جلو بیا.", "backward، upward، afterwards."),
  W("پسوند", "-wise", "از نظر / به شیوهٔ", "قید", "tax", "taxwise", "از نظر مالیاتی", "Taxwise, this plan is better.", "از نظر مالیاتی این برنامه بهتر است.", "otherwise، likewise، cost-wise."),
  W("پسوند", "-ize / -ise", "تبدیل کردن به", "فعل", "modern", "modernize", "مدرن‌سازی کردن", "They modernized the library.", "کتابخانه را مدرن‌سازی کردند.", "organize، realize، memorize، summarize (آمریکایی -ize، بریتانیایی گاهی -ise)."),
  W("پسوند", "-ify", "تبدیل / ساختن", "فعل", "simple", "simplify", "ساده‌سازی کردن", "Let's simplify the instructions.", "دستورالعمل‌ها را ساده کنیم.", "identify، classify، satisfy، clarify."),
  W("پسوند", "-ate", "انجام دادن / ساختن", "فعل، صفت، اسم", "active", "activate", "فعال کردن", "Press the button to activate it.", "برای فعال‌سازی دکمه را فشار ده.", "create، educate، communicate، candidate."),

  // ---- ریشه‌ها ----
  W("ریشه", "port", "حمل کردن", "ریشهٔ لاتین", "export", "transport", "حمل‌ونقل", "We use public transport.", "از حمل‌ونقل عمومی استفاده می‌کنیم.", "import، export، portable، reporter (گزارشگر)."),
  W("ریشه", "dict", "گفتن / گوش دادن", "ریشهٔ لاتین", "predict", "dictionary", "واژه‌نامه", "Look it up in the dictionary.", "آن را در واژه‌نامه پیدا کن.", "dictate، contradict، verdict."),
  W("ریشه", "spect / scop", "نگاه کردن", "ریشهٔ لاتین/یونانی", "inspect", "spectacles", "عینک", "I bought new spectacles.", "عینک تازه خریدم.", "respect، suspect، perspective، telescope، microscope."),
  W("ریشه", "scrib / script", "نوشتن", "ریشهٔ لاتین", "describe", "manuscript", "دست‌نوشته", "The manuscript is centuries old.", "این دست‌نوشته صدها ساله است.", "script، subscribe، inscription، scripture."),
  W("ریشه", "form", "شکل / ساختن", "ریشهٔ لاتین", "inform", "transform", "دگرگون کردن", "Learning transforms the mind.", "یادگیری ذهن را دگرگون می‌کند.", "reform، uniform، perform، format."),
  W("ریشه", "fer", "بردن / حمل", "ریشهٔ لاتین", "transfer", "offer", "پیشنهاد دادن", "She offered to help.", "او پیشنهاد کمک داد.", "refer، prefer، suffer، confer."),
  W("ریشه", "fact / fect", "ساختن / انجام", "ریشهٔ لاتین", "affect", "factory", "کارخانه", "He works at a car factory.", "او در یک کارخانهٔ اتومبیل‌سازی کار می‌کند.", "effect، perfect، defect، manufacture."),
  W("ریشه", "ject", "پرتاب کردن", "ریشهٔ لاتین", "reject", "project", "پروژه / پرتاب کردن", "Our class started a new project.", "کلاس ما پروژهٔ تازه‌ای شروع کرد.", "inject، object، subject، reject."),
  W("ریشه", "struct", "ساختن", "ریشهٔ لاتین", "construct", "structure", "ساختار", "Understand the structure of the sentence.", "ساختار جمله را بفهم.", "instruction، destruction، infrastructure."),
  W("ریشه", "tract", "کشیدن", "ریشهٔ لاتین", "attract", "tractor", "تراکتور", "The tractor is in the field.", "تراکتور در مزرعه است.", "extract، contract، distract، attract."),
  W("ریشه", "cred", "باور کردن", "ریشهٔ لاتین", "incredible", "credit", "اعتبار / باور", "I can't believe it — incredible!", "باورم نمی‌شود — شگفت‌انگیز است!", "credible، credentials، discredit."),
  W("ریشه", "aud / audit", "شنیدن", "ریشهٔ لاتین", "audience", "audible", "شنیدنی", "The music was barely audible.", "موسیقی به‌زور شنیده می‌شد.", "auditorium، audience، audit."),
  W("ریشه", "vis / vid", "دیدن", "ریشهٔ لاتین", "visible", "video", "ویدیو / تصویر", "We watched a short video.", "یک ویدیوی کوتاه دیدیم.", "vision، visit، evidence، provide."),
  W("ریشه", "mem", "به یاد داشتن", "ریشهٔ لاتین", "remember", "memory", "حافظه", "Repetition improves memory.", "تکرار حافظه را تقویت می‌کند.", "memorize، memorial، memoir."),
  W("ریشه", "man / manu", "دست / ساختن با دست", "ریشهٔ لاتین", "manufacture", "manual", "دستی / راهنما", "Read the user manual.", "دفترچهٔ راهنما را بخوان.", "manipulate، manicure، manual (دستی؛ از manus = دست)."),
  W("ریشه", "ped / pod", "پا", "ریشهٔ لاتین/یونانی", "pedal", "pedestrian", "عابر پیاده", "Watch for pedestrians.", "مراقب عابران پیاده باش.", "bicycle pedal، tripod (سه‌پایه)."),
  W("ریشه", "cap / cept / ceive", "گرفتن", "ریشهٔ لاتین", "accept", "capture", "اسیر کردن / ثبت", "The camera captured the moment.", "دوربین آن لحظه را ثبت کرد.", "receive، concept، exception، capable."),
  W("ریشه", "mit / miss", "فرستادن", "ریشهٔ لاتین", "admit", "mission", "مأموریت", "The mission was successful.", "مأموریت موفق بود.", "submit، transmit، dismiss، permit."),
  W("ریشه", "pos / pon", "گذاشتن", "ریشهٔ لاتین", "position", "postpone", "به تعویق انداختن", "Don't postpone your practice.", "تمرینت را به تعویق نینداز.", "compose، deposit، oppose، component."),
  W("ریشه", "duc / duct", "هدایت کردن", "ریشهٔ لاتین", "educate", "conduct", "هدایت / رفتار", "He conducted the orchestra.", "او ارکستر را رهبری کرد.", "produce، introduce، reduce، aqueduct."),
  W("ریشه", "gen", "زادن / نوع", "ریشهٔ لاتین/یونانی", "generate", "generation", "نسل", "Our generation uses technology daily.", "نسل ما هر روز از فناوری استفاده می‌کند.", "general، genius، genuine، gene."),
  W("ریشه", "graph / gram", "نوشتن / ثبت", "ریشهٔ یونانی", "photograph", "autograph", "امضا", "The actor gave me his autograph.", "بازیگر امضایش را به من داد.", "paragraph، biography، diagram، telegram."),
  W("ریشه", "phon", "صدا", "ریشهٔ یونانی", "phone", "phonetic", "آواشناسی", "Phonetic symbols help pronunciation.", "نمادهای آواشناسی به تلفظ کمک می‌کنند.", "headphones، symphony، telephone."),
  W("ریشه", "photo", "نور", "ریشهٔ یونانی", "photograph", "photosynthesis", "فتوسنتز", "Plants use photosynthesis.", "گیاهان فتوسنتز می‌کنند.", "photon، photography."),
  W("ریشه", "tele", "دور", "ریشهٔ یونانی", "television", "telescope", "تلسکوپ", "We looked at the moon through a telescope.", "ماه را از تلسکوپ دیدیم.", "telephone، telepathy، telework."),
  W("ریشه", "bio", "زندگی", "ریشهٔ یونانی", "biology", "biography", "زندگی‌نامه", "I read a biography of Einstein.", "زندگی‌نامهای از اینشتین خواندم.", "biography، antibiotic، biome."),
  W("ریشه", "geo", "زمین", "ریشهٔ یونانی", "geography", "geometry", "هندسه", "Geometry helps with spatial thinking.", "هندسه به تفکر فضایی کمک می‌کند.", "geology، geography، geothermal."),
  W("ریشه", "chron", "زمان", "ریشهٔ یونانی", "chronological", "chronic", "مزمن / دائمی", "He suffers from a chronic illness.", "او بیماری مزمنی دارد.", "chronology، synchronize."),
  W("ریشه", "terr", "زمین", "ریشهٔ لاتین", "territory", "terrace", "تراس / ایوان", "We had tea on the terrace.", "روی تراس چای خوردیم.", "terrain، territory، terrestrial."),
  W("ریشه", "aqua", "آب", "ریشهٔ لاتین", "aquarium", "aquatic", "آبزی", "Aquatic animals need clean water.", "حیوانات آبزی به آب پاک نیاز دارند.", "aquarium، aqueduct، aquasport."),
  W("ریشه", "sol", "خورشید", "ریشهٔ لاتین", "solar", "solstice", "انقلاب تابستانی/زمستانی", "The solar panel collects energy.", "پنل خورشیدی انرژی جمع‌آوری می‌کند.", "solar، parasol، solstice."),
  W("ریشه", "nov", "تازه / نو", "ریشهٔ لاتین", "novel", "innovate", "نوآوری کردن", "We need to innovate, not repeat.", "باید نوآوری کنیم، نه تکرار.", "novice، novel، renovate، November (نهمین ماهِ تقویم قدیم)."),
  W("ریشه", "mort", "مرگ", "ریشهٔ لاتین", "mortal", "immortal", "فناپذیر / جاودانه", "Legends make heroes seem immortal.", "افسانه‌ها قهرمانان را جاودانه نشان می‌دهند.", "mortgage (وام رهن)، postmortem."),
  W("ریشه", "vit / viv", "زندگی", "ریشهٔ لاتین", "vital", "survive", "زنده ماندن", "Few plants survive the frost.", "گیاهان کمی سرمای سخت را تحمل می‌کنند.", "vitamin، vivid، revive، vital."),
  W("ریشه", "phil", "دوست داشتن", "ریشهٔ یونانی", "philosophy", "philanthropy", "خیریه / نوع‌دوستی", "Philosophy asks big questions.", "فلسفه پرسش‌های بزرگ می‌پرسد.", "philosophy، bibliophile (دوستدار کتاب)."),
  W("ریشه", "anthrop", "انسان", "ریشهٔ یونانی", "anthropology", "misanthrope", "انسان‌گریز", "Anthropology studies human cultures.", "انسان‌شناسی فرهنگ‌های بشر را مطالعه می‌کند.", "anthropology، philanthropy."),
];

export function searchWordForms(q: string, kind = "همه"): WordForm[] {
  const s = q.trim().toLowerCase();
  return WORD_FORMS.filter((w) => {
    if (kind !== "همه" && w.kind !== kind) return false;
    if (!s) return true;
    return `${w.en} ${w.fa} ${w.pos} ${w.base} ${w.derived} ${w.derivedFa} ${w.exEn} ${w.exFa} ${w.note ?? ""}`.toLowerCase().includes(s);
  });
}

/** تشخیص پیشوند/پسوند/ریشهٔ مربوط به پرسش کاربر. */
export function findWordForm(q: string): WordForm | undefined {
  const low = q.toLowerCase();
  const explicit = /پیشوند|پسوند|ریشه|ساخت واژه|word formation|prefix|suffix|affix|-/.test(q);
  if (!explicit) return undefined;
  return WORD_FORMS.filter((w) => w.en.length >= 2)
    .sort((a, b) => b.en.length - a.en.length)
    .find((w) => {
      const key = w.en.replace(/-\s*$/, "").replace(/\s*\/\s*/g, "|").split("|");
      return key.some((k) => new RegExp(`(^|[^a-z])${k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z]|$)`, "i").test(low));
    });
}
