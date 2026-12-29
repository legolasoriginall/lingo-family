/**
 * گفت‌وگوی روزمره (small talk): ۱۶۰ پرسش و پاسخ مدل، ۱۶ موقعیت × ۱۰ مکالمه.
 * پاسخ‌ها کوتاه، طبیعی و درست‌اند تا «جواب آماده در ذهن» ساخته شود.
 */
import { SMALL_TALK_MORE } from "./small-talk-more";
export type SmallTalkCat =
  | "معرفی" | "خانواده" | "مدرسه" | "کار" | "سرگرمی" | "آخر هفته"
  | "آب‌وهوا" | "غذا" | "سفر" | "احساس" | "نظر" | "برنامه"
  | "تلفن" | "خرید" | "سلامتی" | "فناوری";

export type SmallTalkLevel = "A1" | "A2" | "B1" | "B2";

export type SmallTalkItem = {
  id: string;
  cat: SmallTalkCat;
  level: SmallTalkLevel;
  qEn: string;
  qFa: string;
  aEn: string;
  aFa: string;
  tip?: string;
};

export const SMALL_TALK_CATS: SmallTalkCat[] = [
  "معرفی", "خانواده", "مدرسه", "کار", "سرگرمی", "آخر هفته",
  "آب‌وهوا", "غذا", "سفر", "احساس", "نظر", "برنامه",
  "تلفن", "خرید", "سلامتی", "فناوری",
];

export const SMALL_TALK_CAT_ICONS: Record<SmallTalkCat, string> = {
  "معرفی": "👋", "خانواده": "👨‍👩‍👧", "مدرسه": "🏫", "کار": "💼", "سرگرمی": "🎨",
  "آخر هفته": "🗓️", "آب‌وهوا": "🌤️", "غذا": "🍲", "سفر": "✈️", "احساس": "💗",
  "نظر": "💬", "برنامه": "📋", "تلفن": "📞", "خرید": "🛍️", "سلامتی": "🩺", "فناوری": "💻",
};

const S = (
  id: string, cat: SmallTalkCat, level: SmallTalkLevel,
  qEn: string, qFa: string, aEn: string, aFa: string, tip?: string,
): SmallTalkItem => ({ id, cat, level, qEn, qFa, aEn, aFa, tip });

