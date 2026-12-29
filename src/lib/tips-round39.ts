import type { StudyTip } from "./study-tips";

export const TIP_KNIT = "🧶 بافندگی، قلاب‌بافی و کاموا";
export const TIP_REPTILE = "🦎 خزندگان، دوزیستان و تراریوم";
export const TIP_JEWEL = "💍 طلا، جواهر و سنگ‌های قیمتی";
export const TIP_NUTRITION = "🥗 تغذیه، رژیم و خوراک سالم";

export const ROUND39_TIP_CATS = [TIP_KNIT, TIP_REPTILE, TIP_JEWEL, TIP_NUTRITION] as const;

/**
 * ۸۰ نکتهٔ تازه در چهار دستهٔ کاملاً جدید (هر دسته ۲۰ نکته):
 * بافندگی، خزندگان، جواهرات و تغذیه.
 * هیچ دسته یا تیتری با ۱۶۱ دستهٔ قبلی هم‌پوشانی ندارد (بررسی‌شده با اسکریپت تکرار).
 */
export const TIPS_ROUND39: StudyTip[] = [
  // ── 🧶 بافندگی، قلاب‌بافی و کاموا ──
  { e: "🧶", cat: TIP_KNIT, t: "واژه‌های پایهٔ بافتنی", d: "واژه‌ها: knit، yarn، needle، stitch. یک پروژهٔ بافتنی را توصیف کن." },
  { e: "🪡", cat: TIP_KNIT, t: "ابزار بافندگی", d: "واژه‌ها: hook، needle، scissors، marker. ابزارها را نام ببر." },
  { e: "🧵", cat: TIP_KNIT, t: "انواع کاموا و رنگ", d: "واژه‌ها: wool، cotton، color، ball. سه نوع را مقایسه کن." },
  { e: "🔁", cat: TIP_KNIT, t: "دوخت پایه و رج", d: "واژه‌ها: stitch، row، pattern، repeat. یک الگو را توضیح بده." },
  { e: "🧦", cat: TIP_KNIT, t: "بافتن جوراب و شال", d: "واژه‌ها: sock، scarf، warm، fit. یک دست‌بافته را توصیف کن." },
  { e: "🧶", cat: TIP_KNIT, t: "قلاب‌بافی از صفر", d: "واژه‌ها: crochet، loop، chain، hook. اولین قدم را بگو." },
  { e: "📏", cat: TIP_KNIT, t: "اندازه‌گیری و سایز", d: "واژه‌ها: measure، size، length، width. اندازه‌گیری را توضیح بده." },
  { e: "📖", cat: TIP_KNIT, t: "خواندن الگوی بافندگی", d: "واژه‌ها: chart، symbol، round، guide. یک کد را توضیح بده." },
  { e: "🐏", cat: TIP_KNIT, t: "پشم و منبع کاموا", d: "واژه‌ها: sheep، wool، soft، natural. منبع را بگو." },
  { e: "🎨", cat: TIP_KNIT, t: "ترکیب رنگ کاموا", d: "واژه‌ها: match، contrast، bright، tone. یک ترکیب را توصیف کن." },
  { e: "🧒", cat: TIP_KNIT, t: "آموزش بافت به کودک", d: "واژه‌ها: child، easy، fun، patience. یک روش را بگو." },
  { e: "🩹", cat: TIP_KNIT, t: "رفع اشتباه بافتنی", d: "واژه‌ها: mistake، undo، fix، careful. یک اصلاح را توصیف کن." },
  { e: "🛍️", cat: TIP_KNIT, t: "خرید کاموا و فروشگاه", d: "واژه‌ها: shop، price، quality، choose. یک خرید را بگو." },
  { e: "🎁", cat: TIP_KNIT, t: "هدیهٔ دست‌بافته", d: "واژه‌ها: gift، handmade، love، unique. یک هدیه را توصیف کن." },
  { e: "⏳", cat: TIP_KNIT, t: "زمان و صبر در بافتن", d: "واژه‌ها: time، patience، slow، finish. پروژه‌ات را بگو." },
  { e: "🧴", cat: TIP_KNIT, t: "شست‌وشوی دست‌بافته", d: "واژه‌ها: wash، gentle، dry، care. یک مراقبت را توصیف کن." },
  { e: "👶", cat: TIP_KNIT, t: "بافتن لباس کودک", d: "واژه‌ها: baby، soft، small، warm. یک لباس را توصیف کن." },
  { e: "🧘", cat: TIP_KNIT, t: "بافندگی و آرامش", d: "واژه‌ها: calm، relax، focus، hobby. حس را توصیف کن." },
  { e: "🏆", cat: TIP_KNIT, t: "نمایشگاه و مسابقهٔ دست‌بافته‌ها", d: "واژه‌ها: show، prize، judge، design. یک مسابقه را بگو." },
  { e: "🗣️", cat: TIP_KNIT, t: "از بافندگی‌ات بگو", d: "واژه‌ها: hobby، create، enjoy، proud. تجربه‌ات را در سه جمله بگو." },

  // ── 🦎 خزندگان، دوزیستان و تراریوم ──
  { e: "🦎", cat: TIP_REPTILE, t: "واژه‌های پایهٔ خزندگان", d: "واژه‌ها: reptile، scale، cold-blooded، crawl. یک خزنده را توصیف کن." },
  { e: "🐍", cat: TIP_REPTILE, t: "انواع مار", d: "واژه‌ها: snake، venom، hiss، coil. یک مار را معرفی کن." },
  { e: "🐢", cat: TIP_REPTILE, t: "لاک‌پشت و لاک", d: "واژه‌ها: turtle، shell، slow، pond. یک لاک‌پشت را توصیف کن." },
  { e: "🐊", cat: TIP_REPTILE, t: "کروکودیل و تمساح", d: "واژه‌ها: crocodile، jaw، river، sharp. تفاوت را بگو." },
  { e: "🦎", cat: TIP_REPTILE, t: "مارمولک و آفتاب‌پرست", d: "واژه‌ها: lizard، tail، climb، sun. یکی را توصیف کن." },
  { e: "🐸", cat: TIP_REPTILE, t: "قورباغه و دوزیستان", d: "واژه‌ها: frog، pond، leap، moist. چرخهٔ زندگی را بگو." },
  { e: "🏠", cat: TIP_REPTILE, t: "تراریوم و محل نگهداری", d: "واژه‌ها: terrarium، glass، heat، hide. یک تراریوم را توصیف کن." },
  { e: "🌡️", cat: TIP_REPTILE, t: "دما و نور تراریوم", d: "واژه‌ها: heat، lamp، basking، warm. تنظیم را توضیح بده." },
  { e: "🥗", cat: TIP_REPTILE, t: "خوراک خزندگان", d: "واژه‌ها: insect، feed، water، diet. برنامهٔ غذا را بگو." },
  { e: "🩺", cat: TIP_REPTILE, t: "سلامت و پوست‌اندازی", d: "واژه‌ها: shed، skin، health، vet. پوست‌اندازی را توضیح بده." },
  { e: "🥚", cat: TIP_REPTILE, t: "تخم‌گذاری و تولد", d: "واژه‌ها: egg، hatch، nest، baby. یک تولد را توصیف کن." },
  { e: "🛡️", cat: TIP_REPTILE, t: "دفاع و استتار", d: "واژه‌ها: camouflage، hide، color، danger. یک روش را بگو." },
  { e: "🏜️", cat: TIP_REPTILE, t: "محیط بیابانی و گرم", d: "واژه‌ها: desert، sand، dry، survive. یک سازگاری را بگو." },
  { e: "🌳", cat: TIP_REPTILE, t: "محیط جنگلی", d: "واژه‌ها: forest، leaf، tree، humid. یک زیستگاه را توصیف کن." },
  { e: "🧑‍⚕️", cat: TIP_REPTILE, t: "نگهداری مسئولانه", d: "واژه‌ها: care، responsible، need، kindness. یک توصیه بده." },
  { e: "🦖", cat: TIP_REPTILE, t: "خزندگان و دایناسورها", d: "واژه‌ها: dinosaur، ancient، giant، extinct. یک مقایسه بگو." },
  { e: "😨", cat: TIP_REPTILE, t: "ترس و باور غلط", d: "واژه‌ها: fear، myth، safe، fact. یک باور را اصلاح کن." },
  { e: "📚", cat: TIP_REPTILE, t: "خزندگان در کتاب و فیلم", d: "واژه‌ها: story، hero، villain، legend. یک شخصیت را بگو." },
  { e: "🔬", cat: TIP_REPTILE, t: "پژوهش و مشاهدهٔ خزندگان", d: "واژه‌ها: observe، record، field، note. یک روش را توصیف کن." },
  { e: "🗣️", cat: TIP_REPTILE, t: "از خزندهٔ خانگی‌ات بگو", d: "واژه‌ها: pet، calm، watch، wonder. تجربه‌ات را در سه جمله بگو." },

  // ── 💍 طلا، جواهر و سنگ‌های قیمتی ──
  { e: "💍", cat: TIP_JEWEL, t: "واژه‌های پایهٔ جواهر", d: "واژه‌ها: gold، silver، ring، jewel. یک جواهر را توصیف کن." },
  { e: "💎", cat: TIP_JEWEL, t: "انواع سنگ قیمتی", d: "واژه‌ها: diamond، ruby، emerald، pearl. سه سنگ را معرفی کن." },
  { e: "🟡", cat: TIP_JEWEL, t: "طلا و عیار", d: "واژه‌ها: karat، pure، gold، shine. عیار را توضیح بده." },
  { e: "⚪", cat: TIP_JEWEL, t: "نقره و فلزات", d: "واژه‌ها: silver، platinum، metal، polish. یکی را توصیف کن." },
  { e: "🔷", cat: TIP_JEWEL, t: "تراش و برش سنگ", d: "واژه‌ها: cut، facet، shape، sparkle. یک تراش را بگو." },
  { e: "📏", cat: TIP_JEWEL, t: "اندازهٔ انگشتر", d: "واژه‌ها: size، finger، measure، fit. اندازه‌گیری را توضیح بده." },
  { e: "🏪", cat: TIP_JEWEL, t: "خرید از جواهرفروشی", d: "واژه‌ها: shop، price، select، receipt. یک خرید را بگو." },
  { e: "🔍", cat: TIP_JEWEL, t: "اصالت و تشخیص", d: "واژه‌ها: genuine، fake، test، certificate. اصالت را توضیح بده." },
  { e: "✨", cat: TIP_JEWEL, t: "طراحی جواهر", d: "واژه‌ها: design، style، elegant، unique. یک طرح را توصیف کن." },
  { e: "💒", cat: TIP_JEWEL, t: "جواهر در مراسم و عروسی", d: "واژه‌ها: wedding، bride، gift، tradition. یک سنت را بگو." },
  { e: "🧼", cat: TIP_JEWEL, t: "نگهداری و تمیزکاری", d: "واژه‌ها: clean، cloth، shine، store. یک مراقبت را توضیح بده." },
  { e: "📜", cat: TIP_JEWEL, t: "تاریخ و نماد جواهر", d: "واژه‌ها: history، symbol، ancient، meaning. یک نماد را بگو." },
  { e: "💰", cat: TIP_JEWEL, t: "سرمایه‌گذاری و ارزش", d: "واژه‌ها: value، invest، price، rise. یک نکته را بگو." },
  { e: "🛠️", cat: TIP_JEWEL, t: "ابزار جواهرسازی", d: "واژه‌ها: tool، plier، torch، mold. ابزارها را نام ببر." },
  { e: "🎁", cat: TIP_JEWEL, t: "جواهر به‌عنوان هدیه", d: "واژه‌ها: ring، anniversary، memory، surprise. یک مناسبت را توصیف کن." },
  { e: "📸", cat: TIP_JEWEL, t: "عکاسی از جواهر", d: "واژه‌ها: photo، light، angle، detail. یک عکس را توصیف کن." },
  { e: "🧑‍🏭", cat: TIP_JEWEL, t: "کارگاه و صنعت جواهر", d: "واژه‌ها: workshop، craft، skill، trade. یک حرفه را بگو." },
  { e: "🩹", cat: TIP_JEWEL, t: "حساسیت و پوست", d: "واژه‌ها: allergy، skin، nickel، safe. یک هشدار بده." },
  { e: "🏆", cat: TIP_JEWEL, t: "مزایده و مجموعه‌داری", d: "واژه‌ها: auction، rare، collect، bid. یک حراجی را توصیف کن." },
  { e: "🗣️", cat: TIP_JEWEL, t: "از جواهر و سلیقه‌ات بگو", d: "واژه‌ها: taste، beauty، memory، choice. تجربه‌ات را در سه جمله بگو." },

  // ── 🥗 تغذیه، رژیم و خوراک سالم ──
  { e: "🥗", cat: TIP_NUTRITION, t: "واژه‌های پایهٔ تغذیه", d: "واژه‌ها: diet، healthy، food، meal. یک وعدهٔ سالم را توصیف کن." },
  { e: "🍎", cat: TIP_NUTRITION, t: "گروه‌های غذایی", d: "واژه‌ها: fruit، vegetable، grain، protein. گروه‌ها را نام ببر." },
  { e: "🥦", cat: TIP_NUTRITION, t: "سبزیجات و فایده‌ها", d: "واژه‌ها: vegetable، vitamin، fresh، fiber. فایده‌ها را بگو." },
  { e: "🍗", cat: TIP_NUTRITION, t: "پروتئین و گوشت", d: "واژه‌ها: protein، meat، fish، egg. یک منبع را توصیف کن." },
  { e: "🍞", cat: TIP_NUTRITION, t: "کربوهیدرات و غلات", d: "واژه‌ها: bread، rice، energy، grain. یک انتخاب را بگو." },
  { e: "🧈", cat: TIP_NUTRITION, t: "چربی سالم و ناسالم", d: "واژه‌ها: fat، oil، olive، healthy. تفاوت را توضیح بده." },
  { e: "💧", cat: TIP_NUTRITION, t: "آب و نوشیدنی سالم", d: "واژه‌ها: water، drink، sugar، thirst. یک عادت را بگو." },
  { e: "🍬", cat: TIP_NUTRITION, t: "شکر و خوراکی شیرین", d: "واژه‌ها: sugar، sweet، limit، snack. یک هشدار بده." },
  { e: "🧂", cat: TIP_NUTRITION, t: "نمک و ادویه", d: "واژه‌ها: salt، spice، flavor، taste. یک نکته بگو." },
  { e: "🍽️", cat: TIP_NUTRITION, t: "اندازهٔ وعده و بشقاب", d: "واژه‌ها: portion، plate، balance، amount. یک قاعده را بگو." },
  { e: "🍳", cat: TIP_NUTRITION, t: "آشپزی سالم", d: "واژه‌ها: cook، steam، grill، boil. یک روش را توصیف کن." },
  { e: "🥤", cat: TIP_NUTRITION, t: "برچسب غذایی و مواد", d: "واژه‌ها: label، ingredient، calorie، read. برچسب را توضیح بده." },
  { e: "🏃", cat: TIP_NUTRITION, t: "تغذیه و ورزش", d: "واژه‌ها: energy، exercise، fuel، recover. نسبت را بگو." },
  { e: "😴", cat: TIP_NUTRITION, t: "تغذیه و خواب", d: "واژه‌ها: sleep، night، light، heavy. یک توصیه بده." },
  { e: "🧒", cat: TIP_NUTRITION, t: "تغذیهٔ کودکان", d: "واژه‌ها: child، grow، milk، growth. یک نکته بگو." },
  { e: "🥕", cat: TIP_NUTRITION, t: "خرید و برنامهٔ غذایی", d: "واژه‌ها: plan، list، shop، fresh. یک برنامه را توصیف کن." },
  { e: "⚖️", cat: TIP_NUTRITION, t: "وزن و تعادل", d: "واژه‌ها: weight، balance، steady، habit. یک هدف را بگو." },
  { e: "🌱", cat: TIP_NUTRITION, t: "رژیم گیاهی", d: "واژه‌ها: vegetarian، plant، bean، protein. یک وعده را توصیف کن." },
  { e: "🍽️", cat: TIP_NUTRITION, t: "خوراک در رستوران", d: "واژه‌ها: menu، order، healthy، choose. یک سفارش را بگو." },
  { e: "🗣️", cat: TIP_NUTRITION, t: "از عادت غذایی‌ات بگو", d: "واژه‌ها: habit، change، better، enjoy. تجربه‌ات را در سه جمله بگو." },
];
