import type { StudyTip } from "./study-tips";

export const TIP_INSTRUMENT = "🎹 ساز، نوازندگی و ارکستر";
export const TIP_SPICE = "🌶️ ادویه، طعم و چاشنی";
export const TIP_DANCE = "🪩 رقص، باله و حرکت";
export const TIP_DESERT = "🐪 شتر، صحرا و زندگی بیابانی";

export const ROUND41_TIP_CATS = [TIP_INSTRUMENT, TIP_SPICE, TIP_DANCE, TIP_DESERT] as const;

/**
 * ۸۰ نکتهٔ تازه در چهار دستهٔ کاملاً جدید (هر دسته ۲۰ نکته):
 * ساز و موسیقی، ادویه و طعم، رقص و حرکت، و بیابان و شتر.
 * هیچ دسته یا تیتری با ۱۶۹ دستهٔ قبلی هم‌پوشانی ندارد (بررسی‌شده با اسکریپت تکرار).
 */
export const TIPS_ROUND41: StudyTip[] = [
  // ── 🎹 ساز، نوازندگی و ارکستر ──
  { e: "🎹", cat: TIP_INSTRUMENT, t: "واژه‌های پایهٔ ساز و نوازندگی", d: "واژه‌ها: piano، guitar، violin، drum. یک ساز را معرفی کن." },
  { e: "🎻", cat: TIP_INSTRUMENT, t: "خانوادهٔ سازهای زهی", d: "واژه‌ها: violin، cello، harp، strings. سه ساز زهی را بگو." },
  { e: "🎺", cat: TIP_INSTRUMENT, t: "سازهای بادی", d: "واژه‌ها: trumpet، flute، saxophone، horn. یک ساز بادی را توصیف کن." },
  { e: "🥁", cat: TIP_INSTRUMENT, t: "سازهای کوبه‌ای", d: "واژه‌ها: drum، cymbal، tambourine، beat. یک ریتم را بگو." },
  { e: "🎸", cat: TIP_INSTRUMENT, t: "گیتار و آکورد", d: "واژه‌ها: chord، strum، fret، tune. یک آکورد را توضیح بده." },
  { e: "🎼", cat: TIP_INSTRUMENT, t: "نُت و نت‌خوانی", d: "واژه‌ها: note، staff، clef، rhythm. یک خط نُت را توصیف کن." },
  { e: "🎵", cat: TIP_INSTRUMENT, t: "ملودی، هارمونی و آهنگ", d: "واژه‌ها: melody، harmony، tempo، pitch. یک آهنگ را توصیف کن." },
  { e: "🎤", cat: TIP_INSTRUMENT, t: "آواز و صدا", d: "واژه‌ها: sing، voice، chorus، range. یک آواز را بگو." },
  { e: "🎶", cat: TIP_INSTRUMENT, t: "ارکستر و گروه‌نوازی", d: "واژه‌ها: orchestra، band، conductor، section. یک گروه را توصیف کن." },
  { e: "🕺", cat: TIP_INSTRUMENT, t: "تمرین و اجرای صحنه", d: "واژه‌ها: practice، rehearse، perform، stage. یک اجرا را بگو." },
  { e: "🎧", cat: TIP_INSTRUMENT, t: "ضبط و استودیو", d: "واژه‌ها: record، studio، track، mix. یک ضبط را توصیف کن." },
  { e: "🪕", cat: TIP_INSTRUMENT, t: "سازهای محلی و جهانی", d: "واژه‌ها: sitar، oud، banjo، folk. یک ساز را معرفی کن." },
  { e: "🔧", cat: TIP_INSTRUMENT, t: "کوک و نگهداری ساز", d: "واژه‌ها: tune، string، repair، case. یک نکتهٔ نگهداری بگو." },
  { e: "🎷", cat: TIP_INSTRUMENT, t: "سبک‌های گوناگون موسیقی", d: "واژه‌ها: jazz، rock، classical، pop. یک سبک را معرفی کن و بگو چرا دوستش داری." },
  { e: "🌱", cat: TIP_INSTRUMENT, t: "شروع یادگیری ساز از صفر", d: "واژه‌ها: beginner، lesson، scale، daily. یک برنامهٔ تمرین بگو." },
  { e: "🎪", cat: TIP_INSTRUMENT, t: "کنسرت و تماشای اجرا", d: "واژه‌ها: concert، audience، encore، applause. یک تجربه را بگو." },
  { e: "📝", cat: TIP_INSTRUMENT, t: "تئوری موسیقی", d: "واژه‌ها: theory، interval، chord، key. یک مفهوم را توضیح بده." },
  { e: "🎹", cat: TIP_INSTRUMENT, t: "پیانو و کلیدها", d: "واژه‌ها: key، scale، note، finger. یک تمرین دست را بگو." },
  { e: "🎚️", cat: TIP_INSTRUMENT, t: "صدا، بلندی و کیفیت", d: "واژه‌ها: volume، loud، soft، clear. یک تنظیم را توصیف کن." },
  { e: "🗣️", cat: TIP_INSTRUMENT, t: "از ساز محبوبت بگو", d: "واژه‌ها: favorite، learn، play، feel. سه جمله بگو." },

  // ── 🌶️ ادویه، طعم و چاشنی ──
  { e: "🌶️", cat: TIP_SPICE, t: "واژه‌های پایهٔ ادویه و طعم", d: "واژه‌ها: pepper، salt، chili، spice. یک ادویه را معرفی کن." },
  { e: "🧄", cat: TIP_SPICE, t: "سیر، پیاز و تندی", d: "واژه‌ها: garlic، onion، spicy، sharp. یک طعم را توصیف کن." },
  { e: "🌿", cat: TIP_SPICE, t: "سبزی‌های معطر", d: "واژه‌ها: basil، mint، thyme، herb. سه سبزی را بگو." },
  { e: "🍋", cat: TIP_SPICE, t: "ترشی و مزهٔ لیمو", d: "واژه‌ها: sour، tangy، lemon، zest. یک مزه را توصیف کن." },
  { e: "🍯", cat: TIP_SPICE, t: "شیرینی و عسل", d: "واژه‌ها: sweet، honey، sugar، syrup. یک مزه را بگو." },
  { e: "🧂", cat: TIP_SPICE, t: "نمک و تعادل طعم", d: "واژه‌ها: salty، balance، pinch، taste. یک نکتهٔ آشپزی بگو." },
  { e: "🫙", cat: TIP_SPICE, t: "سس و چاشنی سفره", d: "واژه‌ها: sauce، dip، dressing، vinegar. یک سس را توصیف کن." },
  { e: "🔥", cat: TIP_SPICE, t: "فلفل و درجهٔ تندی", d: "واژه‌ها: mild، hot، fiery، pepper. سه سطح تندی را بگو." },
  { e: "🍛", cat: TIP_SPICE, t: "ادویه‌های هندی و کاری", d: "واژه‌ها: curry، cumin، turmeric، masala. یک ادویه را معرفی کن." },
  { e: "🥄", cat: TIP_SPICE, t: "اندازه‌گیری و پیمانه", d: "واژه‌ها: teaspoon، tablespoon، dash، scoop. یک پیمانه را بگو." },
  { e: "🍳", cat: TIP_SPICE, t: "طعم‌دهی به غذا", d: "واژه‌ها: season، flavor، enhance، blend. یک نکته بگو." },
  { e: "🫙", cat: TIP_SPICE, t: "تازگی و نگهداری ادویه", d: "واژه‌ها: fresh، store، jar، aroma. یک نکته بگو." },
  { e: "🍫", cat: TIP_SPICE, t: "مزهٔ تلخ و کاکائو", d: "واژه‌ها: bitter، cocoa، dark، strong. یک مزه را توصیف کن." },
  { e: "🍲", cat: TIP_SPICE, t: "مزهٔ اومامی و غنی", d: "واژه‌ها: savory، umami، rich، broth. یک طعم را بگو." },
  { e: "🧑‍🍳", cat: TIP_SPICE, t: "چاشنی سر سفره", d: "واژه‌ها: table، sprinkle، taste، add. یک عادت را بگو." },
  { e: "🛒", cat: TIP_SPICE, t: "خرید ادویه از بازار", d: "واژه‌ها: market، buy، choose، smell. یک خرید را توصیف کن." },
  { e: "🍽️", cat: TIP_SPICE, t: "ترکیب طعم‌های مکمل", d: "واژه‌ها: sweet، sour، mix، harmony. یک ترکیب را بگو." },
  { e: "📋", cat: TIP_SPICE, t: "آشپزی با ادویه", d: "واژه‌ها: recipe، cook، add، stir. یک دستور را توصیف کن." },
  { e: "🌍", cat: TIP_SPICE, t: "ادویه در فرهنگ‌ها و تاریخ", d: "واژه‌ها: culture، trade، history، flavor. یک نکته بگو." },
  { e: "🗣️", cat: TIP_SPICE, t: "از غذای تند و ادویه بگو", d: "واژه‌ها: favorite، spicy، taste، enjoy. سه جمله بگو." },

  // ── 🪩 رقص، باله و حرکت ──
  { e: "🪩", cat: TIP_DANCE, t: "واژه‌های پایهٔ رقص", d: "واژه‌ها: dance، step، rhythm، move. یک رقص را معرفی کن." },
  { e: "🩰", cat: TIP_DANCE, t: "باله و حرکات ظریف", d: "واژه‌ها: ballet، graceful، point، leap. یک حرکت را توصیف کن." },
  { e: "💃", cat: TIP_DANCE, t: "رقص لاتین", d: "واژه‌ها: salsa، tango، hips، partner. یک رقص را بگو." },
  { e: "🕺", cat: TIP_DANCE, t: "هیپ‌هاپ و سبک آزاد", d: "واژه‌ها: hip-hop، beat، freestyle، move. یک سبک را توصیف کن." },
  { e: "🎵", cat: TIP_DANCE, t: "ریتم و ضرب در رقص", d: "واژه‌ها: rhythm، beat، tempo، count. یک ضرب را بگو." },
  { e: "🕺", cat: TIP_DANCE, t: "رقص خیابانی و گروه‌ها", d: "واژه‌ها: street، crew، battle، flow. یک اجرا را توصیف کن." },
  { e: "👯", cat: TIP_DANCE, t: "رقص گروهی و هماهنگی", d: "واژه‌ها: group، line، sync، together. یک گروه را بگو." },
  { e: "🧘", cat: TIP_DANCE, t: "گرم‌کردن پیش از رقص", d: "واژه‌ها: warm up، stretch، muscle، safe. یک نکته بگو." },
  { e: "💃", cat: TIP_DANCE, t: "رقص و بیان احساس", d: "واژه‌ها: express، feeling، joy، free. یک حس را توصیف کن." },
  { e: "🎭", cat: TIP_DANCE, t: "رقص و نمایش صحنه", d: "واژه‌ها: stage، costume، perform، show. یک اجرا را بگو." },
  { e: "🤝", cat: TIP_DANCE, t: "شریک رقص و تعامل", d: "واژه‌ها: partner، lead، follow، trust. یک نکته بگو." },
  { e: "🩰", cat: TIP_DANCE, t: "حرکات پا و تعادل", d: "واژه‌ها: balance، turn، spin، control. یک حرکت را بگو." },
  { e: "🎶", cat: TIP_DANCE, t: "انتخاب آهنگ برای رقص", d: "واژه‌ها: song، pick، tempo، mood. یک انتخاب را توصیف کن." },
  { e: "🌱", cat: TIP_DANCE, t: "شروع یادگیری رقص از صفر", d: "واژه‌ها: beginner، lesson، basics، daily. یک برنامه بگو." },
  { e: "💃", cat: TIP_DANCE, t: "رقص محلی و فولک", d: "واژه‌ها: folk، traditional، circle، culture. یک رقص را معرفی کن." },
  { e: "🤸", cat: TIP_DANCE, t: "انعطاف و تمرین روزانه", d: "واژه‌ها: flexible، practice، stretch، fitness. یک نکته بگو." },
  { e: "🎉", cat: TIP_DANCE, t: "رقص در جشن‌ها", d: "واژه‌ها: party، celebrate، joy، invite. یک موقعیت را بگو." },
  { e: "❤️", cat: TIP_DANCE, t: "رقص و سلامت بدن", d: "واژه‌ها: health، heart، energy، happy. یک فایده را بگو." },
  { e: "👀", cat: TIP_DANCE, t: "تماشا و نقد رقص", d: "واژه‌ها: watch، judge، style، technique. یک نکته بگو." },
  { e: "🗣️", cat: TIP_DANCE, t: "از رقص محبوبت بگو", d: "واژه‌ها: favorite، learn، move، enjoy. سه جمله بگو." },

  // ── 🐪 شتر، صحرا و زندگی بیابانی ──
  { e: "🐪", cat: TIP_DESERT, t: "واژه‌های پایهٔ بیابان و شتر", d: "واژه‌ها: desert، camel، sand، dune. یک بیابان را توصیف کن." },
  { e: "🐫", cat: TIP_DESERT, t: "شتر و ویژگی‌های شگفتش", d: "واژه‌ها: hump، water، survive، carry. یک ویژگی را بگو." },
  { e: "🌵", cat: TIP_DESERT, t: "گیاهان مقاوم بیابانی", d: "واژه‌ها: cactus، thorn، store، water. یک گیاه را توصیف کن." },
  { e: "🌞", cat: TIP_DESERT, t: "گرما و آب‌وهوای بیابان", d: "واژه‌ها: heat، dry، arid، sun. یک شرایط را بگو." },
  { e: "🏜️", cat: TIP_DESERT, t: "تپه‌های شنی", d: "واژه‌ها: dune، sand، wind، shape. یک منظره را توصیف کن." },
  { e: "🧭", cat: TIP_DESERT, t: "سفر و مسیریابی در بیابان", d: "واژه‌ها: journey، guide، compass، route. یک سفر را بگو." },
  { e: "🌙", cat: TIP_DESERT, t: "شب بیابان و ستاره‌ها", d: "واژه‌ها: night، stars، cool، clear. یک شب را توصیف کن." },
  { e: "🦂", cat: TIP_DESERT, t: "حیات‌وحش بیابان", d: "واژه‌ها: snake، lizard، scorpion، survive. سه جانور را بگو." },
  { e: "💧", cat: TIP_DESERT, t: "واحه و آب", d: "واژه‌ها: oasis، well، water، palm. یک واحه را توصیف کن." },
  { e: "🐪", cat: TIP_DESERT, t: "کاروان و تجارت", d: "واژه‌ها: caravan، trade، goods، travel. یک کاروان را توصیف کن." },
  { e: "⛺", cat: TIP_DESERT, t: "زندگی عشایری و سنتی", d: "واژه‌ها: tribe، tent، tradition، life. یک زندگی را بگو." },
  { e: "🧥", cat: TIP_DESERT, t: "پوشش و لباس بیابانی", d: "واژه‌ها: robe، scarf، protect، sun. یک پوشش را توصیف کن." },
  { e: "🚙", cat: TIP_DESERT, t: "خودرو و سفر بیابانی", d: "واژه‌ها: jeep، tire، fuel، trail. یک نکتهٔ ایمنی بگو." },
  { e: "🪨", cat: TIP_DESERT, t: "فرسایش بادی و سنگ‌ها", d: "واژه‌ها: wind، erosion، rock، shape. یک پدیده را بگو." },
  { e: "🌡️", cat: TIP_DESERT, t: "بقا در گرمای شدید", d: "واژه‌ها: shade، sip، rest، careful. یک نکته بگو." },
  { e: "🏺", cat: TIP_DESERT, t: "شتر در فرهنگ و زبان", d: "واژه‌ها: symbol، patience، endure، story. یک نکته بگو." },
  { e: "🗺️", cat: TIP_DESERT, t: "بیابان‌های مشهور جهان", d: "واژه‌ها: Sahara، Gobi، desert، vast. سه بیابان را معرفی کن." },
  { e: "📸", cat: TIP_DESERT, t: "عکاسی از منظرهٔ بیابان", d: "واژه‌ها: photo، light، golden، view. یک نکته بگو." },
  { e: "🧴", cat: TIP_DESERT, t: "محافظت از پوست و چشم", d: "واژه‌ها: sunscreen، goggles، hydrate، care. یک نکته بگو." },
  { e: "🗣️", cat: TIP_DESERT, t: "از بیابان و شتر بگو", d: "واژه‌ها: desert، camel، travel، wonder. سه جمله بگو." },
];