const SMALL_TALK_BASE: SmallTalkItem[] = [
  S("st-intro-1", "معرفی", "A1", "Hi! I'm Sara. What's your name?", "سلام! من سارا هستم. اسم تو چیه؟", "I'm Ali. Nice to meet you!", "من علی هستم. از آشنایی خوشوقتم!", "پاسخ کوتاه بده و سؤال را برگردان: Nice to meet you! And you?"),
  S("st-intro-2", "معرفی", "A1", "Where are you from?", "اهل کجایی؟", "I'm from Iran. I live in Tehran.", "من اهل ایرانم. در تهران زندگی می‌کنم.", "از I'm from + کشور و I live in + شهر استفاده کن."),
  S("st-intro-3", "معرفی", "A1", "How old are you?", "چند سالت است؟", "I'm nine years old.", "من نه سال دارم.", "هرگز نگو I have nine years؛ سن در انگلیسی با be گفته می‌شود."),
  S("st-intro-4", "معرفی", "A2", "What do you do?", "شغلت چیست؟", "I'm a student. I study English every day.", "من دانش‌آموزم. هر روز انگلیسی می‌خوانم.", "این سؤال یعنی «شغلت چیست؟» نه «الان چه کار می‌کنی»."),
  S("st-intro-5", "معرفی", "A1", "Do you speak English?", "انگلیسی صحبت می‌کنی؟", "A little. I'm learning every day.", "کمی. هر روز یاد می‌گیرم.", "A little صادقانه‌تر و مؤدبانه‌تر از No است."),
  S("st-intro-6", "معرفی", "A1", "How do you spell your name?", "اسمت را چطور هجی می‌کنی؟", "S-A-R-A.", "س-ا-ر-ا.", "حروف را جدا و شمرده بگو؛ در تلفن ضروری است."),
  S("st-intro-7", "معرفی", "A2", "What's your favourite subject?", "درس مورد علاقه‌ات چیست؟", "English! I love learning new words.", "انگلیسی! عاشق یاد گرفتن واژه‌های تازه‌ام.", "بعد از پاسخ یک دلیل کوتاه اضافه کن تا مکالمه ادامه یابد."),
  S("st-intro-8", "معرفی", "A1", "How are you?", "حالت چطور است؟", "I'm fine, thanks. And you?", "خوبم، ممنون. تو چطوری؟", "پاسخ کوتاه + And you? = مکالمهٔ دوطرفه."),
  S("st-intro-9", "معرفی", "A2", "Where do you live?", "کجا زندگی می‌کنی؟", "I live in a small city near the mountains.", "در شهر کوچکی نزدیک کوه‌ها زندگی می‌کنم.", "near the mountains جزئیات می‌دهد و مکالمه را زنده می‌کند."),
  S("st-intro-10", "معرفی", "B1", "How long have you been learning English?", "چه مدت است انگلیسی یاد می‌گیری؟", "For about two years. I started when I was seven.", "حدود دو سال. از هفت‌سالگی شروع کردم.", "برای مدت ادامه‌دار: have been + ing."),
  S("st-fam-1", "خانواده", "A1", "Do you have any brothers or sisters?", "برادر یا خواهر داری؟", "Yes, I have one brother and two sisters.", "بله، یک برادر و دو خواهر دارم.", "جمع را دقیق بگو: one brother, two sisters."),
  S("st-fam-2", "خانواده", "A1", "What does your father do?", "پدرت چه کار می‌کند؟", "He's a teacher. He works at a school.", "او معلم است. در یک مدرسه کار می‌کند.", "برای شخص سوم: does + he/she + فعل s-دار."),
  S("st-fam-3", "خانواده", "B1", "Who are you closest to in your family?", "در خانواده به چه کسی نزدیک‌تری؟", "My mum. We talk about everything.", "مادرم. دربارهٔ همه چیز حرف می‌زنیم.", "closest to = نزدیک‌ترین به."),
  S("st-fam-4", "خانواده", "A2", "How many people are there in your family?", "خانواده‌ات چند نفر است؟", "There are five of us: my parents, my two sisters and me.", "ما پنج نفریم: پدر و مادرم، دو خواهرم و من.", "There are + تعداد + of us ساختار طبیعی این پاسخ است."),
  S("st-fam-5", "خانواده", "A2", "Do you look like your mother?", "شبیه مادرت هستی؟", "Yes, people say I have her eyes.", "بله، مردم می‌گویند چشمانش را دارم.", "look like = شبیه بودن (ظاهر)."),
  S("st-fam-6", "خانواده", "A2", "What do you like doing with your family?", "با خانواده‌ات چه کاری دوست داری بکنی؟", "We cook together on Fridays.", "جمعه‌ها با هم غذا می‌پزیم.", "بعد از like، فعل ing-دار می‌آید."),
  S("st-fam-7", "خانواده", "A1", "Do you have any pets?", "حیوان خانگی داری؟", "Yes, a small cat called Mishi.", "بله، یک گربهٔ کوچک به نام میشی.", "called = به نام."),
  S("st-fam-8", "خانواده", "A2", "Is your family big or small?", "خانواده‌ات بزرگ است یا کوچک؟", "Quite small — just my parents and me.", "نسبتاً کوچک — فقط پدر و مادرم و من.", "Quite = نسبتاً؛ قید خوبی برای دقت بیشتر."),
  S("st-fam-9", "خانواده", "A2", "Who does the cooking at home?", "در خانه چه کسی آشپزی می‌کند؟", "My dad does. He makes great soup.", "پدرم. سوپ عالی می‌پزد.", "برای تأکید، فعل را تکرار کن: My dad does."),
  S("st-fam-10", "خانواده", "B1", "Do your grandparents live with you?", "پدربزرگ و مادربزرگت با شما زندگی می‌کنند؟", "No, they live in another city. We call them every week.", "نه، در شهر دیگری زندگی می‌کنند. هر هفته تماس می‌گیریم.", "پاسخ منفی + اطلاعات بیشتر، مکالمه را قطع نمی‌کند."),
  S("st-sch-1", "مدرسه", "A1", "What's your favourite class?", "کلاس مورد علاقه‌ات چیست؟", "Science. We do experiments every week.", "علوم. هر هفته آزمایش انجام می‌دهیم."),
  S("st-sch-2", "مدرسه", "A1", "Who's your English teacher?", "معلم انگلیسی‌ات کیست؟", "Mr Ahmadi. He tells funny stories.", "آقای احمدی. داستان‌های خنده‌دار تعریف می‌کند.", "Mr برای مرد، Ms برای زن — امن‌ترین انتخاب."),
  S("st-sch-3", "مدرسه", "A1", "What time does school start?", "مدرسه چه ساعتی شروع می‌شود؟", "At eight o'clock.", "ساعت هشت.", "برای ساعت از at استفاده کن: at eight, at half past seven."),
  S("st-sch-4", "مدرسه", "A1", "Do you like homework?", "تکلیف را دوست داری؟", "Not really, but I do it before dinner.", "نه واقعاً، ولی قبل از شام انجامش می‌دهم.", "Not really = نه واقعاً (مؤدبانه‌تر از No)."),
  S("st-sch-5", "مدرسه", "A2", "What did you learn today?", "امروز چه یاد گرفتی؟", "We learned about the water cycle.", "دربارهٔ چرخهٔ آب یاد گرفتیم.", "برای اتفاق تمام‌شدهٔ امروز، گذشتهٔ ساده."),
  S("st-sch-6", "مدرسه", "A2", "Is English hard for you?", "انگلیسی برایت سخت است؟", "Speaking is hard, but reading is easy.", "صحبت کردن سخت است، ولی خواندن آسان است.", "با but تعادل بساز تا پاسخ منفی به نظر نرسد."),
  S("st-sch-7", "مدرسه", "A1", "How do you go to school?", "چطور به مدرسه می‌روی؟", "I walk with my sister.", "با خواهرم پیاده می‌روم.", "by bus / by car / on foot — پیاده = on foot."),
  S("st-sch-8", "مدرسه", "A1", "What's in your school bag?", "در کیف مدرسه‌ات چیست؟", "Books, a notebook and a blue pencil case.", "کتاب‌ها، یک دفتر و جامدادی آبی."),
  S("st-sch-9", "مدرسه", "A2", "Do you have a lot of friends at school?", "در مدرسه دوستان زیادی داری؟", "Yes, my best friend is in my class.", "بله، بهترین دوستم در کلاس من است."),
  S("st-sch-10", "مدرسه", "B1", "What do you want to study when you're older?", "بزرگ‌تر که شدی چه می‌خواهی بخوانی؟", "I'd like to study medicine.", "دوست دارم پزشکی بخوانم.", "I'd like to = دوست دارم (مؤدبانه‌تر از I want to)."),
  S("st-work-1", "کار", "A2", "What do you do for work?", "شغلت چیست؟", "I work in a small office. I answer emails.", "در یک دفتر کوچک کار می‌کنم. به ایمیل‌ها پاسخ می‌دهم.", "شغل + یک وظیفهٔ روزمره = پاسخ کامل."),
  S("st-work-2", "کار", "B1", "How long have you worked there?", "چه مدت آنجا کار کرده‌ای؟", "For three years now.", "سه سال تا حالا.", "for + مدت، since + نقطهٔ شروع."),
  S("st-work-3", "کار", "A2", "Do you like your job?", "شغلت را دوست داری؟", "Yes, I enjoy meeting new people.", "بله، از دیدن آدم‌های تازه لذت می‌برم.", "enjoy + ing (نه enjoy to meet)."),
  S("st-work-4", "کار", "A2", "What time do you start work?", "چه ساعتی کار را شروع می‌کنی؟", "At nine, and I finish at five.", "ساعت نه، و ساعت پنج تمام می‌کنم."),
  S("st-work-5", "کار", "B1", "Is your job difficult?", "شغلت سخت است؟", "Sometimes, but my team helps me.", "بعضی وقت‌ها، ولی تیمم کمکم می‌کند."),
  S("st-work-6", "کار", "B1", "Do you work from home?", "خانه‌کار می‌کنی؟", "Twice a week. The rest of the time I'm in the office.", "هفته‌ای دو بار. بقیهٔ وقت در دفترم.", "twice a week = هفته‌ای دو بار."),
  S("st-work-7", "کار", "B1", "What's the best part of your job?", "بهترین بخش شغلت چیست؟", "Solving problems for customers.", "حل کردن مشکل مشتری‌ها.", "برای پاسخ به What می‌توانی با فعل ing شروع کنی."),
  S("st-work-8", "کار", "B1", "Do you have to travel for work?", "برای کار باید سفر کنی؟", "A few times a year.", "سالی چند بار.", "have to = مجبور بودن."),
  S("st-work-9", "کار", "A2", "How do you get to work?", "چطور به سر کار می‌روی؟", "I take the bus. It's twenty minutes.", "اتوبوس می‌گیرم. بیست دقیقه است."),
  S("st-work-10", "کار", "B2", "Would you like to change jobs?", "دوست داری شغلت را عوض کنی؟", "Maybe one day. For now I'm learning new skills.", "شاید یک روز. فعلاً مهارت‌های تازه یاد می‌گیرم.", "Maybe one day پاسخ نرم و بی‌خطر است."),
  S("st-hob-1", "سرگرمی", "A1", "What do you do in your free time?", "وقت آزاد چه می‌کنی؟", "I play football and read comics.", "فوتبال بازی می‌کنم و کمیک می‌خوانم."),
  S("st-hob-2", "سرگرمی", "A2", "Do you play any instruments?", "سازی می‌نوازی؟", "A little guitar. I'm still learning.", "کمی گیتار. هنوز در حال یادگیری‌ام.", "A little برای سطح مهارت."),
  S("st-hob-3", "سرگرمی", "A2", "What kind of music do you like?", "چه نوع موسیقی دوست داری؟", "Pop and a bit of rock.", "پاپ و کمی راک."),
  S("st-hob-4", "سرگرمی", "A1", "Do you like drawing?", "نقاشی کشیدن را دوست داری؟", "Yes, I draw animals.", "بله، حیوان می‌کشم."),
  S("st-hob-5", "سرگرمی", "A2", "What's your favourite game?", "بازی مورد علاقه‌ات چیست؟", "Chess. My dad taught me.", "شطرنج. پدرم یادم داد.", "teach somebody something — بدون to."),
  S("st-hob-6", "سرگرمی", "A2", "Do you watch YouTube?", "یوتیوب تماشا می‌کنی؟", "Yes, mostly science videos in English.", "بله، بیشتر ویدیوهای علمی به انگلیسی.", "mostly = بیشتر اوقات/عمدتاً."),
  S("st-hob-7", "سرگرمی", "A2", "Are you good at sports?", "در ورزش خوب هستی؟", "I'm OK at swimming, terrible at basketball.", "در شنا متوسطم، در بسکتبال افتضاح.", "good at + ing."),
  S("st-hob-8", "سرگرمی", "A2", "Do you prefer books or films?", "کتاب را ترجیح می‌دهی یا فیلم؟", "Books. I imagine the pictures myself.", "کتاب. تصویرها را خودم در ذهن می‌سازم.", "prefer A or B."),
  S("st-hob-9", "سرگرمی", "A1", "How often do you play?", "چند وقت یک بار بازی می‌کنی؟", "Almost every day after school.", "تقریباً هر روز بعد از مدرسه.", "how often → almost every day / twice a week."),
  S("st-hob-10", "سرگرمی", "B1", "Would you like to try a new hobby?", "دوست داری سرگرمی تازه‌ای امتحان کنی؟", "Yes, I'd love to learn photography.", "بله، خیلی دوست دارم عکاسی یاد بگیرم.", "I'd love to = خیلی دوست دارم."),
  S("st-we-1", "آخر هفته", "A2", "What did you do at the weekend?", "آخر هفته چه کردی؟", "I visited my cousins and we played in the park.", "به دیدن پسرخاله‌هایم رفتم و در پارک بازی کردیم.", "گذشتهٔ ساده برای آخر هفتهٔ گذشته."),
  S("st-we-2", "آخر هفته", "A2", "Any plans for Saturday?", "برای شنبه برنامه‌ای داری؟", "I'm going to the library in the morning.", "صبح به کتابخانه می‌روم.", "برنامهٔ نزدیک: am/is/are going to."),
  S("st-we-3", "آخر هفته", "A2", "Do you usually stay home at weekends?", "آخر هفته‌ها معمولاً خانه می‌مانی؟", "Sometimes. I like quiet weekends.", "بعضی وقت‌ها. آخر هفته‌های آرام را دوست دارم.", "usually با حال ساده."),
  S("st-we-4", "آخر هفته", "A2", "How was your weekend?", "آخر هفته‌ات چطور بود؟", "Great, thanks! I watched a film with my family.", "عالی، ممنون! با خانواده فیلم دیدم.", "پاسخ + یک جزئیات = مکالمهٔ خوب."),
  S("st-we-5", "آخر هفته", "A2", "What are you doing on Friday?", "جمعه چه کار می‌کنی؟", "Nothing special. Do you want to meet?", "چیز خاصی نه. می‌خواهی همدیگر را ببینیم؟"),
  S("st-we-6", "آخر هفته", "A2", "Did you go anywhere nice?", "جای خوبی رفتی؟", "Yes, we went to the mountains for a day.", "بله، یک روز به کوه رفتیم.", "go → went (بی‌قاعده)."),
  S("st-we-7", "آخر هفته", "A2", "Do you like going out or staying in?", "بیرون رفتن را دوست داری یا خانه ماندن؟", "Both. It depends on the weather.", "هر دو. به هوا بستگی دارد.", "It depends on = بستگی دارد به."),
  S("st-we-8", "آخر هفته", "A1", "What time do you get up at weekends?", "آخر هفته‌ها چه ساعتی بیدار می‌شوی؟", "Later than usual — about nine.", "دیرتر از معمول — حدود نه.", "get up = از خواب بیدار شدن."),
  S("st-we-9", "آخر هفته", "A2", "Shall we do something this weekend?", "این آخر هفته کاری بکنیم؟", "Sure! How about a bike ride?", "حتماً! دوچرخه‌سواری چطور؟", "Shall we…؟ برای پیشنهاد دوستانه."),
  S("st-we-10", "آخر هفته", "A2", "Was your weekend relaxing?", "آخر هفته‌ات آرام بود؟", "Very. I slept a lot and read a book.", "خیلی. زیاد خوابیدم و کتاب خواندم."),
  S("st-wx-1", "آب‌وهوا", "A1", "What's the weather like today?", "امروز هوا چطور است؟", "It's sunny but cold.", "آفتابی است ولی سرد.", "What's … like? = … چطور است؟"),
  S("st-wx-2", "آب‌وهوا", "A2", "Do you like rainy days?", "روزهای بارانی را دوست داری؟", "I do. I love the smell of rain.", "بله. بوی باران را دوست دارم.", "برای تأکید مثبت: I do."),
  S("st-wx-3", "آب‌وهوا", "A2", "Is it hot in your city in summer?", "تابستان در شهرت گرم است؟", "Yes, very — sometimes 40 degrees.", "بله، خیلی — بعضی وقت‌ها ۴۰ درجه."),
  S("st-wx-4", "آب‌وهوا", "A2", "Does it snow where you live?", "جایی که زندگی می‌کنی برف می‌آید؟", "A little, in January.", "کمی، در ژانویه.", "برف/باران با it: it snows, it rains."),
  S("st-wx-5", "آب‌وهوا", "A1", "What's your favourite season?", "فصل مورد علاقه‌ات چیست؟", "Spring. Everything turns green.", "بهار. همه چیز سبز می‌شود."),
  S("st-wx-6", "آب‌وهوا", "A2", "Was it cold yesterday?", "دیروز سرد بود؟", "Yes, I needed a jacket.", "بله، به کاپشن نیاز داشتم."),
  S("st-wx-7", "آب‌وهوا", "A2", "Do you prefer hot or cold weather?", "هوای گرم را ترجیح می‌دهی یا سرد؟", "Cold. I can always put on a jumper.", "سرد. همیشه می‌توانم پلیور بپوشم.", "put on = پوشیدن (عمل پوشیدن)."),
  S("st-wx-8", "آب‌وهوا", "A1", "Is it windy outside?", "بیرون باد می‌آید؟", "A bit. Hold on to your hat!", "کمی. کلاهت را محکم بگیر!"),
  S("st-wx-9", "آب‌وهوا", "A2", "What do you do on very hot days?", "روزهای خیلی گرم چه می‌کنی؟", "I stay inside and drink cold water.", "داخل می‌مانم و آب سرد می‌نوشم."),
  S("st-wx-10", "آب‌وهوا", "A2", "Will it rain tomorrow?", "فردا باران می‌آید؟", "I think so. Take an umbrella.", "فکر می‌کنم بله. چتر بردار.", "I think so / I don't think so = نظر نرم."),
  S("st-food-1", "غذا", "A1", "What's your favourite food?", "غذای مورد علاقه‌ات چیست؟", "Rice with chicken. My mum makes it best.", "برنج با مرغ. مادرم بهترین‌طور درست می‌کند."),
  S("st-food-2", "غذا", "A2", "Do you like cooking?", "آشپزی را دوست داری؟", "Yes, simple things like eggs and pasta.", "بله، چیزهای ساده مثل تخم‌مرغ و پاستا."),
  S("st-food-3", "غذا", "A1", "Have you eaten yet?", "غذا خورده‌ای؟", "Not yet. I'm going to have lunch now.", "هنوز نه. الان می‌خواهم ناهار بخورم.", "yet در منفی و سؤالی حال کامل."),
  S("st-food-4", "غذا", "A1", "Do you eat breakfast every day?", "هر روز صبحانه می‌خوری؟", "Yes, bread and cheese with tea.", "بله، نان و پنیر با چای."),
  S("st-food-5", "غذا", "A2", "What's a typical dish in your country?", "غذای سنتی کشورت چیست؟", "Ghormeh sabzi — a herb stew.", "قرمه‌سبزی — خورش سبزی.", "معرفی با خط تیره: X — a kind of Y."),
  S("st-food-6", "غذا", "A2", "Do you like spicy food?", "غذای تند دوست داری؟", "I love it, but my brother doesn't.", "من عاشقش هستم، ولی برادرم نه.", "برای کوتاه‌کردن: …but my brother doesn't."),
  S("st-food-7", "غذا", "A1", "Would you like some tea?", "چای میل داری؟", "Yes, please. With no sugar.", "بله، ممنون. بدون شکر.", "پاسخ مؤدبانه: Yes, please / No, thank you."),
  S("st-food-8", "غذا", "A1", "Are you hungry?", "گرسنه‌ای؟", "A little. Let's have a snack.", "کمی. بیا میان‌وعده بخوریم."),
  S("st-food-9", "غذا", "A2", "Do you eat out often?", "زیاد بیرون غذا می‌خوری؟", "Once a month, on special days.", "ماهی یک بار، در روزهای خاص.", "eat out = بیرون غذا خوردن."),
  S("st-food-10", "غذا", "A1", "What's your favourite fruit?", "میوهٔ مورد علاقه‌ات چیست؟", "Watermelon in summer.", "هندوانه در تابستان."),
  S("st-trav-1", "سفر", "A2", "Have you ever been abroad?", "تا حالا خارج از کشور بوده‌ای؟", "Yes, I went to Turkey last year.", "بله، سال گذشته به ترکیه رفتم.", "Have you ever…؟ برای تجربهٔ زندگی."),
  S("st-trav-2", "سفر", "A2", "Where would you like to travel?", "دوست داری کجا سفر کنی؟", "Japan. I want to see the cherry trees.", "ژاپن. می‌خواهم درخت‌های گیلاس را ببینم.", "would like to = دوست داشتن (خیالی/مؤدبانه)."),
  S("st-trav-3", "سفر", "A2", "Do you like travelling by train?", "سفر با قطار را دوست داری؟", "Yes, it's slow but comfortable.", "بله، کند است ولی راحت.", "by train / by plane — بدون the."),
  S("st-trav-4", "سفر", "A2", "What's the best place you've visited?", "بهترین جایی که رفته‌ای کجاست؟", "Isfahan. The buildings are beautiful.", "اصفهان. ساختمان‌ها زیبا هستند."),
  S("st-trav-5", "سفر", "A2", "How was your trip?", "سفرت چطور بود؟", "Amazing. We stayed for five days.", "فوق‌العاده. پنج روز ماندیم."),
  S("st-trav-6", "سفر", "A2", "Do you prefer the beach or the mountains?", "دریا را ترجیح می‌دهی یا کوه؟", "The mountains — I like walking.", "کوه — پیاده‌روی را دوست دارم."),
  S("st-trav-7", "سفر", "A2", "What do you always take with you?", "همیشه چه چیزی با خودت می‌بری؟", "My phone, a bottle of water and a book.", "گوشی‌ام، یک بطری آب و یک کتاب."),
  S("st-trav-8", "سفر", "A2", "Are you going anywhere this summer?", "تابستان جایی می‌روی؟", "Maybe the north. We haven't decided.", "شاید شمال. هنوز تصمیم نگرفته‌ایم.", "haven't decided = هنوز تصمیم نگرفته‌ام."),
  S("st-trav-9", "سفر", "B1", "Do you get travel sick?", "در سفر حالت به هم می‌خورد؟", "Sometimes, on long bus trips.", "بعضی وقت‌ها، در سفرهای طولانی با اتوبوس."),
  S("st-trav-10", "سفر", "B1", "What's the longest journey you've made?", "طولانی‌ترین سفری که کرده‌ای چه بوده؟", "Fourteen hours by car.", "چهارده ساعت با ماشین."),
  S("st-feel-1", "احساس", "A1", "How are you feeling today?", "امروز چه حالی داری؟", "A bit tired, but happy.", "کمی خسته، ولی خوشحال.", "A bit = کمی."),
  S("st-feel-2", "احساس", "A1", "Are you OK?", "خوبی؟", "Yes, thanks for asking. Just busy.", "بله، ممنون که پرسیدی. فقط سرم شلوغ است."),
  S("st-feel-3", "احساس", "A2", "What makes you happy?", "چه چیزی خوشحالت می‌کند؟", "Music and time with my friends.", "موسیقی و وقت گذراندن با دوستانم."),
  S("st-feel-4", "احساس", "A2", "Do you ever feel nervous before a test?", "قبل از امتحان هیچ‌وقت مضطرب می‌شوی؟", "Always. I breathe slowly to calm down.", "همیشه. آهسته نفس می‌کشم تا آرام شوم.", "calm down = آرام شدن."),
  S("st-feel-5", "احساس", "A2", "What do you do when you're sad?", "وقتی ناراحتی چه می‌کنی؟", "I call my best friend.", "به بهترین دوستم زنگ می‌زنم."),
  S("st-feel-6", "احساس", "A2", "Are you excited about the holidays?", "برای تعطیلات هیجان‌زده‌ای؟", "Very! I can't wait.", "خیلی! طاقت ندارم.", "excited about = هیجان‌زده برای."),
  S("st-feel-7", "احساس", "A2", "You look happy. What happened?", "خوشحال به نظر می‌رسی. چه شد؟", "I got a good mark in English!", "در انگلیسی نمرهٔ خوبی گرفتم!"),
  S("st-feel-8", "احساس", "B1", "Do you get angry easily?", "زود عصبانی می‌شوی؟", "Not really. I try to stay calm.", "نه واقعاً. سعی می‌کنم آرام بمانم."),
  S("st-feel-9", "احساس", "A2", "What are you worried about?", "نگران چه چیزی هستی؟", "My exam on Monday.", "امتحان دوشنبه‌ام.", "worried about = نگرانِ."),
  S("st-feel-10", "احساس", "A2", "How do you relax?", "چطور آرام می‌شوی؟", "I walk in the park and listen to music.", "در پارک قدم می‌زنم و موسیقی گوش می‌دهم."),
  S("st-op-1", "نظر", "A2", "What do you think of this song?", "این آهنگ را چطور می‌بینی؟", "I like it. The words are clever.", "دوستش دارم. کلماتش هوشمندانه است.", "What do you think of…؟ = نظرت دربارهٔ… چیست؟"),
  S("st-op-2", "نظر", "B1", "Do you agree with me?", "با من موافقی؟", "Partly. I see it a bit differently.", "تا حدی. کمی متفاوت می‌بینمش.", "Partly = تا حدی؛ نرم‌تر از No."),
  S("st-op-3", "نظر", "B1", "What's your opinion on homework?", "نظرت دربارهٔ تکلیف چیست؟", "I think a little is useful, but not too much.", "فکر می‌کنم کمی مفید است، ولی نه زیاد."),
  S("st-op-4", "نظر", "A2", "Do you like this book?", "این کتاب را دوست داری؟", "It's OK. The ending was better than the start.", "بد نیست. پایانش از شروعش بهتر بود."),
  S("st-op-5", "نظر", "B1", "Is it a good idea?", "ایدهٔ خوبی است؟", "I'm not sure. Let's think about it.", "مطمئن نیستم. بیایید فکر کنیم.", "I'm not sure مؤدبانه‌تر از No است."),
  S("st-op-6", "نظر", "B1", "What do you think about learning online?", "دربارهٔ یادگیری آنلاین چه فکر می‌کنی؟", "It's convenient, but I miss my classmates.", "راحت است، ولی دلم برای هم‌کلاسی‌هایم تنگ می‌شود."),
  S("st-op-7", "نظر", "A2", "Do you think English is important?", "فکر می‌کنی انگلیسی مهم است؟", "Definitely. It opens doors.", "قطعاً. درها را باز می‌کند."),
  S("st-op-8", "نظر", "A2", "Would you recommend this film?", "این فیلم را پیشنهاد می‌کنی؟", "Yes, if you like adventures.", "بله، اگر ماجراجویی دوست داری.", "recommend + اسم/ing؛ بدون to."),
  S("st-op-9", "نظر", "A2", "Do you prefer mornings or evenings?", "صبح را ترجیح می‌دهی یا عصر؟", "Mornings. I work better early.", "صبح‌ها. صبح‌ها بهتر کار می‌کنم."),
  S("st-op-10", "نظر", "B1", "How do you feel about tests?", "دربارهٔ امتحان‌ها چه حسی داری؟", "They're stressful but helpful.", "استرس‌زا هستند ولی مفید.", "feel about = حس داشتن نسبت به."),
  S("st-plan-1", "برنامه", "A2", "What are you doing this evening?", "امشب چه کار می‌کنی؟", "I'm studying English and then watching a film.", "انگلیسی می‌خوانم و بعد فیلم می‌بینم.", "برنامهٔ قطعی نزدیک → حال استمراری."),
  S("st-plan-2", "برنامه", "A1", "Are you free tomorrow?", "فردا آزادی؟", "In the afternoon, yes.", "بعدازظهر بله."),
  S("st-plan-3", "برنامه", "A2", "What are your plans for the summer?", "برنامه‌ات برای تابستان چیست؟", "I want to read ten books in English.", "می‌خواهم ده کتاب انگلیسی بخوانم."),
  S("st-plan-4", "برنامه", "A2", "When do you usually study?", "معمولاً چه وقت درس می‌خوانی؟", "After dinner, for about thirty minutes.", "بعد از شام، حدود سی دقیقه."),
  S("st-plan-5", "برنامه", "B1", "Do you have any goals this year?", "امسال هدفی داری؟", "Yes, to speak without stopping for a minute.", "بله، یک دقیقه بدون توقف حرف بزنم.", "هدف را با to + فعل بگو."),
  S("st-plan-6", "برنامه", "A1", "What are you going to do after school?", "بعد از مدرسه چه می‌کنی؟", "I'm going to do my homework, then play.", "تکلیفم را انجام می‌دهم، بعد بازی می‌کنم."),
  S("st-plan-7", "برنامه", "A1", "Can we meet at five?", "می‌توانیم ساعت پنج همدیگر را ببینیم؟", "Five works for me. See you then!", "پنج برایم خوب است. پس می‌بینمت!", "… works for me = برای من خوب است."),
  S("st-plan-8", "برنامه", "A2", "How long will it take?", "چقدر طول می‌کشد؟", "About twenty minutes by bus.", "حدود بیست دقیقه با اتوبوس.", "it takes + مدت."),
  S("st-plan-9", "برنامه", "A1", "Do you want to join us?", "می‌خواهی به ما ملحق شوی؟", "I'd love to. Thanks for asking!", "خیلی دوست دارم. ممنون که پرسیدی!"),
  S("st-plan-10", "برنامه", "A1", "What time shall we start?", "چه ساعتی شروع کنیم؟", "Let's start at six, after dinner.", "ساعت شش، بعد از شام شروع کنیم.", "Let's + فعل ساده."),
];

