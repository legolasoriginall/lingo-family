import type { WritingCat, WritingLevel, WritingTemplate } from "./writing-templates";

const T = (
  id: string, cat: WritingCat, level: WritingLevel, title: string, fa: string, when: string,
  structure: string[], template: string, phrases: string[], checklist: string[], exEn: string, exFa: string,
): WritingTemplate => ({ id, cat, level, title, fa, when, structure, template, phrases, checklist, exEn, exFa });

/** ۶ الگوی نوشتاری تازه — مکمل ۳۰ الگوی فعلی. */
export const WRITING_TEMPLATES_MORE2: WritingTemplate[] = [
  T("email-booking", "ارتباط روزمره", "پایه", "Booking email", "ایمیل رزرو", "وقتی می‌خواهی اتاق هتل، میز رستوران یا وقت مطب رزرو کنی.",
    ["سلام و درخواست رزرو", "تاریخ، ساعت و تعداد", "سؤال دربارهٔ هزینه یا شرایط", "تشکر و خداحافظی"],
    "Dear [Name],\n\nI would like to book [item] for [number] people on [date] at [time].\n\nCould you please tell me if [question]? \n\nThank you. I look forward to your reply.\n\nBest regards,\n[Your name]",
    ["I would like to book…", "for [number] people on [date]", "Could you please tell me…?", "I look forward to your reply."],
    ["تاریخ و ساعت دقیق نوشته شده؟", "تعداد نفرات مشخص است؟", "یک سؤال دربارهٔ هزینه یا شرایط آمده؟"],
    "Dear Riverside Hotel,\n\nI would like to book a double room for two people on 14 June at 3 p.m.\n\nCould you please tell me if breakfast is included?\n\nThank you. I look forward to your reply.\n\nBest regards,\nSara",
    "هتل ریورساید عزیز،\nمی‌خواهم یک اتاق دو تخته برای دو نفر در ۱۴ ژوئن ساعت ۳ بعدازظهر رزرو کنم.\nمی‌شود لطفاً بگویید صبحانه شامل است؟\nممنون. منتظر پاسخ‌تان هستم.\nبا احترام، سارا"),

  T("email-followup-interview", "کار و حرفه", "متوسط", "Thank-you after interview", "ایمیل تشکر پس از مصاحبه", "وقتی می‌خواهی بعد از مصاحبهٔ کاری تشکر کنی و علاقه‌ات را تکرار کنی.",
    ["تشکر از وقت مصاحبه", "یک نکتهٔ مثبت از گفت‌وگو", "تأکید بر علاقه به نقش", "خداحافظی حرفه‌ای"],
    "Dear [Name],\n\nThank you for taking the time to speak with me about the [position] role.\n\nI especially enjoyed talking about [topic]. I am confident that my experience in [skill] would add value to your team.\n\nI look forward to hearing from you.\n\nKind regards,\n[Your name]",
    ["Thank you for taking the time…", "I especially enjoyed…", "I am confident that…", "I look forward to hearing from you."],
    ["نام مصاحبه‌کننده درست نوشته شده؟", "یک نکتهٔ خاص از گفت‌وگو آمده؟", "لحن رسمی و کوتاه است؟"],
    "Dear Ms. Carter,\n\nThank you for taking the time to speak with me about the marketing role.\n\nI especially enjoyed talking about your new campaign. I am confident that my experience in social media strategy would add value to your team.\n\nI look forward to hearing from you.\n\nKind regards,\nAli",
    "خانم کارتر عزیز،\nممنون از وقتی که برای صحبت دربارهٔ نقش بازاریابی گذاشتید.\nبه‌ویژه از گفت‌وگو دربارهٔ کمپین جدیدتان لذت بردم. مطمئنم تجربهٔ من در استراتژی شبکه‌های اجتماعی به تیمتان ارزش می‌افزاید.\nمنتظر شنیدن پاسخ‌تان هستم.\nبا احترام، علی"),

  T("essay-advantages", "تحصیلی و آزمون", "پیشرفته", "Advantages and disadvantages essay", "مقالهٔ مزایا و معایب", "وقتی باید دو طرف یک موضوع را بررسی و نتیجه‌گیری کنی (آزمون‌های بین‌المللی).",
    ["مقدمه با موضوع", "مزایا با مثال", "معایب با مثال", "نتیجه‌گیری متعادل"],
    "In recent years, [topic] has become a common subject of debate. While it has clear benefits, it also brings some problems.\n\nOn the one hand, [advantage 1]. In addition, [advantage 2]. For instance, [example].\n\nOn the other hand, [disadvantage 1]. Moreover, [disadvantage 2].\n\nIn conclusion, [topic] is [adjective] overall. It seems reasonable to [balanced recommendation].",
    ["In recent years, …", "On the one hand, …", "In addition, …", "On the other hand, …", "In conclusion, …"],
    ["مقدمه موضوع را معرفی می‌کند؟", "هر طرف حداقل یک مثال دارد؟", "نتیجه‌گیری متعادل و بدون تعصب است؟"],
    "In recent years, working from home has become a common subject of debate. While it has clear benefits, it also brings some problems.\n\nOn the one hand, employees save time and money on commuting. In addition, they can plan their day more flexibly. For instance, parents can spend more time with their children.\n\nOn the other hand, working alone can feel lonely. Moreover, the line between work and private life often disappears.\n\nIn conclusion, remote work is useful but needs clear boundaries. It seems reasonable to offer employees a mix of home and office days.",
    "در سال‌های اخیر، کار از خانه موضوع بحث رایجی شده است. با اینکه مزایای روشنی دارد، مشکلاتی هم می‌آورد.\nاز یک سو، کارمندان در رفت‌وآمد صرفه‌جویی می‌کنند. علاوه بر آن، می‌توانند روزشان را انعطاف‌پذیرتر برنامه‌ریزی کنند. مثلاً والدین وقت بیشتری با فرزندانشان می‌گذرانند.\nاز سوی دیگر، کار کردن تنهایی می‌تواند حس تنهایی بدهد. به علاوه، مرز بین کار و زندگی خصوصی اغلب محو می‌شود.\nدر نتیجه، دورکاری مفید است ولی مرزهای روشنی می‌خواهد. منطقی است به کارمندان ترکیبی از روزهای خانه و دفتر پیشنهاد شود."),

  T("personal-statement", "تحصیلی و آزمون", "پیشرفته", "Personal statement", "بیانیهٔ شخصی", "وقتی برای درخواست دانشگاه یا بورس باید انگیزه و هدف تحصیلی‌ات را بنویسی.",
    ["معرفی کوتاه و انگیزه", "سابقهٔ تحصیلی و دستاورد", "چرا این برنامه", "هدف بعد از تحصیل"],
    "My interest in [field] began when [story]. This led me to study [subject] at [university].\n\nDuring my studies, I [achievement]. I also gained practical experience by [activity].\n\nI am applying to this program because [reason]. I am particularly interested in [specific topic].\n\nAfter graduation, I hope to [goal].",
    ["My interest in … began when…", "This led me to…", "I am particularly interested in…", "After graduation, I hope to…"],
    ["انگیزه شخصی و واقعی است؟", "یک دستاورد مشخص ذکر شده؟", "دلیل انتخاب برنامه دقیق است؟"],
    "My interest in linguistics began when I taught English to refugee children in my city. This led me to study English language at Shiraz University.\n\nDuring my studies, I wrote a small corpus of Persian-English code-switching. I also gained practical experience by running a weekly conversation club.\n\nI am applying to this program because its courses combine theory and teaching practice. I am particularly interested in second-language acquisition.\n\nAfter graduation, I hope to train English teachers in Iran.",
    "علاقهٔ من به زبان‌شناسی وقتی شروع شد که به کودکان پناهنده در شهرم انگلیسی درس دادم. این تجربه باعث شد انگلیسی را در دانشگاه شیراز بخوانم.\nدر طول تحصیل، پیکرهٔ کوچکی از درهم‌آمیزی فارسی و انگلیسی نوشتم. با برگزاری باشگاه مکالمهٔ هفتگی، تجربهٔ عملی هم کسب کردم.\nبه این برنامه درخواست می‌دهم چون دروسش نظریه و تمرین تدریس را ترکیب می‌کند. به‌ویژه به یادگیری زبان دوم علاقه‌مندم.\nبعد از فارغ‌التحصیلی امیدوارم معلمان انگلیسی را در ایران آموزش بدهم."),

  T("notice-announcement", "ارتباط روزمره", "متوسط", "Notice / announcement", "اطلاعیه", "وقتی باید تغییری، رویدادی یا دستوری را به گروه یا همکاران اعلام کنی.",
    ["عنوان روشن", "چه اتفاقی، کِی و کجا", "چه کسی باید چه کاری بکند", "راه تماس"],
    "Notice: [title]\n\nPlease note that [what] will happen on [date] at [time] in [place].\n\nAll [group] are asked to [action]. If you have any questions, please contact [name] at [contact].\n\nThank you for your cooperation.",
    ["Please note that…", "All … are asked to…", "If you have any questions, please contact…", "Thank you for your cooperation."],
    ["عنوان و تاریخ مشخص است؟", "اقدام مورد انتظار روشن نوشته شده؟", "راه تماس آمده؟"],
    "Notice: Library closing early\n\nPlease note that the library will close early on Thursday at 2 p.m. for maintenance.\n\nAll students are asked to return borrowed books by Wednesday. If you have any questions, please contact the front desk at 021-1234.\n\nThank you for your cooperation.",
    "اطلاعیه: بسته شدن زودهنگام کتابخانه\nلطفاً توجه داشته باشید که کتابخانه روز پنجشنبه ساعت ۲ بعدازظهر برای تعمیرات زودتر بسته می‌شود.\nاز همهٔ دانش‌آموزان خواسته می‌شود کتاب‌های امانی را تا چهارشنبه برگردانند. اگر سوالی دارید، با پذیرش به شمارهٔ ۱۲۳۴ تماس بگیرید.\nاز همکاری شما سپاسگزاریم."),

  T("journal-entry", "پاراگراف و داستان", "پایه", "Journal entry", "یادداشت روزانه", "وقتی می‌خواهی هر شب چند جمله دربارهٔ روزت بنویسی تا نوشتن عادت شود.",
    ["تاریخ و حال‌وهوا", "چه کارهایی کردم", "چطور احساس کردم", "یک جمله دربارهٔ فردا"],
    "[Date] — Today was [adjective].\n\nIn the morning, I [activity]. Then I [activity]. In the evening, I [activity].\n\nI felt [emotion] because [reason]. Tomorrow I want to [plan].",
    ["Today was …", "In the morning, I…", "I felt … because…", "Tomorrow I want to…"],
    ["تاریخ نوشته شده؟", "حداقل سه کار روزانه آمده؟", "احساس و دلیلش گفته شده؟"],
    "12 May — Today was busy but good.\n\nIn the morning, I studied for my English test. Then I played football with my friends. In the evening, I helped my mother cook dinner.\n\nI felt proud because I finished all my homework. Tomorrow I want to go to the library.",
    "۱۲ مه — امروز پرمشغله ولی خوب بود.\nصبح برای آزمون انگلیسی‌ام درس خواندم. بعد با دوستانم فوتبال بازی کردم. عصر به مادرم در پختن شام کمک کردم.\nاحساس افتخار کردم چون همهٔ تکالیفم را تمام کردم. فردا می‌خواهم به کتابخانه بروم."),
];
