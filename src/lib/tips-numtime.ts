import type { StudyTip } from "./study-tips";

export const TIP_NUM_TIME = "🔢 عدد، ساعت و تاریخ";
export const TIP_MONEY_SHOP = "💰 پول، قیمت و خرید";
export const TIP_DAILY_PHRASES = "🙋 عبارت‌های ضروری روزمره";

export const NUMTIME_TIP_CATS = [TIP_NUM_TIME, TIP_MONEY_SHOP, TIP_DAILY_PHRASES] as const;

/** ۶۰ نکتهٔ تازه در سه دستهٔ کاربردی روزمره — مکمل ۱۲۳۱ نکتهٔ فعلی. */
export const TIPS_NUMTIME: StudyTip[] = [
  // ── 🔢 عدد، ساعت و تاریخ ────────────────────────────────────────────────
  { e: "🕒", cat: TIP_NUM_TIME, t: "ساعت را با past و to بگو", d: "نیمهٔ اول ساعت را با past و نیمهٔ دوم را با to می‌گوییم: ten past seven (۷:۱۰)، ten to eight (۷:۵۰). برای ربع هم a quarter past/to به کار ببر." },
  { e: "🕓", cat: TIP_NUM_TIME, t: "ساعت دیجیتال را ساده بخوان", d: "برای زمان‌های غیررسمی فقط عدد و عدد: seven thirty، nine forty-five. در برنامهٔ قطار و پرواز همیشه همین شکل رسمی‌تر است." },
  { e: "🌞", cat: TIP_NUM_TIME, t: "a.m. و p.m. را با نیم‌روز گره بزن", d: "از نیمه‌شب تا ظهر a.m. و از ظهر تا نیمه‌شب p.m. است. برای جلوگیری از اشتباه، به‌جای ۷ p.m. بگو seven in the evening." },
  { e: "🗓️", cat: TIP_NUM_TIME, t: "ترتیب تاریخ آمریکایی و بریتانیایی فرق دارد", d: "در آمریکا month/day/year: March 5, 2025 و در بریتانیا day/month/year: 5 March 2025. در مکاتبهٔ رسمی ماه را با حروف بنویس تا ابهام نماند." },
  { e: "📅", cat: TIP_NUM_TIME, t: "سال را دو تکه بخوان", d: "سال‌های چهاررقمی را دو جفت می‌خوانیم: 1998 → nineteen ninety-eight. ولی 2005 → two thousand and five و 2025 → twenty twenty-five." },
  { e: "1️⃣", cat: TIP_NUM_TIME, t: "عدد ترتیبی را با -th، -st، -nd، -rd بساز", d: "اول first، دوم second، سوم third؛ بعد از آن th: fourth، fifth، sixth. فقط ۲۱st، ۲۲nd، ۲۳rd همان پایانهٔ کوچک را می‌گیرند." },
  { e: "🔢", cat: TIP_NUM_TIME, t: "عددهای بزرگ را سه‌رقمی بخوان", d: "1,250 → one thousand two hundred and fifty. از راست سه‌رقم سه‌رقم جدا کن: million، thousand، hundred. همین کار خواندن عددهای بزرگ را ساده می‌کند." },
  { e: "💯", cat: TIP_NUM_TIME, t: "درصد را با point بخوان", d: "45% → forty-five percent؛ 3.5% → three point five percent. نقطه را «point» می‌خوانیم، نه «dot»؛ در عدد اعشاری همیشه point." },
  { e: "📞", cat: TIP_NUM_TIME, t: "شمارهٔ تلفن را رقم‌به‌رقم بخوان", d: "شماره را گروه‌گروه می‌خوانیم و صفر را «oh» می‌گوییم: ۰۹۱۲ ۳۴۵ ۶۷۸۹ → oh nine one two, three four five…. هرگز شماره را به‌صورت عدد بزرگ نخوان." },
  { e: "🧮", cat: TIP_NUM_TIME, t: "سالِ تولد را با in بگو", d: "I was born in 1990. / I was born on 5 May. برای سال in و برای روز on؛ برای ساعت at. این سه حرف اضافه ستون بیان زمان‌اند." },
  { e: "⏳", cat: TIP_NUM_TIME, t: "مدت زمان را با for و از چه زمانی را با since بگو", d: "I have lived here for five years. / I have lived here since 2020. for طول مدت است و since نقطهٔ شروع؛ قاطی کردنشان پرتکرارترین خطای زمان است." },
  { e: "🕰️", cat: TIP_NUM_TIME, t: "عبارت‌های زمانی را جفت‌جفت یاد بگیر", d: "yesterday morning، last night، next week، this afternoon، the day before yesterday. هر کدام را با یک جملهٔ واقعی از دیروزت بگو تا در حافظه بنشیند." },
  { e: "📆", cat: TIP_NUM_TIME, t: "روزهای هفته را با حرف بزرگ بنویس", d: "Monday، Tuesday… و ماه‌ها هم با حرف بزرگ: January، February. این یکی از معدود جاهایی است که انگلیسی حرف بزرگ می‌گذارد." },
  { e: "🗓️", cat: TIP_NUM_TIME, t: "تاریخ را در ایمیل با فرمت کامل بنویس", d: "برای مکاتبهٔ رسمی از قالب کامل استفاده کن: Monday, 5 May 2025. این قالب در آمریکا و بریتانیا یکسان خوانده می‌شود و ابهام ندارد." },
  { e: "🔟", cat: TIP_NUM_TIME, t: "کسر و اعشار را در قیمت بخوان", d: "$12.50 → twelve dollars fifty (یا twelve fifty). $3.25 → three twenty-five. در گفتار عامیانهٔ فروشگاه، عدد بعد از اعشار را جدا می‌گویند." },
  { e: "🕑", cat: TIP_NUM_TIME, t: "«نصف شب» و «ظهر» را جدا کن", d: "midnight نیمه‌شب و noon ظهر است. به‌جای 12 a.m./12 p.m. که گیج‌کننده‌اند، همان noon و midnight را بگو." },
  { e: "📊", cat: TIP_NUM_TIME, t: "عدد را در نمودار توصیف کن", d: "rose from 20 to 35، fell by 10%، stayed the same، doubled. برای توصیف نمودار، فعل + حرف اضافه را جفت یاد بگیر: rise to (مقصد) و rise by (مقدار)." },
  { e: "🧾", cat: TIP_NUM_TIME, t: "شمارهٔ صفحه و شمارهٔ در را با ordinal بگو", d: "page three (بی‌ترتیب)، the third page (ترتیبی). برای در و طبقه هم: the fifth floor، room 204 (two oh four)." },
  { e: "⏱️", cat: TIP_NUM_TIME, t: "«چند وقت» را با how long بپرس", d: "How long does it take? / How long have you been here? برای مدت زمان how long و برای نقطهٔ زمانی when. این تفاوت را در سه سؤال تمرین کن." },
  { e: "🕐", cat: TIP_NUM_TIME, t: "ساعت را با «around» و «sharp» دقیق کن", d: "around 7 (حدود هفت)، at 7 sharp (دقیقاً هفت). این دو کلمهٔ کوتاه، معنای جمله را کاملاً عوض می‌کنند و در قرار کاری مهم‌اند." },

  // ── 💰 پول، قیمت و خرید ────────────────────────────────────────────────
  { e: "💵", cat: TIP_MONEY_SHOP, t: "قیمت را با «How much is…» بپرس", d: "How much is this? / How much are these? برای جمع are و برای مفرد is. برای پرسیدن قیمت چند چیز: How much is it altogether?" },
  { e: "🧾", cat: TIP_MONEY_SHOP, t: "رسید را با «Can I have the receipt?» بگیر", d: "در فروشگاه بعد از پرداخت: Can I have the receipt, please? برای بازپرداخت، همین رسید را لازم داری؛ پس همان‌جا بپرس." },
  { e: "💳", cat: TIP_MONEY_SHOP, t: "پرداخت با کارت را بگو", d: "Can I pay by card? / Do you take cards? / I'll pay in cash. «by card» و «in cash» دو ترکیب ثابت‌اند؛ «with card» غلط رایج است." },
  { e: "🏷️", cat: TIP_MONEY_SHOP, t: "تخفیف را با «on sale» و «discount» بپرس", d: "Is this on sale? / Is there any discount? / It's 20% off. «on sale» در آمریکا یعنی تخفیف‌دار؛ در بریتانیا «in the sale» می‌گویند." },
  { e: "🔁", cat: TIP_MONEY_SHOP, t: "تعویض و برگشت را بپرس", d: "Can I exchange this? / Can I get a refund? / What's your return policy? این سه جمله در هر فروشگاه به کار می‌آید؛ قبل از خرید بپرس." },
  { e: "🧺", cat: TIP_MONEY_SHOP, t: "سایز و رنگ را با «Do you have… in…» بپرس", d: "Do you have this in medium? / Do you have it in blue? الگوی «Do you have X in Y» برای سایز، رنگ و مدل کار می‌کند." },
  { e: "🛒", cat: TIP_MONEY_SHOP, t: "صندوق را با «checkout» و «till» بشناس", d: "در آمریکا checkout و در بریتانیا till می‌گویند. جمله‌های صندوق: Next, please. / Do you need a bag? / Here's your change." },
  { e: "💱", cat: TIP_MONEY_SHOP, t: "«گران» و «ارزان» را با هم مقایسه کن", d: "That's expensive. / That's cheap. / It's a bit pricey. / It's a good deal. «pricey» نرم‌تر از «expensive» است و در مکالمهٔ مؤدبانه به کار می‌آید." },
  { e: "🧮", cat: TIP_MONEY_SHOP, t: "حساب رستوران را جدا و دونگی بخواه", d: "Could we have the bill, please? (بریتانیا) / Could we have the check? (آمریکا). برای دونگی: Shall we split the bill? / It's on me." },
  { e: "🪙", cat: TIP_MONEY_SHOP, t: "بقیهٔ پول را با «change» بخواه", d: "Here's your change. / Keep the change. / Do you have change for 20? کلمهٔ change هم «پول خرد» است هم «بقیهٔ پول»؛ از بافت جمله معلوم می‌شود." },
  { e: "📦", cat: TIP_MONEY_SHOP, t: "ارسال و تحویل را بپرس", d: "How long does delivery take? / Is delivery free? / Can I pick it up in store? این سه سؤال در خرید آنلاین پرکاربردترین‌اند." },
  { e: "🧾", cat: TIP_MONEY_SHOP, t: "مالیات و هزینهٔ اضافه را بشناس", d: "Is tax included? / Is service included? در آمریکا قیمت ویترین بدون tax است؛ در بریتانیا VAT معمولاً داخل قیمت است." },
  { e: "🛍️", cat: TIP_MONEY_SHOP, t: "«قابل برگشت» را با returnable بگو", d: "Is this returnable? / Can I return it if it doesn't fit? شرط برگشت را قبل از خرید بپرس تا پشیمانی نباشد." },
  { e: "💳", cat: TIP_MONEY_SHOP, t: "پرداخت قسطی و اقساط را بگو", d: "Can I pay in installments? / Do you offer a payment plan? برای خریدهای بزرگ، این جمله‌ها را در فروشگاه‌های واقعی تمرین کن." },
  { e: "🏦", cat: TIP_MONEY_SHOP, t: "عبارت‌های بانکی را بشناس", d: "I'd like to open an account. / I'd like to withdraw some money. / What's the exchange rate? این سه جمله در هر بانک یا صرافی به کار می‌آید." },
  { e: "🧾", cat: TIP_MONEY_SHOP, t: "فاکتور رسمی را درخواست کن", d: "Could I have an invoice, please? / Can you make it out to my company? برای کارهای اداری و بازپرداخت هزینه، فاکتور رسمی لازم است." },
  { e: "🧴", cat: TIP_MONEY_SHOP, t: "«به‌اندازه» را با «Do you have it in…» بپرس", d: "Do you have it in a smaller size? / Do you have a bigger one? برای لباس، کفش و ظرف، این دو جمله جای «I want size 42» را می‌گیرد و طبیعی‌تر است." },
  { e: "🏷️", cat: TIP_MONEY_SHOP, t: "«تخفیف» را با عدد بگو", d: "20% off یعنی بیست درصد تخفیف. به‌جای «discount 20%» بگو «20% off» یا «a 20% discount». ترتیب کلمه در انگلیسی مهم است." },
  { e: "💸", cat: TIP_MONEY_SHOP, t: "«پول» را در جمله‌های مختلف به کار ببر", d: "I'm short of money. / I'm saving up for a car. / It costs a fortune. سه عبارت برای سه موقعیت مالی؛ هر کدام را یک بار در مکالمهٔ واقعی بگو." },
  { e: "🧮", cat: TIP_MONEY_SHOP, t: "چانه‌زنی مؤدبانه را تمرین کن", d: "Is there any chance of a discount? / Could you do a better price? این دو جمله مؤدبانه‌تر از «Too expensive» هستند و در بازارهای جهان کار می‌کنند." },

  // ── 🙋 عبارت‌های ضروری روزمره ───────────────────────────────────────────
  { e: "👋", cat: TIP_DAILY_PHRASES, t: "سلام و خداحافظی را کامل یاد بگیر", d: "Hi, how are you? / Good morning. / See you later. / Take care. / Have a good day. هر کدام را با لحن خودش تمرین کن، نه یکنواخت." },
  { e: "🙏", cat: TIP_DAILY_PHRASES, t: "تشکر را با پاسخش جفت کن", d: "Thanks a lot. → You're welcome. / No problem. / My pleasure. اگر فقط «تشکر» را یاد بگیری و پاسخش را ندانی، مکالمه نصفه می‌ماند." },
  { e: "🤔", cat: TIP_DAILY_PHRASES, t: "وقتی نفهمیدی، سه جملهٔ نجات‌بخش", d: "Sorry, I didn't catch that. / Could you say that again? / Could you speak more slowly? این سه جمله را در مکالمهٔ واقعی حفظ کن." },
  { e: "🗣️", cat: TIP_DAILY_PHRASES, t: "«چطور بگویم» را با How do you say بپرس", d: "How do you say «قلم» in English? / What's the English word for…? این سؤال‌ها نشان می‌دهد داری تلاش می‌کنی و مکالمه را زنده نگه می‌دارد." },
  { e: "❓", cat: TIP_DAILY_PHRASES, t: "معنی کلمه را با «What does … mean?» بپرس", d: "What does «abandon» mean? / What's the meaning of this word? این جمله در کلاس و مکالمه پرکاربردترین سؤال است." },
  { e: "🧍", cat: TIP_DAILY_PHRASES, t: "خودت را معرفی کن", d: "Hi, I'm Sara. Nice to meet you. / I'm from Iran. / I'm a student. سه جملهٔ کوتاه که در هر ملاقات تازه لازم می‌شود." },
  { e: "☕", cat: TIP_DAILY_PHRASES, t: "در کافه سفارش بده", d: "I'd like a coffee, please. / Can I have a tea with milk? / For here or to go? «to go» (آمریکا) و «takeaway» (بریتانیا) یعنی بیرون‌بر." },
  { e: "🚌", cat: TIP_DAILY_PHRASES, t: "مسیر را بپرس", d: "Excuse me, how do I get to the station? / Is this the right bus for the airport? / Where's the nearest metro? این سه جمله در هر شهری کار می‌کند." },
  { e: "⏰", cat: TIP_DAILY_PHRASES, t: "دیر رسیدن و عذرخواهی را بگو", d: "Sorry I'm late. / I got stuck in traffic. / It won't happen again. عذرخواهی کوتاه و مشخص، از توضیح طولانی مؤثرتر است." },
  { e: "📱", cat: TIP_DAILY_PHRASES, t: "در تماس تلفنی خودت را معرفی کن", d: "Hello, this is Sara speaking. / Could I speak to Mr. Karimi, please? / Could you hold on a moment? این سه جمله در هر تماس کاری لازم است." },
  { e: "🤝", cat: TIP_DAILY_PHRASES, t: "قرار گذاشتن را بگو", d: "Are you free on Friday? / Let's meet at 5. / Does that work for you? / I'll text you. این چهار جمله یک قرار کامل می‌سازد." },
  { e: "💬", cat: TIP_DAILY_PHRASES, t: "نظرت را مؤدبانه بگو", d: "I think… / In my opinion… / I'm not sure about that. / That's a good point. برای مخالفت، «I'm not sure» نرم‌تر از «No» است." },
  { e: "🙂", cat: TIP_DAILY_PHRASES, t: "موافقت را با درجات مختلف بگو", d: "Exactly. / Absolutely. / I agree. / That's true. / I see what you mean. هر کدام شدت متفاوتی دارد؛ در مکالمه متنوع به کار ببر." },
  { e: "😕", cat: TIP_DAILY_PHRASES, t: "«اشکالی ندارد» را در چهار شکل بگو", d: "It's fine. / No worries. / That's okay. / Don't worry about it. این عبارت‌ها در پاسخ به عذرخواهی به کار می‌آیند و لحن را نرم می‌کنند." },
  { e: "🕐", cat: TIP_DAILY_PHRASES, t: "«الان نه، بعداً» را بگو", d: "Not right now, thanks. / Maybe later. / I'll let you know. این جمله‌ها برای رد کردن مؤدبانه بدون گفتن «No» عالی‌اند." },
  { e: "🎁", cat: TIP_DAILY_PHRASES, t: "تبریک و آرزو را بگو", d: "Congratulations! / Happy birthday! / Good luck! / Get well soon. / Well done! هر کدام موقعیت خودش را دارد؛ اشتباه به کار بردنشان خنده‌دار می‌شود." },
  { e: "😔", cat: TIP_DAILY_PHRASES, t: "همدلی را نشان بده", d: "I'm sorry to hear that. / That's terrible. / I hope it gets better soon. همدلی در انگلیسی کوتاه است؛ جملهٔ طولانی لازم نیست." },
  { e: "📞", cat: TIP_DAILY_PHRASES, t: "پیام را با «Could you…» مؤدبانه کن", d: "Could you call me back? / Could you send me the address? / Would you mind waiting? «Could you» و «Would you mind» دو قالب مؤدبانه‌اند." },
  { e: "🗣️", cat: TIP_DAILY_PHRASES, t: "مکالمه را با «So» و «Anyway» ببند", d: "Anyway, I should go. / So, see you tomorrow. / I'd better get going. این جمله‌ها پایان طبیعی مکالمه‌اند، نه «Goodbye» خشک." },
  { e: "🙋", cat: TIP_DAILY_PHRASES, t: "در کلاس دستت را بلند کن و بپرس", d: "Could you explain that again? / Can I ask a question? / I have a question about… این سه جمله کلاس را برایت امن و فعال می‌کند." },
];
