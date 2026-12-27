export type PatternKind = "gerund" | "infinitive" | "both-same" | "both-different";

export type VerbPattern = {
  id: string;
  verb: string;
  kind: PatternKind;
  form: string;
  fa: string;
  exEn: string;
  exFa: string;
  target: string;
  wrongEn?: string;
  note?: string;
  level: "پایه" | "متوسط" | "پیشرفته";
};

export const PATTERN_KINDS: { kind: PatternKind; label: string; emoji: string; desc: string }[] = [
  { kind: "gerund", label: "فعل + ing", emoji: "🏊", desc: "بعد از این فعل‌ها همیشه ing می‌آید: enjoy doing" },
  { kind: "infinitive", label: "فعل + to", emoji: "🎯", desc: "بعد از این فعل‌ها to + فعل می‌آید: want to do" },
  { kind: "both-same", label: "هر دو درست", emoji: "🔁", desc: "هم ing و هم to + فعل درست است و معنی یکی است: like doing / like to do" },
  { kind: "both-different", label: "معنی عوض می‌شود", emoji: "⚠️", desc: "هم ing و هم to درست است اما معنی فرق می‌کند: stop doing / stop to do" },
];

const G = (
  verb: string, fa: string, exEn: string, exFa: string, target: string,
  wrongEn: string, level: VerbPattern["level"], note?: string,
): VerbPattern => ({
  id: `vp-${verb.replace(/\s+/g, "-").replace(/'/g, "")}`,
  verb, kind: "gerund", form: `${verb} + doing`, fa, exEn, exFa, target, wrongEn, level, ...(note ? { note } : {}),
});

const I = (
  verb: string, fa: string, exEn: string, exFa: string, target: string,
  wrongEn: string, level: VerbPattern["level"], note?: string,
): VerbPattern => ({
  id: `vp-${verb.replace(/\s+/g, "-").replace(/'/g, "")}`,
  verb, kind: "infinitive", form: `${verb} + to do`, fa, exEn, exFa, target, wrongEn, level, ...(note ? { note } : {}),
});

const B = (
  verb: string, fa: string, exEn: string, exFa: string, target: string,
  wrongEn: string, level: VerbPattern["level"], note?: string,
): VerbPattern => ({
  id: `vp-${verb.replace(/\s+/g, "-").replace(/'/g, "")}`,
  verb, kind: "both-same", form: `${verb} + doing / to do`, fa, exEn, exFa, target, wrongEn, level, ...(note ? { note } : {}),
});

const D = (
  verb: string, fa: string, exEn: string, exFa: string, target: string,
  note: string, level: VerbPattern["level"],
): VerbPattern => ({
  id: `vp-${verb.replace(/\s+/g, "-").replace(/'/g, "")}-diff`,
  verb, kind: "both-different", form: `${verb} + doing / to do`, fa, exEn, exFa, target, note, level,
});

