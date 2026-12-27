import { faNum } from "./fa-num";
import { ROLEPLAYS_MORE } from "./roleplay-more";
import { ROLEPLAYS_MORE2 } from "./roleplay-more2";
import { ROLEPLAYS_MORE3 } from "./roleplay-more3";
import type { Roleplay, RoleplayTurn } from "./roleplay-types";

export type { Roleplay, RoleplayTurn };

/** شبیه‌ساز مکالمهٔ نقش‌آفرینی: هر نوبت بازخورد و جملهٔ نمونه دارد. */
export const ROLEPLAYS: Roleplay[] = [
  {
    id: "cafe", titleFa: "در کافه", titleEn: "At the café", level: "A1",
    setting: "یک کافهٔ دوستانه در صبح", role: "مشتری", goal: "سفارش نوشیدنی و خوراکی با مؤدبیت",
    turns: [
      { tutor: "Good morning! What can I get for you?", tutorFa: "صبح بخیر! چه چیزی برای شما بیاورم؟", hint: "با «Can I have…?» شروع کن و «please» اضافه کن.", keywords: ["can", "have", "like", "tea", "coffee", "please"], model: "Can I have a cup of tea, please?", modelFa: "یک فنجان چای لطفاً می‌شود؟" },
      { tutor: "Would you like anything to eat with that?", tutorFa: "چیزی برای خوردن هم می‌خواهید؟", hint: "یک خوراکی ساده سفارش بده یا بگو «No, thank you».", keywords: ["biscuit", "cake", "sandwich", "yes", "no", "thank"], model: "Yes, a chocolate biscuit, please.", modelFa: "بله، یک بیسکویت شکلاتی لطفاً." },
      { tutor: "Here you are. Anything else?", tutorFa: "بفرمایید. چیز دیگری هست؟", hint: "با تشکر و یک جملهٔ کوتاه تمام کن.", keywords: ["that's all", "thanks", "thank you"], model: "That's all, thank you very much!", modelFa: "همین کافی است، خیلی ممنونم!" },
    ],
    tip: "«Can I have…?» از «Give me…» مؤدبانه‌تر است و در کافه‌های آمریکا و انگلستان یکسان کار می‌کند.", link: "/situations",
  },
  {
    id: "directions", titleFa: "پرسش مسیر", titleEn: "Asking for directions", level: "A2",
    setting: "کنار ایستگاه اتوبوس در شهری ناشناس", role: "مسافر", goal: "پیدا کردن کتابخانه",
    turns: [
      { tutor: "Hello! You look a bit lost. Can I help?", tutorFa: "سلام! کمی گیج به نظر می‌رسید، کمک کنم؟", hint: "با «Excuse me» شروع کن و محل را بپرس.", keywords: ["excuse", "where", "library", "station"], model: "Excuse me, where is the library, please?", modelFa: "ببخشید، کتابخانه کجاست، لطفاً؟" },
      { tutor: "Go straight and turn left at the traffic lights.", tutorFa: "مستقیم بروید و چراغ راهنمایی به چپ بپیچید.", hint: "مسیر را تکرار و تشکر کن، یا سؤالِ دنباله‌دار بپرس.", keywords: ["straight", "left", "thank", "far", "how long"], model: "Straight on and left at the lights — thank you. Is it far?", modelFa: "مستقیم و چپِ چراغ — ممنون. دور است؟" },
      { tutor: "No, it's only five minutes on foot.", tutorFa: "خیر، فقط پنج دقیقه پیاده است.", hint: "با یک جملهٔ تشکرِ کامل پایان بده.", keywords: ["great", "thanks", "helpful"], model: "Great, thanks a lot for your help!", modelFa: "عالی، خیلی از کمکتان ممنونم!" },
    ],
    tip: "«on foot» یعنی پیاده؛ «by foot» غلط است.", link: "/phrases",
  },
  {
    id: "shopping", titleFa: "خرید لباس", titleEn: "Shopping for clothes", level: "A2",
    setting: "فروشگاه پوشاک", role: "خریدار", goal: "پرسیدنِ سایز، رنگ و قیمت",
    turns: [
      { tutor: "Hi there! Are you looking for anything in particular?", tutorFa: "سلام! دنبال چیزِ خاصی هستید؟", hint: "بگو دنبال چه هستی و از «I'm looking for…» استفاده کن.", keywords: ["looking", "for", "jacket", "shirt", "size"], model: "I'm looking for a blue jacket.", modelFa: "دنبال یک کت آبی هستم." },
      { tutor: "What size do you need? We have small, medium and large.", tutorFa: "چه سایزی نیاز دارید؟ کوچک، متوسط و بزرگ داریم.", hint: "سایز بگو و دربارهٔ رنگ یا پرو کردن بپرس.", keywords: ["medium", "large", "small", "try", "on", "colour", "color"], model: "Medium, please. Can I try it on?", modelFa: "متوسط لطفاً. می‌توانم آن را پرو کنم؟" },
      { tutor: "Of course, the fitting room is over there.", tutorFa: "حتماً، اتاق پرو آنجاست.", hint: "قیمت را بپرس یا تشکر کن.", keywords: ["how much", "price", "thank", "take"], model: "Thanks! How much is it?", modelFa: "ممنون! قیمتش چقدر است؟" },
    ],
    tip: "«try it on» یعنی پرو کردن؛ وقتی مفعول ضمیر باشد، «on» همیشه بعد از ضمیر می‌آید.", link: "/vocabulary",
  },
  {
    id: "doctor", titleFa: "نزد پزشک", titleEn: "At the doctor's", level: "B1",
    setting: "مطب پزشک", role: "بیمار", goal: "توضیح علائم و پرسش دربارهٔ درمان",
    turns: [
      { tutor: "Good afternoon. What seems to be the problem?", tutorFa: "عصر بخیر. مشکل شما چیست؟", hint: "علائم را با «I've had… for…» توضیح بده.", keywords: ["headache", "cough", "pain", "fever", "for", "since", "days"], model: "I've had a headache and a sore throat for three days.", modelFa: "سه روز است سردرد و گلودرد دارم." },
      { tutor: "Have you taken any medicine for it?", tutorFa: "تاکنون دارویی مصرف کرده‌اید؟", hint: "گزارشی درست با present perfect بده.", keywords: ["yes", "no", "taken", "medicine", "tablets", "nothing"], model: "I took a painkiller yesterday, but it didn't help much.", modelFa: "دیروز یک مسکن خوردم، ولی خیلی کمک نکرد." },
      { tutor: "I see. I'll prescribe something and you should rest today.", tutorFa: "متوجه شدم. نسخه‌ای می‌نویسم و امروز باید استراحت کنید.", hint: "دربارهٔ دُز یا مدت مصرف بپرس.", keywords: ["how often", "how many", "times", "should", "thank"], model: "How often should I take it, and do I need to stay at home?", modelFa: "هر چندوقت یک بار باید بخورم و آیا باید در خانه بمانم؟" },
    ],
    tip: "برای علائمِ از دیروز تا حالا، «I've had… for three days» طبیعی‌تر از «I have…» است.", link: "/tenses",
  },
  {
    id: "phone", titleFa: "تماس تلفنی کاری", titleEn: "A phone call", level: "B1",
    setting: "تماس با دفتر یک شرکت", role: "تماس‌گیرنده", goal: "انتقال پیام و تغییر زمان جلسه",
    turns: [
      { tutor: "Good morning, Bright Office. How may I help you?", tutorFa: "صبح بخیر، دفتر برایت. چطور می‌توانم کمک کنم؟", hint: "با «Could I speak to…?» آغاز کن.", keywords: ["could", "speak", "manager", "mr", "ms", "please"], model: "Could I speak to Mr. Brown, please?", modelFa: "آیا می‌توانم با آقای براون صحبت کنم، لطفاً؟" },
      { tutor: "I'm afraid he's in a meeting at the moment. Can I take a message?", tutorFa: "متأسفانه ایشان الان در جلسه‌اند. پیامی بگیرم؟", hint: "دلیل تماس و پیامت را واضح بگو.", keywords: ["calling", "about", "meeting", "tomorrow", "tell", "message"], model: "Yes, I'm calling about tomorrow's meeting. Could you tell him I'll be ten minutes late?", modelFa: "بله، دربارهٔ جلسهٔ فردا تماس می‌گیرم. می‌توانید بگویید ده دقیقه دیر می‌رسم؟" },
      { tutor: "Certainly. I'll pass that on.", tutorFa: "حتماً، پیام را می‌رسانم.", hint: "تشکر و خداحافظیِ حرفه‌ای بده.", keywords: ["thank", "thanks", "goodbye", "bye"], model: "Thank you very much. Goodbye!", modelFa: "خیلی ممنونم. خداحافظ!" },
    ],
    tip: "«I'm afraid…» در انگلیسی بریتانیایی برای خبر ناخوشایند، بسیار مؤدبانه است.", link: "/situations",
  },
  {
    id: "interview", titleFa: "مصاحبهٔ شغلی", titleEn: "Job interview", level: "B2",
    setting: "مصاحبه برای نقش تدریس زبان", role: "داوطلب", goal: "معرفی تجربه و انگیزه",
    turns: [
      { tutor: "Thanks for coming in. Could you tell me a little about yourself?", tutorFa: "از آمدنتان ممنونیم. کمی دربارهٔ خودتان توضیح دهید.", hint: "حال ← تجربه ← چرا این نقش؛ در ۳ جمله.", keywords: ["graduate", "taught", "teaching", "experience", "years", "english"], model: "I'm an English graduate with two years of experience teaching children. I enjoy making grammar simple through games.", modelFa: "فارغ‌التحصیل انگلیسی هستم و دو سال تجربهٔ تدریس به کودکان دارم. گرامر را با بازی ساده می‌کنم." },
      { tutor: "How would you handle a student who keeps making the same mistake?", tutorFa: "با دانش‌آموزی که مدام همان خطا را تکرار می‌کند چگونه برخورد می‌کنید؟", hint: "روشِ تشخیص، تمرین هدفمند و بازخورد مثبت را بگو.", keywords: ["diagnose", "pattern", "practice", "positive", "feedback", "encourage"], model: "First I'd identify the pattern, then give a short focused drill and praise every small improvement.", modelFa: "اول الگو را شناسایی می‌کنم، سپس تمرین کوتاهِ هدفمند می‌دهم و هر پیشرفت کوچک را تحسین می‌کنم." },
      { tutor: "Do you have any questions for us?", tutorFa: "سؤالی از ما دارید؟", hint: "یک سؤالِ هوشمندانه دربارهٔ تیم یا برنامه بپرس.", keywords: ["could", "what", "how", "team", "curriculum", "support"], model: "Yes — what support do new teachers receive during their first month?", modelFa: "بله — معلمان جدید در ماه اول چه حمایتی دریافت می‌کنند؟" },
    ],
    tip: "در مصاحبه، پاسخِ STAR (وضعیت، وظیفه، اقدام، نتیجه) منظم و قانع‌کننده است.", link: "/writing-templates",
  },
  {
    id: "apartment", titleFa: "اجارهٔ خانه", titleEn: "Renting a flat", level: "B2",
    setting: "بازدید از آپارتمان با موجر", role: "مستأجر", goal: "پرسش دربارهٔ اجاره، ودیعه و امکانات",
    turns: [
      { tutor: "So, this is the flat. It's available from the first of next month.", tutorFa: "پس این آپارتمان است از اول ماه آینده خالی می‌شود.", hint: "دربارهٔ اجاره و شاملِ شدنِ هزینه‌ها بپرس.", keywords: ["rent", "includes", "bills", "deposit", "how much"], model: "How much is the rent, and does it include utilities?", modelFa: "اجاره چقدر است و آیا هزینهٔ آب و برق را شامل می‌شود؟" },
      { tutor: "The rent is £850, and the deposit is one month's rent.", tutorFa: "اجاره ۸۵۰ پوند و ودیعه معادل یک ماه اجاره است.", hint: "دربارهٔ قرارداد، مدت یا تعمیرات بپرس.", keywords: ["contract", "minimum", "months", "repairs", "furnished"], model: "Is the minimum contract six months, and who pays for repairs?", modelFa: "حداقل مدت قرارداد شش ماه است و هزینهٔ تعمیرات با کیست؟" },
      { tutor: "Six months, and repairs are usually handled by the landlord.", tutorFa: "شش ماه، و تعمیرات معمولاً بر عهدهٔ موجر است.", hint: "با یک درخواستِ پیگیریِ مؤدبانه جمع‌بندی کن.", keywords: ["could", "send", "details", "thank", "consider"], model: "That sounds clear. Could you send me the details by email so I can consider it?", modelFa: "روشن است. می‌توانید جزئیات را ایمیل کنید تا بررسیش کنم؟" },
    ],
    tip: "«utilities» هزینهٔ آب، برق و گاز است؛ در بریتانیا «bills» هم به همین معنا به کار می‌رود.", link: "/us-vs-uk",
  },
  {
    id: "presentation", titleFa: "ارائهٔ کاری", titleEn: "Team update", level: "B2",
    setting: "جلسهٔ هفتگی تیم", role: "ارائه‌دهنده", goal: "گزارش پیشرفت و پیشنهادِ گام بعدی",
    turns: [
      { tutor: "Over to you — how did the pilot go this week?", tutorFa: "نوبت شماست — آزمایشی این هفته چگونه پیش رفت؟", hint: "با پیامِ اصلی شروع کن، سپس یک عدد بده.", keywords: ["completed", "increased", "percent", "pilot", "results", "overall"], model: "Overall, the pilot went well: completion rose by 28% in six weeks.", modelFa: "در مجموع آزمایشی خوب پیش رفت: تکمیل در شش هفته ۲۸٪ بالا رفت." },
      { tutor: "That's encouraging. Were there any issues?", tutorFa: "امیدوارکننده است. مشکلی هم پیش آمد؟", hint: "یک چالش را با لحنِ حرفه‌ای و hedging مطرح کن.", keywords: ["however", "tended to", "challenge", "a few", "some", "limited"], model: "However, a few learners tended to skip the review step when they were busy.", modelFa: "اما چند زبان‌آموز هنگام پرمشغلی، مرور را گاهی رد می‌کردند." },
      { tutor: "What would you suggest for next week?", tutorFa: "برای هفتهٔ بعد چه پیشنهادی دارید؟", hint: "توصیهٔ مشخص و قابل اجرا بده.", keywords: ["suggest", "recommend", "add", "five-minute", "reminder", "next"], model: "I'd recommend adding a five-minute reminder right after each lesson.", modelFa: "پیشنهاد می‌کنم بلافاصله پس از هر درس، یادآوری پنج‌دقیقه‌ای اضافه شود." },
    ],
    tip: "در ارائه، «Overall» پیام را سریع می‌رساند و «however» تعادلِ حرفه‌ای ایجاد می‌کند.", link: "/academic-words",
  },
  {
    id: "academic", titleFa: "بحث آکادمیک", titleEn: "Academic discussion", level: "C1",
    setting: "سمینار دانشگاهی دربارهٔ یادگیری زبان", role: "شرکت‌کننده", goal: "مطرح کردن استدلال با hedging",
    turns: [
      { tutor: "Some scholars claim that explicit grammar teaching is unnecessary. What's your take?", tutorFa: "برخی پژوهشگران آموزش صریح گرامر را ضروری نمی‌دانند. نظر شما چیست؟", hint: "با تمایز قائل شدن و hedging پاسخ بده.", keywords: ["tends to", "appears", "although", "distinction", "rather than", "evidence"], model: "While immersion appears sufficient for fluency, explicit instruction tends to accelerate accuracy in older learners.", modelFa: "اگرچه غوطه‌وری برای روانی کافی به نظر می‌رسد، آموزش صریح معمولاً دقتِ زبان‌آموزان بزرگسال را تندتر می‌کند." },
      { tutor: "Wouldn't that risk increasing anxiety in the classroom?", tutorFa: "آیا این خطرِ بالا بردن اضطراب در کلاس را ندارد؟", hint: "نکتهٔ طرف مقابل را بپذیر، سپس تمایز کلیدی را بگو.", keywords: ["fair point", "however", "provided", "scaffolded", "crucial", "feedback"], model: "That's a fair point; however, when feedback is scaffolded and timely, the effect is usually supportive rather than stressful.", modelFa: "نکتهٔ منصفانه‌ای است؛ اما وقتی بازخورد تدریجی و به‌موقع باشد، اثرش معمولاً حمایتی است تا استرس‌زا." },
      { tutor: "So how would you frame a balanced policy?", tutorFa: "پس سیاست متعادلی را چگونه صورت‌بندی می‌کنید؟", hint: "یک جمع‌بندیِ سنتز شده ارائه بده.", keywords: ["integrate", "brief", "focused", "meaningful", "hence", "instead of"], model: "I'd integrate brief, focused language notices into meaningful tasks rather than isolating rules on the board.", modelFa: "من تذکرهای کوتاه و متمرکزِ زبانی را درون تمرین‌های معنادار جای می‌دهم، نه اینکه قواعد را جدا روی تخته بنویسم." },
    ],
    tip: "«While…, … tends to…» و «That's a fair point; however…» از الگوهای امضای بحث C1 است.", link: "/connected-speech",
  },
  {
    id: "conflict", titleFa: "حلِ سوءتفاهم", titleEn: "Resolving a misunderstanding", level: "B2",
    setting: "گفت‌وگو با همکار دربارهٔ تأخیر در تحویل", role: "همکار", goal: "توضیح بدون دفاعی شدن و پیشنهادِ راه‌حل",
    turns: [
      { tutor: "I was expecting the draft yesterday evening. What happened?", tutorFa: "دیشب انتظار پیش‌نویس را داشتم. چه شد؟", hint: "مسئولیت را بپذیر و دلیلِ کوتاه بده، بدون بهانهٔ بلند.", keywords: ["apologise", "apologize", "sorry", "delayed", "realised", "because"], model: "I'm sorry — I underestimated the time needed and realised it too late to send it.", modelFa: "پوزش می‌خواهم — زمان لازم را دست‌کم گرفتم و متوجه شدم خیلی دیر شده است." },
      { tutor: "I need it for tomorrow's meeting, so timing matters.", tutorFa: "برای جلسهٔ فردا به آن نیاز دارم، پس زمان مهم است.", hint: "یک راه‌حلِ مشخص و زمانِ دقیق پیشنهاد بده.", keywords: ["understand", "by", "send", "first thing", "tonight", "morning"], model: "I completely understand. I'll send you the complete draft by eight tonight, so you have time to review it.", modelFa: "کاملاً متوجه‌ام. پیش‌نویس کامل را تا ساعت هشت امشب می‌فرستم تا وقت مرور داشته باشید." },
      { tutor: "That works. Thanks for sorting it out.", tutorFa: "خوب است. ممنون که حلش کردی.", hint: "با تعهدِ کوتاه و تشکر از صبرشان ببند.", keywords: ["thanks", "appreciate", "won't", "again", "update"], model: "Thanks for your patience — I'll keep you updated if anything changes.", modelFa: "از صبرتان ممنونم — اگر چیزی تغییر کند، خبرتان می‌کنم." },
    ],
    tip: "پذیرفتنِ مسئولیت در جملهٔ اول، تنش را کم می‌کند و اعتماد را حفظ می‌نماید.", link: "/mistakes",
  },
  {
    id: "travel", titleFa: "مشکلی در سفر", titleEn: "At the airport", level: "B1",
    setting: "فرودگاه و چمدانِ گمشده", role: "مسافر", goal: "گزارش مفقودی و پیگیری",
    turns: [
      { tutor: "How can I help you, sir?", tutorFa: "چطور می‌توانم کمک کنم؟", hint: "مشکل را مستقیم و واضح بگو.", keywords: ["suitcase", "bag", "lost", "missing", "flight", "arrived"], model: "My suitcase hasn't arrived, and I'm on flight BA123 from London.", modelFa: "چمدانم نرسیده و با پرواز BA123 از لندن آمده‌ام." },
      { tutor: "Could you describe it and give me your baggage tag?", tutorFa: "می‌توانید آن را توصیف و برچسب چمدان را بدهید؟", hint: "رنگ، جنس و یک ویژگیِ متمایز بگو.", keywords: ["blue", "black", "large", "small", "tag", "sticker", "wheel"], model: "It's a large blue suitcase with a red sticker on the handle. Here's the tag.", modelFa: "یک چمدان آبی بزرگ با برچسب قرمز روی دستگیره است. برچسبش اینجاست." },
      { tutor: "We'll trace it and contact you. Where are you staying?", tutorFa: "آن را ردیابی و با شما تماس می‌گیریم. کجا اقامت دارید؟", hint: "آدرس هتل و شمارهٔ تماس بده و پیگیری را بپرس.", keywords: ["hotel", "phone", "contact", "how long", "update", "thank"], model: "At the City Hotel, room 204. How soon will I get an update?", modelFa: "هتل سیتی، اتاق ۲۰۴. چه مدت طول می‌کشد تا خبر بگیرم؟" },
    ],
    tip: "در فرودگاه، جمله‌های کوتاه و حاوی جزئیاتِ دقیق (شمارهٔ پرواز، رنگ، برچسب) بیشترین تأثیر را دارند.", link: "/phrases",
  },
  {
    id: "friendship", titleFa: "دعوت از دوست", titleEn: "Making plans with a friend", level: "A2",
    setting: "پیام‌رسانی با دوست", role: "دعوت‌کننده", goal: "تنظیم یک گردهمایی ساده",
    turns: [
      { tutor: "Hey! Are you free this weekend?", tutorFa: "هی! آخر هفته آزادی؟", hint: "پاسخ بده و یک پیشنهاد بده.", keywords: ["yes", "free", "how about", "let's", "would you like"], model: "Yes, I am! How about going to the park on Saturday?", modelFa: "بله آزادم! شنبه بریم پارک چطور؟" },
      { tutor: "Sounds nice. What time should we meet?", tutorFa: "عالی به نظر می‌رسد. ساعت چند همدیگر را ببینیم؟", hint: "زمان و مکان دقیق پیشنهاد بده.", keywords: ["at", "near", "let's meet", "morning", "afternoon"], model: "Let's meet at ten in the morning near the main gate.", modelFa: "ساعت ده صبح نزد درِ اصلی همدیگر را ببینیم." },
      { tutor: "Great — should I bring anything?", tutorFa: "عالی — چیزی هم بیاورم؟", hint: "پاسخِ دوستانه و مشخص بده.", keywords: ["bring", "some", "snacks", "no", "just", "see you"], model: "Just bring yourself — I'll take some snacks. See you Saturday!", modelFa: "فقط خودت بیا، من چند خوراکی می‌آورم. شنبه می‌بینمت!" },
    ],
    tip: "«How about + اسم/ing» و «Let's + فعل» دو راهِ ساده و طبیعی برای پیشنهادند.", link: "/phrases",
  },
];

