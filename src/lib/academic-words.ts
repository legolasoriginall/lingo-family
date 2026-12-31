import type { TutorQuizQ } from "./tutor";

export type AcademicField = "آکادمیک" | "کسب‌وکار" | "فناوری" | "علم" | "اقتصاد" | "حقوق" | "پزشکی" | "رسانه";
export type AcademicLevel = "A2" | "B1" | "B2" | "C1";

export type AcademicWord = {
  id: string;
  en: string;
  fa: string;
  pos: string;
  level: AcademicLevel;
  field: AcademicField;
  defEn: string;
  exampleEn: string;
  exampleFa: string;
  collocation: string;
  family: string;
};

export const ACADEMIC_FIELDS: AcademicField[] = [
  "آکادمیک", "کسب‌وکار", "فناوری", "علم", "اقتصاد", "حقوق", "پزشکی", "رسانه",
];

type Row = [string, string, string, AcademicLevel, AcademicField, string, string, string, string, string];

const ROWS: Row[] = [
  // آکادمیک
  ["analyze", "تحلیل کردن", "v", "B1", "آکادمیک", "to examine something in detail to understand it", "We need to analyze the survey results before writing the report.", "پیش از نوشتن گزارش باید نتایج پرسش‌نامه را تحلیل کنیم.", "analyze data", "analysis / analytical"],
  ["approach", "رویکرد / نزدیک شدن", "n/v", "B1", "آکادمیک", "a way of dealing with a problem or subject", "This study takes a practical approach to language learning.", "این پژوهش رویکردی کاربردی به یادگیری زبان دارد.", "take an approach", "approachable"],
  ["argument", "استدلال / بحث", "n", "B1", "آکادمیک", "a set of reasons used to support an idea", "Her argument is supported by recent evidence.", "استدلال او با شواهد اخیر پشتیبانی می‌شود.", "make an argument", "argue / arguable"],
  ["assumption", "فرضیهٔ پیش‌فرض", "n", "B2", "آکادمیک", "something accepted as true without proof", "The model is based on the assumption that demand stays stable.", "این مدل بر این فرض استوار است که تقاضا پایدار می‌ماند.", "under an assumption", "assume / assuming"],
  ["attribute", "نسبت دادن / ویژگی", "v/n", "C1", "آکادمیک", "to say that something is caused by or belongs to something else", "She attributes the improvement to daily practice.", "او بهبود را به تمرین روزانه نسبت می‌دهد.", "attribute X to Y", "attribution"],
  ["conclude", "نتیجه‌گیری کردن", "v", "B1", "آکادمیک", "to reach a judgment after considering evidence", "The researchers concluded that the method was effective.", "پژوهشگران نتیجه گرفتند که روش مؤثر بود.", "conclude that", "conclusion / conclusive"],
  ["context", "زمینه / بافت", "n", "B1", "آکادمیک", "the circumstances surrounding an event or text", "You cannot understand the idiom without its cultural context.", "بدون زمینهٔ فرهنگی، نمی‌توان این اصطلاح را فهمید.", "in context", "contextual / contextualize"],
  ["criterion", "معیار", "n", "B2", "آکادمیک", "a standard by which something is judged", "Clarity is the main criterion for evaluating this essay.", "روشنی، معیار اصلی ارزیابی این انشاست.", "meet a criterion", "criteria (pl) / critical"],
  ["derive", "استخراج کردن / نشأت گرفتن", "v", "B2", "آکادمیک", "to obtain something from a source", "Many English words derive from Latin and Greek roots.", "بسیاری از واژه‌های انگلیسی از ریشه‌های لاتین و یونانی نشأت می‌گیرند.", "derive from", "derivation / derivative"],
  ["evidence", "شاهد / مدرک", "n", "B1", "آکادمیک", "facts or signs showing whether something is true", "There is strong evidence that spaced review improves memory.", "شواهد قوی وجود دارد که مرور فاصله‌دار حافظه را بهبود می‌بخشد.", "provide evidence", "evident / evidently"],
  ["framework", "چارچوب", "n", "B2", "آکادمیک", "a basic structure supporting an idea or system", "The article offers a clear framework for academic writing.", "این مقاله چارچوبی روشن برای نوشتن آکادمیک ارائه می‌دهد.", "a theoretical framework", "frame / framing"],
  ["hypothesis", "فرضیه", "n", "B2", "آکادمیک", "a testable proposed explanation", "The experiment was designed to test a simple hypothesis.", "آزمایش برای آزمودن یک فرضیهٔ ساده طراحی شد.", "test a hypothesis", "hypothesize / hypothetical"],
  ["implication", "پیامد / دلالت", "n", "C1", "آکادمیک", "a likely consequence or suggested meaning", "These findings have important implications for classroom practice.", "این یافته‌ها پیامدهای مهمی برای عملکرد کلاس درس دارند.", "have implications for", "imply / implicit"],
  ["indicate", "نشان دادن", "v", "B1", "آکادمیک", "to show or point out something", "The graph indicates a steady rise in reading scores.", "نمودار رشد پیوستهٔ نمرات خواندن را نشان می‌دهد.", "indicate that", "indication / indicator"],
  ["inference", "استنتاج", "n", "C1", "آکادمیک", "a conclusion drawn from clues rather than direct statements", "Reading comprehension often depends on making accurate inferences.", "درک مطلب اغلب به استنتاج دقیق وابسته است.", "draw an inference", "infer / inferential"],
  ["methodology", "روش‌شناسی", "n", "C1", "آکادمیک", "the set of methods used in a study", "The paper explains its methodology in the second section.", "این مقاله روش‌شناسی خود را در بخش دوم توضیح می‌دهد.", "research methodology", "method / methodological"],
  ["objective", "هدف / عینی", "n/adj", "B2", "آکادمیک", "a goal, or based on facts rather than feelings", "The main objective of this lesson is to practise conditionals.", "هدف اصلی این درس، تمرین جملات شرطی است.", "achieve an objective", "objectively / objectivity"],
  ["phenomenon", "پدیده", "n", "B2", "آکادمیک", "an observable event or occurrence", "Code-switching is a common phenomenon among bilingual speakers.", "جابه‌جایی زبان، پدیدهٔ رایجی میان دوزبانه‌هاست.", "a natural phenomenon", "phenomena (pl) / phenomenal"],
  ["premise", "مقدمه / فرضِ آغازین", "n", "C1", "آکادمیک", "a statement used as the starting point of an argument", "The whole argument rests on a false premise.", "کل استدلال بر یک مقدمهٔ نادرست استوار است.", "on the premise that", "premises"],
  ["significant", "قابل‌توجه / معنادار", "adj", "B1", "آکادمیک", "large enough or statistically meaningful", "There was a significant improvement after four weeks.", "پس از چهار هفته بهبود قابل‌توجهی رخ داد.", "a significant difference", "significance / significantly"],
  ["synthesize", "ترکیب و خلاصه‌سازی کردن", "v", "C1", "آکادمیک", "to combine separate ideas into a coherent whole", "Synthesize the two sources into one paragraph.", "دو منبع را در یک پاراگراف ترکیب و خلاصه کن.", "synthesize information", "synthesis / synthetic"],
  ["theoretical", "نظری", "adj", "B2", "آکادمیک", "based on theory rather than practical experience", "The model is theoretically sound but hard to apply.", "این مدل از نظر نظری درست است ولی کاربردش دشوار است.", "theoretical framework", "theory / theorist"],
  ["validate", "اعتبارسنجی کردن", "v", "C1", "آکادمیک", "to confirm that something is accurate or valid", "We need more data to validate this claim.", "برای اعتبارسنجی این ادعا به داده‌های بیشتری نیاز داریم.", "validate a claim", "validation / valid"],
  ["variable", "متغیر", "n/adj", "B2", "آکادمیک", "a factor that can change in an experiment", "Age was the main variable in the survey.", "سن، متغیر اصلی در این پرسش‌نامه بود.", "control a variable", "variability / varying"],
  ["verify", "تأیید کردن", "v", "B2", "آکادمیک", "to check that something is true", "Always verify the source before citing it.", "پیش از استناد، همیشه منبع را تأیید کن.", "verify a fact", "verification / verifiable"],
  ["rationale", "منطق و دلیل", "n", "C1", "آکادمیک", "the reasoning behind a decision or belief", "Explain the rationale for choosing this method.", "منطق انتخاب این روش را توضیح بده.", "the rationale behind", "rational / rationally"],
  ["perspective", "دیدگاه / منظر", "n", "B1", "آکادمیک", "a particular way of viewing something", "The article presents a historical perspective on the issue.", "مقاله دیدگاهی تاریخی نسبت به موضوع ارائه می‌دهد.", "from a perspective", "perspectival"],
  ["substantiate", "مستند کردن", "v", "C1", "آکادمیک", "to provide evidence to support a claim", "The claim must be substantiated with reliable data.", "این ادعا باید با داده‌های معتبر مستند شود.", "substantiate a claim", "substantiation"],
  ["corroborate", "تأیید متقابل کردن", "v", "C1", "آکادمیک", "to confirm a statement with independent evidence", "Two independent studies corroborate the result.", "دو پژوهش مستقل نتیجه را تأیید می‌کنند.", "corroborate evidence", "corroboration"],

  // کسب‌وکار
  ["agenda", "دستور جلسه", "n", "B1", "کسب‌وکار", "a list of items to discuss in a meeting", "Let's stick to the agenda so we finish on time.", "برای اینکه سر وقت تمام کنیم، به دستور جلسه پایبند باشیم.", "set an agenda", "agendize"],
  ["allocation", "تخصیص", "n", "B2", "کسب‌وکار", "the act of distributing resources", "We need a fair allocation of the budget.", "به تخصیص عادلانهٔ بودجه نیاز داریم.", "resource allocation", "allocate / allocation"],
  ["benchmark", "معیار مقایسه", "n/v", "B2", "کسب‌وکار", "a standard used to compare performance", "This score is our benchmark for future courses.", "این نمره معیار مقایسهٔ دوره‌های آیندهٔ ماست.", "set a benchmark", "benchmarking"],
  ["briefing", "جلسهٔ توجیهی", "n", "B2", "کسب‌وکار", "a short meeting to give essential information", "There is a project briefing at nine o'clock.", "ساعت نه جلسهٔ توجیهی پروژه داریم.", "attend a briefing", "brief / debrief"],
  ["budget", "بودجه", "n", "B1", "کسب‌وکار", "the amount of money planned for something", "The marketing budget was cut by ten percent.", "بودجهٔ بازاریابی ده درصد کاهش یافت.", "stay within budget", "budgetary"],
  ["capacity", "ظرفیت", "n", "B1", "کسب‌وکار", "the ability to hold or produce something", "The new server increases our storage capacity.", "سرور جدید ظرفیت ذخیره‌سازی ما را بالا می‌برد.", "production capacity", "capable / capacity"],
  ["deliverable", "خروجی تحویل‌دادنی", "n", "B2", "کسب‌وکار", "a tangible result promised in a project", "The first deliverable is due on Friday.", "اولین خروجی تحویل‌دادنی جمعه موعدش است.", "submit a deliverable", "deliver / delivery"],
  ["efficiency", "بهره‌وری / کارایی", "n", "B1", "کسب‌وکار", "doing something with minimal waste", "Automation improved the team's efficiency.", "خودکارسازی کارایی تیم را بالا برد.", "improve efficiency", "efficient / efficiently"],
  ["executive", "مدیر ارشد / اجرایی", "n/adj", "B2", "کسب‌وکار", "a senior manager, or relating to management", "The executive team approved the proposal.", "تیم مدیران ارشد پیشنهاد را تأیید کرد.", "executive summary", "execute / execution"],
  ["forecast", "پیش‌بینی", "n/v", "B2", "کسب‌وکار", "an estimate of what will happen in the future", "The sales forecast for next quarter is optimistic.", "پیش‌بینی فروش فصل آینده خوش‌بینانه است.", "a financial forecast", "forecasting"],
  ["implementation", "پیاده‌سازی", "n", "B2", "کسب‌وکار", "the act of putting a plan into effect", "Implementation begins after the approval.", "پیاده‌سازی پس از تأیید آغاز می‌شود.", "implementation plan", "implement"],
  ["initiative", "ابتکار / طرح", "n", "B2", "کسب‌وکار", "a new plan or project started by someone", "The reading initiative reached two thousand students.", "طرح خواندن به دو هزار دانش‌آموز رسید.", "launch an initiative", "initiate / initiative"],
  ["leverage", "بهره‌برداری / اهرم", "v/n", "C1", "کسب‌وکار", "to use an advantage to achieve a result", "We can leverage our existing network to grow.", "می‌توانیم از شبکهٔ موجود خود برای رشد بهره ببریم.", "leverage an asset", "leveraged"],
  ["milestone", "نقطهٔ عطف / مرحلهٔ کلیدی", "n", "B2", "کسب‌وکار", "an important stage in a project", "Finishing the prototype is a key milestone.", "تکمیل نمونهٔ اولیه یک مرحلهٔ کلیدی است.", "reach a milestone", "milestone delivery"],
  ["negotiation", "مذاکره", "n", "B1", "کسب‌وکار", "discussion aimed at reaching an agreement", "The contract is still under negotiation.", "قرارداد هنوز در حال مذاکره است.", "enter into negotiation", "negotiate / negotiable"],
  ["outcome", "نتیجه / پیامد", "n", "B1", "کسب‌وکار", "the final result of an action or process", "The outcome of the test exceeded expectations.", "نتیجهٔ آزمون از انتظارات فراتر رفت.", "a positive outcome", "outcome-based"],
  ["productivity", "بهره‌وری", "n", "B2", "کسب‌وکار", "the rate of useful output per effort", "Short breaks can raise productivity.", "استراحت‌های کوتاه می‌توانند بهره‌وری را بالا ببرند.", "boost productivity", "productive / productively"],
  ["proposal", "پیشنهاد / طرح پیشنهادی", "n", "B1", "کسب‌وکار", "a formal plan put forward for consideration", "She submitted a proposal for a new course.", "او طرحی برای یک دورهٔ جدید ارائه داد.", "submit a proposal", "propose / proposer"],
  ["stakeholder", "ذی‌نفع", "n", "C1", "کسب‌وکار", "a person or group affected by a project", "We consulted all the key stakeholders.", "با همهٔ ذی‌نفعان اصلی مشورت کردیم.", "key stakeholders", "stake / stakeholding"],
  ["strategy", "استراتژی", "n", "B1", "کسب‌وکار", "a long-term plan to reach a goal", "Our learning strategy focuses on daily review.", "استراتژی یادگیری ما بر مرور روزانه متمرکز است.", "develop a strategy", "strategic / strategically"],
  ["timeline", "جدول زمانی", "n", "B1", "کسب‌وکار", "a plan of when each stage should happen", "The timeline for the launch is tight.", "جدول زمانی راه‌اندازی فشرده است.", "meet the timeline", "timeframe"],
  ["turnover", "گردش مالی / جابه‌جایی نیرو", "n", "B2", "کسب‌وکار", "total sales, or the rate staff leave and are replaced", "Annual turnover doubled in two years.", "گردش مالی سالانه در دو سال دو برابر شد.", "annual turnover", "turn over"],
  ["workflow", "روند کاری", "n", "B2", "کسب‌وکار", "the sequence of steps in a process", "A clear workflow reduces avoidable mistakes.", "روند کاری روشن، خطاهای قابل پیشگیری را کم می‌کند.", "streamline a workflow", "work in progress"],
  ["accountability", "پاسخگویی", "n", "C1", "کسب‌وکار", "responsibility for outcomes and decisions", "Clear roles create stronger accountability.", "نقش‌های روشن، پاسخگویی را تقویت می‌کند.", "hold someone accountable", "accountable / account"],
  ["compliance", "رعایت مقررات", "n", "C1", "کسب‌وکار", "the act of following rules or laws", "The system ensures compliance with privacy rules.", "این سامانه رعایت قواعد حریم خصوصی را تضمین می‌کند.", "in compliance with", "comply / compliant"],
  ["contingency", "برنامهٔ احتمالاتی", "n", "C1", "کسب‌وکار", "a plan for a possible future problem", "Always keep a contingency plan ready.", "همیشه یک برنامهٔ احتمالاتی آماده نگه دار.", "contingency plan", "contingent"],
  ["delegation", "واگذاری وظیفه", "n", "B2", "کسب‌وکار", "giving part of your work to someone else", "Effective delegation saves time and builds trust.", "واگذاری مؤثر وظیفه زمان را حفظ و اعتماد می‌سازد.", "delegation of tasks", "delegate"],
  ["retention", "حفظ و نگه‌داری", "n", "B2", "کسب‌وکار", "keeping customers, staff, or information", "User retention depends on meaningful practice.", "ماندگاری کاربران به تمرین معنادار بستگی دارد.", "customer retention", "retain"],
  ["scalability", "مقیاس‌پذیری", "n", "C1", "کسب‌وکار", "the ability to grow without breaking", "The design was chosen for its scalability.", "این طراحی به‌خاطر مقیاس‌پذیری انتخاب شد.", "ensure scalability", "scalable / scale"],

  // فناوری
  ["algorithm", "الگوریتم", "n", "B1", "فناوری", "a step-by-step procedure for solving a problem", "The app uses an algorithm to schedule reviews.", "اپلیکیشن از الگوریتمی برای زمان‌بندی مرور استفاده می‌کند.", "design an algorithm", "algorithmic"],
  ["architecture", "معماری (سامانه)", "n", "B2", "فناوری", "the overall design and structure of a system", "Good architecture makes future changes easier.", "معماری خوب، تغییرات آینده را آسان می‌کند.", "system architecture", "architect / architectural"],
  ["authentication", "احراز هویت", "n", "B2", "فناوری", "the process of verifying who a user is", "Two-factor authentication adds extra security.", "احراز هویت دوعاملی امنیت بیشتری می‌افزاید.", "user authentication", "authenticate / authentic"],
  ["bandwidth", "پهنای باند", "n", "B2", "فناوری", "the capacity to transmit data over a network", "Video calls need more bandwidth than text.", "تماس تصویری به پهنای باند بیشتری نسبت به متن نیاز دارد.", "limited bandwidth", "broadband"],
  ["compatibility", "سازگاری", "n", "B2", "فناوری", "the ability to work together with another system", "Check browser compatibility before publishing.", "پیش از انتشار، سازگاری با مرورگر را بررسی کن.", "backward compatibility", "compatible / compatibly"],
  ["configuration", "پیکربندی", "n", "B2", "فناوری", "the way a system or device is set up", "A wrong configuration can stop the service.", "پیکربندی نادرست می‌تواند سرویس را متوقف کند.", "system configuration", "configure"],
  ["database", "پایگاه داده", "n", "B1", "فناوری", "an organized collection of stored data", "All quiz results are saved in a database.", "همهٔ نتایج آزمون‌ها در پایگاه داده ذخیره می‌شوند.", "query a database", "data / dataset"],
  ["encryption", "رمزنگاری", "n", "B2", "فناوری", "converting data into a secure coded form", "Encryption protects passwords in transit.", "رمزنگاری، گذرواژه‌ها را هنگام انتقال محافظت می‌کند.", "end-to-end encryption", "encrypt / encrypted"],
  ["interface", "رابط کاربری / واسط", "n", "B1", "فناوری", "the point where a user interacts with a system", "A clean interface makes learning less tiring.", "رابط کاربری تمیز، یادگیری را کم‌خسته‌تر می‌کند.", "user interface (UI)", "interact / interaction"],
  ["latency", "تأخیر شبکه", "n", "C1", "فناوری", "the delay before data starts to transfer", "Low latency is essential for live audio.", "تأخیر کم برای صدای زنده ضروری است.", "reduce latency", "latent"],
  ["middleware", "لایهٔ میانی", "n", "C1", "فناوری", "software connecting applications and systems", "Middleware handles requests between the app and database.", "لایهٔ میانی درخواست‌ها را میان اپ و پایگاه داده هدایت می‌کند.", "middleware layer", "middle"],
  ["optimization", "بهینه‌سازی", "n", "B2", "فناوری", "making something work as efficiently as possible", "Image optimization speeds up page loading.", "بهینه‌سازی تصاویر، بارگذاری صفحه را تندتر می‌کند.", "performance optimization", "optimize / optimal"],
  ["protocol", "پروتکل", "n", "B2", "فناوری", "a set of rules for communication between systems", "HTTPS is the standard protocol for secure pages.", "HTTPS پروتکل استاندارد صفحات امن است.", "communication protocol", "protocols"],
  ["redundancy", "افزونگی / پشتیبان‌گذاری", "n", "C1", "فناوری", "duplicate components used as a safety backup", "Redundancy prevents a single failure from stopping the site.", "افزونگی از توقف سایت در اثر یک خرابی جلوگیری می‌کند.", "built-in redundancy", "redundant"],
  ["repository", "مخزن کد / داده", "n", "B2", "فناوری", "a central place where files or code are stored", "The source code lives in a public repository.", "کد منبع در یک مخزن عمومی نگهداری می‌شود.", "code repository", "repositories"],
  ["simulation", "شبیه‌سازی", "n", "B2", "فناوری", "a computer model imitating a real process", "The simulation predicts traffic flow.", "این شبیه‌سازی جریان ترافیک را پیش‌بینی می‌کند.", "run a simulation", "simulate / simulated"],
  ["synchronization", "همگام‌سازی", "n", "B2", "فناوری", "making two systems match at the same time", "Synchronization keeps progress across devices.", "همگام‌سازی پیشرفت را میان دستگاه‌ها یکسان نگه می‌دارد.", "data synchronization", "synchronize / sync"],
  ["throughput", "توان عملیاتی", "n", "C1", "فناوری", "the amount of work or data processed in a given time", "The new cache doubled our throughput.", "حافظهٔ نهان جدید توان عملیاتی ما را دو برابر کرد.", "increase throughput", "throughput rate"],
  ["deployment", "استقرار / انتشار", "n", "B2", "فناوری", "the act of releasing software to users", "Deployment happens automatically after tests pass.", "استقرار پس از موفقیت تست‌ها خودکار است.", "continuous deployment", "deploy"],
  ["debugging", "اشکال‌زدایی", "n", "B2", "فناوری", "finding and fixing errors in code", "Debugging took less time than writing the tests.", "اشکال‌زدایی زمان کمتری از نوشتن تست‌ها برد.", "debug a program", "debug / debugger"],
  ["iteration", "تکرار بهبودمحور", "n", "B2", "فناوری", "one repeated cycle of development and review", "Each iteration made the interface clearer.", "هر تکرار، رابط را روشن‌تر کرد.", "next iteration", "iterate / iterative"],
  ["parameter", "پارامتر", "n", "B2", "فناوری", "a value that controls how a system behaves", "Adjust the speech rate parameter for slower audio.", "پارامتر سرعت گفتار را برای صدای آهسته‌تر تنظیم کن.", "set a parameter", "parametric"],
  ["telemetry", "داده‌های سنجش از دور", "n", "C1", "فناوری", "automatic collection of measurements from a system", "Telemetry shows where users stop watching.", "داده‌های سنجش نشان می‌دهد کاربران کجا تماشا را متوقف می‌کنند.", "collect telemetry", "telemetric"],
  ["virtualization", "مجازی‌سازی", "n", "C1", "فناوری", "creating virtual versions of hardware or services", "Virtualization lets one server run many environments.", "مجازی‌سازی به یک سرور اجازه می‌دهد چند محیط را اجرا کند.", "server virtualization", "virtualize / virtual"],
  ["automation", "خودکارسازی", "n", "B1", "فناوری", "doing tasks by machine instead of by hand", "Automation of exports saves an hour each week.", "خودکارسازی خروجی‌گیری هر هفته یک ساعت صرفه‌جویی می‌کند.", "workflow automation", "automate / automated"],
  ["integration", "یکپارچگی", "n", "B2", "فناوری", "combining separate systems so they work together", "The integration connects the quiz and progress pages.", "این یکپارچگی آزمون و صفحهٔ پیشرفت را به هم متصل می‌کند.", "API integration", "integrate / integrated"],
  ["legacy", "قدیمی / میراثی", "adj/n", "C1", "فناوری", "an older system still in use", "The legacy code needed careful refactoring.", "کد قدیمی نیاز به بازسازی دقیق داشت.", "legacy system", "legacy support"],
  ["sandbox", "محیط آزمایش ایزوله", "n", "B2", "فناوری", "a safe isolated environment for testing", "Test the update in a sandbox before release.", "به‌روزرسانی را پیش از انتشار در محیط آزمایش امتحان کن.", "sandbox environment", "sandboxed"],
  ["coherence", "انسجام", "n", "C1", "فناوری", "the quality of forming a consistent whole", "Coherence between design and code prevents bugs.", "انسجام میان طراحی و کد از بروز خطا جلوگیری می‌کند.", "ensure coherence", "coherent / coherently"],

  // علم
  ["experiment", "آزمایش", "n", "A2", "علم", "a scientific test to discover or verify something", "The experiment was repeated three times.", "آزمایش سه بار تکرار شد.", "conduct an experiment", "experimental"],
  ["observation", "مشاهده", "n", "B1", "علم", "the act of carefully watching and recording", "Careful observation revealed a hidden pattern.", "مشاهدهٔ دقیق الگوی پنهانی را آشکار کرد.", "make an observation", "observe / observable"],
  ["correlation", "همبستگی", "n", "B2", "علم", "a relationship between two variables, not necessarily causal", "There is a strong correlation between review and retention.", "میان مرور و ماندگاری، همبستگی قوی وجود دارد.", "a correlation between", "correlate / correlated"],
  ["causation", "علیت / علتیت", "n", "C1", "علم", "the fact that one thing directly causes another", "Correlation alone does not prove causation.", "همبستگی به‌تنهایی علیت را ثابت نمی‌کند.", "establish causation", "cause / causal"],
  ["specimen", "نمونه", "n", "B2", "علم", "a small part taken for scientific study", "The specimen was examined under a microscope.", "نمونه زیر میکروسکوپ بررسی شد.", "collect a specimen", "specimen sample"],
  ["organism", "اندامگان / موجود زنده", "n", "B2", "علم", "a living thing such as a plant, animal, or bacterium", "Even a tiny organism has complex systems.", "حتی یک موجود ریز هم سامانه‌های پیچیده دارد.", "living organism", "organic / organismic"],
  ["synthesis", "سنتز / ترکیب", "n", "C1", "علم", "combining parts or substances to form a whole", "Photosynthesis converts light into chemical energy.", "فتوسنتز نور را به انرژی شیمیایی تبدیل می‌کند.", "chemical synthesis", "synthesize / synthetic"],
  ["isotope", "ایزوتوپ", "n", "C1", "علم", "atoms of the same element with different neutrons", "Carbon-14 is a radioactive isotope used in dating.", "کربن-۱۴ ایزوتوپ پرتوزایی است که در قدمت‌سنجی به کار می‌رود.", "radioactive isotope", "isotopic"],
  ["thermodynamics", "ترمودینامیک", "n", "C1", "علم", "the study of heat, energy, and work", "Thermodynamics explains how engines convert heat.", "ترمودینامیک توضیح می‌دهد موتورها چگونه گرما را تبدیل می‌کنند.", "laws of thermodynamics", "thermodynamic"],
  ["velocity", "سرعت برداری", "n", "B2", "علم", "speed together with direction of motion", "The velocity of the wind changed suddenly.", "سرعت و جهت باد ناگهان تغییر کرد.", "initial velocity", "velocities"],
  ["empirical", "تجربی / مبتنی بر شاهد", "adj", "C1", "علم", "based on observation or experiment rather than theory", "The claim lacks empirical support.", "این ادعا پشتوانهٔ تجربی ندارد.", "empirical evidence", "empirically / empiricism"],
  ["replicate", "تکرار کردن (آزمایش)", "v", "C1", "علم", "to repeat a study to check its results", "Other labs could not replicate the finding.", "آزمایشگاه‌های دیگر نتوانستند یافته را تکرار کنند.", "replicate results", "replication / replicable"],
  ["taxonomy", "رده‌شناسی", "n", "C1", "علم", "the science of classifying living things", "Taxonomy groups organisms by shared traits.", "رده‌شناسی موجودات را بر اساس ویژگی‌های مشترک دسته‌بندی می‌کند.", "biological taxonomy", "taxonomic"],
  ["biodiversity", "تنوع زیستی", "n", "B2", "علم", "the variety of living species in an area", "Forests protect biodiversity.", "جنگل‌ها از تنوع زیستی محافظت می‌کنند.", "preserve biodiversity", "bio / diverse"],
  ["mutation", "جهش ژنتیکی", "n", "B2", "علم", "a change in the DNA sequence", "Some mutations have no visible effect.", "برخی جهش‌ها اثر قابل‌رویی ندارند.", "genetic mutation", "mutate / mutant"],
  ["catalyst", "کاتالیزور", "n", "C1", "علم", "a substance that speeds up a reaction without being used up", "The catalyst lowered the required temperature.", "کاتالیزور دمای مورد نیاز را کاهش داد.", "act as a catalyst", "catalyze / catalytic"],
  ["equilibrium", "تعادل", "n", "C1", "علم", "a balanced state in which opposing forces are equal", "The system returns to equilibrium slowly.", "سامانه به‌آرامی به تعادل بازمی‌گردد.", "reach equilibrium", "equilibrate"],
  ["entropy", "آنتروپی", "n", "C1", "علم", "a measure of disorder in a physical system", "Entropy tends to increase in a closed system.", "آنتروپی در یک سامانهٔ بسته تمایل به افزایش دارد.", "increase in entropy", "entropic"],
  ["diffusion", "انتشار / پخشش", "n", "B2", "علم", "the movement of particles from high to low concentration", "Diffusion carries oxygen into the blood.", "انتشار، اکسیژن را وارد خون می‌کند.", "rate of diffusion", "diffuse / diffusive"],
  ["radiation", "تابش", "n", "B2", "علم", "energy sent out as waves or particles", "Solar radiation warms the atmosphere.", "تابش خورشیدی جو را گرم می‌کند.", "solar radiation", "radiate / radioactive"],
  ["convection", "جابه‌جایی گرما", "n", "C1", "علم", "heat transfer through the movement of fluid", "Convection circulates warm air in the room.", "جابه‌جایی گرما هوای گرم را در اتاق به گردش درمی‌آورد.", "natural convection", "convect"],
  ["gravity", "جاذبه", "n", "A2", "علم", "the force that pulls objects toward each other", "Gravity keeps the planets in orbit.", "جاذبه سیارات را در مدار نگه می‌دارد.", "force of gravity", "gravitational"],
  ["photosynthesis", "فتوسنتز", "n", "B2", "علم", "the process by which plants make food from light", "Photosynthesis releases oxygen into the air.", "فتوسنتز اکسیژن را به هوا آزاد می‌کند.", "rate of photosynthesis", "photo / synthesis"],
  ["adaptation", "سازگاری / تطابق", "n", "B2", "علم", "a trait that helps an organism survive", "Thick fur is an adaptation to cold climate.", "پشم ضخیم سازگاری با آب‌وهوای سرد است.", "evolutionary adaptation", "adapt / adaptable"],
  ["peer review", "هم‌داوری", "n", "C1", "علم", "evaluation of research by other experts", "The paper was published after peer review.", "مقاله پس از هم‌داوری منتشر شد.", "undergo peer review", "peer-reviewed"],
  ["gravitational", "جاذبه‌ای", "adj", "C1", "علم", "relating to the force of gravity", "Gravitational waves were detected in 2015.", "امواج جاذبه‌ای در سال ۲۰۱۵ آشکارسازی شدند.", "gravitational field", "gravity"],

  // اقتصاد
  ["inflation", "تورم", "n", "B1", "اقتصاد", "a general rise in prices over time", "Inflation reduced the value of savings.", "تورم ارزش پس‌اندازها را کاهش داد.", "control inflation", "inflationary / deflation"],
  ["recession", "رکود اقتصادی", "n", "B2", "اقتصاد", "a period of declining economic activity", "The country entered a brief recession.", "کشور وارد رکود کوتاهی شد.", "economic recession", "recessionary"],
  ["fiscal", "مالیِ دولت", "adj", "C1", "اقتصاد", "relating to government revenue and spending", "Fiscal policy includes taxes and public budgets.", "سیاست مالی شامل مالیات‌ها و بودجهٔ عمومی است.", "fiscal policy", "fiscal year"],
  ["monetary", "پولی", "adj", "C1", "اقتصاد", "relating to money and interest rates", "The central bank changed its monetary policy.", "بانک مرکزی سیاست پولی خود را تغییر داد.", "monetary policy", "money / monetize"],
  ["subsidy", "یارانه", "n", "B2", "اقتصاد", "money paid by a government to support an activity", "The government offers a subsidy for public transport.", "دولت برای حمل‌ونقل عمومی یارانه پرداخت می‌کند.", "receive a subsidy", "subsidize / subsidized"],
  ["tariff", "تعرفهٔ گمرکی", "n", "B2", "اقتصاد", "a tax on imported or exported goods", "New tariffs raised the price of imports.", "تعرفه‌های جدید قیمت واردات را بالا برد.", "impose a tariff", "tariff barriers"],
  ["elasticity", "کشش (قیمت)", "n", "C1", "اقتصاد", "how strongly demand responds to a price change", "Demand for basic food has low elasticity.", "تقاضا برای غذای اساسی کشش کمی دارد.", "price elasticity", "elastic / inelastic"],
  ["opportunity cost", "هزینهٔ فرصت", "n", "C1", "اقتصاد", "the value of the next best option you give up", "The opportunity cost of studying is a shift at work.", "هزینهٔ فرصتِ درس خواندن، شیفت کاری است که از دست می‌دهی.", "calculate opportunity cost", "opportunity"],
  ["depreciation", "استهلاک / کاهش ارزش", "n", "C1", "اقتصاد", "a fall in the value of an asset over time", "Depreciation reduces the car's book value.", "استهلاک، ارزش دفتری ماشین را کاهش می‌دهد.", "annual depreciation", "depreciate / depreciable"],
  ["appreciation", "افزایش ارزش", "n", "C1", "اقتصاد", "a rise in the value of an asset or currency", "Currency appreciation made exports dearer.", "افزایش ارزش ارز، صادرات را گران‌تر کرد.", "currency appreciation", "appreciate"],
  ["liquidity", "نقدینگی", "n", "C1", "اقتصاد", "the ease of turning an asset into cash", "Cash has the highest liquidity.", "پول نقد بالاترین نقدینگی را دارد.", "maintain liquidity", "liquid / illiquid"],
  ["volatility", "نوسان‌پذیری", "n", "C1", "اقتصاد", "the degree of rapid and large price changes", "Market volatility worried investors.", "نوسان‌پذیری بازار سرمایه‌گذاران را نگران کرد.", "high volatility", "volatile"],
  ["diversification", "تنوع‌بخشی (سرمایه)", "n", "C1", "اقتصاد", "spreading investments to reduce risk", "Diversification protects against a single market fall.", "تنوع‌بخشی در برابر افت یک بازار محافظت می‌کند.", "portfolio diversification", "diversify / diversified"],
  ["deficit", "کسر بودجه / کسری", "n", "B2", "اقتصاد", "the amount by which spending exceeds income", "The budget deficit grew last year.", "کسری بودجه پارسال بزرگ‌تر شد.", "budget deficit", "deficient"],
  ["surplus", "مازاد", "n", "B2", "اقتصاد", "the amount left over when income exceeds spending", "The trade surplus improved the currency.", "مازاد تجاری ارز را تقویت کرد.", "trade surplus", "surplus value"],
  ["yield", "بازده", "n/v", "B2", "اقتصاد", "the return earned from an investment", "The bond offers a modest annual yield.", "اوراق قرضه بازده سالانهٔ متوسطی دارند.", "annual yield", "yield curve"],
  ["capital", "سرمایه", "n", "B1", "اقتصاد", "money or assets used to produce wealth", "Education is an investment in human capital.", "آموزش سرمایه‌گذاری روی سرمایهٔ انسانی است.", "human capital", "capitalize / capitalization"],
  ["revenue", "درآمد", "n", "B2", "اقتصاد", "money received from sales or services", "Subscriptions provide a steady revenue stream.", "اشتراک‌ها جریان درآمدی پایداری فراهم می‌کنند.", "generate revenue", "revenue stream"],
  ["equity", "حقوق صاحبان سهام / عدالت", "n", "C1", "اقتصاد", "ownership value, or fairness in distribution", "The company issued new equity to raise funds.", "شرکت برای جذب سرمایه سهام جدید منتشر کرد.", "equity financing", "equitable / equitably"],
  ["austerity", "ریاضت اقتصادی", "n", "C1", "اقتصاد", "strict government spending cuts", "Austerity measures reduced public services.", "اقدامات ریاضتی خدمات عمومی را کاهش داد.", "austerity measures", "austere"],
  ["stimulus", "محرک اقتصادی", "n", "C1", "اقتصاد", "a measure intended to boost economic activity", "The stimulus package supported small businesses.", "بستهٔ محرک از کسب‌وکارهای کوچک حمایت کرد.", "economic stimulus", "stimulate / stimulating"],
  ["monopoly", "انحصار", "n", "B2", "اقتصاد", "exclusive control of a market by one supplier", "The law prevents a monopoly on essential services.", "قانون از انحصار خدمات ضروری جلوگیری می‌کند.", "break up a monopoly", "monopolize / monopolistic"],
  ["oligopoly", "انحصار چندگانه", "n", "C1", "اقتصاد", "a market controlled by a few large firms", "The airline market is a classic oligopoly.", "بازار خطوط هوایی نمونهٔ کلاسیک انحصار چندگانه است.", "oligopoly market", "oligopolistic"],
  ["externality", "اثر جانبی", "n", "C1", "اقتصاد", "a cost or benefit affecting an uninvolved third party", "Pollution is a negative externality of factory production.", "آلودگی اثر جانبی منفیِ فعالیت کارخانه است.", "negative externality", "external / externally"],
  ["trade-off", "معاوضه / مصالحه", "n", "B2", "اقتصاد", "giving up one thing to gain another", "There is always a trade-off between speed and accuracy.", "همیشه میان سرعت و دقت معاوضه‌ای هست.", "make a trade-off", "trade off"],
  ["GDP", "تولید ناخالص داخلی", "n", "B2", "اقتصاد", "the total value of goods and services produced in a country", "GDP grew by three percent this year.", "تولید ناخالص داخلی امسال سه درصد رشد کرد.", "GDP growth", "gross domestic product"],
  ["arbitrage", "آربیتراژ", "n", "C1", "اقتصاد", "buying low in one market and selling high in another", "Price differences created an arbitrage opportunity.", "تفاوت قیمت، فرصت آربیتراژ پدید آورد.", "arbitrage opportunity", "arbitrageur"],

  // حقوق
  ["statute", "قانون مصوب", "n", "C1", "حقوق", "a formal written law passed by a legislature", "The statute was amended last spring.", "این قانون بهار گذشته اصلاح شد.", "under the statute", "statutory"],
  ["jurisdiction", "حوزهٔ قضایی / صلاحیت", "n", "C1", "حقوق", "the official authority to make legal decisions", "The case falls outside this court's jurisdiction.", "این پرونده خارج از صلاحیت این دادگاه است.", "legal jurisdiction", "jurisdictional"],
  ["liability", "مسئولیت قانونی / بدهی", "n", "B2", "حقوق", "legal responsibility for something, or a debt", "The company denied liability for the damage.", "شرکت مسئولیت خسارت را رد کرد.", "accept liability", "liable / liabilities"],
  ["plaintiff", "شاکی", "n", "C1", "حقوق", "the person who brings a civil case to court", "The plaintiff presented three witnesses.", "شاکی سه شاهد معرفی کرد.", "the plaintiff argues", "defendant (opposite)"],
  ["defendant", "متهم / خوانده", "n", "C1", "حقوق", "the person accused or sued in court", "The defendant pleaded guilty.", "متهم به جرم خود اقرار کرد.", "the defendant's lawyer", "defend / defense"],
  ["verdict", "حکم / رأی هیئت منصفه", "n", "B2", "حقوق", "the official decision reached by a court or jury", "The jury returned a unanimous verdict.", "هیئت منصفه رأی یکسان صادر کرد.", "reach a verdict", "verify / verdict"],
  ["appeal", "تجدیدنظرخواهی", "n/v", "B2", "حقوق", "a request for a higher court to review a decision", "The lawyer filed an appeal.", "وکیل درخواست تجدیدنظر ثبت کرد.", "file an appeal", "appellate / appealing"],
  ["testimony", "شهادت", "n", "B2", "حقوق", "a formal statement given in court", "Her testimony lasted twenty minutes.", "شهادت او بیست دقیقه طول کشید.", "give testimony", "testify / witness"],
  ["breach", "نقض (قرارداد)", "n/v", "C1", "حقوق", "the act of breaking a law, rule, or agreement", "Late delivery was a breach of contract.", "تحویل دیرهنگام نقض قرارداد بود.", "breach of contract", "breached"],
  ["negligence", "سهل‌انگاری", "n", "C1", "حقوق", "failure to take reasonable care", "The injury resulted from negligence.", "آسیب ناشی از سهل‌انگاری بود.", "gross negligence", "negligent / negligently"],
  ["arbitration", "داوری", "n", "C1", "حقوق", "resolving a dispute through a neutral third party", "The contract requires arbitration before litigation.", "قرارداد پیش از دادرسی، داوری را الزامی می‌داند.", "binding arbitration", "arbitrate / arbitrator"],
  ["litigation", "دادرسی", "n", "C1", "حقوق", "the process of taking a case to court", "Litigation can be slow and expensive.", "دادرسی می‌تواند کند و پرهزینه باشد.", "avoid litigation", "litigate / litigant"],
  ["precedent", "سابقهٔ قضایی", "n", "C1", "حقوق", "an earlier court decision used as a guide", "The ruling set an important precedent.", "این حکم سابقهٔ قضایی مهمی ایجاد کرد.", "set a precedent", "preceding"],
  ["clause", "بند (قرارداد)", "n", "B2", "حقوق", "a distinct section of a legal document", "Read the cancellation clause carefully.", "بند فسخ قرارداد را با دقت بخوان.", "add a clause", "clauses"],
  ["indemnity", "تضمین جبران خسارت", "n", "C1", "حقوق", "a promise to compensate for loss or damage", "The agreement includes an indemnity clause.", "توافق‌نامه شامل بند جبران خسارت است.", "indemnity clause", "indemnify"],
  ["ratification", "تصویب / تأیید رسمی", "n", "C1", "حقوق", "formal approval that makes an agreement valid", "The treaty awaits ratification by parliament.", "معاهده در انتظار تصویب پارلمان است.", "ratification of a treaty", "ratify"],
  ["amendment", "اصلاحیه", "n", "B2", "حقوق", "an official change to a law or document", "The amendment protects personal data.", "این اصلاحیه از داده‌های شخصی محافظت می‌کند.", "pass an amendment", "amend / amended"],
  ["mandate", "دستورالعمل / تفویض اختیار", "n/v", "C1", "حقوق", "an official order or authorization", "The regulator has a mandate to protect consumers.", "ناظر اختیار رسمی حفاظت از مصرف‌کنندگان را دارد.", "statutory mandate", "mandatory"],
  ["enforceable", "قابل اجرا (قانونی)", "adj", "C1", "حقوق", "able to be legally enforced", "An oral promise may not be enforceable.", "یک وعدهٔ شفاهی ممکن است قابل اجرا نباشد.", "legally enforceable", "enforce / enforcement"],
  ["alleged", "ادعاشده / منسوب", "adj", "C1", "حقوق", "claimed but not yet proven", "The alleged error is under investigation.", "خطای ادعاشده در حال بررسی است.", "alleged misconduct", "allege / allegation"],
  ["prosecution", "تعقیب قضایی", "n", "C1", "حقوق", "the act of bringing a criminal charge in court", "The prosecution called four witnesses.", "دادستانی چهار شاهد فراخواند.", "criminal prosecution", "prosecute / prosecutor"],
  ["settlement", "توافق / تسویه", "n", "B2", "حقوق", "an agreement resolving a dispute without a full trial", "Both sides reached an out-of-court settlement.", "دو طرف به توافقی خارج از دادگاه رسیدند.", "reach a settlement", "settle"],
  ["confidentiality", "محرمانگی", "n", "B2", "حقوق", "the duty to keep information private", "Doctors are bound by confidentiality.", "پزشکان به محرمانگی متعهدند.", "maintain confidentiality", "confidential / confidentially"],
  ["due process", "روند قانونی عادلانه", "n", "C1", "حقوق", "fair legal procedures before depriving someone of rights", "Everyone is entitled to due process.", "همه حق برخورداری از روند قانونی عادلانه را دارند.", "guarantee due process", "procedural fairness"],
  ["covenant", "عهد / تعهد قراردادی", "n", "C1", "حقوق", "a formal promise or agreement", "The lease contains a restrictive covenant.", "اجاره‌نامه شامل یک تعهد محدودکننده است.", "enter into a covenant", "covenantal"],

  // پزشکی
  ["symptom", "نشانه / علامت", "n", "A2", "پزشکی", "a sign or feeling showing an illness", "A persistent cough is a common symptom.", "سرفهٔ مداوم یک نشانهٔ رایج است.", "show symptoms", "symptomatic"],
  ["diagnosis", "تشخیص پزشکی", "n", "B1", "پزشکی", "the identification of a disease from its signs", "The doctor confirmed the diagnosis with a test.", "پزشک تشخیص را با آزمایش تأیید کرد.", "make a diagnosis", "diagnose / diagnostic"],
  ["prognosis", "پیش‌آگهی", "n", "C1", "پزشکی", "a prediction about how an illness will develop", "The prognosis is excellent with early treatment.", "با درمان زودهنگام، پیش‌آگهی عالی است.", "a favourable prognosis", "prognostic"],
  ["therapy", "درمان / روان‌درمانی", "n", "B1", "پزشکی", "treatment intended to relieve a condition", "Speech therapy helped him pronounce clearly.", "گفتاردرمانی به او کمک کرد واضح تلفظ کند.", "undergo therapy", "therapist / therapeutic"],
  ["prescription", "نسخه", "n", "B1", "پزشکی", "a written order for medicine", "Follow the prescription exactly.", "دستورالعمل نسخه را دقیقاً دنبال کن.", "write a prescription", "prescribe / prescribed"],
  ["dosage", "میزان مصرف دارو", "n", "B2", "پزشکی", "the amount of medicine taken at one time", "Never increase the dosage without advice.", "بدون مشورت، دُز دارو را زیاد نکن.", "recommended dosage", "dose / dose"],
  ["adverse", "نامطلوب / زیان‌بار", "adj", "B2", "پزشکی", "harmful or unfavourable", "The drug had few adverse effects.", "این دارو عوارض نامطلوب کمی داشت.", "adverse effects", "adversely / adversity"],
  ["chronic", "مزمن", "adj", "B2", "پزشکی", "continuing for a long time", "Regular exercise helps manage chronic pain.", "ورزش منظم به کنترل درد مزمن کمک می‌کند.", "chronic condition", "chronically"],
  ["acute", "حاد / شدید و کوتاه", "adj", "B2", "پزشکی", "severe and sudden, lasting a short time", "She was treated for an acute infection.", "او برای عفونت حاد تحت درمان قرار گرفت.", "acute pain", "acutely / acuteness"],
  ["contagious", "واگیر", "adj", "B1", "پزشکی", "able to spread from one person to another", "Wash your hands when you have a contagious illness.", "وقتی بیماری واگیر داری، دست‌هایت را بشوی.", "contagious disease", "contagion / infect"],
  ["immunity", "ایمنی", "n", "B2", "پزشکی", "the body's ability to resist a disease", "Vaccines build long-term immunity.", "واکسن‌ها ایمنی بلندمدت می‌سازند.", "build immunity", "immune / immunize"],
  ["vaccine", "واکسن", "n", "A2", "پزشکی", "a substance given to prevent a disease", "The vaccine was approved for children.", "واکسن برای کودکان تأیید شد.", "receive a vaccine", "vaccinate / vaccination"],
  ["biopsy", "بیوپسی / نمونه‌برداری", "n", "C1", "پزشکی", "removing a small tissue sample for examination", "The biopsy results came back negative.", "نتیجهٔ نمونه‌برداری منفی بود.", "perform a biopsy", "biopsy specimen"],
  ["surgery", "جراحی", "n", "A2", "پزشکی", "medical treatment involving cutting into the body", "The surgery went according to plan.", "جراحی مطابق برنامه پیش رفت.", "undergo surgery", "surgical / surgeon"],
  ["rehabilitation", "بازپروری", "n", "B2", "پزشکی", "treatment to restore function after illness or injury", "Rehabilitation took six months.", "بازپروری شش ماه طول کشید.", "physical rehabilitation", "rehabilitate"],
  ["allergy", "آلرژی / حساسیت", "n", "B1", "پزشکی", "an abnormal reaction to a substance", "He has an allergy to peanuts.", "او به بادام‌زمینی آلرژی دارد.", "have an allergy", "allergic / allergen"],
  ["antibiotic", "آنتی‌بیوتیک", "n", "B1", "پزشکی", "a medicine used to treat bacterial infections", "Antibiotics do not treat viral colds.", "آنتی‌بیوتیک‌ها سرماخوردگی ویروسی را درمان نمی‌کنند.", "take antibiotics", "antibacterial"],
  ["prevention", "پیشگیری", "n", "B1", "پزشکی", "actions taken to stop a disease from occurring", "Prevention is cheaper than treatment.", "پیشگیری ارزان‌تر از درمان است.", "disease prevention", "prevent / preventive"],
  ["mortality", "مرگ‌ومیر", "n", "C1", "پزشکی", "the rate of death in a population", "Mortality rates fell after clean water was introduced.", "با فراهم شدن آب پاک، نرخ مرگ‌ومیر کاهش یافت.", "mortality rate", "mortal / immortal"],
  ["incidence", "بروز (بیماری)", "n", "C1", "پزشکی", "the number of new cases in a given period", "The incidence of the disease has dropped.", "میزان بروز بیماری کاهش یافته است.", "incidence of", "incident / incidence"],
  ["prevalence", "شیوع", "n", "C1", "پزشکی", "the total proportion of cases in a population", "The prevalence of allergies is rising.", "شیوع آلرژی‌ها در حال افزایش است.", "prevalence of", "prevalent"],
  ["outpatient", "بیمار سرپایی", "n/adj", "B2", "پزشکی", "a patient treated without staying overnight", "The clinic handles outpatient care.", "این درمانگاه خدمات سرپایی ارائه می‌دهد.", "outpatient clinic", "inpatient (opposite)"],
  ["anesthesia", "بیهوشی / بی‌حسی", "n", "B2", "پزشکی", "a substance that prevents pain during a procedure", "Local anesthesia was used for the small operation.", "برای عمل کوچک از بی‌حسی موضعی استفاده شد.", "under anesthesia", "anesthetize / anesthetic"],
  ["inflammation", "التهاب", "n", "B2", "پزشکی", "the body's protective response to injury or infection", "Ice can reduce swelling and inflammation.", "یخ می‌تواند تورم و التهاب را کاهش دهد.", "reduce inflammation", "inflame / inflammatory"],
  ["dehydration", "کم‌آبی بدن", "n", "B2", "پزشکی", "a lack of enough water in the body", "Drink water to avoid dehydration in summer.", "در تابستان آب بنوش تا دچار کم‌آبی نشوی.", "severe dehydration", "dehydrate / hydrated"],
  ["incubation", "دورهٔ کمون", "n", "C1", "پزشکی", "the time between infection and symptoms", "The incubation period is about five days.", "دورهٔ کمون حدود پنج روز است.", "incubation period", "incubate"],
  ["recovery", "بهبودی", "n", "B1", "پزشکی", "the process of getting better after illness", "Full recovery takes rest and patience.", "بهبودی کامل به استراحت و صبر نیاز دارد.", "make a recovery", "recover / recovered"],
  ["specialist", "متخصص", "n", "B1", "پزشکی", "a doctor trained in a particular field", "A heart specialist examined the results.", "یک متخصص قلب نتایج را بررسی کرد.", "see a specialist", "specialize / specialty"],

  // رسانه
  ["headline", "تیتر", "n", "B1", "رسانه", "the large title of a news article", "The headline caught everyone's attention.", "تیتر، توجه همه را جلب کرد.", "make headlines", "headlining"],
  ["broadcast", "پخش / پخش زنده", "n/v", "B1", "رسانه", "programmes sent out on radio or television", "The speech was broadcast live.", "سخنرانی به‌صورت زنده پخش شد.", "live broadcast", "broadcaster / broadcasting"],
  ["editorial", "سرمقاله / تحریریه", "n/adj", "B2", "رسانه", "an article giving a publication's opinion", "The editorial argued for better education funding.", "سرمقاله خواستار بودجهٔ بهتر برای آموزش شد.", "write an editorial", "editor / edit"],
  ["coverage", "پوشش خبری", "n", "B2", "رسانه", "the way an event is reported in the media", "The event received worldwide coverage.", "این رویداد پوشش خبری جهانی یافت.", "media coverage", "cover / uncover"],
  ["credibility", "اعتبار / باورپذیری", "n", "C1", "رسانه", "the quality of being trusted and believed", "Check a source's credibility before sharing it.", "پیش از اشتراک‌گذاری، اعتبار منبع را بسنج.", "establish credibility", "credible / credibly"],
  ["bias", "سوگیری / جانبداری", "n", "B2", "رسانه", "an unfair preference for one side", "The report was criticised for political bias.", "این گزارش به سوگیری سیاسی متهم شد.", "show bias", "biased / unbiased"],
  ["circulation", "تیراژ / شمارگان", "n", "C1", "رسانه", "the number of copies of a publication distributed", "The magazine has a circulation of fifty thousand.", "تیراژ این مجله پنجاه هزار نسخه است.", "wide circulation", "circulate / circulation"],
  ["audience", "مخاطبان", "n", "A2", "رسانه", "the people who watch, listen to, or read something", "The podcast reached a global audience.", "این پادکست به مخاطبانی جهانی رسید.", "target audience", "audio / audience"],
  ["segment", "بخش / گروه مخاطب", "n", "B2", "رسانه", "a distinct part of an audience or programme", "The show targets a young adult segment.", "این برنامه گروه جوانان بزرگسال را هدف می‌گیرد.", "audience segment", "segmentation"],
  ["narrative", "روایت", "n", "B2", "رسانه", "a structured account of events or a story", "The documentary has a compelling narrative.", "این مستند روایتی جذاب دارد.", "craft a narrative", "narrate / narrator"],
  ["commentary", "تفسیر / گزارش تحلیلی", "n", "B2", "رسانه", "explanation or opinion about an event", "The live commentary clarified the rules.", "تفسیر زنده قوانین را روشن کرد.", "provide commentary", "comment / commentator"],
  ["interview", "مصاحبه", "n/v", "A2", "رسانه", "a conversation where one person questions another", "The interview lasted thirty minutes.", "مصاحبه سی دقیقه طول کشید.", "give an interview", "interviewer / interviewee"],
  ["publication", "انتشار / نشریه", "n", "B1", "رسانه", "a published book, article, or magazine", "The publication appeared in three languages.", "این نشریه به سه زبان منتشر شد.", "publish a report", "publish / publisher"],
  ["journalism", "روزنامه‌نگاری", "n", "B2", "رسانه", "the activity of gathering and reporting news", "Good journalism relies on verified facts.", "روزنامه‌نگاری خوب بر حقایق تأییدشده تکیه دارد.", "investigative journalism", "journalist / journal"],
  ["footage", "فیلم ضبط‌شده", "n", "B2", "رسانه", "recorded video material", "The archive contains rare historical footage.", "این آرشیو فیلم‌های تاریخی نادری دارد.", "video footage", "foot / footage"],
  ["viral", "ویروسی / فراگیر در شبکه", "adj", "B1", "رسانه", "spreading very quickly online", "The short clip went viral overnight.", "آن کلیپ کوتاه یک‌شبه ویروسی شد.", "go viral", "virus / viral video"],
  ["censorship", "سانسور", "n", "C1", "رسانه", "official suppression of speech or information", "Censorship limits access to independent news.", "سانسور دسترسی به اخبار مستقل را محدود می‌کند.", "impose censorship", "censor / censored"],
  ["sponsor", "حامی مالی", "n/v", "B1", "رسانه", "a person or company funding an event or programme", "A local business agreed to sponsor the contest.", "یک کسب‌وکار محلی حامی مسابقه شد.", "sponsor an event", "sponsorship"],
  ["transcript", "متن پیاده‌شده", "n", "B2", "رسانه", "a written copy of spoken dialogue", "Read the transcript while listening to the audio.", "هنگام شنیدن صدا، متن پیاده‌شده را بخوان.", "read the transcript", "transcribe / transcription"],
  ["archive", "آرشیو", "n/v", "B2", "رسانه", "a collection of historical documents or media", "Old episodes are kept in an online archive.", "قسمت‌های قدیمی در آرشیو آنلاین نگهداری می‌شوند.", "digital archive", "archival / archivist"],
  ["fact-check", "راستی‌آزمایی", "v/n", "B2", "رسانه", "to verify the accuracy of a claim", "Fact-check the statistics before quoting them.", "پیش از نقل آمار، آن را راستی‌آزمایی کن.", "fact-check a claim", "fact-checker"],
  ["satire", "طنز انتقادی", "n", "C1", "رسانه", "humour used to criticise power or society", "The show uses satire to discuss politics.", "این برنامه از طنز انتقادی برای بحث سیاست استفاده می‌کند.", "political satire", "satirical / satirize"],
  ["propaganda", "تبلیغات ایدئولوژیک", "n", "C1", "رسانه", "biased communication used to promote a cause", "Recognising propaganda is a key media skill.", "شناخت تبلیغات ایدئولوژیک مهارتی کلیدی در سواد رسانه‌ای است.", "spread propaganda", "propagandist"],
  ["exposure", "قرارگرفتن در معرض", "n", "B2", "رسانه", "the state of being seen, heard, or exposed to something", "Regular exposure to English speeds up comprehension.", "قرارگرفتن منظم در معرض انگلیسی، درک را تندتر می‌کند.", "media exposure", "expose / exposed"],
  ["source", "منبع", "n", "A2", "رسانه", "the place where information comes from", "Always name your source in an academic essay.", "در انشای آکادمیک همیشه منبع را ذکر کن.", "cite a source", "sourcing"],
  ["rating", "رتبه‌بندی / امتیاز", "n", "B1", "رسانه", "a score or classification assigned to content", "The programme has a high audience rating.", "این برنامه امتیاز بالایی نزد مخاطبان دارد.", "audience rating", "rate / rated"],
  ["platform", "پلتفرم / بستر", "n", "B1", "رسانه", "a digital service where content is published", "Each platform has its own tone and audience.", "هر پلتفرم لحن و مخاطب خودش را دارد.", "social platform", "platform governance"],
  ["archive (verb)", "آرشیو کردن", "v", "B2", "رسانه", "to store items for future reference", "Archive your best writing each month.", "هر ماه بهترین نوشته‌هایت را آرشیو کن.", "archive files", "archived"],
];

