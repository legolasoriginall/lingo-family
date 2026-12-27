import { WRITING_TEMPLATES_MORE } from "./writing-templates-more";
import { WRITING_TEMPLATES_MORE2 } from "./writing-templates-more2";
export type WritingCat = "ایمیل و نامه" | "تحصیلی و آزمون" | "کار و حرفه" | "پاراگراف و داستان" | "ارتباط روزمره";
export type WritingLevel = "پایه" | "متوسط" | "پیشرفته";

export type WritingTemplate = {
  id: string;
  cat: WritingCat;
  level: WritingLevel;
  title: string;
  fa: string;
  when: string;
  structure: string[];
  template: string;
  phrases: string[];
  checklist: string[];
  exEn: string;
  exFa: string;
};

const T = (
  id: string, cat: WritingCat, level: WritingLevel, title: string, fa: string, when: string,
  structure: string[], template: string, phrases: string[], checklist: string[], exEn: string, exFa: string,
): WritingTemplate => ({ id, cat, level, title, fa, when, structure, template, phrases, checklist, exEn, exFa });

export const WRITING_CATS: WritingCat[] = ["ایمیل و نامه", "تحصیلی و آزمون", "کار و حرفه", "پاراگراف و داستان", "ارتباط روزمره"];
export const WRITING_LEVELS: WritingLevel[] = ["پایه", "متوسط", "پیشرفته"];

