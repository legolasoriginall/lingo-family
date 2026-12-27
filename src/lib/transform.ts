/**
 * آزمایشگاه تبدیل جمله (Sentence Transformation) — ۶۰ تمرین در ۵ الگو.
 * مهارتی که در آزمون‌های CEFR و نوشتار پیشرفته کلیدی است:
 * یک معنا را با ساختاری متفاوت بازسازی کردن، بدون تغییر زمان و منظور.
 */

export type TransformType = "passive" | "reported" | "conditional" | "rewrite" | "combine";

export type TransformItem = {
  id: string;
  type: TransformType;
  level: "A2" | "B1" | "B2" | "C1" | "C2";
  promptFa: string;
  sourceEn: string;
  answerEn: string;
  alternatives?: string[];
  hintFa: string;
  explainFa: string;
};

export const TRANSFORM_TYPES: { id: TransformType; label: string; icon: string; descFa: string }[] = [
  { id: "passive", label: "مجهول‌سازی", icon: "🔄", descFa: "فاعل را پنهان و مفعول را به جایگاه فاعل ببر" },
  { id: "reported", label: "نقل قول", icon: "🗣️", descFa: "گفتهٔ مستقیم را با backshift و ضمیرهای درست گزارش کن" },
  { id: "conditional", label: "شرطی و وارونگی", icon: "⚡", descFa: "شرط، آرزو و وارونگی رسمی را بازسازی کن" },
  { id: "rewrite", label: "بازنویسی و مقایسه", icon: "✍️", descFa: "همان معنا را با الگویی تازه و طبیعی‌تر بنویس" },
  { id: "combine", label: "ترکیب جمله", icon: "🔗", descFa: "دو جمله را با پیونددهنده یا جملهٔ موصولی یکی کن" },
];

const T = (
  id: string, type: TransformType, level: TransformItem["level"], promptFa: string,
  sourceEn: string, answerEn: string, hintFa: string, explainFa: string, alternatives: string[] = [],
): TransformItem => ({ id, type, level, promptFa, sourceEn, answerEn, hintFa, explainFa, alternatives });