export const VERB_PATTERNS: VerbPattern[] = [
  // ---- فعل + ing ----
  G("enjoy", "از ... لذت بردن", "I enjoy reading comics.", "از خواندن کمیک لذت می‌برم.", "reading", "I enjoy to read comics.", "پایه"),
  G("finish", "تمام کردن", "She finished washing the dishes.", "او شستن ظرف‌ها را تمام کرد.", "washing", "She finished to wash the dishes.", "پایه"),
  G("mind", "بدش آمدن", "Do you mind opening the window?", "اشکالی دارد پنجره را باز کنی؟", "opening", "Do you mind to open the window?", "پایه", "mind در سؤال و منفی + ing."),
  G("keep", "ادامه دادن", "Keep trying!", "به تلاش ادامه بده!", "trying", "Keep to try!", "پایه"),
  G("suggest", "پیشنهاد دادن", "He suggested going by train.", "او پیشنهاد داد با قطار برویم.", "going", "He suggested to go by train.", "متوسط", "suggest + ing؛ نه suggest to go."),
  G("avoid", "اجتناب کردن", "I avoid eating late.", "از دیر غذا خوردن پرهیز می‌کنم.", "eating", "I avoid to eat late.", "متوسط"),
  G("consider", "در نظر گرفتن", "We are considering moving to a new house.", "داریم انتقال به خانهٔ جدید را در نظر می‌گیریم.", "moving", "We are considering to move to a new house.", "متوسط"),
  G("admit", "اعتراف کردن", "He admitted breaking the window.", "او اعتراف کرد پنجره را شکسته است.", "breaking", "He admitted break the window.", "متوسط"),
  G("deny", "انکار کردن", "She denied taking the money.", "او انکار کرد پول را گرفته است.", "taking", "She denied to take the money.", "متوسط"),
  G("recommend", "توصیه کردن", "I recommend visiting the museum.", "دیدن موزه را توصیه می‌کنم.", "visiting", "I recommend to visit the museum.", "متوسط"),
  G("practise", "تمرین کردن", "You should practise speaking every day.", "باید هر روز تمرین صحبت کردن کنی.", "speaking", "You should practise to speak every day.", "پایه"),
  G("imagine", "تصور کردن", "Imagine living on the moon.", "تصور کن روی ماه زندگی می‌کنی.", "living", "Imagine to live on the moon.", "متوسط"),
  G("miss", "از دست دادن / دلتنگ شدن", "I miss living near the sea.", "دلم برای زندگی نزدیک دریا تنگ شده.", "living", "I miss to live near the sea.", "متوسط"),
  G("risk", "خطر کردن", "Don't risk losing your job.", "شغلت را به خطر نینداز.", "losing", "Don't risk to lose your job.", "متوسط"),
  G("postpone", "به تعویق انداختن", "They postponed holding the meeting.", "آن‌ها برگزاری جلسه را به تعویق انداختند.", "holding", "They postponed to hold the meeting.", "پیشرفته"),
  G("delay", "تأخیر انداختن", "Don't delay sending the email.", "فرستادن ایمیل را به تأخیر نینداز.", "sending", "Don't delay to send the email.", "متوسط"),
  G("involve", "شامل شدن", "The job involves travelling a lot.", "این کار سفر زیادی می‌خواهد.", "travelling", "The job involves to travel a lot.", "پیشرفته"),
  G("mention", "اشاره کردن", "She mentioned meeting him before.", "او اشاره کرد قبلاً او را دیده است.", "meeting", "She mentioned to meet him before.", "متوسط"),
  G("tolerate", "تحمل کردن", "I can't tolerate waiting so long.", "نمی‌توانم این‌قدر منتظر ماندن را تحمل کنم.", "waiting", "I can't tolerate to wait so long.", "پیشرفته"),
  G("give up", "ترک کردن", "He gave up smoking.", "او سیگار کشیدن را ترک کرد.", "smoking", "He gave up to smoke.", "پایه"),
  G("put off", "به تعویق انداختن", "Don't put off studying for the exam.", "درس خواندن برای امتحان را به تعویق نینداز.", "studying", "Don't put off to study for the exam.", "متوسط"),
  G("carry on", "ادامه دادن", "Carry on working, please.", "لطفاً به کار کردن ادامه بده.", "working", "Carry on work, please.", "پایه"),
  G("feel like", "حس کردن که می‌خواهد", "I feel like eating pizza.", "حس می‌کنم پیتزا می‌خواهم.", "eating", "I feel like to eat pizza.", "متوسط"),
  G("be used to", "عادت داشتن به", "She is used to waking up early.", "او به زود بیدار شدن عادت دارد.", "waking", "She is used to wake up early.", "متوسط", "be used to + ing؛ used to do برای عادت گذشته است."),
  G("look forward to", "بی‌صبرانه منتظر بودن", "I look forward to hearing from you.", "بی‌صبرانه منتظر خبر از تو هستم.", "hearing", "I look forward to hear from you.", "متوسط"),
  G("be good at", "خوب بودن در", "He is good at solving problems.", "او در حل مسئله خوب است.", "solving", "He is good at to solve problems.", "پایه"),
  G("be interested in", "علاقه‌مند بودن به", "She is interested in learning languages.", "او به یادگیری زبان‌ها علاقه دارد.", "learning", "She is interested in to learn languages.", "پایه"),
  G("can't help", "نتوانستن جلوی خود را گرفتن", "I can't help laughing.", "نمی‌توانم جلوی خنده‌ام را بگیرم.", "laughing", "I can't help to laugh.", "متوسط"),
  G("can't stand", "تحمل نکردن", "I can't stand waiting in line.", "تحمل منتظر ماندن در صف را ندارم.", "waiting", "I can't stand wait in line.", "متوسط", "can't stand + ing یا to هر دو درست است."),
  G("spend time", "وقت گذاشتن", "We spent two hours walking around.", "دو ساعت قدم زدن گذراندیم.", "walking", "We spent two hours to walk around.", "پایه"),
  G("it's no use", "فایده ندارد", "It's no use crying.", "گریه کردن فایده ندارد.", "crying", "It's no use cry.", "متوسط"),

  // ---- فعل + to ----
  I("want", "خواستن", "I want to learn Spanish.", "می‌خواهم اسپانیایی یاد بگیرم.", "to learn", "I want learning Spanish.", "پایه"),
  I("need", "نیاز داشتن", "We need to buy some milk.", "باید شیر بخریم.", "to buy", "We need buying some milk.", "پایه"),
  I("decide", "تصمیم گرفتن", "She decided to join the club.", "او تصمیم گرفت به باشگاه بپیوندد.", "to join", "She decided joining the club.", "پایه"),
  I("hope", "امید داشتن", "I hope to see you soon.", "امیدوارم به‌زودی ببینمت.", "to see", "I hope seeing you soon.", "پایه"),
  I("plan", "برنامه داشتن", "They plan to travel in summer.", "آن‌ها برنامه دارند تابستان سفر کنند.", "to travel", "They plan to travelling in summer.", "پایه"),
  I("learn", "یاد گرفتن", "He is learning to drive.", "او دارد رانندگی یاد می‌گیرد.", "to drive", "He is learning driving.", "پایه"),
  I("promise", "قول دادن", "I promise to call you.", "قول می‌دهم به تو زنگ بزنم.", "to call", "I promise calling you.", "پایه"),
  I("agree", "موافقت کردن", "She agreed to help us.", "او موافقت کرد به ما کمک کند.", "to help", "She agreed helping us.", "پایه"),
  I("refuse", "رد کردن", "He refused to answer.", "او از پاسخ دادن امتناع کرد.", "to answer", "He refused answering.", "پایه"),
  I("offer", "پیشنهاد دادن", "They offered to drive us home.", "آن‌ها پیشنهاد دادند ما را به خانه برسانند.", "to drive", "They offered driving us home.", "متوسط"),
  I("expect", "انتظار داشتن", "I expect to finish early.", "انتظار دارم زود تمام کنم.", "to finish", "I expect to finishing early.", "متوسط"),
  I("manage", "بتوانستن (به سختی)", "We managed to catch the train.", "توانستیم به قطار برسیم.", "to catch", "We managed catching the train.", "متوسط"),
  I("afford", "توان مالی داشتن", "I can't afford to buy a car.", "توان خرید ماشین را ندارم.", "to buy", "I can't afford buy a car.", "متوسط"),
  I("seem", "به نظر رسیدن", "She seems to know the answer.", "به نظر می‌رسد جواب را می‌داند.", "to know", "She seems knowing the answer.", "متوسط"),
  I("tend", "گرایش داشتن", "People tend to forget names.", "مردم معمولاً اسم‌ها را فراموش می‌کنند.", "to forget", "People tend forgetting names.", "متوسط"),
  I("would like", "دوست داشتن", "I would like to drink some tea.", "دوست دارم کمی چای بخورم.", "to drink", "I would like drinking some tea.", "پایه"),
  I("choose", "انتخاب کردن", "You can choose to stay or leave.", "می‌توانی ماندن یا رفتن را انتخاب کنی.", "to stay", "You can choose stay or leave.", "متوسط"),
  I("fail", "شکست خوردن", "He failed to arrive on time.", "او نتوانست سر وقت برسد.", "to arrive", "He failed arriving on time.", "متوسط"),
  I("pretend", "تظاهر کردن", "She pretended to be asleep.", "او تظاهر کرد خواب است.", "to be", "She pretended being asleep.", "متوسط"),
  I("arrange", "ترتیب دادن", "They arranged to meet at noon.", "آن‌ها ترتیب دادند ظهر همدیگر را ببینند.", "to meet", "They arranged to meeting at noon.", "متوسط"),
  I("deserve", "لایق بودن", "You deserve to win.", "تو لایق بردن هستی.", "to win", "You deserve win.", "پایه"),
  I("hesitate", "تردید کردن", "Don't hesitate to ask.", "برای پرسیدن تردید نکن.", "to ask", "Don't hesitate asking.", "متوسط"),
  I("hurry", "عجله کردن", "Hurry to catch the bus!", "عجله کن تا به اتوبوس برسی!", "to catch", "Hurry to catching the bus!", "پایه"),
  I("long", "آرزومند بودن", "I long to see my family.", "آرزومند دیدن خانواده‌ام هستم.", "to see", "I long seeing my family.", "پیشرفته"),
  I("struggle", "تلاش کردن", "She struggled to open the door.", "او برای باز کردن در تلاش کرد.", "to open", "She struggled opening the door.", "متوسط"),
  I("threaten", "تهدید کردن", "He threatened to leave.", "او تهدید کرد که می‌رود.", "to leave", "He threatened leaving.", "متوسط"),
  I("wish", "خواستن / آرزو کردن", "I wish to speak to the manager.", "می‌خواهم با مدیر صحبت کنم.", "to speak", "I wish speaking to the manager.", "متوسط"),
  I("would rather", "ترجیح دادن", "I would rather stay home.", "ترجیح می‌دهم خانه بمانم.", "stay", "I would rather to stay home.", "متوسط", "would rather + فعل بدون to."),
  I("let", "اجازه دادن", "Let me help you.", "بگذار کمکت کنم.", "help", "Let me to help you.", "پایه", "let + مفعول + فعل بدون to."),
  I("make", "مجبور کردن", "The joke made me laugh.", "جوک مرا خنداند.", "laugh", "The joke made me to laugh.", "پایه", "make + مفعول + فعل بدون to."),

  // ---- هر دو درست ----
  B("begin", "شروع کردن", "It began raining.", "باران شروع شد.", "raining", "It began rain.", "پایه"),
  B("start", "شروع کردن", "She started crying.", "او شروع به گریه کرد.", "crying", "She started cry.", "پایه"),
  B("continue", "ادامه دادن", "We continued walking.", "به راه رفتن ادامه دادیم.", "walking", "We continued walk.", "پایه"),
  B("like", "دوست داشتن", "I like swimming in the sea.", "دوست دارم در دریا شنا کنم.", "swimming", "I like swim in the sea.", "پایه"),
  B("love", "عشق داشتن", "She loves dancing.", "او عاشق رقصیدن است.", "dancing", "She loves dance.", "پایه"),
  B("hate", "متنفر بودن", "I hate waiting in line.", "از منتظر ماندن در صف متنفرم.", "waiting", "I hate wait in line.", "پایه"),
  B("prefer", "ترجیح دادن", "I prefer walking to driving.", "قدم زدن را به رانندگی ترجیح می‌دهم.", "walking", "I prefer walk to driving.", "پایه"),
  B("intend", "قصد داشتن", "I intend to go tomorrow.", "قصد دارم فردا بروم.", "to go", "I intend go tomorrow.", "متوسط"),
  B("bother", "زحمت دادن", "Don't bother calling him.", "زحمت نده به او زنگ بزنی.", "calling", "Don't bother call him.", "متوسط"),
  B("propose", "پیشنهاد دادن", "They proposed building a new school.", "آن‌ها پیشنهاد ساخت مدرسهٔ جدید را دادند.", "building", "They proposed build a new school.", "پیشرفته"),

  // ---- معنی عوض می‌شود ----
  D("stop", "متوقف کردن", "He stopped smoking last year.", "او سال پیش سیگار را ترک کرد.", "smoking", "stop doing = ترک کردن؛ stop to do = ایستادن تا کاری انجام دهد: He stopped to smoke a cigarette.", "پایه"),
  D("remember", "به یاد داشتن", "Remember to lock the door.", "یادت باشد در را قفل کنی.", "to lock", "remember to do = یادت باشد انجام دهی؛ remember doing = به یاد داری انجام دادی: I remember locking the door.", "پایه"),
  D("forget", "فراموش کردن", "Don't forget to call me.", "یادت نرود به من زنگ بزنی.", "to call", "forget to do = یادت برود انجام دهی؛ forget doing = فراموش کنی که انجام دادی: I'll never forget seeing the sea.", "پایه"),
  D("try", "تلاش کردن", "Try to open the box.", "تلاش کن جعبه را باز کنی.", "to open", "try to do = تلاش کن؛ try doing = امتحان کن: Try opening the box.", "پایه"),
  D("regret", "پشیمان بودن", "I regret telling you.", "پشیمانم که به تو گفتم.", "telling", "regret doing = پشیمان بودن از کاری که کردی؛ regret to do = متأسفانه باید بگویم: I regret to tell you the news.", "متوسط"),
  D("go on", "ادامه دادن", "He went on talking for an hour.", "او یک ساعت به حرف زدن ادامه داد.", "talking", "go on doing = ادامه دادن همان کار؛ go on to do = بعداً کار دیگری شروع کردن: He went on to talk about his trip.", "متوسط"),
  D("mean", "معنی دادن", "This means waiting for hours.", "این یعنی ساعت‌ها انتظار.", "waiting", "mean doing = یعنی نیاز داشتن به؛ mean to do = قصد داشتن: I meant to call you.", "متوسط"),
  D("need", "نیاز داشتن", "The car needs washing.", "ماشین نیاز به شستن دارد.", "washing", "need doing = نیاز به انجام شدن دارد (مجهولی)؛ need to do = خودت نیاز داری انجام دهی: I need to wash the car.", "متوسط"),
];

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function searchVerbPatterns(q: string, kind: string = "همه"): VerbPattern[] {
  const s = q.trim().toLowerCase();
  return VERB_PATTERNS.filter((v) => {
    if (kind !== "همه" && v.kind !== kind) return false;
    if (!s) return true;
    return `${v.verb} ${v.form} ${v.fa} ${v.exEn} ${v.exFa} ${v.note ?? ""}`.toLowerCase().includes(s);
  });
}

/** Find a verb pattern mentioned in a query, e.g. "بعد از enjoy چی میاد؟". */
export function findVerbPattern(q: string): VerbPattern | undefined {
  const low = q.toLowerCase();
  const persian = /[\u0600-\u06FF]/.test(q);
  const words = low.match(/[a-z]+/g) ?? [];
  const hint = persian || words.length <= 4 || /\b(doing|to do|gerund)\b/.test(low);
  if (!hint) return undefined;
  return [...VERB_PATTERNS]
    .sort((a, b) => b.verb.length - a.verb.length)
    .find((v) => new RegExp(`(^|[^a-z])${escapeRe(v.verb.toLowerCase())}([^a-z]|$)`).test(low));
}
