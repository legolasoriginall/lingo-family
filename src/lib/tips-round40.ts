import type { StudyTip } from "./study-tips";

export const TIP_CANDLE = "🕯️ شمع، عطر و رایحه";
export const TIP_MYTH = "🐉 اسطوره، افسانه و فانتزی";
export const TIP_CLEAN = "🧹 نظافت، تمیزکاری و خانه‌تکانی";
export const TIP_PRINT = "🖨️ چاپ، نشر و کتاب‌سازی";

export const ROUND40_TIP_CATS = [TIP_CANDLE, TIP_MYTH, TIP_CLEAN, TIP_PRINT] as const;

/**
 * ۸۰ نکتهٔ تازه در چهار دستهٔ کاملاً جدید (هر دسته ۲۰ نکته):
 * شمع و عطر، اسطوره و فانتزی، نظافت، و چاپ و نشر.
 * هیچ دسته یا تیتری با ۱۶۵ دستهٔ قبلی هم‌پوشانی ندارد (بررسی‌شده با اسکریپت تکرار).
 */
export const TIPS_ROUND40: StudyTip[] = [
  // ── 🕯️ شمع، عطر و رایحه ──
  { e: "🕯️", cat: TIP_CANDLE, t: "واژه‌های پایهٔ شمع و عطر", d: "واژه‌ها: candle، scent، wax، aroma. یک رایحه را توصیف کن." },
  { e: "🌹", cat: TIP_CANDLE, t: "رایحه‌های گلی و گیاهی", d: "واژه‌ها: rose، lavender، jasmine، fresh. سه رایحه را معرفی کن." },
  { e: "🍋", cat: TIP_CANDLE, t: "رایحه‌های مرکباتی", d: "واژه‌ها: lemon، orange، citrus، bright. یکی را توصیف کن." },
  { e: "🔥", cat: TIP_CANDLE, t: "ساختن شمع", d: "واژه‌ها: melt، pour، wick، mold. مراحل را توضیح بده." },
  { e: "🧴", cat: TIP_CANDLE, t: "انواع عطر و غلظت", d: "واژه‌ها: perfume، cologne، oil، concentration. تفاوت را بگو." },
  { e: "👃", cat: TIP_CANDLE, t: "حس بویایی و توصیف بو", d: "واژه‌ها: smell، scent، sweet، strong. یک بو را توصیف کن." },
  { e: "🏺", cat: TIP_CANDLE, t: "شیشه و ظرف عطر", d: "واژه‌ها: bottle، glass، spray، cap. یک ظرف را توصیف کن." },
  { e: "🏠", cat: TIP_CANDLE, t: "رایحهٔ خانه و فضا", d: "واژه‌ها: room، cozy، calm، warm. یک فضا را بگو." },
  { e: "🛍️", cat: TIP_CANDLE, t: "خرید عطر", d: "واژه‌ها: shop، test، spray، choose. یک خرید را توصیف کن." },
  { e: "🧪", cat: TIP_CANDLE, t: "مواد و ترکیب رایحه", d: "واژه‌ها: mix، blend، essential، note. یک ترکیب را توضیح بده." },
  { e: "🌿", cat: TIP_CANDLE, t: "عطر و آرامش", d: "واژه‌ها: relax، therapy، mood، breathe. حس را توصیف کن." },
  { e: "🎁", cat: TIP_CANDLE, t: "شمع و عطر به‌عنوان هدیه", d: "واژه‌ها: gift، wrap، occasion، kind. یک موقعیت را بگو." },
  { e: "🕯️", cat: TIP_CANDLE, t: "شمع و مراسم", d: "واژه‌ها: ceremony، light، memory، quiet. یک مراسم را توصیف کن." },
  { e: "💨", cat: TIP_CANDLE, t: "خاموش‌کردن و نگهداری شمع", d: "واژه‌ها: blow، snuff، trim، safe. یک نکتهٔ ایمنی بگو." },
  { e: "❄️", cat: TIP_CANDLE, t: "رایحه‌های فصلی", d: "واژه‌ها: winter، spice، pine، summer. یک فصل را بگو." },
  { e: "🧑‍🎨", cat: TIP_CANDLE, t: "برند و بستهٔ عطر", d: "واژه‌ها: brand، design، label، elegant. یک بسته را توصیف کن." },
  { e: "💐", cat: TIP_CANDLE, t: "گل و رایحهٔ طبیعی", d: "واژه‌ها: bloom، petal، sweet، garden. یک گل را بگو." },
  { e: "⚠️", cat: TIP_CANDLE, t: "حساسیت و احتیاط", d: "واژه‌ها: allergy، sensitive، avoid، test. یک هشدار بده." },
  { e: "💰", cat: TIP_CANDLE, t: "قیمت و ارزش عطر", d: "واژه‌ها: price، luxury، value، quality. یک مقایسه بگو." },
  { e: "🗣️", cat: TIP_CANDLE, t: "از عطر و رایحهٔ محبوبت بگو", d: "واژه‌ها: favorite، memory، feel، enjoy. تجربه‌ات را در سه جمله بگو." },

  // ── 🐉 اسطوره، افسانه و فانتزی ──
  { e: "🐉", cat: TIP_MYTH, t: "واژه‌های پایهٔ اسطوره", d: "واژه‌ها: myth، legend، dragon، magic. یک افسانه را توصیف کن." },
  { e: "🦸", cat: TIP_MYTH, t: "قهرمان و سفر او", d: "واژه‌ها: hero، quest، brave، journey. یک سفر را بگو." },
  { e: "🧙", cat: TIP_MYTH, t: "جادوگر و جادو", d: "واژه‌ها: wizard، spell، wand، power. یک شخصیت را توصیف کن." },
  { e: "🧝", cat: TIP_MYTH, t: "موجودات افسانه‌ای", d: "واژه‌ها: elf، fairy، giant، troll. سه موجود را معرفی کن." },
  { e: "🏰", cat: TIP_MYTH, t: "قلعه و سرزمین جادویی", d: "واژه‌ها: castle، kingdom، tower، gate. یک مکان را توصیف کن." },
  { e: "⚔️", cat: TIP_MYTH, t: "نبرد و سلاح افسانه‌ای", d: "واژه‌ها: sword، battle، shield، victory. یک نبرد را بگو." },
  { e: "🗝️", cat: TIP_MYTH, t: "گنج و جست‌وجو", d: "واژه‌ها: treasure، map، clue، discover. یک ماجرا را توصیف کن." },
  { e: "🔮", cat: TIP_MYTH, t: "پیشگویی و سرنوشت", d: "واژه‌ها: prophecy، fate، future، destiny. یک پیشگویی را بگو." },
  { e: "🦄", cat: TIP_MYTH, t: "جانوران جادویی", d: "واژه‌ها: unicorn، phoenix، wing، magic. یکی را توصیف کن." },
  { e: "🌙", cat: TIP_MYTH, t: "اسطورهٔ آفرینش", d: "واژه‌ها: creation، sky، earth، god. یک روایت را بگو." },
  { e: "🧚", cat: TIP_MYTH, t: "افسانه و پند اخلاقی", d: "واژه‌ها: tale، lesson، moral، wise. یک پند را بگو." },
  { e: "🐺", cat: TIP_MYTH, t: "حیوان در اسطوره", d: "واژه‌ها: wolf، eagle، serpent، symbol. یک نماد را توضیح بده." },
  { e: "🕯️", cat: TIP_MYTH, t: "تاریکی و روشنایی در داستان", d: "واژه‌ها: dark، light، good، evil. یک تقابل را توصیف کن." },
  { e: "📜", cat: TIP_MYTH, t: "کتاب مقدس و طلسم", d: "واژه‌ها: scroll، rune، ancient، secret. یک شیء را بگو." },
  { e: "🌍", cat: TIP_MYTH, t: "اسطوره‌های ملت‌ها", d: "واژه‌ها: Greek، Norse، Persian، story. یکی را معرفی کن." },
  { e: "🧜", cat: TIP_MYTH, t: "دریا و اسطوره", d: "واژه‌ها: mermaid، sea، deep، legend. یک افسانه را بگو." },
  { e: "🎭", cat: TIP_MYTH, t: "تراژدی و کمدی در اسطوره", d: "واژه‌ها: tragedy، comedy، fate، end. یک داستان را توصیف کن." },
  { e: "🪄", cat: TIP_MYTH, t: "معجزه و قدرت", d: "واژه‌ها: miracle، power، gift، wonder. یک صحنه را بگو." },
  { e: "🖋️", cat: TIP_MYTH, t: "نوشتن داستان فانتزی", d: "واژه‌ها: write، world، character، plot. یک ایده را بگو." },
  { e: "🗣️", cat: TIP_MYTH, t: "از افسانهٔ محبوبت بگو", d: "واژه‌ها: favorite، magic، lesson، remember. تجربه‌ات را در سه جمله بگو." },

  // ── 🧹 نظافت، تمیزکاری و خانه‌تکانی ──
  { e: "🧹", cat: TIP_CLEAN, t: "واژه‌های پایهٔ نظافت", d: "واژه‌ها: clean، tidy، dust، sweep. یک اتاق را توصیف کن." },
  { e: "🧽", cat: TIP_CLEAN, t: "ابزار نظافت", d: "واژه‌ها: mop، sponge، brush، broom. ابزارها را نام ببر." },
  { e: "🧴", cat: TIP_CLEAN, t: "مواد شوینده", d: "واژه‌ها: soap، detergent، bleach، spray. یکی را توضیح بده." },
  { e: "🚿", cat: TIP_CLEAN, t: "نظافت حمام", d: "واژه‌ها: bathroom، tile، scrub، rinse. مراحل را بگو." },
  { e: "🍳", cat: TIP_CLEAN, t: "نظافت آشپزخانه", d: "واژه‌ها: kitchen، counter، grease، wipe. یک روش را بگو." },
  { e: "🪟", cat: TIP_CLEAN, t: "شیشه و پنجره", d: "واژه‌ها: window، glass، streak، shine. یک ترفند بگو." },
  { e: "🛏️", cat: TIP_CLEAN, t: "مرتب‌کردن اتاق خواب", d: "واژه‌ها: bed، sheet، fold، tidy. یک روال را توصیف کن." },
  { e: "🧺", cat: TIP_CLEAN, t: "شست‌وشوی لباس", d: "واژه‌ها: laundry، wash، dry، iron. مراحل را بگو." },
  { e: "🗑️", cat: TIP_CLEAN, t: "دورریز و مرتب‌سازی", d: "واژه‌ها: trash، bin، sort، recycle. یک قاعده را بگو." },
  { e: "📦", cat: TIP_CLEAN, t: "سازماندهی و نگهداری", d: "واژه‌ها: organize، box، shelf، label. یک ایده بگو." },
  { e: "📅", cat: TIP_CLEAN, t: "برنامهٔ هفتگی نظافت", d: "واژه‌ها: schedule، week، task، routine. یک برنامه را بگو." },
  { e: "🧒", cat: TIP_CLEAN, t: "نظافت با کمک کودک", d: "واژه‌ها: child، help، fun، habit. یک روش را توصیف کن." },
  { e: "🦠", cat: TIP_CLEAN, t: "ضدعفونی و بهداشت", d: "واژه‌ها: disinfect، germ، virus، safe. یک نکته بگو." },
  { e: "🐜", cat: TIP_CLEAN, t: "مبارزه با حشرات خانه", d: "واژه‌ها: insect، pest، spray، prevent. یک روش بگو." },
  { e: "🪴", cat: TIP_CLEAN, t: "نظافت و گیاهان خانه", d: "واژه‌ها: plant، leaf، dust، water. یک مراقبت بگو." },
  { e: "🧤", cat: TIP_CLEAN, t: "ایمنی هنگام نظافت", d: "واژه‌ها: glove، mask، safe، chemical. یک هشدار بده." },
  { e: "🕰️", cat: TIP_CLEAN, t: "۵ دقیقه نظافت سریع", d: "واژه‌ها: quick، five، spot، minute. یک تمرین را بگو." },
  { e: "🧘", cat: TIP_CLEAN, t: "نظافت و آرامش ذهن", d: "واژه‌ها: calm، clear، fresh، peace. یک حس را توصیف کن." },
  { e: "🏠", cat: TIP_CLEAN, t: "خانه‌تکانی و فصل", d: "واژه‌ها: spring، deep، clear، change. یک سنت را بگو." },
  { e: "🗣️", cat: TIP_CLEAN, t: "از روال نظافتت بگو", d: "واژه‌ها: routine، easy، clean، enjoy. تجربه‌ات را در سه جمله بگو." },

  // ── 🖨️ چاپ، نشر و کتاب‌سازی ──
  { e: "🖨️", cat: TIP_PRINT, t: "واژه‌های پایهٔ چاپ", d: "واژه‌ها: print، paper، ink، page. یک چاپ را توصیف کن." },
  { e: "📄", cat: TIP_PRINT, t: "کاغذ و ابعاد", d: "واژه‌ها: sheet، size، A4، quality. یک انتخاب را بگو." },
  { e: "🖋️", cat: TIP_PRINT, t: "قلم و طراحی حروف", d: "واژه‌ها: font، type، serif، style. یک فونت را توصیف کن." },
  { e: "📚", cat: TIP_PRINT, t: "مراحل چاپ کتاب", d: "واژه‌ها: draft، edit، proof، publish. مراحل را بگو." },
  { e: "🔖", cat: TIP_PRINT, t: "جلد و صحافی", d: "واژه‌ها: cover، bind، spine، hardcover. یک جلد را توصیف کن." },
  { e: "✏️", cat: TIP_PRINT, t: "ویرایش و غلط‌گیری", d: "واژه‌ها: edit، proofread، error، correct. یک مرحله را بگو." },
  { e: "🏢", cat: TIP_PRINT, t: "ناشر و قرارداد", d: "واژه‌ها: publisher، contract، rights، deal. یک توافق را بگو." },
  { e: "💰", cat: TIP_PRINT, t: "هزینه و قیمت‌گذاری", d: "واژه‌ها: cost، price، budget، profit. یک تخمین بگو." },
  { e: "🛒", cat: TIP_PRINT, t: "فروش و بازاریابی کتاب", d: "واژه‌ها: sell، market، reader، review. یک روش را بگو." },
  { e: "📖", cat: TIP_PRINT, t: "کتاب الکترونیکی", d: "واژه‌ها: ebook، device، digital، format. یک مزیت را بگو." },
  { e: "🎨", cat: TIP_PRINT, t: "تصویرسازی کتاب", d: "واژه‌ها: illustrate، image، color، art. یک سبک را توصیف کن." },
  { e: "📰", cat: TIP_PRINT, t: "روزنامه و مجله", d: "واژه‌ها: newspaper، magazine، article، issue. یک نشریه را بگو." },
  { e: "🖼️", cat: TIP_PRINT, t: "پوستر و بروشور", d: "واژه‌ها: poster، flyer، layout، design. یک طرح را توصیف کن." },
  { e: "©️", cat: TIP_PRINT, t: "کپی‌رایت و حق نشر", d: "واژه‌ها: copyright، legal، owner، permission. یک نکته بگو." },
  { e: "🖥️", cat: TIP_PRINT, t: "چاپ دیجیتال و افست", d: "واژه‌ها: digital، offset، press، machine. تفاوت را بگو." },
  { e: "📦", cat: TIP_PRINT, t: "بسته‌بندی و ارسال کتاب", d: "واژه‌ها: pack، ship، box، deliver. یک فرایند را بگو." },
  { e: "♻️", cat: TIP_PRINT, t: "کاغذ بازیافتی و محیط", d: "واژه‌ها: recycle، eco، paper، save. یک نکته بگو." },
  { e: "🏛️", cat: TIP_PRINT, t: "کتابخانه و آرشیو", d: "واژه‌ها: library، archive، catalog، borrow. یک کاربرد را بگو." },
  { e: "🏆", cat: TIP_PRINT, t: "جایزه و نمایشگاه کتاب", d: "واژه‌ها: award، fair، booth، famous. یک رویداد را توصیف کن." },
  { e: "🗣️", cat: TIP_PRINT, t: "از کتاب و نشر بگو", d: "واژه‌ها: story، share، write، proud. تجربه‌ات را در سه جمله بگو." },
];