export const TRANSFORM_ITEMS: TransformItem[] = [
  // ───────────── 🔄 مجهول‌سازی (۱۲) ─────────────
  T("p01", "passive", "A2", "به شکل مجهول بنویس", "The chef prepares the meal.", "The meal is prepared by the chef.",
    "مفعول «The meal» ابتدا می‌آید + is + participle.", "حال سادهٔ مجهول: am/is/are + past participle."),
  T("p02", "passive", "A2", "به شکل مجهول بنویس", "Someone broke the window.", "The window was broken.",
    "«Someone» را حذف کن و فعل گذشتهٔ مجهول بگذار.", "وقتی فاعل نامعلوم است، «by someone» معمولاً حذف می‌شود."),
  T("p03", "passive", "B1", "به شکل مجهول بنویس", "They are building a new bridge.", "A new bridge is being built.",
    "حال استمراری مجهول = is/are + being + participle.", "«are building» → «is being built»؛ فاعل «They» حذف شد."),
  T("p04", "passive", "B1", "به شکل مجهول بنویس", "She has finished the report.", "The report has been finished.",
    "حال کامل مجهول = has/have + been + participle.", "مفعول «The report» فاعلِ جملهٔ مجهول می‌شود."),
  T("p05", "passive", "B1", "به شکل مجهول بنویس", "The manager will approve the plan.", "The plan will be approved by the manager.",
    "آیندهٔ مجهول = will be + participle.", "«will approve» → «will be approved»."),
  T("p06", "passive", "B1", "به شکل مجهول بنویس", "They invited me to the meeting.", "I was invited to the meeting.",
    "«me» به «I» تبدیل می‌شود و «was invited» می‌آید.", "ضمیر مفعولی در مجهول به شکل فاعلی برمی‌گردد: me → I."),
  T("p07", "passive", "B2", "به شکل مجهول بنویس", "The team had completed the tests before noon.", "The tests had been completed before noon.",
    "گذشته کامل مجهول = had + been + participle.", "زمانِ «had completed» حفظ می‌شود، فقط به مجهول تبدیل می‌گردد."),
  T("p08", "passive", "B2", "به شکل مجهول بنویس", "You must submit the form by Friday.", "The form must be submitted by Friday.",
    "وجهی + be + participle.", "بعد از وجهی‌ها در مجهول «be» می‌آید: must be submitted."),
  T("p09", "passive", "B2", "به شکل مجهول بنویس", "They offered Sara a scholarship.", "Sara was offered a scholarship.",
    "مفعول غیرمستقیم «Sara» را به ابتدا ببر.", "با افعال دومفعولی مانند offer/give، هر دو مفعول می‌توانند فاعل مجهول شوند."),
  T("p10", "passive", "B2", "به شکل مجهول بنویس", "The teacher is explaining the rule to the class.", "The rule is being explained to the class.",
    "«The rule» مفعول مستقیم است؛ آن را به ابتدا ببر.", "حرف اضافهٔ «to the class» در انتها باقی می‌ماند."),
  T("p11", "passive", "C1", "به شکل مجهولِ گزارشی بنویس", "People believe that the painting is genuine.", "The painting is believed to be genuine.",
    "الگوی «is believed to + مصدر» را به کار ببر.", "مجهولِ گزارشی: It is believed that… / The painting is believed to be…",
    ["It is believed that the painting is genuine."]),
  T("p12", "passive", "C1", "به شکل مجهولِ گزارشی بنویس", "They say that the project was delayed.", "The project is said to have been delayed.",
    "چون delayed پیش از «say» اتفاق افتاده، «to have been delayed» لازم است.", "زمانِ پیشین در مجهولِ گزارشی با to have + participle بیان می‌شود.",
    ["It is said that the project was delayed."]),

  // ───────────── 🗣️ نقل قول (۱۲) ─────────────
  T("r01", "reported", "B1", "به نقل قول مستقیم تبدیل کن", "He said that he was tired.", "He said, \"I am tired.\"",
    "«was» به «am» برگرد و نقل قول را داخل گیومه بگذار.", "در نقل قول مستقیم زمان و ضمیر به گوینده بازمی‌گردند.",
    ["He said: \"I am tired.\""]),
  T("r02", "reported", "B1", "به نقل قول مستقیم تبدیل کن", "She told me that she lived in Shiraz.", "She told me, \"I live in Shiraz.\"",
    "«lived» → «live» و «she» → «I».", "بعد از told me، گویندهٔ درون گیومه «I» است.",
    ["She told me: \"I live in Shiraz.\""]),
  T("r03", "reported", "B1", "به نقل قول غیرمستقیم تبدیل کن", "\"I will call you tomorrow,\" he said.", "He said that he would call me the next day.",
    "will → would، you → me، tomorrow → the next day.", "در نقل قول غیرمستقیم، فعل و قید زمان یک پله به گذشته می‌روند.",
    ["He said he would call me the next day."]),
  T("r04", "reported", "B1", "به نقل قول غیرمستقیم تبدیل کن", "\"Are you ready?\" she asked.", "She asked if I was ready.",
    "پرسش بله/خیر با if یا whether وارد جملهٔ خبری می‌شود؛ ترتیب فاعل+فعل.", "در پرسشِ گزارش‌شده «do/does/did» حذف می‌شود و ترتیب خبری می‌گیرد.",
    ["She asked whether I was ready."]),
  T("r05", "reported", "B1", "به نقل قول غیرمستقیم تبدیل کن", "\"Where do you live?\" he asked me.", "He asked me where I lived.",
    "ترتیب «where + فاعل + فعل» و do حذف می‌شود.", "پرسشِ پرسشی در نقل قول، ترتیب جملهٔ خبری می‌گیرد."),
  T("r06", "reported", "B2", "به نقل قول غیرمستقیم تبدیل کن", "\"Don't touch the machine,\" the worker said.", "The worker told us not to touch the machine.",
    "دستور منفی با «told + فاعل + not to + مصدر».", "برای امر و نهی، say به tell تبدیل می‌شود و not پیش از to می‌آید.",
    ["The worker told me not to touch the machine."]),
  T("r07", "reported", "B2", "به نقل قول غیرمستقیم تبدیل کن", "\"Close the door, please,\" she said to me.", "She asked me to close the door.",
    "با «please»، فعلِ گزارشگر معمولاً ask می‌شود.", "خواهش با ask + فاعل + to + مصدر گزارش می‌شود."),
  T("r08", "reported", "B2", "به نقل قول غیرمستقیم تبدیل کن", "\"I have finished my homework,\" Ali said.", "Ali said that he had finished his homework.",
    "حال کامل → گذشته کامل (have → had) و my → his.", "قاعدهٔ backshift: حال کامل در نقل قول به گذشته کامل تبدیل می‌شود."),
  T("r09", "reported", "B2", "به نقل قول غیرمستقیم تبدیل کن", "\"I am leaving tonight,\" she said.", "She said that she was leaving that night.",
    "«am leaving» → «was leaving» و «tonight» → «that night».", "حال استمراری به گذشته استمراری و قیدِ زمان تغییر می‌کند."),
  T("r10", "reported", "C1", "به نقل قول غیرمستقیم تبدیل کن، بدون backshift", "\"The train leaves at 6,\" he said.", "He said that the train leaves at 6.",
    "این یک واقعیتِ ثابت و هنوز معتبر است، پس backshift لازم نیست.", "وقتی گفته هنوز درست است (زمان‌بندی، حقیقت علمی)، زمان حفظ می‌شود."),
  T("r11", "reported", "C1", "با «suggest» گزارش کن", "\"Why don't we take a break?\" she said.", "She suggested taking a break.",
    "بعد از suggest فعل ing می‌آید، نه to.", "پیشنهاد با suggest + gerund یا suggest that … should … بیان می‌شود.",
    ["She suggested that we (should) take a break."]),
  T("r12", "reported", "C2", "با «wish» بازنویسی کن", "I regret that I didn't study harder.", "I wish I had studied harder.",
    "پشیمانی از گذشته = wish + past perfect.", "برای افسوسِ گذشته، «wish + had + participle» لازم است."),

  // ───────────── ⚡ شرطی و وارونگی (۱۲) ─────────────
  T("c01", "conditional", "B1", "با شرطی نوع ۱ بازنویسی کن", "Study regularly. You will remember the words.", "If you study regularly, you will remember the words.",
    "If + حال ساده، آیندهٔ ساده.", "شرطی نوع ۱ برای نتیجهٔ واقعی در آینده."),
  T("c02", "conditional", "B1", "با شرطی نوع ۲ بازنویسی کن", "I don't have enough time. I would join the class.", "If I had enough time, I would join the class.",
    "شرطِ خیالیِ حال: If + past simple، would + مصدر.", "در نوع ۲، حتی با فعل be معمولاً «were» می‌آید."),
  T("c03", "conditional", "B2", "با شرطی نوع ۳ بازنویسی کن", "He didn't review. He failed the test.", "If he had reviewed, he would have passed the test.",
    "شرطِ گذشته: If + had + participle، would have + participle.", "نتیجهٔ واقعیِ گذشته را با would have + participle می‌گوییم."),
  T("c04", "conditional", "B2", "با Unless بازنویسی کن", "If you don't hurry, you'll miss the train.", "Unless you hurry, you'll miss the train.",
    "Unless = if … not، پس منفیِ دوباره نباید آورد.", "بعد از Unless جمله مثبت می‌آید."),
  T("c05", "conditional", "B2", "با As long as بازنویسی کن", "You can use the room on condition that you tidy it.", "You can use the room as long as you tidy it.",
    "«as long as» معادل «on condition that» است.", "شرطِ رضایت‌بخش را با as long as / provided that می‌گویند.",
    ["You can use the room provided that you tidy it.", "You can use the room provided you tidy it."]),
  T("c06", "conditional", "B2", "با In case بازنویسی کن", "Take a notebook because you might need it.", "Take a notebook in case you need it.",
    "«in case» برای احتمال و آمادگی به کار می‌رود.", "بعد از in case معمولاً حال ساده می‌آید، نه will."),
  T("c07", "conditional", "C1", "با وارونگیِ رسمی بازنویسی کن", "If I had known, I would have helped.", "Had I known, I would have helped.",
    "«If» را حذف کن و «had» را پیش از فاعل ببر.", "وارونگیِ شرطی نوع ۳: Had + فاعل + participle."),
  T("c08", "conditional", "C1", "با وارونگیِ رسمی بازنویسی کن", "If you should need help, call me.", "Should you need help, call me.",
    "«If … should» → «Should + فاعل + مصدر».", "وارونگی با should برای شرطِ محتمل و رسمی."),
  T("c09", "conditional", "C1", "با وارونگیِ منفی بازنویسی کن", "If it were not for your help, I would be stuck.", "Were it not for your help, I would be stuck.",
    "«If it were not for» → «Were it not for».", "ترکیب رسمیِ «Were it not for» به معنای «اگر … نبود».",
    ["If it weren't for your help, I would be stuck."]),
  T("c10", "conditional", "C1", "شرطی ترکیبی بنویس", "I didn't prepare, so I am nervous now.", "If I had prepared, I wouldn't be nervous now.",
    "شرطِ گذشته (had prepared) + نتیجهٔ حال (wouldn't be).", "Mixed conditional: گذشته بر حال اثر می‌گذارد."),
  T("c11", "conditional", "C2", "با «But for» بازنویسی کن", "If you hadn't warned me, I would have made a mistake.", "But for your warning, I would have made a mistake.",
    "«But for + اسم» معادل «If it hadn't been for».", "ساختار رسمیِ شرطی با but for به معنای «اگر … نبود».",
    ["Had it not been for your warning, I would have made a mistake."]),
  T("c12", "conditional", "C2", "با «Only if» بازنویسی کن و وارونگی کن", "We can start only if everyone agrees.", "Only if everyone agrees can we start.",
    "وقتی «Only if» در ابتدا قرار گیرد، فعلِ کمکی پیش از فاعل می‌آید.", "وارونگی بعد از عبارت‌های محدودکننده در ابتدای جمله."),

  // ───────────── ✍️ بازنویسی و مقایسه (۱۲) ─────────────
  T("w01", "rewrite", "B1", "با «too … to» بنویس", "The box is so heavy that I can't lift it.", "The box is too heavy for me to lift.",
    "«so + صفت + that + منفی» ← «too + صفت + for + کسی + to + مصدر».", "ساختار too … to بار منفی دارد، پس not نباید آورد.",
    ["The box is too heavy to lift."]),
  T("w02", "rewrite", "B1", "با «enough to» بنویس", "He isn't tall enough to reach the shelf.", "He is too short to reach the shelf.",
    "معکوسِ «not + صفت + enough»، «too + ضدّ صفت» است.", "تغییر صفت به ضد، منفی را حذف می‌کند."),
  T("w03", "rewrite", "B1", "با «used to» بنویس", "I lived in this street when I was a child, but not now.", "I used to live in this street.",
    "عادتِ گذشتهٔ متوقف‌شده = used to + مصدر.", "«used to» تنها برای گذشته است و الان ادامه ندارد."),
  T("w04", "rewrite", "B2", "با «be used to» بنویس", "Waking up early was strange for me, but now it's normal.", "I am used to waking up early.",
    "«be used to + ing» یعنی «به … عادت کرده باشم».", "بعد از «be used to» حتماً ing می‌آید، نه مصدر."),
  T("w05", "rewrite", "B2", "با «wish» بنویس", "I don't know the answer, and I regret it.", "I wish I knew the answer.",
    "آرزوی حالِ غیرواقعی = wish + past simple.", "با wish، فعل به شکل گذشته می‌آید حتی منظور حال باشد."),
  T("w06", "rewrite", "B2", "با «would rather» بنویس", "I prefer to stay home tonight.", "I would rather stay home tonight.",
    "«would rather + مصدر بدون to».", "بعد از would rather فعل ساده می‌آید.",
    ["I'd rather stay home tonight."]),
  T("w07", "rewrite", "B2", "با «no sooner … than» بنویس و وارونگی کن", "As soon as I sat down, the phone rang.", "No sooner had I sat down than the phone rang.",
    "«No sooner + had + فاعل + participle + than …».", "بعد از no sooner از than استفاده می‌شود، نه when."),
  T("w08", "rewrite", "B2", "با «hardly … when» بنویس و وارونگی کن", "The bell rang immediately after I arrived.", "Hardly had I arrived when the bell rang.",
    "«Hardly + had + فاعل + participle + when …».", "بعد از hardly از when می‌آید، نه than."),
  T("w09", "rewrite", "C1", "با «It is … that» تأکید کن", "Regular practice makes the difference.", "It is regular practice that makes the difference.",
    "بخش مورد تأکید را بین «It is» و «that» قرار بده.", "جملهٔ شکاف‌دار (Cleft) یک عنصر را برجسته می‌کند."),
  T("w10", "rewrite", "C1", "با اسم‌سازی (Nominalization) رسمی‌تر کن", "The committee decided to reduce costs.", "The committee made a decision to reduce costs.",
    "فعل decide را به اسم decision تبدیل کن.", "در نوشتار رسمی، اسم‌سازی و هم‌نشینیِ «make a decision» رایج است.",
    ["The committee reached a decision to reduce costs."]),
  T("w11", "rewrite", "C1", "با «Hedging» احتیاطی‌تر کن", "This method works for every learner.", "This method may work for many learners.",
    "از may / often / tend to برای نرم‌سازی ادعای کلی استفاده کن.", "ادعاهای قطعیِ «every / always» در متن آکادمیک نرم‌سازی می‌شوند.",
    ["This method tends to work for many learners."]),
  T("w12", "rewrite", "C2", "با «Litotes» بازنویسی کن", "The results were quite disappointing.", "The results were far from encouraging.",
    "منفی‌سازیِ ضدّ صفت، لحنی ملایم‌تر و رسمی‌تر می‌دهد.", "Litotes یعنی بیان مثبت از راه نفیِ ضد: «far from encouraging»."),

  // ───────────── 🔗 ترکیب جمله (۱۲) ─────────────
  T("j01", "combine", "B1", "با «who» ترکیب کن", "I met a man. He is a journalist.", "I met a man who is a journalist.",
    "جملهٔ دوم را بعد از اسم «a man» با who وصل کن.", "جملهٔ موصولی تعریفی برای افراد با who می‌آید."),
  T("j02", "combine", "B1", "با «which» ترکیب کن", "She bought a laptop. It has a long battery life.", "She bought a laptop which has a long battery life.",
    "بعد از «a laptop» از which برای چیزها استفاده کن.", "which/jthat برای اشیا به کار می‌روند.",
    ["She bought a laptop that has a long battery life."]),
  T("j03", "combine", "B1", "با «because» ترکیب کن", "We stayed home. It was raining heavily.", "We stayed home because it was raining heavily.",
    "علت را بعد از because با جملهٔ کامل بیاور.", "بعد از because جملهٔ کامل (فاعل+فعل) می‌آید."),
  T("j04", "combine", "B2", "با «although» ترکیب کن", "The task was difficult. We finished it on time.", "Although the task was difficult, we finished it on time.",
    "تقابل را با Although شروع کن و بعد از آن ویرگول بگذار.", "با although نباید «but» هم آورد."),
  T("j05", "combine", "B2", "با «despite» ترکیب کن", "It was cold. We went for a walk.", "Despite the cold, we went for a walk.",
    "بعد از despite اسم می‌آید، نه جمله: «the cold».", "«despite + اسم» معادل «although + جمله» است.",
    ["In spite of the cold, we went for a walk."]),
  T("j06", "combine", "B2", "با «so that» ترکیب کن", "I spoke slowly. I wanted everyone to understand.", "I spoke slowly so that everyone could understand.",
    "پس از so that فاعل + could + مصدر می‌آید.", "«so that» بیان هدف می‌کند و معمولاً با can/could همراه است.",
    ["I spoke slowly so everyone could understand."]),
  T("j07", "combine", "B2", "با «therefore» ترکیب کن", "He practised every day. He passed the exam.", "He practised every day; therefore, he passed the exam.",
    "دو جمله را با نقطه‌ویرگول و therefore وصل کن.", "therefore قیدِ پیوند است و با نقطه‌ویرگول جدا می‌شود."),
  T("j08", "combine", "B2", "با «whose» ترکیب کن", "I know a writer. Her books are popular.", "I know a writer whose books are popular.",
    "مالکیتِ «her books» را با whose به اسم وصل کن.", "whose برای مالکیتِ افراد (و گاهی اشیا) در جملهٔ موصولی است."),
  T("j09", "combine", "C1", "با جملهٔ موصولی غیرتعریفی ترکیب کن", "My uncle lives in Isfahan. He is a doctor.", "My uncle, who is a doctor, lives in Isfahan.",
    "چون «My uncle» مشخص است، توضیح را بین دو ویرگول بگذار.", "جملهٔ موصولی غیرتعریفی با ویرگول جدا می‌شود و that نمی‌پذیرد."),
  T("j10", "combine", "C1", "با «Participle Clause» ترکیب کن", "The woman arrived late. She apologized to the class.", "Arriving late, the woman apologized to the class.",
    "فعل actions را به ing تبدیل کن و جملهٔ دوم را به دنبالش ببر.", "Participle Clause وقتی هر دو فعل یک فاعل دارند، جمله را فشرده می‌کند.",
    ["Having arrived late, the woman apologized to the class."]),
  T("j11", "combine", "C1", "با «The more …, the more …» ترکیب کن", "You review more. You remember more.", "The more you review, the more you remember.",
    "هر دو بخش را با «The + مقایسه‌ای» شروع کن.", "این الگو رابطهٔ متناسب میان دو کار را نشان می‌دهد."),
  T("j12", "combine", "C2", "با «Not only … but also» و وارونگی ترکیب کن", "She speaks fluent English. She also writes clearly.", "Not only does she speak fluent English, but she also writes clearly.",
    "«Not only» در ابتدا وارونگی می‌خواهد: does + فاعل + فعل.", "وارونگی فقط در بخشِ «Not only» رخ می‌دهد، در بخشِ «but also» ترتیب عادی است."),
];

/** نرمال‌سازی پاسخ برای مقایسهٔ منصفانه (حذف نقطه‌گذاری و یکسان‌سازی فاصله‌ها و گیومه). */
export function normalizeTransform(s: string): string {
  return s
    .replace(/[’‘`]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[.,;:!?]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

export function isTransformCorrect(typed: string, item: Pick<TransformItem, "answerEn" | "alternatives">): boolean {
  const t = normalizeTransform(typed);
  if (!t) return false;
  return [item.answerEn, ...(item.alternatives ?? [])].some((a) => normalizeTransform(a) === t);
}

export function filterTransformItems(type: TransformType | "all", level: string): TransformItem[] {
  return TRANSFORM_ITEMS.filter((x) => (type === "all" || x.type === type) && (level === "all" || x.level === level));
}
