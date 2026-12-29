import type { StudyTip } from "./study-tips";

export const TIP_CODE = "🖥️ برنامه‌نویسی، کدنویسی و نرم‌افزار";
export const TIP_SEW = "🧵 خیاطی، دوخت و طراحی لباس";
export const TIP_DENTAL = "🦷 دندان‌پزشکی، بهداشت دهان و دندان";
export const TIP_AQUARIUM = "🐠 آکواریوم، ماهی زینتی و آبزیان خانگی";

export const ROUND37_TIP_CATS = [TIP_CODE, TIP_SEW, TIP_DENTAL, TIP_AQUARIUM] as const;

/**
 * ۸۰ نکتهٔ تازه در چهار دستهٔ کاملاً جدید (هر دسته ۲۰ نکته):
 * برنامه‌نویسی، خیاطی، دندان‌پزشکی و آکواریوم.
 * هیچ دسته یا تیتری با ۱۵۳ دستهٔ قبلی هم‌پوشانی ندارد (بررسی‌شده با اسکریپت تکرار).
 */
export const TIPS_ROUND37: StudyTip[] = [
  // ── 🖥️ برنامه‌نویسی، کدنویسی و نرم‌افزار ──
  { e: "💻", cat: TIP_CODE, t: "واژه‌های پایهٔ کدنویسی", d: "واژه‌ها: code، bug، loop، run. یک برنامهٔ کوچک را توصیف کن." },
  { e: "📦", cat: TIP_CODE, t: "متغیر و نوع داده", d: "واژه‌ها: variable، number، string، boolean. یک متغیر را تعریف کن." },
  { e: "🔁", cat: TIP_CODE, t: "حلقه و شرط", d: "واژه‌ها: if، else، while، repeat. منطق یک شرط را بگو." },
  { e: "🧩", cat: TIP_CODE, t: "تابع و پارامتر", d: "واژه‌ها: function، input، return، call. یک تابع را توضیح بده." },
  { e: "🐞", cat: TIP_CODE, t: "اشکال‌زدایی", d: "واژه‌ها: debug، error، fix، log. یک باگ را توصیف کن." },
  { e: "🗂️", cat: TIP_CODE, t: "آرایه و فهرست", d: "واژه‌ها: array، index، item، length. یک فهرست را معرفی کن." },
  { e: "🏗️", cat: TIP_CODE, t: "کد تمیز و مرتب", d: "واژه‌ها: clean، read، name، comment. اهمیت نظم کد را بگو." },
  { e: "🧪", cat: TIP_CODE, t: "آزمون نرم‌افزار", d: "واژه‌ها: test، pass، fail، case. یک تست را توضیح بده." },
  { e: "🌐", cat: TIP_CODE, t: "وب و اینترنت", d: "واژه‌ها: web، page، link، server. یک صفحهٔ وب را توصیف کن." },
  { e: "🗄️", cat: TIP_CODE, t: "پایگاه داده", d: "واژه‌ها: database، table، query، row. یک جدول را بگو." },
  { e: "🔐", cat: TIP_CODE, t: "امنیت کد", d: "واژه‌ها: password، secure، encrypt، access. امن‌سازی را توضیح بده." },
  { e: "🤝", cat: TIP_CODE, t: "کار تیمی و نسخه‌بندی", d: "واژه‌ها: team، commit، branch، merge. یک همکاری را توصیف کن." },
  { e: "🧱", cat: TIP_CODE, t: "الگو و معماری", d: "واژه‌ها: pattern، structure، module، design. یک ساختار را بگو." },
  { e: "⚡", cat: TIP_CODE, t: "کارایی و سرعت", d: "واژه‌ها: fast، optimize، load، memory. بهبود سرعت را توضیح بده." },
  { e: "📱", cat: TIP_CODE, t: "اپلیکیشن و موبایل", d: "واژه‌ها: app، screen، button، store. یک اپ را توصیف کن." },
  { e: "🤖", cat: TIP_CODE, t: "هوش مصنوعی در کد", d: "واژه‌ها: model، data، train، predict. یک مدل را توضیح بده." },
  { e: "📄", cat: TIP_CODE, t: "مستندسازی کد", d: "واژه‌ها: doc، guide، example، readme. اهمیت مستند را بگو." },
  { e: "🚀", cat: TIP_CODE, t: "انتشار و راه‌اندازی", d: "واژه‌ها: deploy، launch، server، live. یک انتشار را توصیف کن." },
  { e: "🆘", cat: TIP_CODE, t: "کمک گرفتن و جست‌وجو", d: "واژه‌ها: search، forum، ask، solution. روش یادگیری را بگو." },
  { e: "🗣️", cat: TIP_CODE, t: "از پروژهٔ کدت بگو", d: "واژه‌ها: build، idea، solve، proud. پروژه‌ات را در سه جمله بگو." },

  // ── 🧵 خیاطی، دوخت و طراحی لباس ──
  { e: "🧵", cat: TIP_SEW, t: "واژه‌های پایهٔ خیاطی", d: "واژه‌ها: sew، thread، needle، stitch. یک دوخت را توصیف کن." },
  { e: "📏", cat: TIP_SEW, t: "اندازه‌گیری و الگو", d: "واژه‌ها: measure، pattern، size، fit. یک الگو را توضیح بده." },
  { e: "✂️", cat: TIP_SEW, t: "برش پارچه", d: "واژه‌ها: cut، fabric، scissors، line. برش دقیق را بگو." },
  { e: "🪡", cat: TIP_SEW, t: "انواع دوخت دستی", d: "واژه‌ها: hem، seam، tack، finish. یک دوخت را توضیح بده." },
  { e: "🖨️", cat: TIP_SEW, t: "چرخ خیاطی", d: "واژه‌ها: machine، bobbin، pedal، speed. کار با چرخ را بگو." },
  { e: "📌", cat: TIP_SEW, t: "سنجاق و آماده‌سازی", d: "واژه‌ها: pin، baste، align، hold. آماده‌سازی را توصیف کن." },
  { e: "🔘", cat: TIP_SEW, t: "دکمه، زیپ و بستن", d: "واژه‌ها: button، zipper، hook، close. یک بستن را بگو." },
  { e: "👗", cat: TIP_SEW, t: "انواع لباس", d: "واژه‌ها: dress، shirt، skirt، coat. سه لباس را مقایسه کن." },
  { e: "🎨", cat: TIP_SEW, t: "انتخاب رنگ و پارچه", d: "واژه‌ها: cotton، silk، color، match. انتخاب پارچه را توضیح بده." },
  { e: "🪡", cat: TIP_SEW, t: "تعمیر لباس", d: "واژه‌ها: mend، patch، tear، repair. یک تعمیر را توصیف کن." },
  { e: "📐", cat: TIP_SEW, t: "دوخت کوتاه و بلند کردن", d: "واژه‌ها: shorten، lengthen، hem، adjust. تنظیم قد را بگو." },
  { e: "🧶", cat: TIP_SEW, t: "بافتنی و کاموا", d: "واژه‌ها: knit، wool، yarn، stitch. یک بافت را توضیح بده." },
  { e: "🩹", cat: TIP_SEW, t: "رفع اشتباه در دوخت", d: "واژه‌ها: undo، unpick، mistake، redo. اصلاح را بگو." },
  { e: "🧺", cat: TIP_SEW, t: "شست‌وشوی پارچه", d: "واژه‌ها: wash، shrink، care، dry. نگهداری لباس را توصیف کن." },
  { e: "📖", cat: TIP_SEW, t: "خواندن الگوی خیاطی", d: "واژه‌ها: step، arrow، symbol، follow. یک الگو را مرحله‌به‌مرحله بگو." },
  { e: "🏆", cat: TIP_SEW, t: "طراحی مد و خلاقیت", d: "واژه‌ها: design، style، trend، idea. یک طراحی را توصیف کن." },
  { e: "👔", cat: TIP_SEW, t: "آداب و تناسب لباس", d: "واژه‌ها: fit، style، occasion، neat. انتخاب لباس را بگو." },
  { e: "🧵", cat: TIP_SEW, t: "دوخت پایدار و بازیافتی", d: "واژه‌ها: reuse، old، fabric، sustainable. استفادهٔ دوباره را توصیف کن." },
  { e: "🏷️", cat: TIP_SEW, t: "برچسب و قیمت‌گذاری", d: "واژه‌ها: price، label، cost، sell. قیمت‌گذاری را توضیح بده." },
  { e: "🗣️", cat: TIP_SEW, t: "از خیاطی‌ات بگو", d: "واژه‌ها: hobby، create، hand، proud. تجربه‌ات را در سه جمله بگو." },

  // ── 🦷 دندان‌پزشکی، بهداشت دهان و دندان ──
  { e: "🦷", cat: TIP_DENTAL, t: "واژه‌های پایهٔ دندان", d: "واژه‌ها: tooth، teeth، mouth، gum. یک دندان را توصیف کن." },
  { e: "🚿", cat: TIP_DENTAL, t: "مسواک و خمیردندان", d: "واژه‌ها: brush، paste، rinse، twice. روش درست را بگو." },
  { e: "🧵", cat: TIP_DENTAL, t: "نخ دندان و خلال", d: "واژه‌ها: floss، pick، gap، clean. نظافت دقیق را توضیح بده." },
  { e: "🩺", cat: TIP_DENTAL, t: "معاینهٔ دندان", d: "واژه‌ها: check-up، exam، chair، open. یک معاینه را توصیف کن." },
  { e: "🕳️", cat: TIP_DENTAL, t: "پوسیدگی و پر کردن", d: "واژه‌ها: cavity، fill، drill، numb. درمان را توضیح بده." },
  { e: "💊", cat: TIP_DENTAL, t: "درد دندان", d: "واژه‌ها: pain، ache، relief، pill. توصیف درد را بگو." },
  { e: "🦷", cat: TIP_DENTAL, t: "دندان عقل", d: "واژه‌ها: wisdom، wisdom tooth، pull، swell. کشیدن را توصیف کن." },
  { e: "📐", cat: TIP_DENTAL, t: "ارتودنسی و براکت", d: "واژه‌ها: braces، straight، align، wire. یک درمان را بگو." },
  { e: "🦷", cat: TIP_DENTAL, t: "ایمپلنت و پروتز", d: "واژه‌ها: implant، crown، bridge، replace. یک پروتز را توضیح بده." },
  { e: "🩸", cat: TIP_DENTAL, t: "خونریزی و لثه", d: "واژه‌ها: bleed، gum، sensitive، care. مراقبت لثه را بگو." },
  { e: "🍭", cat: TIP_DENTAL, t: "تغذیه و قند", d: "واژه‌ها: sugar، sweet، decay، limit. پیشگیری را توضیح بده." },
  { e: "😁", cat: TIP_DENTAL, t: "سفیدکردن و زیبایی", d: "واژه‌ها: whiten، smile، bright، safe. یک درمان زیبایی را توصیف کن." },
  { e: "👩‍⚕️", cat: TIP_DENTAL, t: "نوبت و مطب", d: "واژه‌ها: appointment، clinic، book، cancel. گرفتن نوبت را بگو." },
  { e: "💳", cat: TIP_DENTAL, t: "هزینه و بیمهٔ دندان", d: "واژه‌ها: cost، insurance، cover، pay. هزینه را توضیح بده." },
  { e: "🧒", cat: TIP_DENTAL, t: "دندان کودک و شیری", d: "واژه‌ها: baby tooth، child، fall، grow. مراقبت کودک را بگو." },
  { e: "😖", cat: TIP_DENTAL, t: "ترس از دندان‌پزشکی", d: "واژه‌ها: fear، calm، relax، trust. غلبه بر ترس را توصیف کن." },
  { e: "🚨", cat: TIP_DENTAL, t: "اورژانس دندان", d: "واژه‌ها: emergency، broken، knock، fast. کمک فوری را بگو." },
  { e: "🪥", cat: TIP_DENTAL, t: "عادات سالم دهان", d: "واژه‌ها: habit، daily، routine، healthy. روتین روزانه را توضیح بده." },
  { e: "🍎", cat: TIP_DENTAL, t: "غذاهای مفید دندان", d: "واژه‌ها: calcium، milk، fruit، strong. تغذیهٔ مفید را بگو." },
  { e: "🗣️", cat: TIP_DENTAL, t: "از تجربهٔ دندانت بگو", d: "واژه‌ها: visit، clean، care، healthy. تجربه‌ات را در سه جمله بگو." },

  // ── 🐠 آکواریوم، ماهی زینتی و آبزیان خانگی ──
  { e: "🐠", cat: TIP_AQUARIUM, t: "واژه‌های پایهٔ آکواریوم", d: "واژه‌ها: fish، tank، water، glass. یک آکواریوم را توصیف کن." },
  { e: "🐟", cat: TIP_AQUARIUM, t: "انواع ماهی زینتی", d: "واژه‌ها: goldfish، guppy، betta، tetra. سه ماهی را معرفی کن." },
  { e: "💧", cat: TIP_AQUARIUM, t: "کیفیت آب", d: "واژه‌ها: clean، filter، pH، change. نگهداری آب را توضیح بده." },
  { e: "🌡️", cat: TIP_AQUARIUM, t: "دما و گرمکن", d: "واژه‌ها: heat، warm، degree، steady. دمای مناسب را بگو." },
  { e: "🍽️", cat: TIP_AQUARIUM, t: "غذای ماهی", d: "واژه‌ها: feed، flake، pellet، meal. برنامهٔ غذا را توصیف کن." },
  { e: "🌿", cat: TIP_AQUARIUM, t: "گیاهان آبزی", d: "واژه‌ها: plant، green، oxygen، shade. یک گیاه را بگو." },
  { e: "🫧", cat: TIP_AQUARIUM, t: "فیلتر و اکسیژن", d: "واژه‌ها: filter، pump، bubble، air. تجهیزات را نام ببر." },
  { e: "💡", cat: TIP_AQUARIUM, t: "نور و زیبایی تانک", d: "واژه‌ها: light، bright، timer، view. نورپردازی را توصیف کن." },
  { e: "🧹", cat: TIP_AQUARIUM, t: "تمیزکاری آکواریوم", d: "واژه‌ها: clean، algae، scrub، weekly. نظافت را توضیح بده." },
  { e: "🏠", cat: TIP_AQUARIUM, t: "تزیین و دکور تانک", d: "واژه‌ها: rock، sand، cave، hide. یک چیدمان را بگو." },
  { e: "🐌", cat: TIP_AQUARIUM, t: "حلزون و موجودات همراه", d: "واژه‌ها: snail، shrimp، clean-up، small. یک همراه را توصیف کن." },
  { e: "🦠", cat: TIP_AQUARIUM, t: "بیماری ماهی", d: "واژه‌ها: sick، spot، cure، isolate. یک بیماری را بگو." },
  { e: "🐣", cat: TIP_AQUARIUM, t: "تکثیر و بچه‌ماهی", d: "واژه‌ها: breed، egg، baby، grow. تکثیر را توضیح بده." },
  { e: "⚖️", cat: TIP_AQUARIUM, t: "اندازهٔ تانک و تعداد", d: "واژه‌ها: size، liter، space، fit. تانک مناسب را توصیف کن." },
  { e: "🛒", cat: TIP_AQUARIUM, t: "خرید تجهیزات", d: "واژه‌ها: shop، price، buy، set. یک خرید را بگو." },
  { e: "🩹", cat: TIP_AQUARIUM, t: "کمک اولیهٔ ماهی", d: "واژه‌ها: stress، rest، water، change. کمک سریع را توضیح بده." },
  { e: "📅", cat: TIP_AQUARIUM, t: "روتین نگهداری هفتگی", d: "واژه‌ها: routine، week، check، note. برنامه را بگو." },
  { e: "👨‍👩‍👧", cat: TIP_AQUARIUM, t: "آکواریوم برای خانواده", d: "واژه‌ها: family، child، learn، calm. یک دورهمی را توصیف کن." },
  { e: "😌", cat: TIP_AQUARIUM, t: "آرامش تماشای ماهی", d: "واژه‌ها: relax، calm، watch، peace. حس تماشا را بگو." },
  { e: "🗣️", cat: TIP_AQUARIUM, t: "از آکواریومت بگو", d: "واژه‌ها: hobby، enjoy، care، proud. تجربه‌ات را در سه جمله بگو." },
];
