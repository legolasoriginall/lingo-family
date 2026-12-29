import type { StudyTip } from "./study-tips";

export const TIP_ONSHOP = "🛒 خرید آنلاین، فروشگاه و تجارت الکترونیک";
export const TIP_SCHOLAR = "🎓 تحصیل در خارج، بورسیه و پذیرش";
export const TIP_REPAIR = "🔧 تعمیر، ابزار و نگهداری خانه";
export const TIP_TRANSIT = "🚆 راه‌آهن، مترو و حمل‌ونقل عمومی";

export const ROUND26_TIP_CATS = [TIP_ONSHOP, TIP_SCHOLAR, TIP_REPAIR, TIP_TRANSIT] as const;

/**
 * ۸۰ نکتهٔ تازه در چهار دستهٔ کاملاً جدید (هر دسته ۲۰ نکته) برای یادگیرندهٔ «صفر تا صد»:
 * خرید آنلاین، تحصیل در خارج، تعمیر و نگهداری خانه، و حمل‌ونقل عمومی.
 * هیچ دسته یا تیتری با ۱۰۹ دستهٔ قبلی هم‌پوشانی ندارد (بررسی‌شده با اسکریپت تطبیق).
 */
export const TIPS_ROUND26: StudyTip[] = [
  // ── 🛒 خرید آنلاین، فروشگاه و تجارت الکترونیک ──
  { e: "🛒", cat: TIP_ONSHOP, t: "واژه‌های پایهٔ خرید آنلاین", d: "با واژه‌های پایه آشنا شو: order، cart، checkout، buy. ستون گفتارِ خرید همین‌هاست." },
  { e: "👤", cat: TIP_ONSHOP, t: "ساخت حساب کاربری فروشگاه", d: "واژه‌ها را بدان: sign up، account، password، profile. مراحل ساخت حساب را بگو." },
  { e: "🔎", cat: TIP_ONSHOP, t: "جست‌وجو و فیلتر محصول", d: "با واژه‌ها آشنا شو: search، filter، category، sort. یک محصول را جست‌وجو کن." },
  { e: "⚖️", cat: TIP_ONSHOP, t: "مقایسهٔ محصولات در فروشگاه", d: "واژه‌ها را بدان: compare، review، rating، feature. دو محصول را مقایسه کن." },
  { e: "🧺", cat: TIP_ONSHOP, t: "افزودن به سبد خرید", d: "با واژه‌ها آشنا شو: cart، add، quantity، remove. سبد خریدت را توضیح بده." },
  { e: "💳", cat: TIP_ONSHOP, t: "تسویه و پرداخت سفارش", d: "واژه‌های پرداخت را یاد بگیر: checkout، pay، card، coupon. یک سفارش را نهایی کن." },
  { e: "💰", cat: TIP_ONSHOP, t: "روش‌های پرداخت آنلاین", d: "با واژه‌ها آشنا شو: wallet، cash on delivery، transfer، gateway. روش دلخواهت را بگو." },
  { e: "🏷️", cat: TIP_ONSHOP, t: "تخفیف و کد تخفیف", d: "واژه‌ها را بدان: discount، coupon، promo، sale. دربارهٔ یک تخفیف بپرس." },
  { e: "🚚", cat: TIP_ONSHOP, t: "هزینه و روش ارسال", d: "با واژه‌ها آشنا شو: shipping، delivery fee، express، free. زمانِ ارسال را بپرس." },
  { e: "📦", cat: TIP_ONSHOP, t: "پیگیری سفارش", d: "واژه‌ها را بدان: tracking، status، shipped، arrived. وضعیت سفارشت را توضیح بده." },
  { e: "↩️", cat: TIP_ONSHOP, t: "مرجوعی و بازگشت کالا", d: "با واژه‌ها آشنا شو: return، refund، exchange، policy. یک مرجوعی را درخواست کن." },
  { e: "🎧", cat: TIP_ONSHOP, t: "پشتیبانی مشتری فروشگاه", d: "واژه‌ها را بدان: support، ticket، live chat، help. یک مشکل را به پشتیبانی بگو." },
  { e: "⭐", cat: TIP_ONSHOP, t: "نظر و امتیاز دادن", d: "با واژه‌ها آشنا شو: review، rate، feedback، comment. یک نظر کوتاه بنویس." },
  { e: "📣", cat: TIP_ONSHOP, t: "فروش و بازاریابی آنلاین", d: "واژه‌ها را بدان: sell، promote، campaign، audience. یک کمپین ساده را توصیف کن." },
  { e: "📊", cat: TIP_ONSHOP, t: "قیمت‌گذاری، سود و حاشیه", d: "با واژه‌ها آشنا شو: cost، profit، margin، overhead. سود یک محصول را حساب کن." },
  { e: "🔐", cat: TIP_ONSHOP, t: "امنیت پرداخت و کلاهبرداری", d: "واژه‌ها را بدان: secure، encryption، fraud، scam. نشانه‌های فروشگاه جعلی را بگو." },
  { e: "⚡", cat: TIP_ONSHOP, t: "حراج و کمپین فصلی", d: "با واژه‌ها آشنا شو: deal، limited، flash sale، bundle. یک حراج را توصیف کن." },
  { e: "🧠", cat: TIP_ONSHOP, t: "اشتباه‌های رایج در خرید انگلیسی", d: "«buy me this» را در انگلیسی استاندارد با «buy this for me» بگو؛ فعل و مفعول را درست مرتب کن." },
  { e: "💬", cat: TIP_ONSHOP, t: "جمله‌های کاربردی خرید", d: "عبارت بساز: «I'd like to order…»، «Is this in stock؟»، «Can I get a refund؟»." },
  { e: "✍️", cat: TIP_ONSHOP, t: "نوشتن ایمیل پیگیری سفارش", d: "یک ایمیل کوتاه بنویس: شمارهٔ سفارش، مشکل، درخواست. لحن مؤدب را تمرین کن." },

  // ── 🎓 تحصیل در خارج، بورسیه و پذیرش ──
  { e: "🎓", cat: TIP_SCHOLAR, t: "واژه‌های پایهٔ تحصیل در خارج", d: "با واژه‌های پایه آشنا شو: university، degree، admission، scholarship. ستون گفتارِ تحصیل همین‌هاست." },
  { e: "🏫", cat: TIP_SCHOLAR, t: "انتخاب رشته و دانشگاه", d: "واژه‌ها را بدان: major، program، campus، ranking. رشته و دانشگاه هدف را توصیف کن." },
  { e: "📄", cat: TIP_SCHOLAR, t: "مدارک و ریزنمرات", d: "با واژه‌ها آشنا شو: transcript، diploma، certificate، GPA. مدارکت را فهرست کن." },
  { e: "📝", cat: TIP_SCHOLAR, t: "آزمون‌های ورودی بین‌المللی", d: "واژه‌ها را بدان: IELTS، TOEFL، GRE، SAT. بخش‌های یک آزمون را توضیح بده." },
  { e: "✒️", cat: TIP_SCHOLAR, t: "انگیزه‌نامه و بیانیهٔ هدف", d: "با واژه‌ها آشنا شو: statement of purpose، motivation، goal، fit. یک پاراگراف انگیزه بنویس." },
  { e: "🤝", cat: TIP_SCHOLAR, t: "توصیه‌نامه", d: "واژه‌ها را بدان: recommendation letter، referee، professor، endorse. از استاد توضیحِ درخواست را بپرس." },
  { e: "📋", cat: TIP_SCHOLAR, t: "رزومهٔ تحصیلی و CV", d: "با واژه‌ها آشنا شو: education، experience، skill، achievement. یک رزومهٔ ساده بساز." },
  { e: "🎁", cat: TIP_SCHOLAR, t: "بورسیه و کمک‌هزینه", d: "واژه‌ها را بدان: scholarship، grant، fellowship، stipend. شرایط یک بورسیه را بخوان." },
  { e: "🖥️", cat: TIP_SCHOLAR, t: "فرم درخواست پذیرش", d: "با واژه‌ها آشنا شو: application، deadline، portal، submit. مهلت‌ها را یادداشت کن." },
  { e: "🎤", cat: TIP_SCHOLAR, t: "مصاحبهٔ پذیرش", d: "واژه‌ها را بدان: interview، question، answer، confidence. به سه سؤال رایج جواب بده." },
  { e: "🛂", cat: TIP_SCHOLAR, t: "ویزای دانشجویی", d: "با واژه‌ها آشنا شو: visa، sponsor، document، appointment. مدارک ویزا را فهرست کن." },
  { e: "💵", cat: TIP_SCHOLAR, t: "شهریه و بودجهٔ تحصیل", d: "واژه‌ها را بدان: tuition، fees، living cost، budget. یک بودجهٔ ماهانه بساز." },
  { e: "🏠", cat: TIP_SCHOLAR, t: "اقامت و خوابگاه دانشجویی", d: "با واژه‌ها آشنا شو: dorm، housing، rent، roommate. محل سکونتت را توصیف کن." },
  { e: "🎉", cat: TIP_SCHOLAR, t: "زندگی دانشجویی در پردیس", d: "واژه‌ها را بدان: campus life، club، society، event. یک رویداد دانشگاهی را بگو." },
  { e: "🗂️", cat: TIP_SCHOLAR, t: "ثبت‌نام در کلاس و درس", d: "با واژه‌ها آشنا شو: enroll، course، credit، semester. برنامهٔ ترم را بچین." },
  { e: "👩‍🏫", cat: TIP_SCHOLAR, t: "استاد، درس و تمرین", d: "واژه‌ها را بدان: professor، lecture، seminar، assignment. یک تمرین را توضیح بده." },
  { e: "📚", cat: TIP_SCHOLAR, t: "پژوهش، مقاله و پایان‌نامه", d: "با واژه‌ها آشنا شو: research، paper، thesis، citation. عنوان یک پژوهش را بگو." },
  { e: "🗣️", cat: TIP_SCHOLAR, t: "ارائه و سمینار دانشگاهی", d: "واژه‌ها را بدان: presentation، discussion، question، feedback. آغاز یک ارائه را بگو." },
  { e: "⚠️", cat: TIP_SCHOLAR, t: "اشتباه‌های رایج در پروندهٔ پذیرش", d: "متنِ انگیزه‌نامه را خودت بنویس و از کپی ممنوع؛ اصالت و دقت به‌جای عبارات کلیشه‌ای." },
  { e: "💬", cat: TIP_SCHOLAR, t: "جمله‌های کاربردی درخواست پذیرش", d: "عبارت بساز: «I am writing to apply for…»، «I would like to inquire about…»." },

  // ── 🔧 تعمیر، ابزار و نگهداری خانه ──
  { e: "🔧", cat: TIP_REPAIR, t: "واژه‌های پایهٔ ابزار و تعمیر", d: "با واژه‌های پایه آشنا شو: tool، repair، fix، maintain. ستون گفتارِ تعمیر همین‌هاست." },
  { e: "🔨", cat: TIP_REPAIR, t: "ابزار دستی", d: "واژه‌ها را بدان: hammer، screwdriver، wrench، pliers. ابزارها را نام ببر." },
  { e: "🪚", cat: TIP_REPAIR, t: "ابزار برقی", d: "با واژه‌ها آشنا شو: drill، saw، sander، grinder. کاربرد هر ابزار را بگو." },
  { e: "🚿", cat: TIP_REPAIR, t: "لوله‌کشی و رفع نشتی", d: "واژه‌ها را بدان: pipe، leak، faucet، drain. یک نشتی را توصیف کن." },
  { e: "💡", cat: TIP_REPAIR, t: "برق و سیم‌کشی", d: "با واژه‌ها آشنا شو: wire، socket، plug، breaker. یک مشکل برقی را توضیح بده." },
  { e: "🎨", cat: TIP_REPAIR, t: "رنگ و نقاشی دیوار", d: "واژه‌ها را بدان: paint، brush، roller، coat. مراحل رنگ‌آمیزی را بگو." },
  { e: "🪵", cat: TIP_REPAIR, t: "نجاری و کار با چوب", d: "با واژه‌ها آشنا شو: wood، nail، screw، glue. ساخت یک قفسه را توصیف کن." },
  { e: "🪑", cat: TIP_REPAIR, t: "تعمیر مبلمان و وسایل", d: "واژه‌ها را بدان: chair، table، tighten، replace. یک وسیلهٔ شکسته را بگو." },
  { e: "🧺", cat: TIP_REPAIR, t: "سرویس لوازم خانگی", d: "با واژه‌ها آشنا شو: appliance، washing machine، fridge، oven. یک وسیله را سرویس کن." },
  { e: "❄️", cat: TIP_REPAIR, t: "کولر و سیستم گرمایش", d: "واژه‌ها را بدان: AC، heater، filter، thermostat. تنظیم دما را بگو." },
  { e: "🚗", cat: TIP_REPAIR, t: "تعمیرات پایهٔ خودرو", d: "با واژه‌ها آشنا شو: engine، tire، brake، oil. یک مشکل ماشین را توضیح بده." },
  { e: "🗓️", cat: TIP_REPAIR, t: "نگهداری دوره‌ای خانه", d: "واژه‌ها را بدان: maintenance، schedule، check، replace. یک چک‌لیست ساده بساز." },
  { e: "💧", cat: TIP_REPAIR, t: "رطوبت، کپک و عایق‌کاری", d: "با واژه‌ها آشنا شو: damp، mold، seal، waterproof. راهِ رفعِ رطوبت را بگو." },
  { e: "🔒", cat: TIP_REPAIR, t: "قفل و امنیت خانه", d: "واژه‌ها را بدان: lock، key، alarm، camera. یک توصیهٔ امنیتی بده." },
  { e: "🌿", cat: TIP_REPAIR, t: "باغ و فضای سبز خانه", d: "با واژه‌ها آشنا شو: garden، lawn، mow، prune. نگهداری باغچه را توصیف کن." },
  { e: "🧽", cat: TIP_REPAIR, t: "تمیزکاری و نظافت خانه", d: "واژه‌ها را بدان: clean، scrub، vacuum، tidy. برنامهٔ نظافت را بگو." },
  { e: "☎️", cat: TIP_REPAIR, t: "سفارش تعمیرکار", d: "با واژه‌ها آشنا شو: handyman، plumber، electrician، appointment. یک نوبت رزرو کن." },
  { e: "🗣️", cat: TIP_REPAIR, t: "توضیح مشکل به تعمیرکار", d: "عبارت بساز: «The sink is leaking»، «It won't turn on»، «It's making a noise»." },
  { e: "🧠", cat: TIP_REPAIR, t: "اشتباه‌های رایج در توصیف خرابی", d: "از «broken» برای چیزِ خراب و از «doesn't work» برای کارنکردن استفاده کن؛ فعل را درست بگو." },
  { e: "💬", cat: TIP_REPAIR, t: "جمله‌های کاربردی تعمیر", d: "عبارت بساز: «Could you fix…؟»، «How much will it cost؟»، «When can you come؟»." },

  // ── 🚆 راه‌آهن، مترو و حمل‌ونقل عمومی ──
  { e: "🚆", cat: TIP_TRANSIT, t: "واژه‌های پایهٔ حمل‌ونقل عمومی", d: "با واژه‌های پایه آشنا شو: train، bus، metro، ride. ستون گفتارِ سفرِ شهری همین‌هاست." },
  { e: "🎫", cat: TIP_TRANSIT, t: "خرید بلیت حمل‌ونقل", d: "واژه‌ها را بدان: ticket، fare، one-way، return. یک بلیت را درخواست کن." },
  { e: "🚉", cat: TIP_TRANSIT, t: "ایستگاه، خط و سکو", d: "با واژه‌ها آشنا شو: station، line، platform، direction. ایستگاهت را توصیف کن." },
  { e: "🕐", cat: TIP_TRANSIT, t: "زمان‌بندی حرکت و رسیدن", d: "واژه‌ها را بدان: timetable، departure، arrival، delay. زمان حرکت را بپرس." },
  { e: "🚇", cat: TIP_TRANSIT, t: "مترو و نقشهٔ خطوط", d: "با واژه‌ها آشنا شو: metro، subway، map، transfer. مسیرت را روی نقشه بگو." },
  { e: "🚌", cat: TIP_TRANSIT, t: "اتوبوس و ایستگاه اتوبوس", d: "واژه‌ها را بدان: bus stop، route، pass، board. سوارِ کدام اتوبوس می‌شوی؟" },
  { e: "🚕", cat: TIP_TRANSIT, t: "تاکسی و اپلیکیشن سفر", d: "با واژه‌ها آشنا شو: taxi، cab، ride-hailing، fare. یک مقصد را به راننده بگو." },
  { e: "🛤️", cat: TIP_TRANSIT, t: "سفر با قطار", d: "واژه‌ها را بدان: rail، carriage، seat، berth. یک سفر ریلی را توصیف کن." },
  { e: "✈️", cat: TIP_TRANSIT, t: "پرواز و فرودگاه", d: "با واژه‌ها آشنا شو: flight، gate، boarding، luggage. مراحل سفر هوایی را بگو." },
  { e: "🧾", cat: TIP_TRANSIT, t: "کنترل بلیت و بازرسی", d: "واژه‌ها را بدان: ticket check، inspector، fine، valid. یک بلیت معتبر را نشان بده." },
  { e: "🔁", cat: TIP_TRANSIT, t: "تغییر، تأخیر و کنسلی سفر", d: "با واژه‌ها آشنا شو: delay، cancel، reschedule، refund. یک تغییر برنامه را بگو." },
  { e: "🔗", cat: TIP_TRANSIT, t: "مسیر و اتصال خطوط", d: "واژه‌ها را بدان: route، connection، transfer، interchange. یک اتصال را توضیح بده." },
  { e: "🧭", cat: TIP_TRANSIT, t: "پرسیدن مسیر", d: "عبارت بساز: «How do I get to…؟»، «Which line goes to…؟»، «Where do I transfer؟»." },
  { e: "📢", cat: TIP_TRANSIT, t: "اعلام ایستگاه بعدی", d: "با واژه‌ها آشنا شو: next stop، get on، get off، announcement. یک اعلام را بازگو کن." },
  { e: "🆘", cat: TIP_TRANSIT, t: "کمک گرفتن در سفر", d: "واژه‌ها را بدان: help، lost، information، staff. یک درخواست کمک بساز." },
  { e: "🧳", cat: TIP_TRANSIT, t: "چمدان و بسته در سفر", d: "با واژه‌ها آشنا شو: luggage، backpack، locker، carry. جابه‌جایی چمدان را بگو." },
  { e: "🧠", cat: TIP_TRANSIT, t: "اشتباه‌های رایج در گفتن مسیر", d: "«go to home» نادرست است؛ بگو «go home». حرف اضافهٔ درست را در جمله‌های مسیر رعایت کن." },
  { e: "💬", cat: TIP_TRANSIT, t: "جمله‌های کاربردی در ایستگاه", d: "عبارت بساز: «A ticket to…, please»، «Is this seat taken؟»، «Does this go to…؟»." },
  { e: "📱", cat: TIP_TRANSIT, t: "خرید بلیت آنلاین و کد QR", d: "واژه‌ها را بدان: app، e-ticket، QR code، scan. یک بلیت دیجیتال را توضیح بده." },
  { e: "🕰️", cat: TIP_TRANSIT, t: "نکات سفر شهری", d: "با واژه‌ها آشنا شو: rush hour، off-peak، zone، pass. بهترین زمان سفر را بگو." },
];