export const WRITING_TEMPLATES: WritingTemplate[] = [
  T("email-friend", "ایمیل و نامه", "پایه", "Friendship email", "ایمیل به دوست", "وقتی برای دوستت خبری، دعوتی یا احوالپرسی می‌فرستی.",
    ["سلام و احوالپرسی", "دلیل نوشتن", "۲–۳ جمله دربارهٔ خبر یا برنامه", "سؤال از طرف مقابل", "خداحافظی گرم"],
    "Hi [Name],\n\nHow are you? I'm writing to tell you about [news]. Last [day], I [activity] and it was [adjective].\n\nAre you free to [plan] this [weekend]? Let me know!\n\nBest,\n[Your name]",
    ["How are you doing?", "I'm writing to tell you…", "Let me know what you think.", "Looking forward to hearing from you."],
    ["از Hi / Dear درست استفاده کرده‌ای؟", "یک دلیل واضح برای نوشتن هست؟", "پایان با Best / Love مطابق صمیمیت است؟"],
    "Hi Sara,\n\nHow are you? I'm writing to tell you about my new job. Last Monday, I started working at a small library and it was really exciting.\n\nAre you free to have coffee this weekend? Let me know!\n\nBest,\nAli",
    "سلام سارا،\\\nحال تو چطور است؟ می‌نویسم تا خبر شغل جدیدم را بگویم. دوشنبه گذشته در یک کتابخانهٔ کوچک شروع به کار کردم و خیلی هیجان‌انگیز بود.\\\nآخر هفته برای قهوه آزادی؟ خبرم بده!\\\nبا دوستی، علی"),

  T("email-formal-request", "ایمیل و نامه", "متوسط", "Formal request email", "ایمیل رسمی درخواست", "وقتی از مدرسه، دانشگاه یا شرکتی اطلاعات یا کمک می‌خواهی.",
    ["خطاب رسمی (Dear Mr/Ms…)", "معرفی کوتاه و دلیل نوشتن", "درخواست مشخص و مؤدبانه", "تشکر و امضاء"],
    "Dear [Mr/Ms Last Name],\n\nI am [your name] from [organisation]. I am writing to ask about [topic].\n\nCould you please send me [information] by [date]? I would also appreciate it if you could [second request].\n\nThank you for your time and help.\n\nKind regards,\n[Your full name]",
    ["I am writing to enquire about…", "Could you please…?", "I would appreciate it if…", "Kind regards / Yours sincerely"],
    ["خطاب با نام خانوادگی است؟", "جملهٔ درخواست با Could / Would مؤدبانه است؟", "از «I want» مستقیم پرهیز کرده‌ای؟"],
    "Dear Ms Carter,\n\nI am Ali Rezaei from Tehran Language Institute. I am writing to ask about the IELTS preparation course.\n\nCould you please send me the timetable and fees by Friday? I would also appreciate it if you could tell me about the entrance test.\n\nThank you for your time and help.\n\nKind regards,\nAli Rezaei",
    "خانم کارتر گرامی،\\\nعلی رضایی از مؤسسهٔ زبان تهران هستم. برای پرسش دربارهٔ دورهٔ آیلتس می‌نویسم.\\\nآیا می‌توانید تا جمعه برنامهٔ زمانی و شهریه را ارسال فرمایید؟ ممنون می‌شوم دربارهٔ آزمون ورودی هم توضیح دهید.\\\nاز وقت و کمکتان سپاسگزارم. با احترام، علی رضایی"),

  T("email-apology", "ایمیل و نامه", "متوسط", "Apology email", "ایمیل عذرخواهی", "وقتی دیر کردی، جلسه‌ای را از دست دادی یا اشتباهی پیش آمد.",
    ["عذرخواهی صریح", "دلیل کوتاه (بدون بهانهٔ طولانی)", "جبران یا راه‌حل", "تکرار عذرخواهی و امضاء"],
    "Dear [Name],\n\nI am very sorry for [what happened]. I realise that this caused [problem].\n\nThe reason was [short reason]. To make up for it, I would be happy to [solution].\n\nOnce again, please accept my apologies.\n\nSincerely,\n[Your name]",
    ["I am very sorry for…", "I realise that…", "To make up for it, I can…", "Please accept my apologies."],
    ["عذرخواهی در جملهٔ اول آمده؟", "دلیل کوتاه و بی‌ابهام است؟", "یک راه‌حل عملی پیشنهاد کرده‌ای؟"],
    "Dear Mr Smith,\n\nI am very sorry for missing yesterday's meeting. I realise that this delayed the team's work.\n\nThe reason was a transport strike. To make up for it, I would be happy to send the report tonight and join a short call tomorrow.\n\nOnce again, please accept my apologies.\n\nSincerely,\nAli Rezaei",
    "آقای اسمیت گرامی،\\\nبسیار متأسفم که جلسهٔ دیروز را از دست دادم. متوجه هستم که این کار پیشرفت تیم را به تأخیر انداخت.\\\nعلت، اعتصاب حمل‌ونقل بود. برای جبران، امشب گزارش را می‌فرستم و فردا در یک تماس کوتاه شرکت می‌کنم.\\\nبار دیگر پوزش می‌خواهم. با احترام، علی رضایی"),

  T("email-thanks", "ایمیل و نامه", "پایه", "Thank-you email", "ایمیل تشکر", "پس از کمک، مصاحبه، هدیه یا پذیرایی.",
    ["تشکر مشخص", "ذکر جزئیات آنچه کمک کرد", "اثر آن بر تو", "پایان گرم"],
    "Dear [Name],\n\nThank you very much for [help / gift / time]. It really helped me [result].\n\nI especially appreciated [specific detail]. I hope I can return the favour someday.\n\nWarm regards,\n[Your name]",
    ["Thank you very much for…", "I really appreciate…", "I especially appreciated…", "I hope I can return the favour."],
    ["دقیقاً گفته‌ای بابت چه چیزی تشکر می‌کنی؟", "یک جزئیت واقعی اضافه کرده‌ای؟", "لحن با رابطهٔ تو مناسب است؟"],
    "Dear Ms Brown,\n\nThank you very much for correcting my essay. It really helped me understand article usage.\n\nI especially appreciated your clear comments on paragraph two. I hope I can return the favour someday.\n\nWarm regards,\nAli",
    "خانم براون گرامی،\\\nبسیار ممنونم که انشایم را اصلاح کردید. واقعاً به فهم کاربرد حروف تعریف کمک کرد.\\\nبه‌ویژه از توضیحات شفافتان دربارهٔ پاراگراف دوم سپاسگزارم.\\\nبا گرمی، علی"),

  T("letter-complaint", "ایمیل و نامه", "پیشرفته", "Complaint letter", "نامهٔ شکایت رسمی", "وقتی کالا یا خدمتی مطابق وعده نبود و می‌خواهی پیگیری شود.",
    ["خطاب رسمی", "شرح مختصر خرید/خدمت و تاریخ", "مشکل دقیق با مدرک", "درخواست مشخص (بازگشت وجه/تعویض/پاسخ تا تاریخ)", "امضاء"],
    "Dear [Manager / Customer Service],\n\nI am writing to complain about [product/service] that I [bought/used] on [date].\n\nUnfortunately, [specific problem]. This has caused [consequence]. I have attached [proof].\n\nI would like you to [requested action] by [date]. Otherwise, I will have to [next step].\n\nI look forward to your reply.\n\nYours faithfully,\n[Your name]",
    ["I am writing to complain about…", "Unfortunately, …", "I would like you to…", "I look forward to your reply."],
    ["تاریخ و جزئیات دقیق ذکر شده؟", "لحن محکم ولی مؤدبانه است؟", "درخواست مشخص و دارای مهلت است؟"],
    "Dear Customer Service,\n\nI am writing to complain about the headphones that I bought on 3 May.\n\nUnfortunately, the right ear stopped working after two days. I have attached my receipt.\n\nI would like you to replace the item or refund the full amount by 15 May. I look forward to your reply.\n\nYours faithfully,\nAli Rezaei",
    "بخش خدمات مشتریان،\\\nبرای شکایت از هدفونی که در ۳ مه خریدم می‌نویسم.\\\nمتأسفانه گوش سمت راست پس از دو روز از کار افتاد. رسید را ضمیمه کرده‌ام.\\\nخواهشمندم تا ۱۵ مه کالا را تعویض یا مبلغ کامل را بازگردانید.\\\nچشم‌به‌راه پاسخم، علی رضایی"),

  T("intro-self", "ارتباط روزمره", "پایه", "Self-introduction", "معرفی خود", "اولین روز کلاس، جلسه یا ملاقات با فردی تازه.",
    ["سلام و نام", "شغل / تحصیل / محل زندگی", "یک علاقه", "جملهٔ پایانی دوستانه"],
    "Hello! My name is [name]. I am [age/job/student] from [city].\n\nI work/study at [place] and I enjoy [hobby]. I am learning English because [reason].\n\nNice to meet you!",
    ["My name is…", "I am from…", "I enjoy…", "Nice to meet you."],
    ["فعل «am/is» درست است؟", "از «I am a student» به جای «I am student» استفاده کرده‌ای؟", "یک جزئیت شخصی اضافه کرده‌ای؟"],
    "Hello! My name is Ali. I am a teacher from Tehran.\n\nI work at a language school and I enjoy reading short stories. I am learning English because I want to talk with travellers.\n\nNice to meet you!",
    "سلام! نامم علی است و معلمی اهل تهرانم.\\\nدر یک مدرسهٔ زبان کار می‌کنم و خواندن داستان‌های کوتاه را دوست دارم. انگلیسی یاد می‌گیرم چون می‌خواهم با مسافران صحبت کنم.\\\nاز آشنایی با شما خوشحالم!"),

  T("para-descriptive", "پاراگراف و داستان", "پایه", "Descriptive paragraph", "پاراگراف توصیفی", "توصیف مکان، شخص یا چیزی با جزئیات حسی.",
    ["جملهٔ اصلی موضوع", "۲–۳ جزئیت بصری/شنیداری/بویایی", "یک حس یا نظر شخصی", "جملهٔ جمع‌بندی"],
    "[Subject] is [adjective] and [adjective]. When I [see/enter] it, I notice [detail 1].\n\nThere is/are [detail 2], and [detail 3] makes it feel [feeling].\n\nFor me, it is a special place because [personal reason].",
    ["When I look at it, I notice…", "There is / There are…", "It makes me feel…", "For me, it is special because…"],
    ["همهٔ جمله‌ها دربارهٔ یک موضوع‌اند؟", "حداقل دو حس مختلف را آورده‌ای؟", "پایان فقط تکرار نیست؟"],
    "My grandmother's kitchen is warm and bright. When I enter it, I notice the smell of fresh bread.\n\nThere are old photos on the wall, and the soft light makes it feel peaceful.\n\nFor me, it is a special place because my family tells stories there.",
    "آشپزخانهٔ مادربزرگم گرم و روشن است. وقتی وارد می‌شوم، بوی نان تازه را حس می‌کنم.\\\nعکس‌های قدیمی روی دیوار است و نور ملایم، فضا را آرام می‌کند.\\\nبرای من جای ویژه‌ای است، چون خانواده‌ام آنجا قصه می‌گویند."),

  T("para-compare", "پاراگراف و داستان", "متوسط", "Comparison paragraph", "پاراگراف مقایسه‌ای", "نشان دادن شباهت و تفاوت دو گزینه.",
    ["معرفی دو چیز", "شباهت با both / similarly", "تفاوت با however / whereas", "نتیجه‌گیری کوتاه"],
    "[A] and [B] are both [shared quality]. However, they differ in [point of difference].\n\n[A] is [adjective] than [B], while [B] offers [advantage].\n\nOverall, [A/B] is better for [person/purpose] because [reason].",
    ["Both A and B…", "They differ in…", "While A is…, B is…", "Overall, … is better for…"],
    ["از however / whereas درست استفاده کرده‌ای؟", "مقایسهٔ هر دو طرف متعادل است؟", "نتیجه با دلیل همراه است؟"],
    "Online courses and classroom courses are both useful for learning English. However, they differ in flexibility.\n\nOnline courses are cheaper than classroom courses, while classroom courses offer more speaking practice.\n\nOverall, a classroom course is better for beginners because they need immediate feedback.",
    "دوره‌های آنلاین و حضوری هر دو برای یادگیری انگلیسی مفیداند، ولی از نظر انعطاف‌پذیری فرق دارند.\\\nدوره‌های آنلاین ارزان‌ترند، در حالی که دوره‌های حضوری تمرین مکالمهٔ بیشتری می‌دهند.\\\nدر مجموع برای مبتدیان دورهٔ حضوری بهتر است، چون بازخورد فوری می‌گیرند."),

  T("para-opinion", "پاراگراف و داستان", "متوسط", "Opinion paragraph", "پاراگراف بیان نظر", "دفاع از یک دیدگاه با دلیل و مثال.",
    ["نظر واضح در جملهٔ اول", "دلیل اول + مثال", "دلیل دوم", "جملهٔ نتیجه"],
    "In my opinion, [statement]. There are two main reasons for this.\n\nFirst, [reason 1]. For example, [example].\n\nSecond, [reason 2]. Therefore, [conclusion].",
    ["In my opinion, …", "There are two main reasons…", "First / Second…", "For example, …", "Therefore, …"],
    ["نظر در همان جملهٔ اول مشخص است؟", "هر دلیل یک مثال دارد؟", "از ربط‌کننده‌های First / Second استفاده کرده‌ای؟"],
    "In my opinion, reading short stories is the best way to learn vocabulary. There are two main reasons for this.\n\nFirst, stories give words a clear context. For example, you understand 'whisper' better when a character whispers a secret.\n\nSecond, stories are enjoyable, so you repeat them. Therefore, the words stay in your memory.",
    "به نظر من خواندن داستان‌های کوتاه بهترین روش یادگیری واژگان است. دو دلیل عمده دارد.\\\nاول، داستان به واژه بستر واضحی می‌دهد؛ مثلاً «whisper» را وقتی شخصیتی رازی را زمزمه می‌کند بهتر می‌فهمی.\\\nدوم، داستان سرگرم‌کننده است پس تکرارش می‌کنی و واژه‌ها در حافظه می‌مانند."),

  T("ielts-task2-opinion", "تحصیلی و آزمون", "پیشرفته", "IELTS Task 2 — Opinion", "انشای آیلتس: نظر شخصی", "وقتی پرسش می‌پرسد «تا چه اندازه موافقی؟»",
    ["مقدمه: بازنویسی پرسش + نظر", "بدنهٔ ۱: دلیل قوی‌تر + مثال", "بدنهٔ ۲: دلیل دوم / پاسخ به مخالفت", "نتیجه: تکرار نظر با عبارت متفاوت"],
    "It is often argued that [topic]. I strongly agree / disagree with this view for two reasons.\n\nTo begin with, [reason 1]. This is because [explanation]. For instance, [example].\n\nIn addition, [reason 2]. Admittedly, [counter-argument], but [rebuttal].\n\nIn conclusion, [restated opinion] and [final recommendation].",
    ["It is often argued that…", "I strongly agree with this view…", "To begin with…", "Admittedly, … but…", "In conclusion, …"],
    ["به تمام بخش‌های سؤال پاسخ داده‌ای؟", "حداقل ۲۵۰ واژه و ۴ پاراگراف؟", "مثال مشخص و مرتبط زده‌ای؟", "نتیجه نظر را با کلمات تازه تکرار کرده؟"],
    "It is often argued that learning a language online is as effective as classroom learning. I partly agree with this view.\n\nTo begin with, online tools give learners flexible practice and instant feedback. For instance, pronunciation apps let students repeat a sentence dozens of times.\n\nIn addition, recorded lessons can be reviewed whenever needed. Admittedly, live speaking practice is harder online, but video calls now reduce this gap.\n\nIn conclusion, technology makes home study highly effective, provided learners also arrange regular speaking practice.",
    "بحث است که یادگیری زبان آنلاین به اندازهٔ کلاس حضوری مؤثر است. تا حدی موافقم.\\\nاول، ابزارهای آنلاین تمرین انعطاف‌پذیر و بازخورد فوری می‌دهند؛ مثلاً برنامه‌های تلفظ اجازه می‌دهند جمله‌ای را بارها تکرار کنی.\\\nدوم، درس‌های ضبط‌شده هر وقت لازم باشد قابل مرورند. البته تمرین مکالمهٔ زنده آنلاین دشوارتر است، ولی تماس‌های تصویری این فاصله را کاهش داده‌اند.\\\nدر نتیجه، فناوری مطالعه در خانه را بسیار مؤثر می‌کند، به شرطی که تمرین مکالمهٔ منظم هم ترتیب داده شود."),

  T("ielts-task2-adv-dis", "تحصیلی و آزمون", "پیشرفته", "IELTS Task 2 — Advantages / Disadvantages", "انشای آیلتس: مزایا و معایب", "وقتی پرسش می‌خواهد هر دو سو را بررسی کنی.",
    ["مقدمه: معرفی موضوع و رویکرد", "بدنهٔ ۱: مزایا + مثال", "بدنهٔ ۲: معایب + مثال", "نتیجه: جمع‌بندی متعادل"],
    "This essay will examine both the advantages and disadvantages of [topic].\n\nOn the positive side, [advantage 1]. For example, [example].\n\nOn the negative side, [disadvantage]. As a result, [consequence].\n\nTo sum up, although [drawback], the benefits of [topic] outweigh / are comparable to the drawbacks when [condition].",
    ["This essay will examine…", "On the positive side…", "On the negative side…", "To sum up, …"],
    ["هر دو سو پوشش داده شده؟", "نتیجهٔ نهایی موضع تو را روشن می‌کند؟", "از تکرار کلمات پرسش خودداری کرده‌ای؟"],
    "This essay will examine both the advantages and disadvantages of working from home.\n\nOn the positive side, employees save commuting time and can design a calmer workspace. For example, a two-hour daily commute becomes time for exercise or family.\n\nOn the negative side, isolation can reduce team creativity, and boundaries between work and home blur.\n\nTo sum up, although remote work has social costs, its benefits outweigh the drawbacks when companies keep regular team meetings.",
    "این نوشتار مزایا و معایب کار در خانه را بررسی می‌کند.\\\nاز سوی مثبت، کارمندان در زمان رفت‌وآمد صرفه‌جویی می‌کنند و می‌توانند محیطی آرام‌تر بسازند؛ مثلاً دو ساعت رفت‌وآمد روزانه به وقت ورزش یا خانواده تبدیل می‌شود.\\\nاز سوی منفی، انزوا خلاقیت تیم را کاهش می‌دهد و مرز کار و خانه کمرنگ می‌شود.\\\nدر جمع‌بندی، با وجود هزینه‌های اجتماعی، وقتی شرکت‌ها جلسات منظم تیمی برگزار کنند، مزایا بر معایب برتری دارند."),

  T("ielts-task1-chart", "تحصیلی و آزمون", "پیشرفته", "IELTS Task 1 — Chart", "گزارش نمودار آیلتس", "وقتی یک نمودار، جدول یا روند را در ۱۵۰+ واژه توضیح می‌دهی.",
    ["Paraphrase عنوان نمودار", "Overview: مهم‌ترین روند کلی (بدون اعداد ریز)", "بدنهٔ ۱: گروه اول با ارقام", "بدنهٔ ۲: گروه دوم و مقایسه"],
    "The chart shows [what / where / when].\n\nOverall, [main trend 1], whereas [main trend 2].\n\nIn [year 1], [figure A] stood at [number], compared with [number] for [B].\n\nBy [year 2], [A] had risen / fallen to [number], while [B] remained at [number].",
    ["The chart illustrates…", "Overall, …", "stood at / rose to / fell to", "compared with / whereas / while"],
    ["آیا overview جدا و بدون جزئیات ریز است؟", "از «increased by» و «increased to» درست استفاده کرده‌ای؟", "تفسیر شخصی اضافه نکرده‌ای؟ (Task 1 فقط توصیف است)"],
    "The chart shows the number of visitors to two city libraries between 2015 and 2020.\n\nOverall, visits to the central library rose steadily, whereas the neighbourhood library declined slightly.\n\nIn 2015, the central library recorded 12,000 visitors, compared with 9,000 for the neighbourhood library.\n\nBy 2020, the central library had risen to 20,000, while the neighbourhood library had fallen to 7,500.",
    "نمودار تعداد بازدیدکنندگان دو کتابخانهٔ شهر را میان ۲۰۱۵ و ۲۰۲۰ نشان می‌دهد.\\\nدر مجموع، بازدید کتابخانهٔ مرکزی پیوسته افزایش یافت، در حالی که کتابخانهٔ محله اندکی کاهش داشت.\\\nدر ۲۰۱۵ مرکزی ۱۲٬۰۰۰ و محله ۹٬۰۰۰ بازدیدکننده ثبت کرد.\\\nتا ۲۰۲۰ مرکزی به ۲۰٬۰۰۰ رسید، در حالی که محله به ۷٬۵۰۰ سقوط کرد."),

  T("story-experience", "پاراگراف و داستان", "پایه", "Personal experience", "تعریف یک تجربه", "روایت یک اتفاق واقعی یا خیالی در گذشته.",
    ["زمان و مکان شروع", "پیش‌زمینه (was/were + ing)", "رویداد اصلی (past simple)", "احساس و نتیجه"],
    "Last [time], I went to [place] with [person]. It was [weather/atmosphere].\n\nWhile we were [background action], [main event]. At first, I felt [emotion], but then [what happened].\n\nIn the end, [result]. I will never forget it because [reason].",
    ["Last weekend, I…", "While we were…, …", "At first, … but then…", "In the end, …"],
    ["توالی زمان‌ها درست است (was/were + ing برای زمینه، past simple برای رویداد)؟", "از ربط‌کننده‌های زمانی استفاده کرده‌ای؟", "پایان حس و دلیلی دارد؟"],
    "Last Saturday, I went to the mountains with my brother. It was cold and sunny.\n\nWhile we were walking up the trail, we saw a small deer. At first, I felt surprised, but then it came closer and ate from my hand.\n\nIn the end, we took a photo and went home. I will never forget it because it taught me to be calm around wild animals.",
    "شنبه گذشته با برادرم به کوه رفتیم. هوا سرد و آفتابی بود.\\\nهمان‌طور که در مسیر بالا می‌رفتیم، یک آهوی کوچک دیدیم. اول تعجب کردم، ولی بعد نزدیک‌تر آمد و از دستم خورد.\\\nدر پایان عکسی گرفتیم و به خانه برگشتیم. هرگز فراموشش نمی‌کنم، چون به من آرامش در برابر حیوانات وحشی آموخت."),

  T("cv-summary", "کار و حرفه", "متوسط", "CV profile & experience", "خلاصهٔ رزومه", "معرفی مختصر مهارت و سابقه برای کارفرما.",
    ["عنوان شغلی و هدف", "خلاصهٔ ۲–۳ جمله‌ای", "سابقه با فعل‌های قوی", "مهارت‌ها و زبان‌ها"],
    "[Full Name]\n[Target Role] | [City] | [Email]\n\nSummary: A [adjective] [profession] with [X] years of experience in [field]. Skilled at [skill 1] and [skill 2].\n\nExperience: [Role], [Company] (2021–Present) — [achievement with number].\n\nSkills: [tool 1], [tool 2] | Languages: English (B2), Persian (Native)",
    ["Skilled at…", "Responsible for…", "Achieved / Increased / Reduced…", "Proficient in…"],
    ["فعل‌ها گذشته یا حال مناسب دارند؟", "دستاوردها عددی و مشخص‌اند؟", "از «responsible for» بیش از حد و بدون دستاورد استفاده نشده؟"],
    "Sara Karimi\nEnglish Teacher | Tehran | sara@example.com\n\nSummary: A patient English teacher with 6 years of experience in young learner classrooms. Skilled at lesson planning and speaking practice.\n\nExperience: Teacher, Lingo School (2020–Present) — Designed 40+ lessons and improved student retention by 25%.\n\nSkills: Lesson design, Assessment | Languages: English (C1), Persian (Native)",
    "سارا کریمی\\\nمعلم زبان انگلیسی | تهران | sara@example.com\\\nخلاصه: معلمی صبور با ۶ سال تجربه در کلاس‌های کودکان، مسلط به طراحی درس و تمرین مکالمه.\\\nتجربه: معلم، مدرسهٔ لینگو (۲۰۲۰–تاکنون) — طراحی بیش از ۴۰ درس و بهبود نگهداشت دانشجویان به میزان ۲۵٪.\\\nمهارت‌ها: طراحی درس، ارزشیابی | زبان‌ها: انگلیسی (C1)، فارسی (مادری)"),

  T("cover-letter", "کار و حرفه", "پیشرفته", "Job application letter", "نامهٔ درخواست شغل", "وقتی همراه رزومه برای یک موقعیت شغلی می‌نویسی.",
    ["خطاب به استخدام‌کننده", "شغل مورد نظر و منبع آگهی", "دلیل تناسب تجربه و مهارت", "اشتیاق و درخواست مصاحبه", "امضاء"],
    "Dear [Hiring Manager],\n\nI am writing to apply for the [position] advertised on [source]. I have [X] years of experience in [field].\n\nIn my current role at [company], I [key achievement]. I am particularly interested in [aspect of the role] because [reason].\n\nI would welcome the opportunity to discuss how my skills could benefit your team. My CV is attached.\n\nYours sincerely,\n[Your name]",
    ["I am writing to apply for…", "I am particularly interested in…", "I would welcome the opportunity to…", "My CV is attached."],
    ["نام شغل دقیقاً ذکر شده؟", "یک دستاورد واقعی با عدد آورده‌ای؟", "ترکیب Yours sincerely / faithfully درست است؟"],
    "Dear Hiring Manager,\n\nI am writing to apply for the English Content Editor position advertised on your website. I have five years of experience in educational writing.\n\nIn my current role at Lingo School, I wrote and edited over 120 lessons and improved reader completion rates by 18%. I am particularly interested in your focus on learner-centred materials.\n\nI would welcome the opportunity to discuss how my skills could benefit your team. My CV is attached.\n\nYours sincerely,\nAli Rezaei",
    "مدیر محترم استخدام،\\\nبرای درخواست موقعیت ویراستار محتوای انگلیسی اعلام‌شده در وب‌سایتتان می‌نویسم. پنج سال سابقه در نوشتار آموزشی دارم.\\\nدر نقش فعلی‌ام در مدرسهٔ لینگو بیش از ۱۲۰ درس نوشتم و ویراستم و نرخ تکمیل خوانندگان را ۱۸٪ بالا بردم. به تمرکز شما بر مواد یادگیرنده‌محور علاقه‌مندم.\\\nاز فرصت گفتگو دربارهٔ همکاری استقبال می‌کنم. رزومه ضمیمه است.\\\nبا احترام، علی رضایی"),

  T("follow-up-email", "کار و حرفه", "متوسط", "Follow-up email", "ایمیل پیگیری", "پس از مصاحبه یا ارسال درخواست، وقتی پاسخی نرسیده.",
    ["تشکر از پاسخ قبلی/مصاحبه", "یادآوری مختصر تاریخ", "پرسش مؤدبانه دربارهٔ وضعیت", "امضاء"],
    "Dear [Name],\n\nThank you again for [meeting / my application] on [date].\n\nI am writing to follow up on [topic]. I remain very interested in [role/opportunity] and would be glad to provide any further information.\n\nCould you please let me know the expected timeline? Thank you for your time.\n\nKind regards,\n[Your name]",
    ["Thank you again for…", "I am writing to follow up on…", "I remain very interested in…", "Could you please let me know…?"],
    ["لحن پیگیرانه ولی بی‌فشار است؟", "تاریخ و موضوع دقیق ذکر شده؟", "از «Why haven't you replied?» پرهیز کرده‌ای؟"],
    "Dear Ms Carter,\n\nThank you again for the interview on 12 June.\n\nI am writing to follow up on the teaching position. I remain very interested in joining your team and would be glad to send my lesson portfolio.\n\nCould you please let me know the expected timeline? Thank you for your time.\n\nKind regards,\nAli Rezaei",
    "خانم کارتر گرامی،\\\nبار دیگر از مصاحبهٔ ۱۲ ژوئن سپاسگزارم.\\\nبرای پیگیری موقعیت تدریس می‌نویسم. هنوز هم علاقهٔ زیادی به پیوستن به تیم شما دارم و می‌توانم نمونهٔ درس‌هایم را بفرستم.\\\nآیا می‌توانید زمان تقریبی پاسخ را اطلاع دهید؟\\\nبا احترام، علی رضایی"),

  T("summary-text", "تحصیلی و آزمون", "پیشرفته", "Summary writing", "خلاصه‌نویسی متن", "تبدیل یک متن بلند به خلاصه‌ای کوتاه و بی‌نظر شخصی.",
    ["خواندن و مشخص‌کردن ایدهٔ اصلی", "حذف مثال‌ها و تکرارها", "بازنویسی با کلمات خودت", "بررسی تعداد واژه و صحت"],
    "The passage discusses [main topic]. The author argues that [main claim].\n\nFirst, [point 1] is supported by [brief evidence]. In addition, [point 2] suggests that [result].\n\nFinally, [conclusion of the original text]. Overall, the text emphasises [central message].",
    ["The passage discusses…", "The author argues that…", "In addition, …", "Overall, the text emphasises…"],
    ["هیچ نظر شخصی اضافه نشده؟", "جمله‌ها با کلمات خودت بازنویسی شده‌اند؟", "به محدودهٔ واژگان برسد؟"],
    "The passage discusses the effects of short daily study sessions. The author argues that consistency matters more than long occasional sessions.\n\nFirst, short sessions reduce fatigue and make review easier. In addition, frequent repetition strengthens long-term memory.\n\nFinally, the text recommends a fixed daily slot of fifteen minutes. Overall, it emphasises steady routine over occasional effort.",
    "متن دربارهٔ اثرات جلسات کوتاه روزانهٔ مطالعه است. نویسنده استدلال می‌کند که استمرار از جلسات طولانیِ گاه‌به‌گاه مهم‌تر است.\\\nاول، جلسات کوتاه خستگی را کم و مرور را آسان می‌کنند. دوم، تکرار مکرر حافظهٔ بلندمدت را تقویت می‌کند.\\\nدر پایان، متن یک زمان ثابت پانزده‌دقیقه‌ای را پیشنهاد می‌دهد. در مجموع، بر روتین منظم تأکید دارد تا تلاش پراکنده."),

  T("invitation", "ارتباط روزمره", "پایه", "Invitation & reply", "دعوت‌نامه و پاسخ", "دعوت به مهمانی، جلسه یا قرار و پذیرفتن/رد کردن آن.",
    ["دعوت با تاریخ و مکان", "جزئیت برنامه", "درخواست تأیید", "پاسخ: پذیرش یا عذرخواهی مختصر"],
    "Hi [Name],\n\nWould you like to [activity] on [day] at [time]? We will meet at [place].\n\nIt would be great to see you! Please let me know if you can come.\n\n[Your name]\n\n--- Reply (Yes): Sounds lovely! I'll be there at [time]. See you then!\n--- Reply (No): Thanks so much for inviting me, but I'm afraid I can't make it on [day]. Maybe next time?",
    ["Would you like to…?", "We will meet at…", "Please let me know if…", "I'm afraid I can't make it."],
    ["تاریخ و مکان واضح است؟", "در رد کردن، تشکر و دلیل کوتاه آمده؟", "از «I can't» بدون تشکر پرهیز کرده‌ای؟"],
    "Hi Sara,\n\nWould you like to have dinner on Friday at 7 p.m.? We will meet at the small café near the park.\n\nIt would be great to see you! Please let me know if you can come.\n\nAli",
    "سلام سارا،\\\nجمعه ساعت ۷ عصر برای شام فرصت داری؟ در کافهٔ کوچک کنار پارک همدیگر را می‌بینیم.\\\nدیدنت عالی می‌شود! خبرم بده می‌آیی یا نه.\\\nعلی"),

  T("review-media", "ارتباط روزمره", "متوسط", "Book / film review", "نقد کتاب یا فیلم", "نوشتن نظر کوتاه دربارهٔ اثری که دیده یا خوانده‌ای.",
    ["معرفی اثر و نوع آن", "خلاصهٔ بدون اسپویلر", "نکتهٔ قوت + مثال", "نکتهٔ ضعف و نمره/توصیه"],
    "[Title] is a [genre] by [creator]. It tells the story of [premise in one sentence].\n\nWhat I enjoyed most was [strength], especially [specific scene/character].\n\nHowever, [weak point] made it slightly [adjective]. Overall, I would recommend it to [audience] because [reason].",
    ["It tells the story of…", "What I enjoyed most was…", "However, …", "I would recommend it to…"],
    ["اسپویلر بزرگ لو نرفته؟", "نظر با مثال پشتیبانی شده؟", "توصیهٔ مشخصی برای خواننده هست؟"],
    "The Old Man and the Sea is a short novel by Ernest Hemingway. It tells the story of an old fisherman who struggles with a giant marlin.\n\nWhat I enjoyed most was the calm, simple language, especially the scenes alone at sea.\n\nHowever, the slow pace may not suit every reader. Overall, I would recommend it to learners who want to practise reading descriptive English.",
    "پیرمرد و دریا رمان کوتاهی از ارنست همینگوی است. داستان ماهیگیر پیر و مبارزه‌اش با یک ماهی بزرگ را روایت می‌کند.\\\nآنچه بیشتر پسندیدم، زبان آرام و ساده بود، به‌ویژه صحنه‌های تنهایی در دریا.\\\nبا این حال، روند آهسته ممکن است برای هر خواننده‌ای مناسب نباشد. در مجموع آن را به زبان‌آموزانی پیشنهاد می‌کنم که می‌خواهند خواندن توصیفی تمرین کنند."),

  T("how-to", "ارتباط روزمره", "پایه", "How-to guide", "دستورالعمل انجام کار", "توضیح مراحل یک کار ساده به ترتیب.",
    ["عنوان و هدف", "فهرست وسایل (اختیاری)", "مراحل با First / Next / Then / Finally", "یک هشدار یا نکته"],
    "How to [task]\n\nYou will need: [item 1], [item 2].\n\nFirst, [step 1]. Next, [step 2]. Then, [step 3]. Finally, [step 4].\n\nTip: [warning or advice].",
    ["First, …", "Next, …", "Then, …", "Finally, …", "Make sure you…"],
    ["مراحل به ترتیب منطقی‌اند؟", "هر مرحله با فعل امری شروع می‌شود؟", "یک نکتهٔ ایمنی/عملی اضافه کرده‌ای؟"],
    "How to make a cup of tea\n\nYou will need: water, a teabag, a cup, and a kettle.\n\nFirst, boil the water. Next, put the teabag in the cup. Then, pour the hot water over it and wait for three minutes. Finally, remove the teabag and enjoy.\n\nTip: Do not use boiling water for green tea; let it cool for a minute.",
    "چگونه یک فنجان چای درست کنیم\\\nبه آب، کیسهٔ چای، فنجان و کتری نیاز دارید.\\\nاول آب را بجوشانید. بعد کیسهٔ چای را در فنجان بگذارید. سپس آب گرم را بریزید و سه دقیقه صبر کنید. در آخر کیسه را بردارید و نوش جان کنید.\\\nنکته: برای چای سبز از آب جوش مستقیم استفاده نکنید؛ یک دقیقه صبر کنید."),

  T("weekly-plan", "ارتباط روزمره", "پایه", "Weekly study plan", "برنامهٔ هفتگی مطالعه", "نوشتن برنامهٔ هفتگی برای خود یا ارسال به معلم.",
    ["هدف هفته", "جدول روزها با زمان مشخص", "یک روز مرور/استراحت", "معیار سنجش پایان هفته"],
    "My English Plan for This Week\n\nGoal: [goal, e.g. learn 30 words and speak twice].\n\nMonday: [task] (15 min) | Tuesday: [task] (15 min)\nWednesday: [task] | Thursday: [task] | Friday: [task]\nSaturday: Review and a short quiz | Sunday: Rest / listen to a podcast.\n\nOn Friday, I will check [measure].",
    ["My goal this week is…", "On Monday, I will…", "I will review…", "At the end of the week, I will check…"],
    ["زمان‌ها واقع‌بینانه‌اند؟", "یک قانون واضح داریم؟", "یک معیار برای سنجش آخر هفته نوشته‌ای؟"],
    "My English Plan for This Week\n\nGoal: learn 25 new words and speak English for five minutes every day.\n\nMonday: Phonics and 5 words (15 min) | Tuesday: One lesson + 5 words\nWednesday: Short story + 5 words | Thursday: Speaking practice (15 min)\nFriday: Quiz + 5 words | Saturday: Review all notes | Sunday: Rest and one song.\n\nOn Saturday, I will check my word list and quiz score.",
    "برنامهٔ انگلیسی من برای این هفته\\\nهدف: یادگیری ۲۵ واژهٔ تازه و پنج دقیقه صحبت روزانه.\\\nدوشنبه: آواشناسی و ۵ واژه (۱۵ دقیقه) | سه‌شنبه: یک درس + ۵ واژه | چهارشنبه: داستان کوتاه + ۵ واژه | پنجشنبه: تمرین مکالمه | جمعه: آزمون + ۵ واژه | شنبه: مرور یادداشت‌ها | یکشنبه: استراحت و یک آهنگ.\\\nشنبه فهرست واژه‌ها و نمرهٔ آزمونم را چک می‌کنم."),

  T("for-against", "تحصیلی و آزمون", "پیشرفته", "For and against essay", "مقالهٔ موافق و مخالف", "بررسی دو دیدگاه دربارهٔ یک موضوع بحث‌برانگیز قبل از نتیجه‌گیری.",
    ["مقدمه: معرفی بحث بدون نظر زودهنگام", "بدنهٔ ۱: استدلال‌های موافق", "بدنهٔ ۲: استدلال‌های مخالف", "نتیجه: موضع شخصی یا جمع‌بندی متعادل"],
    "There is an ongoing debate about [issue]. This essay will consider both sides before reaching a conclusion.\n\nSupporters argue that [pro-argument]. In particular, [supporting detail].\n\nCritics, on the other hand, claim that [con-argument], since [reason].\n\nWeighing both sides, I believe [your position] because [decisive reason].",
    ["There is an ongoing debate about…", "Supporters argue that…", "Critics, on the other hand, claim that…", "Weighing both sides, …"],
    ["در مقدمه نظر شخصی لو نرفته؟", "هر سو حداقل یک دلیل مستقل دارد؟", "نتیجه با دلیل قاطع همراه است؟"],
    "There is an ongoing debate about whether children should learn a second language from primary school. This essay will consider both sides.\n\nSupporters argue that early exposure makes pronunciation more natural. In particular, young learners imitate sounds without fear of mistakes.\n\nCritics, on the other hand, claim that extra lessons may overload the timetable, since core subjects also need attention.\n\nWeighing both sides, I believe an early start is worthwhile if schools keep it light and play-based.",
    "بحثی مستمر دربارهٔ این است که کودکان از دبستان زبان دوم بیاموزند یا خیر. این نوشتار دو سو را بررسی می‌کند.\\\nموافقان می‌گویند آشنایی زودهنگام تلفظ را طبیعی‌تر می‌کند؛ کودکان بدون ترس از اشتباه صداها را تقلید می‌کنند.\\\nمخالفان اما معتقدند دروس اضافی برنامه را سنگین می‌کند، چون دروس اصلی هم نیاز به توجه دارند.\\\nبا سنجش دو سو، معقدم شروع زودهنگام را ارزشمند می‌دانم، به شرطی که سبک و مبتنی بر بازی باشد."),
  ...WRITING_TEMPLATES_MORE,
  ...WRITING_TEMPLATES_MORE2,
];