export const ACADEMIC_WORDS: AcademicWord[] = ROWS.map((r, i) => ({
  id: `aw${String(i + 1).padStart(3, "0")}`,
  en: r[0], fa: r[1], pos: r[2], level: r[3], field: r[4],
  defEn: r[5], exampleEn: r[6], exampleFa: r[7], collocation: r[8], family: r[9],
}));

const shuffle = <T,>(arr: T[]): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

/** آزمون واژگان آکادمیک و حرفه‌ای (معنی یا هم‌نشینی). */
export function academicQuiz(n = 5, field?: AcademicField): TutorQuizQ[] {
  const pool = ACADEMIC_WORDS.filter((w) => !field || w.field === field);
  return shuffle(pool).slice(0, n).map((w) => {
    const wrong = shuffle(Array.from(new Set(ACADEMIC_WORDS.filter((x) => x.en !== w.en && x.fa !== w.fa).map((x) => x.fa)))).slice(0, 3);
    const options = shuffle(Array.from(new Set([w.fa, ...wrong])));
    return {
      qEn: `What does "${w.en}" mean?`,
      qFa: `«${w.en}» در زمینهٔ ${w.field} به چه معناست؟`,
      options,
      answer: options.indexOf(w.fa),
      explainFa: `${w.en} (${w.pos} • ${w.level} • ${w.field}) = ${w.fa}\n📖 ${w.defEn}\n🔗 ${w.collocation}\n✍️ ${w.exampleEn}`,
      bookFa: "واژگان آکادمیک 🎓", unitFa: w.field, level: 0, pos: 0,
    };
  });
}
