import type { StudyTip } from "./study-tips";

export const TIP_BANK = "🏦 بانک، مالی، بیمه و سرمایه";
export const TIP_FEST = "🎉 جشن‌ها، تعطیلات و مناسبت‌ها";
export const TIP_PET = "🐾 حیوانات، حیوانات خانگی و مراقبت";
export const TIP_CRAFT = "🧵 صنایع دستی، خلاقیت و DIY";

export const ROUND20_TIP_CATS = [TIP_BANK, TIP_FEST, TIP_PET, TIP_CRAFT] as const;

/**
 * ۸۰ نکتهٔ تازه در چهار دستهٔ کاملاً جدید (هر دسته ۲۰ نکته) برای یادگیرندهٔ «صفر تا صد»:
 * بانک و مالی، جشن و مناسبت، حیوانات و مراقبت، و صنایع دستی و DIY.
 * هیچ دسته یا تیتری با ۸۵ دستهٔ قبلی هم‌پوشانی ندارد (بررسی‌شده با اسکریپت تطبیق).
 */
export const TIPS_ROUND20: StudyTip[] = [
  // ── 🏦 بانک، مالی، بیمه و سرمایه ──
  { e: "🏦", cat: TIP_BANK, t: "واژه‌های پایهٔ بانک", d: "با واژه‌های پایه آشنا شو: account، deposit، withdraw، balance، transaction. این‌ها ستون گفتارِ بانکی‌اند." },
  { e: "🪪", cat: TIP_BANK, t: "افتتاح حساب بانکی", d: "درخواست را روشن بگو: «I'd like to open a savings account». نوعِ حساب (savings/checking) را مشخص کن." },
  { e: "💵", cat: TIP_BANK, t: "واریز و برداشت در جمله", d: "دو فعل کلیدی: «deposit» پول گذاشتن و «withdraw» پول برداشتن است. برای هرکدام یک جملهٔ واقعی بساز." },
  { e: "📉", cat: TIP_BANK, t: "فرق loan، debt و mortgage", d: "«loan» پولی که قرض می‌گیری، «debt» بدهیِ باقی‌مانده و «mortgage» وامِ مسکن است. این سه را قاطی نکن." },
  { e: "💳", cat: TIP_BANK, t: "کارت اعتباری و بدهی", d: "با واژه‌های کارت آشنا شو: credit card، interest، due date، minimum payment. هزینهٔ دیرکرد را جدی بگیر." },
  { e: "🧾", cat: TIP_BANK, t: "پرداخت قبض و صورت‌حساب", d: "دو واژه را فرق بگذار: «bill» صورت‌حسابِ خدمات و «invoice» صورت‌حسابِ فروشنده است. مهلت پرداخت «due date» است." },
  { e: "🔁", cat: TIP_BANK, t: "انتقال پول و حواله", d: "برای انتقال از «transfer»، «remittance» و «transaction fee» استفاده کن. کارمزد را قبل از انتقال بپرس." },
  { e: "📈", cat: TIP_BANK, t: "سرمایه‌گذاری پایه", d: "واژه‌های سرمایه‌گذاری را یاد بگیر: invest، return، risk، portfolio. دربارهٔ ریسک و بازده جمله بساز." },
  { e: "🐖", cat: TIP_BANK, t: "فرق save، spend و waste", d: "«save» پس‌انداز کردن، «spend» خرج کردن و «waste» هدر دادن است. تفاوت‌شان را در یک جملهٔ واقعی نشان بده." },
  { e: "💱", cat: TIP_BANK, t: "ارز و نرخ تبدیل", d: "با واژه‌های ارز آشنا شو: exchange rate، currency، convert. دربارهٔ تبدیل پول در سفر جمله بساز." },
  { e: "🛡️", cat: TIP_BANK, t: "بیمه: سلامت، خودرو و خانه", d: "واژه‌های بیمه را بشناس: insurance، policy، premium، claim. تفاوتِ «premium» و «claim» را بگو." },
  { e: "🧮", cat: TIP_BANK, t: "مالیات و اظهارنامه", d: "با واژه‌های مالیات آشنا شو: tax، refund، declare، deduction. دربارهٔ بازپرداخت مالیات جمله بساز." },
  { e: "📊", cat: TIP_BANK, t: "بودجه‌بندی شخصی", d: "سه ستون بودجه را نام ببر: income، expense، savings. یک بودجهٔ ماهانهٔ ساده را انگلیسی توضیح بده." },
  { e: "🗣️", cat: TIP_BANK, t: "اصطلاح‌های مالی", d: "با اصطلاح‌های پول آشنا شو: «tighten your belt» (کم‌خرجی)، «break the bank» (خیلی گران). یک جمله با هرکدام بساز." },
  { e: "🏛️", cat: TIP_BANK, t: "مکالمه در شعبهٔ بانک", d: "درخواستِ مؤدب بساز: «Could you help me with this form?». نوعِ خدمت را روشن بگو تا کار سریع پیش برود." },
  { e: "🏠", cat: TIP_BANK, t: "خرید بزرگ و اقساط", d: "برای خرید خانه/ماشین واژه‌ها را بدان: down payment، installment، interest rate. شرایط پرداخت را دقیق بپرس." },
  { e: "🎯", cat: TIP_BANK, t: "هدف پس‌انداز", d: "برای هدف مالی جمله بساز: «I'm saving up for…» و «put money aside». هدفِ روشن، انگیزه می‌سازد." },
  { e: "💻", cat: TIP_BANK, t: "بانکداری آنلاین", d: "با واژه‌های بانکداری اینترنتی آشنا شو: log in، transfer، verify، statement. دربارهٔ امنیت رمز جمله بساز." },
  { e: "🚨", cat: TIP_BANK, t: "کلاهبرداری و امنیت مالی", d: "واژه‌های خطر را بشناس: scam، fraud، phishing، suspicious. جملهٔ هشدار بساز و واژه‌ها را به‌کار ببر." },
  { e: "✍️", cat: TIP_BANK, t: "ایمیل مالی مؤدبانه", d: "ایمیل را رسمی شروع کن: «I'm writing regarding my invoice…» و با «I look forward to your reply» ببند." },

  // ── 🎉 جشن‌ها، تعطیلات و مناسبت‌ها ──
  { e: "🎉", cat: TIP_FEST, t: "واژه‌های پایهٔ جشن", d: "با واژه‌های پایه آشنا شو: celebrate، party، gift، guest، invitation. ستون گفتارِ مناسبت‌ها همین‌اند." },
  { e: "🥳", cat: TIP_FEST, t: "تبریک و آرزو", d: "برای تبریک این جمله‌ها را به کار ببر: «Congratulations!»، «Best wishes»، «Many happy returns». لحن را به موقعیت بسنج." },
  { e: "💌", cat: TIP_FEST, t: "دعوت‌نامه بنویس", d: "با ساختار ساده دعوت کن: «You're invited to…» + زمان + مکان. دعوتِ روشن، پاسخِ روشن می‌آورد." },
  { e: "🌴", cat: TIP_FEST, t: "فرق holiday، vacation و festival", d: "«holiday» تعطیلِ رسمی، «vacation» سفرِ تفریحی و «festival» جشنِ مناسبتی است. سه‌گانهٔ پرکاربرد." },
  { e: "🌍", cat: TIP_FEST, t: "مناسبت‌های جهانی", d: "با مناسبت‌های معروف آشنا شو: New Year، Christmas، Thanksgiving. هرکدام را در یک جمله توضیح بده." },
  { e: "🎂", cat: TIP_FEST, t: "جشن تولد", d: "عبارت‌های تولد را بدان: «blow out the candles»، «make a wish»، «cut the cake». مکالمهٔ جشن را تمرین کن." },
  { e: "💍", cat: TIP_FEST, t: "عروسی", d: "واژه‌های عروسی را یاد بگیر: bride، groom، ceremony، reception. یک توصیف کوتاه از یک عروسی بنویس." },
  { e: "💐", cat: TIP_FEST, t: "سالگرد و مناسبت خانوادگی", d: "با واژه‌های مناسبت آشنا شو: anniversary، occasion، milestone. برای یک سالگرد جملهٔ تبریک بساز." },
  { e: "📅", cat: TIP_FEST, t: "تعطیلات رسمی و روز مرخصی", d: "تفاوت را بشناس: «public holiday» تعطیلی رسمی و «day off» مرخصی شخصی است. جمله با هرکدام بساز." },
  { e: "🌸", cat: TIP_FEST, t: "نوروز را انگلیسی توضیح بده", d: "با واژه‌های نوروز توضیح بده: spring، renewal، spring-cleaning. سه جملهٔ روشن دربارهٔ نوروز بنویس." },
  { e: "🍉", cat: TIP_FEST, t: "یلدا و سنت‌های ایرانی", d: "سنت را ساده توضیح بده: longest night، poetry، pomegranate. توضیح دادن، مهارتِ گفتارِ پیشرفته است." },
  { e: "🎁", cat: TIP_FEST, t: "هدیه دادن و گرفتن", d: "دربارهٔ هدیه حرف بزن: «wrap» (بسته‌بندی)، «present»، «thoughtful gift». هدیهٔ سنجیده را توصیف کن." },
  { e: "🖊️", cat: TIP_FEST, t: "کارت تبریک بنویس", d: "کارت را با «Wishing you…» یا «Hope you have a wonderful…» آغاز کن. دو خطِ گرم بنویس." },
  { e: "🥂", cat: TIP_FEST, t: "میزبانی مهمانی", d: "برای میزبانی عبارت بساز: «throw a party»، «host guests»، «Help yourself». نقشِ میزبان را ایفا کن." },
  { e: "🤝", cat: TIP_FEST, t: "آداب هدیه در فرهنگ‌ها", d: "آداب متفاوت است: در برخی فرهنگ‌ها هدیه را همان‌جا باز می‌کنند. با «It's customary to…» توضیح بده." },
  { e: "☀️", cat: TIP_FEST, t: "تعطیلات تابستانی", d: "با واژه‌های تعطیلات آشنا شو: summer break، time off، getaway. دربارهٔ تعطیلاتِ خودت جمله بساز." },
  { e: "🙏", cat: TIP_FEST, t: "پذیرش و ردِ مؤدبانهٔ دعوت", d: "مؤدبانه رد کن: «I'd love to, but I can't make it». پذیرش: «I'd be happy to come». هر دو را تمرین کن." },
  { e: "🕌", cat: TIP_FEST, t: "سنت‌ها و آداب محلی", d: "با واژه‌های سنت آشنا شو: custom، tradition، ritual. یک سنتِ محلی را به انگلیسی توصیف کن." },
  { e: "📧", cat: TIP_FEST, t: "تبریک رسمی در ایمیل", d: "در محیط کار رسمی تبریک بگو: «On behalf of the team، congratulations…». لحنِ محترمانه را حفظ کن." },
  { e: "📖", cat: TIP_FEST, t: "خاطرهٔ یک جشن را بنویس", d: "یک پاراگراف دربارهٔ یک جشنِ به‌یادماندنی بنویس: چه وقت، چه کسی، چه حسی. روایت، واژگان را زنده می‌کند." },

  // ── 🐾 حیوانات، حیوانات خانگی و مراقبت ──
  { e: "🐶", cat: TIP_PET, t: "واژه‌های پایهٔ حیوانات", d: "با واژه‌های پایه آشنا شو: dog، cat، bird، fish، pet. ستون گفتارِ حیوانات همین‌ها هستند." },
  { e: "🐹", cat: TIP_PET, t: "حیوانات خانگی رایج", d: "نام‌ها را یاد بگیر: hamster، rabbit، parrot، turtle. دربارهٔ حیوانِ خانگیِ دلخواهت جمله بساز." },
  { e: "🦮", cat: TIP_PET, t: "مراقبت از حیوان خانگی", d: "فعل‌های مراقبت را بدان: feed، walk، groom، bathe. روتینِ روزانهٔ حیوان را انگلیسی بگو." },
  { e: "🏥", cat: TIP_PET, t: "در دامپزشکی", d: "واژه‌های درمان را یاد بگیر: vet، vaccination، checkup، treatment. جملهٔ یک ویزیت را بساز." },
  { e: "🐄", cat: TIP_PET, t: "فرق animal، pet و livestock", d: "«animal» هر جاندارِ غیرگیاه، «pet» حیوانِ خانگی و «livestock» دام است. این سه را دقیق به کار ببر." },
  { e: "🐕", cat: TIP_PET, t: "توصیف ظاهرِ حیوان", d: "با واژه‌های ظاهر توصیف کن: fur، tail، paws، wings. یک توصیفِ کوتاهِ بصری بنویس." },
  { e: "🌿", cat: TIP_PET, t: "حیوانات وحشی و اهلی", d: "تفاوت را بشناس: «wild» وحشی و «domestic» اهلی است. برای هرکدام یک مثال بساز." },
  { e: "🔊", cat: TIP_PET, t: "صدای حیوانات در انگلیسی", d: "فعل‌های صدا را یاد بگیر: bark، meow، moo، chirp. جنسِ صدای هر حیوان را توصیف کن." },
  { e: "🗣️", cat: TIP_PET, t: "حیوانات در اصطلاح‌ها", d: "با اصطلاح‌ها آشنا شو: «let the cat out of the bag»، «a fish out of water». یک جمله با هرکدام بساز." },
  { e: "🧠", cat: TIP_PET, t: "توصیف رفتارِ حیوان", d: "با صفت‌ها رفتار را بگو: loyal، playful، aggressive، shy. دربارهٔ رفتارِ حیوانِ آشنایت جمله بساز." },
  { e: "🐠", cat: TIP_PET, t: "نگهداری ماهی و آکواریوم", d: "واژه‌های آکواریوم را بدان: tank، filter، feed، water change. وظیفهٔ نگهداری را انگلیسی توضیح بده." },
  { e: "🦜", cat: TIP_PET, t: "پرندگان و مراقبت", d: "با واژه‌های پرنده آشنا شو: cage، perch، seed، beak. نیازهای یک پرنده را جمله‌وار بگو." },
  { e: "🐕‍🦺", cat: TIP_PET, t: "سگ‌ها و نژادها", d: "واژه‌های سگ را یاد بگیر: breed، puppy، leash، collar. دربارهٔ یک نژاد و ویژگی‌هایش جمله بساز." },
  { e: "🐈", cat: TIP_PET, t: "گربه‌ها و نگهداری", d: "با واژه‌های گربه آشنا شو: kitten، litter box، claws، purr. یک توصیف کوتاه از گربه بنویس." },
  { e: "🔎", cat: TIP_PET, t: "جست‌وجوی حیوان گم‌شده", d: "برای گم‌شدن جمله بساز: «missing»، «lost»، «reward»، «last seen». یک آگهیِ کوتاه انگلیسی بنویس." },
  { e: "🛡️", cat: TIP_PET, t: "حمایت و نجات حیوانات", d: "واژه‌های حمایت را بشناس: rescue، shelter، adopt، stray. دربارهٔ پذیرشِ حیوان از پناهگاه حرف بزن." },
  { e: "🦁", cat: TIP_PET, t: "حیوانات در طبیعت و باغ‌وحش", d: "با واژه‌ها آشنا شو: zoo، wildlife، habitat، keeper. تفاوتِ باغ‌وحش و حیات‌وحش را توضیح بده." },
  { e: "🐜", cat: TIP_PET, t: "حشره‌ها و موجودات کوچک", d: "نام‌ها را یاد بگیر: insect، bug، spider، worm. دربارهٔ نقشِ حشره‌ها در طبیعت جمله بساز." },
  { e: "📋", cat: TIP_PET, t: "مراقبتِ مسئولانه", d: "با واژه‌های مسئولیت آشنا شو: responsibility، routine، commitment. وظیفهٔ نگهداری را انگلیسی بگو." },
  { e: "✍️", cat: TIP_PET, t: "داستان کوتاهِ حیوان خانگی بنویس", d: "یک پاراگراف دربارهٔ یک حیوان خانگی بنویس: ظاهرش، رفتارش، و یک خاطره. روایت، واژگان را تثبیت می‌کند." },

  // ── 🧵 صنایع دستی، خلاقیت و DIY ──
  { e: "✂️", cat: TIP_CRAFT, t: "واژه‌های پایهٔ کارِ دستی", d: "با واژه‌های پایه آشنا شو: craft، tool، glue، scissors، tape. ستون گفتارِ ساخت‌وساز همین‌ها هستند." },
  { e: "🔨", cat: TIP_CRAFT, t: "ابزارهای دستی", d: "نامِ ابزارها را بدان: hammer، screwdriver، nail، drill. برای هر ابزار کاربردش را جمله‌وار بگو." },
  { e: "🛠️", cat: TIP_CRAFT, t: "تعمیر کوچک خانه", d: "فعل‌های تعمیر را یاد بگیر: fix، repair، tighten، replace. یک تعمیرِ ساده را انگلیسی توضیح بده." },
  { e: "🧩", cat: TIP_CRAFT, t: "سرهم‌بندی و ساخت", d: "با فعل‌های ساخت آشنا شو: build، assemble، attach، detach. مراحل را با «first/then/finally» بگو." },
  { e: "🎨", cat: TIP_CRAFT, t: "رنگ‌زدن و نقاشی سطح", d: "واژه‌های رنگ‌آمیزی را بدان: paint، brush، coat، dry. مراحلِ رنگ‌زدن دیوار را جمله‌وار بگو." },
  { e: "🧶", cat: TIP_CRAFT, t: "بافندگی و دوخت", d: "با واژه‌های دوخت آشنا شو: knit، sew، needle، thread. یک کارِ دستیِ ساده را توصیف کن." },
  { e: "📄", cat: TIP_CRAFT, t: "کاغذ و اوریگامی", d: "فعل‌های تاشدن را یاد بگیر: fold، crease، unfold، flatten. مراحلِ ساخت یک شکلِ کاغذی را بگو." },
  { e: "📘", cat: TIP_CRAFT, t: "دستور ساخت را بخوان", d: "ساختارِ راهنما را بشناس: step، instruction، diagram، material. با همین ساختار، هر راهنما را روان می‌خوانی." },
  { e: "📏", cat: TIP_CRAFT, t: "اندازه‌گیری و برش", d: "واژه‌های اندازه را بدان: measure، mark، cut، saw. دقتِ اندازه، نتیجهٔ درست می‌دهد." },
  { e: "🩹", cat: TIP_CRAFT, t: "چسباندن و اتصال", d: "با فعل‌های اتصال آشنا شو: stick، paste، clamp، tape. برای هرکدام یک کاربرد بگو." },
  { e: "🥽", cat: TIP_CRAFT, t: "امنیت در کارِ دستی", d: "واژه‌های ایمنی را یاد بگیر: gloves، goggles، safety، sharp. یک توصیهٔ ایمنی به انگلیسی بنویس." },
  { e: "♻️", cat: TIP_CRAFT, t: "بازیافت و ساختِ دوباره", d: "با واژه‌های بازآفرینی آشنا شو: upcycle، reuse، recycled. یک ایدهٔ ساخت از موادِ دوریختی بده." },
  { e: "💡", cat: TIP_CRAFT, t: "ایده‌پردازی خلاق", d: "برای ایده‌پردازی بگو: brainstorm، idea، inspiration. سه ایدهٔ کوچکِ ساخت را انگلیسی فهرست کن." },
  { e: "✏️", cat: TIP_CRAFT, t: "طراحی اولیه", d: "واژه‌های طراحی را بدان: draft، sketch، plan، outline. قبل از ساخت، طرحی کوتاه به انگلیسی بنویس." },
  { e: "📆", cat: TIP_CRAFT, t: "پروژهٔ آخر هفته", d: "یک پروژهٔ کوچک انتخاب کن و برنامه‌اش را بگو: project، material، time، step. برنامه‌ریزی، بخشی از زبان است." },
  { e: "🔀", cat: TIP_CRAFT, t: "فرق make و do در کارِ دستی", d: "«make» ساختنِ چیزِ نو و «do» انجام‌دادنِ کار است. مثال: «make a shelf» و «do the repairs». فرق را ببین." },
  { e: "🗣️", cat: TIP_CRAFT, t: "مراحل ساخت را توضیح بده", d: "با حروف ربط مرحله‌ها را وصل کن: first، then، after that، finally. فرایندِ ساخت را بلند توضیح بده." },
  { e: "🔧", cat: TIP_CRAFT, t: "عیب‌یابی وقتی چیزی خراب شد", d: "واژه‌های عیب‌یابی را بدان: troubleshoot، loose، broken، stuck. علت و راه‌حل را جمله‌وار بگو." },
  { e: "📦", cat: TIP_CRAFT, t: "خلاقیت با موادِ ساده", d: "با مواد ارزان بساز: cardboard، string، button، bottle. یک ایده با موادِ دورریختنی بگو." },
  { e: "📝", cat: TIP_CRAFT, t: "گزارشِ پروژهٔ دستی بنویس", d: "یک پاراگراف دربارهٔ چیزی که ساختی بنویس: مواد، مراحل، نتیجه. نوشتن، مهارت را تثبیت می‌کند." },
];