export const SMALL_TALK: SmallTalkItem[] = [...SMALL_TALK_BASE, ...SMALL_TALK_MORE];

export function searchSmallTalk(q: string, cat: string): SmallTalkItem[] {
  const needle = q.trim().toLowerCase();
  return SMALL_TALK.filter((s) => {
    if (cat !== "همه" && s.cat !== cat) return false;
    if (!needle) return true;
    return (
      s.qEn.toLowerCase().includes(needle) || s.aEn.toLowerCase().includes(needle) ||
      s.qFa.includes(q.trim()) || s.aFa.includes(q.trim())
    );
  });
}

/** انتخاب قطعی (seed-دار) یک مکالمه برای تمرین در معلم هوشمند. */
export function smallTalkPick(seed: string): SmallTalkItem {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) % 100000;
  return SMALL_TALK[h % SMALL_TALK.length];
}

/** مکالمهٔ مرتبط با موضوع فارسی («خانواده»، «سفر»، …) برای «چی بگم وقتی…». */
export function smallTalkByTopic(text: string): SmallTalkItem | null {
  const t = text.toLowerCase();
  const map: [RegExp, SmallTalkCat][] = [
    [/خانواده|مادر|پدر|خواهر|برادر|famil/, "خانواده"],
    [/مدرسه|کلاس|درس|معلم|تکلیف|school|class/, "مدرسه"],
    [/کار|شغل|دفتر|همکار|job|work|office/, "کار"],
    [/سرگرمی|ورزش|موسیقی|بازی|hobb|sport|music/, "سرگرمی"],
    [/آخر هفته|شنبه|جمعه|weekend/, "آخر هفته"],
    [/هوا|باران|برف|گرم|سرد|weather|rain|snow/, "آب‌وهوا"],
    [/غذا|ناهار|شام|صبحانه|خوراک|food|lunch|dinner/, "غذا"],
    [/سفر|مسافرت|قطار|هتل|travel|trip|train/, "سفر"],
    [/احساس|حال|نگران|خوشحال|غمگین|feel|happy|sad|worry/, "احساس"],
    [/نظر|عقیده|موافق|opinion|agree/, "نظر"],
    [/برنامه|قرار|فردا|امشب|plan|tomorrow|tonight/, "برنامه"],
    [/معرفی|اسم|کجایی|introduc|name/, "معرفی"],
    [/تلفن|تماس|زنگ|پشت خط|phone|call/, "تلفن"],
    [/خرید|فروشگاه|سایز|تخفیف|shop|size|sale/, "خرید"],
    [/سلامت|دکتر|ورزش|خواب|health|doctor|exercise/, "سلامتی"],
    [/فناوری|گوشی|لپ.?تاپ|اپلیکیشن|اینترنت|tech|phone|app|internet/, "فناوری"],
  ];
  for (const [re, cat] of map) {
    if (re.test(t)) return smallTalkPick(cat + String(t.length));
  }
  return null;
}
