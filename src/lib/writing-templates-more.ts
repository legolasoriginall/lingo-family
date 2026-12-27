import type { WritingCat, WritingLevel, WritingTemplate } from "./writing-templates";

const T = (
  id: string, cat: WritingCat, level: WritingLevel, title: string, fa: string, when: string,
  structure: string[], template: string, phrases: string[], checklist: string[], exEn: string, exFa: string,
): WritingTemplate => ({ id, cat, level, title, fa, when, structure, template, phrases, checklist, exEn, exFa });

/** ۸ الگوی نوشتاری تازه — مکمل ۲۲ الگوی فعلی. */
export const WRITING_TEMPLATES_MORE: WritingTemplate[] = [
  T("report-event", "تحصیلی و آزمون", "متوسط", "Event report", "گزارش یک رویداد", "وقتی باید دربارهٔ یک جلسه، سفر یا مسابقه گزارش کوتاه بنویسی.",
    ["عنوان و تاریخ", "چه اتفاقی افتاد", "جزئیات کلیدی (چه کسی، چه چیزی)", "نتیجه یا جمع‌بندی"],
    "Event: [name]\nDate: [date]\n\nOn [date], [event] took place at [place]. About [number] people joined.\n\nFirst, [step 1]. Then, [step 2]. Finally, [step 3].\n\nIn conclusion, the event was [adjective] and we learned [lesson].",
    ["took place at…", "About … people joined.", "First… Then… Finally…", "In conclusion, …"],
    ["تاریخ و مکان ذکر شده؟", "ترتیب زمانی مشخص است؟", "جمع‌بندی با In conclusion آمده؟"],
    "Event: Science Fair\nDate: 12 May\n\nOn 12 May, the school science fair took place in the main hall. About 80 students joined.\n\nFirst, the groups set up their posters. Then, each team explained their project. Finally, the judges announced the winners.\n\nIn conclusion, the fair was exciting and we learned a lot about teamwork.",
    "رویداد: جشنوارهٔ علوم\\\nتاریخ: ۱۲ مه\\\nدر ۱۲ مه، جشنوارهٔ علوم مدرسه در سالن اصلی برگزار شد. حدود ۸۰ دانش‌آموز شرکت کردند.\\\nابتدا گروه‌ها پوسترها را چیدند. سپس هر تیم پروژه‌اش را توضیح داد. در پایان داوران برندگان را اعلام کردند.\\\nدر نتیجه، جشنواره هیجان‌انگیز بود و دربارهٔ کار تیمی چیزهای زیادی آموختیم."),

  T("opinion-paragraph", "پاراگراف و داستان", "متوسط", "Opinion paragraph", "پاراگراف نظر", "وقتی باید در یک پاراگراف نظرت را با دلیل بگویی.",
    ["موضوع‌بندی (Topic sentence)", "دلیل اول + مثال", "دلیل دوم", "جمع‌بندی"],
    "In my opinion, [topic] is [adjective]. There are two main reasons for this.\n\nFirstly, [reason 1]. For example, [example]. Secondly, [reason 2].\n\nTherefore, I believe that [restate opinion].",
    ["In my opinion, …", "There are two main reasons.", "Firstly, … For example, …", "Therefore, I believe…"],
    ["موضوع‌بندی واضح است؟", "هر دلیل با مثال همراه است؟", "جمع‌بندی نظر را تکرار می‌کند؟"],
    "In my opinion, reading is better than watching TV. There are two main reasons for this.\n\nFirstly, reading improves your imagination. For example, when you read a story, you create the pictures in your mind. Secondly, it builds vocabulary faster.\n\nTherefore, I believe that reading is a more useful hobby.",
    "به نظر من، خواندن بهتر از تماشای تلویزیون است. دو دلیل اصلی برای آن دارم.\\\nاول، خواندن تخیل را تقویت می‌کند. مثلاً وقتی داستان می‌خوانی، تصویرها را در ذهن می‌سازی. دوم، واژگان را سریع‌تر می‌سازد.\\\nبنابراین معتقدم خواندن سرگرمی مفیدتری است."),

  T("narrative-story", "پاراگراف و داستان", "متوسط", "Short story", "داستان کوتاه", "وقتی می‌خواهی تجربه‌ای را در سه بخش آغاز، میانه و پایان تعریف کنی.",
    ["زمینه (کجا، کِی، چه کسی)", "مشکل یا اتفاق اصلی", "راه‌حل یا اوج داستان", "پایان و احساس"],
    "It was a [weather] [day]. I was [place] when [event happened].\n\nAt first, I didn't know what to do. Then, I decided to [action].\n\nIn the end, [result]. I felt [emotion] because [reason].",
    ["It was a … day.", "At first, …", "Then, I decided to…", "In the end, … I felt …"],
    ["زمان گذشته درست استفاده شده؟", "شخصیت و مکان مشخص است؟", "پایان با احساس یا نتیجه بسته می‌شود؟"],
    "It was a rainy Saturday. I was walking home when I saw a small dog under a bench.\n\nAt first, I didn't know what to do. Then, I decided to take it to the vet.\n\nIn the end, the dog was healthy and my family adopted it. I felt happy because I helped a little friend.",
    "شنبهٔ بارانی بود. داشتم به خانه برمی‌گشتم که یک سگ کوچک زیر نیمکت دیدم.\\\nاول نمی‌دانستم چه کنم. بعد تصمیم گرفتم او را به دامپزشک ببرم.\\\nدر پایان سگ سالم شد و خانواده‌ام او را به خانه آوردند. خوشحال بودم چون به یک دوست کوچک کمک کردم."),

  T("application-letter", "کار و حرفه", "متوسط", "Application letter", "نامهٔ درخواست کار", "وقتی برای یک آگهی شغلی یا دورهٔ آموزشی درخواست می‌دهی.",
    ["خطاب رسمی", "معرفی خود و شغل موردنظر", "دلیل تناسب (مهارت + تجربه)", "درخواست مصاحبه و امضاء"],
    "Dear [Name / Hiring Manager],\n\nI am writing to apply for the position of [job] advertised on [where].\n\nI have [experience] and I am good at [skill]. In my last job, I [achievement].\n\nI would welcome the chance to discuss my application. Thank you for your time.\n\nYours sincerely,\n[Your name]",
    ["I am writing to apply for…", "I have … years of experience in…", "I am good at…", "I would welcome the chance to…"],
    ["نام شغل و منبع آگهی ذکر شده؟", "حداقل یک مهارت و یک تجربه آمده؟", "درخواست مصاحبه مؤدبانه است؟"],
    "Dear Hiring Manager,\n\nI am writing to apply for the position of English teacher advertised on your website.\n\nI have three years of experience and I am good at teaching speaking to teenagers. In my last job, I helped students improve their test scores by 20%.\n\nI would welcome the chance to discuss my application. Thank you for your time.\n\nYours sincerely,\nAli Rezaei",
    "مدیر محترم استخدام،\\\nبرای شغل معلم انگلیسی که در وب‌سایت شما آگهی شده درخواست می‌دهم.\\\nسه سال تجربه دارم و در آموزش مکالمه به نوجوانان خوب هستم. در شغل قبلی، نمرهٔ آزمون دانش‌آموزان را ۲۰٪ بهتر کردم.\\\nاز فرصت گفت‌وگو دربارهٔ درخواستم استقبال می‌کنم. ممنون از وقتتان. با احترام، علی رضایی"),

  T("formal-letter-request", "ایمیل و نامه", "متوسط", "Formal letter", "نامهٔ رسمی درخواست", "وقتی نامهٔ کاغذی رسمی برای مؤسسه یا اداره می‌نویسی.",
    ["آدرس فرستنده و تاریخ", "خطاب رسمی", "موضوع (Subject)", "بدنه: درخواست + دلیل", "پایان و امضاء"],
    "[Your address]\n[Date]\n\nDear [Name],\n\nSubject: [topic]\n\nI am writing to request [thing]. I need it because [reason].\n\nI would be grateful if you could [action] by [date].\n\nYours faithfully,\n[Your name]",
    ["Subject: …", "I am writing to request…", "I need it because…", "I would be grateful if you could…"],
    ["آدرس و تاریخ هست؟", "موضوع در یک خط آمده؟", "نام گیرنده یا Yours faithfully درست به کار رفته؟"],
    "12 Rose Street, Tehran\n20 April\n\nDear Sir or Madam,\n\nSubject: Request for a duplicate certificate\n\nI am writing to request a duplicate copy of my graduation certificate. I need it because the original was lost during a move.\n\nI would be grateful if you could send it by the end of the month.\n\nYours faithfully,\nAli Rezaei",
    "خیابان رز، شمارهٔ ۱۲، تهران\\\n۲۰ آوریل\\\nمدیر محترم،\\\nموضوع: درخواست مدرک المثنی\\\nبرای درخواست یک نسخهٔ المثنی از مدرک فارغ‌التحصیلی‌ام می‌نویسم. به آن نیاز دارم چون اصل مدرک هنگام جابه‌جایی گم شد.\\\nممنون می‌شوم اگر تا پایان ماه آن را ارسال کنید. با احترام، علی رضایی"),

  T("product-review", "ارتباط روزمره", "متوسط", "Product review", "نقد و امتیاز محصول", "وقتی می‌خواهی تجربه‌ات از خرید یک کالا یا استفاده از خدمت را بنویسی.",
    ["نام محصول و امتیاز", "نقاط قوت", "نقاط ضعف", "توصیه به دیگران"],
    "I bought [product] last month. I give it [number] out of 5 stars.\n\nWhat I like: [strength 1] and [strength 2].\n\nWhat I don't like: [weakness].\n\nOverall, I would recommend it to [who] because [reason].",
    ["I give it … out of 5 stars.", "What I like: …", "What I don't like: …", "I would recommend it to…"],
    ["امتیاز عددی داده شده؟", "حداقل یک نقطهٔ قوت و یک ضعف آمده؟", "توصیه مشخص است (به چه کسی)؟"],
    "I bought this backpack last month. I give it 4 out of 5 stars.\n\nWhat I like: it is light and has many pockets. The straps are very comfortable.\n\nWhat I don't like: the color is a bit different from the photo.\n\nOverall, I would recommend it to students because it is cheap and strong.",
    "این کوله‌پشتی را ماه گذشته خریدم. ۴ از ۵ ستاره می‌دهم.\\\nچیزی که دوست دارم: سبک است و جیب‌های زیادی دارد. بندهایش خیلی راحت‌اند.\\\nچیزی که دوست ندارم: رنگش کمی با عکس فرق دارد.\\\nدر کل به دانش‌آموزان توصیه‌اش می‌کنم چون ارزان و محکم است."),

  T("letter-editor", "تحصیلی و آزمون", "پیشرفته", "Letter to the editor", "نامه به سردبیر", "وقتی دربارهٔ یک موضوع اجتماعی یا شهری نظر می‌دهی و پیشنهاد می‌دهی.",
    ["خطاب به سردبیر", "موضوع و موضع", "دلیل + مثال", "پیشنهاد عملی", "امضاء"],
    "Dear Editor,\n\nI am writing to express my concern about [issue] in our city.\n\nMany people [problem]. For example, [example]. This affects [who] because [reason].\n\nI suggest that the city should [suggestion]. This would [benefit].\n\nYours faithfully,\n[Your name]",
    ["I am writing to express my concern about…", "This affects…", "I suggest that…", "This would…"],
    ["موضع‌گیری روشن است؟", "دلیل با مثال آمده؟", "پیشنهاد عملی و قابل اجرا است؟"],
    "Dear Editor,\n\nI am writing to express my concern about the lack of safe bike lanes in our city.\n\nMany students ride to school on busy streets. For example, on Valiasr Street, bikes and cars share the same narrow road. This affects children because it is dangerous.\n\nI suggest that the city should build protected bike lanes near schools. This would reduce accidents and traffic.\n\nYours faithfully,\nSara Ahmadi",
    "سردبیر محترم،\\\nبرای ابراز نگرانی‌ام دربارهٔ نبود مسیرهای ایمن دوچرخه در شهرمان می‌نویسم.\\\nبسیاری از دانش‌آموزان در خیابان‌های پرتردد دوچرخه‌سواری می‌کنند. مثلاً در خیابان ولیعصر، دوچرخه و ماشین از یک جادهٔ باریک رد می‌شوند. این روی کودکان تأثیر دارد چون خطرناک است.\\\nپیشنهاد می‌کنم شهر مسیرهای حفاظت‌شدهٔ دوچرخه نزدیک مدارس بسازد. این کار تصادف‌ها و ترافیک را کم می‌کند. با احترام، سارا احمدی"),

  T("note-advice", "ارتباط روزمره", "پایه", "Advice note", "یادداشت توصیه", "وقتی به دوست یا همکارت یادداشت کوتاه با چند توصیه می‌نویسی.",
    ["خطاب کوتاه", "موضوع در یک جمله", "۲–۳ توصیهٔ کوتاه", "پایان دوستانه"],
    "Hi [Name],\n\nI heard that [situation]. Here are a few tips:\n1. [tip 1]\n2. [tip 2]\n3. [tip 3]\n\nGood luck!\n[Your name]",
    ["Here are a few tips:", "You should…", "Don't forget to…", "Good luck!"],
    ["توصیه‌ها کوتاه و عملی‌اند؟", "شماره‌گذاری شده‌اند؟", "پایان دوستانه دارد؟"],
    "Hi Tom,\n\nI heard that you are starting a new job. Here are a few tips:\n1. Arrive ten minutes early.\n2. Ask questions when you are not sure.\n3. Write down the names of your new colleagues.\n\nGood luck!\nAli",
    "سلام تام،\\\nشنیدم شغل جدیدی شروع می‌کنی. چند توصیه:\n۱. ده دقیقه زودتر برس.\n۲. وقتی مطمئن نیستی سوال بپرس.\n۳. اسم همکاران جدیدت را بنویس.\nموفق باشی! علی"),
];