export function searchTemplates(q: string, cat = "همه", level = "همه"): WritingTemplate[] {
  const low = q.trim().toLowerCase();
  return WRITING_TEMPLATES.filter((t) => {
    if (cat !== "همه" && t.cat !== cat) return false;
    if (level !== "همه" && t.level !== level) return false;
    if (!low) return true;
    return [t.title, t.fa, t.when, t.template, ...t.phrases].some((x) => x.toLowerCase().includes(low));
  });
}

export function findTemplate(q: string): WritingTemplate | undefined {
  const low = q.toLowerCase();
  const clean = low.replace(/قالب|الگوی?|انشای?|نوشتن|نوشته|چطور|چگونه|بنویس(?:م|یم)?|نویسم|بده|برای|آیلتس|task\s*2?/g, " ").replace(/\s+/g, " ").trim();
  const tokens = clean.split(/\s+/).filter((w) => w.length >= 4);
  const pool = /(?:آیلتس|ielts)/i.test(q) ? WRITING_TEMPLATES.filter((t) => t.cat === "تحصیلی و آزمون") : WRITING_TEMPLATES;
  return pool.find((t) => [t.title, t.fa].some((x) => x.toLowerCase().includes(low) || (clean.length >= 3 && x.toLowerCase().includes(clean))))
    ?? WRITING_TEMPLATES.find((t) => tokens.some((w) => [t.title, t.fa, t.when].some((x) => x.toLowerCase().includes(w))))
    ?? WRITING_TEMPLATES.find((t) => t.phrases.some((p) => low.includes(p.toLowerCase())));
}
