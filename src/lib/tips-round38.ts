import type { StudyTip } from "./study-tips";

export const TIP_SWIM = "🏊 شنا، استخر و آموزش شنا";
export const TIP_FIRE = "🚒 آتش‌نشانی، اطفای حریق و نجات";
export const TIP_FARM = "🐄 دامداری، دامپزشکی و مزرعه";
export const TIP_FLOWER = "💐 گل‌آرایی، گل‌کاری و گلفروشی";

export const ROUND38_TIP_CATS = [TIP_SWIM, TIP_FIRE, TIP_FARM, TIP_FLOWER] as const;

/**
 * ۸۰ نکتهٔ تازه در چهار دستهٔ کاملاً جدید (هر دسته ۲۰ نکته):
 * شنا، آتش‌نشانی، دامداری و گل‌آرایی.
 * هیچ دسته یا تیتری با ۱۵۷ دستهٔ قبلی هم‌پوشانی ندارد (بررسی‌شده با اسکریپت تکرار).
 */
export const TIPS_ROUND38: StudyTip[] = [
  // ── 🏊 شنا، استخر و آموزش شنا ──
  { e: "🏊", cat: TIP_SWIM, t: "واژه‌های پایهٔ شنا", d: "واژه‌ها: swim، pool، water، stroke. یک جلسهٔ شنا را توصیف کن." },
  { e: "🥽", cat: TIP_SWIM, t: "وسایل و لوازم شنا", d: "واژه‌ها: goggles، cap، towel، trunks. وسایل را نام ببر." },
  { e: "🏊", cat: TIP_SWIM, t: "انواع شنا", d: "واژه‌ها: crawl، backstroke، breaststroke، butterfly. سه نوع را مقایسه کن." },
  { e: "🌬️", cat: TIP_SWIM, t: "تنفس و تکنیک", d: "واژه‌ها: breathe، float، kick، glide. تکنیک را مرحله‌به‌مرحله بگو." },
  { e: "⚖️", cat: TIP_SWIM, t: "شناوری و تعادل", d: "واژه‌ها: float، balance، calm، relax. شناوری را توضیح بده." },
  { e: "🦵", cat: TIP_SWIM, t: "حرکت پا و دست", d: "واژه‌ها: kick، pull، arm، leg. یک حرکت را توصیف کن." },
  { e: "🛟", cat: TIP_SWIM, t: "ایمنی در استخر", d: "واژه‌ها: safety، lifeguard، rule، depth. قوانین را بگو." },
  { e: "🎓", cat: TIP_SWIM, t: "آموزش شنا از صفر", d: "واژه‌ها: beginner، instructor، lesson، trust. اولین درس را توضیح بده." },
  { e: "😨", cat: TIP_SWIM, t: "غلبه بر ترس از آب", d: "واژه‌ها: fear، breathe، slow، brave. حس اول را توصیف کن." },
  { e: "🏊", cat: TIP_SWIM, t: "شنا به‌عنوان ورزش", d: "واژه‌ها: fitness، muscle، stamina، health. فایده‌ها را بگو." },
  { e: "🏁", cat: TIP_SWIM, t: "مسابقهٔ شنا", d: "واژه‌ها: race، timer، lap، win. یک رقابت را توصیف کن." },
  { e: "🌊", cat: TIP_SWIM, t: "شنا در دریا و دریاچه", d: "واژه‌ها: sea، wave، current، careful. شرایط طبیعی را بگو." },
  { e: "🧒", cat: TIP_SWIM, t: "آموزش شنا به کودک", d: "واژه‌ها: child، fun، float، safe. یک روش را توصیف کن." },
  { e: "🩹", cat: TIP_SWIM, t: "گرفتگی و پیشگیری", d: "واژه‌ها: cramp، stretch، warm-up، rest. پیشگیری را بگو." },
  { e: "📅", cat: TIP_SWIM, t: "برنامهٔ تمرین شنا", d: "واژه‌ها: week، session، goal، rest. یک برنامه را بگو." },
  { e: "🌡️", cat: TIP_SWIM, t: "دمای آب و استخر", d: "واژه‌ها: warm، cold، degree، comfort. دمای مناسب را توصیف کن." },
  { e: "🧴", cat: TIP_SWIM, t: "بهداشت قبل و بعد از شنا", d: "واژه‌ها: shower، clean، chlorine، rinse. مراحل را بگو." },
  { e: "🐬", cat: TIP_SWIM, t: "شیرجه و پرش", d: "واژه‌ها: dive، jump، board، enter. یک شیرجه را توصیف کن." },
  { e: "👥", cat: TIP_SWIM, t: "گروه و باشگاه شنا", d: "واژه‌ها: club، team، coach، friend. یک دورهمی را بگو." },
  { e: "🗣️", cat: TIP_SWIM, t: "از تجربهٔ شنا بگو", d: "واژه‌ها: fresh، strong، enjoy، proud. تجربه‌ات را در سه جمله بگو." },

  // ── 🚒 آتش‌نشانی، اطفای حریق و نجات ──
  { e: "🚒", cat: TIP_FIRE, t: "واژه‌های پایهٔ آتش‌نشانی", d: "واژه‌ها: fire، truck، hose، crew. یک ایستگاه را توصیف کن." },
  { e: "🔥", cat: TIP_FIRE, t: "انواع آتش", d: "واژه‌ها: flame، smoke، heat، spread. یک نوع آتش را بگو." },
  { e: "🧯", cat: TIP_FIRE, t: "خاموش‌کننده و وسایل", d: "واژه‌ها: extinguisher، blanket، ladder، axe. ابزارها را نام ببر." },
  { e: "📞", cat: TIP_FIRE, t: "تماس اضطراری", d: "واژه‌ها: call، emergency، address، calm. گزارش دادن را بگو." },
  { e: "🧯", cat: TIP_FIRE, t: "پایه‌های اطفا", d: "واژه‌ها: water، foam، aim، sweep. روش اطفا را توضیح بده." },
  { e: "🏃", cat: TIP_FIRE, t: "تخلیه و فرار", d: "واژه‌ها: escape، exit، stair، crawl. مسیر فرار را توصیف کن." },
  { e: "🧑‍🚒", cat: TIP_FIRE, t: "تجهیزات ایمنی آتش‌نشان", d: "واژه‌ها: helmet، mask، suit، tank. لباس را توصیف کن." },
  { e: "🪜", cat: TIP_FIRE, t: "نجات و ارتفاع", d: "واژه‌ها: rescue، rope، climb، safe. یک نجات را بگو." },
  { e: "🚨", cat: TIP_FIRE, t: "هشدار و آشکارساز", d: "واژه‌ها: alarm، detect، smoke، beep. سیستم هشدار را توصیف کن." },
  { e: "🛑", cat: TIP_FIRE, t: "پیشگیری از حریق", d: "واژه‌ها: prevent، wire، kitchen، check. پیشگیری را بگو." },
  { e: "🧑‍🏫", cat: TIP_FIRE, t: "آموزش ایمنی آتش", d: "واژه‌ها: drill، practice، teach، plan. یک تمرین را توصیف کن." },
  { e: "🏢", cat: TIP_FIRE, t: "ایمنی ساختمان", d: "واژه‌ها: building، code، exit، sign. قوانین را بگو." },
  { e: "🌲", cat: TIP_FIRE, t: "آتش در جنگل و طبیعت", d: "واژه‌ها: forest، dry، wind، spread. یک خطر را توصیف کن." },
  { e: "🩹", cat: TIP_FIRE, t: "کمک اولیهٔ سوختگی", d: "واژه‌ها: burn، cool، water، cover. کمک اولیه را توضیح بده." },
  { e: "🚁", cat: TIP_FIRE, t: "هواپیما و هلیکوپتر اطفا", d: "واژه‌ها: helicopter، drop، water، sky. یک عملیات را بگو." },
  { e: "🐕", cat: TIP_FIRE, t: "تیم و سگ‌های نجات", d: "واژه‌ها: dog، search، rescue، scent. یک تیم را توصیف کن." },
  { e: "🏅", cat: TIP_FIRE, t: "دلیری و فداکاری", d: "واژه‌ها: brave، hero، save، duty. یک داستان را بگو." },
  { e: "📋", cat: TIP_FIRE, t: "چک‌لیست ایمنی خانه", d: "واژه‌ها: checklist، plug، candle، safe. یک چک‌لیست بگو." },
  { e: "🧊", cat: TIP_FIRE, t: "مواد قابل اشتعال", d: "واژه‌ها: gas، petrol، store، away. نگهداری ایمن را توضیح بده." },
  { e: "🗣️", cat: TIP_FIRE, t: "از کار آتش‌نشانی بگو", d: "واژه‌ها: teamwork، courage، help، respect. یک توصیف سه‌جمله‌ای بده." },

  // ── 🐄 دامداری، دامپزشکی و مزرعه ──
  { e: "🐄", cat: TIP_FARM, t: "واژه‌های پایهٔ دامداری", d: "واژه‌ها: farm، cow، barn، field. یک مزرعه را توصیف کن." },
  { e: "🐔", cat: TIP_FARM, t: "انواع دام و طیور", d: "واژه‌ها: chicken، sheep، goat، pig. چهار حیوان را معرفی کن." },
  { e: "🥛", cat: TIP_FARM, t: "شیردوشی", d: "واژه‌ها: milk، machine، morning، fresh. فرایند را توضیح بده." },
  { e: "🌾", cat: TIP_FARM, t: "خوراک دام", d: "واژه‌ها: feed، hay، grain، water. برنامهٔ غذا را بگو." },
  { e: "🩺", cat: TIP_FARM, t: "سلامت دام", d: "واژه‌ها: vet، check، vaccine، healthy. معاینه را توصیف کن." },
  { e: "🐑", cat: TIP_FARM, t: "پرورش گوسفند", d: "واژه‌ها: wool، shear، flock، lamb. یک فصل را بگو." },
  { e: "🐝", cat: TIP_FARM, t: "زنبور و گرده‌افشانی مزرعه", d: "واژه‌ها: hive، honey، pollinate، field. فایده‌ها را توصیف کن." },
  { e: "🚜", cat: TIP_FARM, t: "ماشین‌آلات مزرعه", d: "واژه‌ها: tractor، plough، trailer، engine. یک ماشین را بگو." },
  { e: "🌱", cat: TIP_FARM, t: "کاشت و برداشت", d: "واژه‌ها: plant، harvest، season، crop. یک چرخه را توضیح بده." },
  { e: "🏠", cat: TIP_FARM, t: "اصطبل و آغل", d: "واژه‌ها: barn، stable، pen، clean. محل نگهداری را توصیف کن." },
  { e: "💧", cat: TIP_FARM, t: "آب و آبیاری مزرعه", d: "واژه‌ها: well، pump، irrigate، dry. مدیریت آب را بگو." },
  { e: "🐣", cat: TIP_FARM, t: "تولد و پرورش بچه‌دام", d: "واژه‌ها: calf، chick، birth، grow. یک تولد را توصیف کن." },
  { e: "🧀", cat: TIP_FARM, t: "فرآورده‌های دامی", d: "واژه‌ها: cheese، butter، cream، egg. سه فرآورده را بگو." },
  { e: "🦠", cat: TIP_FARM, t: "بیماری و پیشگیری دام", d: "واژه‌ها: disease، isolate، vaccine، clean. پیشگیری را توضیح بده." },
  { e: "💰", cat: TIP_FARM, t: "بازار و فروش محصولات", d: "واژه‌ها: market، price، sell، profit. فروش را بگو." },
  { e: "🏅", cat: TIP_FARM, t: "نمایشگاه دام", d: "واژه‌ها: show، prize، judge، breed. یک مسابقه را توصیف کن." },
  { e: "🌦️", cat: TIP_FARM, t: "آب‌وهوا و فصل کاری", d: "واژه‌ها: weather، spring، winter، plan. یک فصل را بگو." },
  { e: "🧑‍🌾", cat: TIP_FARM, t: "زندگی روستایی و کشاورز", d: "واژه‌ها: farmer، village، simple، hard. یک روز را توصیف کن." },
  { e: "♻️", cat: TIP_FARM, t: "کشاورزی ارگانیک و سبز", d: "واژه‌ها: organic، soil، natural، care. یک روش را بگو." },
  { e: "🗣️", cat: TIP_FARM, t: "از مزرعه و دام بگو", d: "واژه‌ها: nature، work، animal، proud. تجربه‌ات را در سه جمله بگو." },

  // ── 💐 گل‌آرایی، گل‌کاری و گلفروشی ──
  { e: "💐", cat: TIP_FLOWER, t: "واژه‌های پایهٔ گل", d: "واژه‌ها: flower، petal، stem، bloom. یک گل را توصیف کن." },
  { e: "🌹", cat: TIP_FLOWER, t: "انواع گل", d: "واژه‌ها: rose، tulip، daisy، lily. چهار گل را معرفی کن." },
  { e: "💐", cat: TIP_FLOWER, t: "دسته‌گل و چیدمان", d: "واژه‌ها: bouquet، arrange، wrap، ribbon. یک دسته‌گل را توصیف کن." },
  { e: "🪴", cat: TIP_FLOWER, t: "گلکاری در باغچه", d: "واژه‌ها: soil، plant، water، sun. کاشتن را توضیح بده." },
  { e: "🌷", cat: TIP_FLOWER, t: "پیاز گل و فصل کاشت", d: "واژه‌ها: bulb، autumn، spring، grow. چرخهٔ رشد را بگو." },
  { e: "✂️", cat: TIP_FLOWER, t: "هرس و مراقبت", d: "واژه‌ها: prune، cut، dead، healthy. هرس را توضیح بده." },
  { e: "🏺", cat: TIP_FLOWER, t: "گلدان و جای نگهداری", d: "واژه‌ها: vase، pot، shade، light. جای مناسب را توصیف کن." },
  { e: "💧", cat: TIP_FLOWER, t: "آبیاری و تغذیهٔ گل", d: "واژه‌ها: water، fertilize، amount، root. برنامه را بگو." },
  { e: "🐝", cat: TIP_FLOWER, t: "گل و گرده‌افشانی", d: "واژه‌ها: bee، pollen، nectar، blossom. نقش گل را بگو." },
  { e: "🎁", cat: TIP_FLOWER, t: "گل به‌عنوان هدیه", d: "واژه‌ها: gift، occasion، birthday، love. یک مناسبت را توصیف کن." },
  { e: "🏪", cat: TIP_FLOWER, t: "گلفروشی و خرید", d: "واژه‌ها: shop، order، price، fresh. یک سفارش را بگو." },
  { e: "🎨", cat: TIP_FLOWER, t: "رنگ و هماهنگی گل", d: "واژه‌ها: color، match، bright، soft. یک ترکیب را توصیف کن." },
  { e: "💒", cat: TIP_FLOWER, t: "گل در مراسم", d: "واژه‌ها: wedding، table، decor، theme. یک مراسم را بگو." },
  { e: "🌿", cat: TIP_FLOWER, t: "گیاهان سبز و برگ", d: "واژه‌ها: leaf، green، foliage، texture. کاربردشان را بگو." },
  { e: "🎋", cat: TIP_FLOWER, t: "گل مصنوعی و خشک", d: "واژه‌ها: artificial، dry، lasting، decorate. یک استفاده را توضیح بده." },
  { e: "📅", cat: TIP_FLOWER, t: "تقویم گل‌دهی فصلی", d: "واژه‌ها: season، spring، bloom، plan. یک تقویم را بگو." },
  { e: "🩹", cat: TIP_FLOWER, t: "آفات و بیماری گل", d: "واژه‌ها: pest، spot، treat، protect. درمان را توضیح بده." },
  { e: "🏆", cat: TIP_FLOWER, t: "مسابقه و نمایشگاه گل", d: "واژه‌ها: contest، prize، beauty، display. یک نمایشگاه را توصیف کن." },
  { e: "🧘", cat: TIP_FLOWER, t: "گل و آرامش روان", d: "واژه‌ها: calm، therapy، beauty، mood. حس را توصیف کن." },
  { e: "🗣️", cat: TIP_FLOWER, t: "از گلکاری‌ات بگو", d: "واژه‌ها: hobby، nature، care، enjoy. تجربه‌ات را در سه جمله بگو." },
];