/** ۱۲ نقش‌آفرینی پایه + ۱۰ نقش‌آفرینی تازه = ۲۲ موقعیت مکالمه. */
export const ROLEPLAYS_ALL: Roleplay[] = [...ROLEPLAYS, ...ROLEPLAYS_MORE, ...ROLEPLAYS_MORE2, ...ROLEPLAYS_MORE3];

const norm = (s: string) => s.toLowerCase().replace(/[^a-z' -]/g, " ").replace(/\s+/g, " ").trim();

/** انتخاب سناریو بر اساس نام یا سطح؛ در نبودِ تطابق، تصادفی. */
export function pickRoleplay(q = ""): Roleplay {
  const s = q.toLowerCase();
  const found = ROLEPLAYS_ALL.find((r) =>
    s.includes(r.titleFa.replace(/^در |^نزد /, "")) || s.includes(r.titleEn.toLowerCase()) ||
    r.titleFa.split(" ").some((w) => w.length > 3 && s.includes(w)) ||
    (s.includes("مصاحبه") && r.id === "interview") || (s.includes("کافه") && r.id === "cafe") ||
    (s.includes("پزشک") && r.id === "doctor") || (s.includes("فرودگاه") && r.id === "travel") ||
    (s.includes("مسیر") && r.id === "directions") || (s.includes("اجاره") && r.id === "apartment") ||
    (s.includes("ارائه") && r.id === "presentation") || (s.includes("آکادمیک") && r.id === "academic") ||
    (s.includes("تلفن") && r.id === "phone") || (s.includes("خرید") && r.id === "shopping") ||
    (s.includes("سوءتفاهم") && r.id === "conflict") || (s.includes("دوست") && r.id === "friendship") ||
    (s.includes("آشنایی") && r.id === "meet") || (s.includes("نانوایی") && r.id === "bakery") ||
    (s.includes("کتابخانه") && r.id === "library") || (s.includes("تاکسی") && r.id === "taxi") ||
    (s.includes("رستوران") && r.id === "restaurant") || (s.includes("هتل") && r.id === "hotel-checkin") ||
    (s.includes("بانک") && r.id === "bank") || (s.includes("باشگاه") && r.id === "gym") ||
    (s.includes("گم") && r.id === "lost") || (s.includes("آخر هفته") && r.id === "weekend-chat"));
  if (found) return found;
  return ROLEPLAYS_ALL[Math.floor(Math.random() * ROLEPLAYS_ALL.length)];
}

/** ارزیابیِ پاسخِ کاربر در یک نوبتِ نقش‌آفرینی. */
export function evaluateTurn(turn: RoleplayTurn, userText: string): { ok: boolean; score: number; feedback: string; model: string; modelFa: string } {
  const got = norm(userText);
  const hits = turn.keywords.filter((k) => got.includes(norm(k))).length;
  const ratio = turn.keywords.length ? hits / turn.keywords.length : 0;
  const score = Math.min(100, Math.round(ratio * 100));
  const ok = got.length >= 6 && hits >= Math.max(1, Math.ceil(turn.keywords.length * 0.34));
  const feedback = ok
    ? `👌 خوب گفتی! ${faNum(score)}٪ از نشانه‌های طبیعیِ این نوبت را آورده‌ای.\nالگوی بومی‌تر: «${turn.model}»`
    : `🤔 نزدیک بود! نکتهٔ این نوبت: ${turn.hint}\nنمونهٔ طبیعی: «${turn.model}»\n(${turn.modelFa})\nهمین جمله را یک بار بلند بگو، بعد ادامه بده!`;
  return { ok, score, feedback, model: turn.model, modelFa: turn.modelFa };
}
