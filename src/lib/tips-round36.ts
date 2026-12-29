import type { StudyTip } from "./study-tips";

export const TIP_CYCLE = "🚴 دوچرخه‌سواری، دوچرخه و مسیرها";
export const TIP_BAKING = "🧁 شیرینی‌پزی، قنادی و دسر";
export const TIP_WOOD = "🪚 نجاری، کار با چوب و مبلمان";
export const TIP_AIRSPORT = "🪂 چتربازی، پاراگلایدر و ورزش‌های هوایی";

export const ROUND36_TIP_CATS = [TIP_CYCLE, TIP_BAKING, TIP_WOOD, TIP_AIRSPORT] as const;

/**
 * ۸۰ نکتهٔ تازه در چهار دستهٔ کاملاً جدید (هر دسته ۲۰ نکته):
 * دوچرخه‌سواری، شیرینی‌پزی، نجاری و ورزش‌های هوایی.
 * هیچ دسته یا تیتری با ۱۴۹ دستهٔ قبلی هم‌پوشانی ندارد (بررسی‌شده با اسکریپت تکرار).
 */
export const TIPS_ROUND36: StudyTip[] = [
  // ── 🚴 دوچرخه‌سواری، دوچرخه و مسیرها ──
  { e: "🚲", cat: TIP_CYCLE, t: "واژه‌های پایهٔ دوچرخه", d: "واژه‌ها: bike، wheel، pedal، chain. یک دوچرخه را معرفی کن." },
  { e: "⛑️", cat: TIP_CYCLE, t: "ایمنی و کلاه دوچرخه", d: "واژه‌ها: helmet، light، bell، reflect. وسایل ایمنی را نام ببر." },
  { e: "🛞", cat: TIP_CYCLE, t: "انواع دوچرخه", d: "واژه‌ها: road، mountain، city، folding. سه نوع را مقایسه کن." },
  { e: "⚖️", cat: TIP_CYCLE, t: "تعادل و رکاب‌زدن", d: "واژه‌ها: balance، steer، brake، gear. حرکت را مرحله‌به‌مرحله بگو." },
  { e: "🔧", cat: TIP_CYCLE, t: "سرویس و نگهداری دوچرخه", d: "واژه‌ها: tire، pump، oil، check. یک سرویس ساده را توضیح بده." },
  { e: "🛠️", cat: TIP_CYCLE, t: "پنچری و تعمیر", d: "واژه‌ها: flat، patch، tube، tool. رفع پنچری را بگو." },
  { e: "🏞️", cat: TIP_CYCLE, t: "مسیر و خط دوچرخه", d: "واژه‌ها: lane، path، route، sign. یک مسیر شهری را توصیف کن." },
  { e: "🚦", cat: TIP_CYCLE, t: "قوانین دوچرخه در ترافیک", d: "واژه‌ها: signal، right، yield، safe. یک قانون را بگو." },
  { e: "👕", cat: TIP_CYCLE, t: "لباس و تجهیزات رکاب‌زن", d: "واژه‌ها: jersey، gloves، shoes، glasses. پوشاک مناسب را توصیف کن." },
  { e: "🏋️", cat: TIP_CYCLE, t: "دوچرخه به‌عنوان ورزش", d: "واژه‌ها: fitness، stamina، muscle، routine. فایده‌ها را بگو." },
  { e: "📍", cat: TIP_CYCLE, t: "دوچرخه‌سواری مسافتی", d: "واژه‌ها: distance، hour، pace، rest. یک سفر نیم‌روزه را بگو." },
  { e: "🌦️", cat: TIP_CYCLE, t: "دوچرخه در باران و سرما", d: "واژه‌ها: rain، mud، cold، grip. شرایط سخت را توصیف کن." },
  { e: "👨‍👩‍👧", cat: TIP_CYCLE, t: "دوچرخه برای خانواده", d: "واژه‌ها: child seat، family، ride، park. یک دورهمی را بگو." },
  { e: "🔋", cat: TIP_CYCLE, t: "دوچرخهٔ برقی", d: "واژه‌ها: electric، battery، motor، charge. دوچرخهٔ برقی را توصیف کن." },
  { e: "📅", cat: TIP_CYCLE, t: "برنامهٔ تمرین رکاب", d: "واژه‌ها: week، train، goal، recover. یک برنامه را بگو." },
  { e: "🏁", cat: TIP_CYCLE, t: "مسابقهٔ دوچرخه", d: "واژه‌ها: race، speed، jersey، win. یک رقابت را توصیف کن." },
  { e: "🩹", cat: TIP_CYCLE, t: "آسیب و پیشگیری رکاب", d: "واژه‌ها: knee، back، stretch، care. پیشگیری را توضیح بده." },
  { e: "🗺️", cat: TIP_CYCLE, t: "برنامه‌ریزی مسیر", d: "واژه‌ها: map، app، hill، distance. مسیر را پیش از حرکت بگو." },
  { e: "🔒", cat: TIP_CYCLE, t: "قفل و ضدسرقت", d: "واژه‌ها: lock، chain، safe، parking. امنیت دوچرخه را بگو." },
  { e: "🗣️", cat: TIP_CYCLE, t: "از علاقه‌ات به رکاب بگو", d: "واژه‌ها: freedom، health، enjoy، fresh. تجربه‌ات را در سه جمله بگو." },

  // ── 🧁 شیرینی‌پزی، قنادی و دسر ──
  { e: "🧁", cat: TIP_BAKING, t: "واژه‌های پایهٔ شیرینی‌پزی", d: "واژه‌ها: cake، dough، sugar، oven. یک کیک را توصیف کن." },
  { e: "🥣", cat: TIP_BAKING, t: "مواد اولیهٔ قنادی", d: "واژه‌ها: flour، butter، egg، cream. مواد لازم را نام ببر." },
  { e: "⚖️", cat: TIP_BAKING, t: "اندازه‌گیری مواد", d: "واژه‌ها: gram، cup، spoon، exact. اندازه‌ها را دقیق بگو." },
  { e: "🔥", cat: TIP_BAKING, t: "دمای فر و پختن", d: "واژه‌ها: heat، bake، timer، brown. زمان پخت را توضیح بده." },
  { e: "🥄", cat: TIP_BAKING, t: "هم‌زدن و آماده‌سازی", d: "واژه‌ها: mix، whisk، fold، pour. مراحل را به ترتیب بگو." },
  { e: "🍪", cat: TIP_BAKING, t: "شیرینی و بیسکویت", d: "واژه‌ها: cookie، dough، tray، crispy. یک دستور را توصیف کن." },
  { e: "🍰", cat: TIP_BAKING, t: "کیک و تزیین", d: "واژه‌ها: frosting، layer، decorate، slice. تزیین کیک را بگو." },
  { e: "🍞", cat: TIP_BAKING, t: "نان و خمیرمایه", d: "واژه‌ها: bread، yeast، rise، knead. پخت نان را توضیح بده." },
  { e: "🍮", cat: TIP_BAKING, t: "دسر و پودینگ", d: "واژه‌ها: pudding، custard، jelly، chill. یک دسر را توصیف کن." },
  { e: "🍫", cat: TIP_BAKING, t: "شکلات و کاکائو", d: "واژه‌ها: chocolate، melt، cocoa، smooth. کار با شکلات را بگو." },
  { e: "🍦", cat: TIP_BAKING, t: "بستنی و دسر سرد", d: "واژه‌ها: ice cream، scoop، flavor، freeze. یک بستنی را توصیف کن." },
  { e: "🥮", cat: TIP_BAKING, t: "دسرهای مناسبتی", d: "واژه‌ها: festival، tradition، sweet، share. یک دسر سنتی را بگو." },
  { e: "🧂", cat: TIP_BAKING, t: "مزه و تنظیم شیرینی", d: "واژه‌ها: sweet، bitter، taste، balance. تنظیم مزه را توضیح بده." },
  { e: "🧊", cat: TIP_BAKING, t: "نگهداری و فریز کردن", d: "واژه‌ها: store، freeze، fresh، airtight. نگهداری را بگو." },
  { e: "🥜", cat: TIP_BAKING, t: "خامه، آجیل و مغزها", d: "واژه‌ها: nut، cream، spread، crunch. یک ترکیب را توصیف کن." },
  { e: "🔪", cat: TIP_BAKING, t: "ایمنی آشپزخانهٔ قنادی", d: "واژه‌ها: knife، burn، hygiene، careful. ایمنی را توضیح بده." },
  { e: "⚖️", cat: TIP_BAKING, t: "رژیم و دسر سالم‌تر", d: "واژه‌ها: low sugar، oat، fruit، option. یک نسخهٔ سالم بگو." },
  { e: "🎁", cat: TIP_BAKING, t: "بسته‌بندی و هدیهٔ شیرینی", d: "واژه‌ها: box، ribbon، gift، label. بسته‌بندی را توصیف کن." },
  { e: "📖", cat: TIP_BAKING, t: "خواندن دستور پخت", d: "واژه‌ها: recipe، step، ingredient، follow. یک دستور را مرحله‌به‌مرحله بگو." },
  { e: "🗣️", cat: TIP_BAKING, t: "از شیرینی‌پزی‌ات بگو", d: "واژه‌ها: hobby، create، proud، share. تجربه‌ات را در سه جمله بگو." },

  // ── 🪚 نجاری، کار با چوب و مبلمان ──
  { e: "🪵", cat: TIP_WOOD, t: "واژه‌های پایهٔ چوب", d: "واژه‌ها: wood، plank، grain، board. یک تخته‌چوب را توصیف کن." },
  { e: "🪚", cat: TIP_WOOD, t: "ابزار برش نجاری", d: "واژه‌ها: saw، cut، blade، measure. ابزار برش را نام ببر." },
  { e: "🔨", cat: TIP_WOOD, t: "ابزار کوبیدن و اتصال", d: "واژه‌ها: hammer، nail، screw، drill. ابزارها را معرفی کن." },
  { e: "📏", cat: TIP_WOOD, t: "اندازه‌گیری و علامت‌گذاری", d: "واژه‌ها: ruler، mark، level، square. اندازه‌گیری دقیق را بگو." },
  { e: "🧴", cat: TIP_WOOD, t: "سنباده و صاف‌کاری", d: "واژه‌ها: sand، smooth، grit، dust. صاف کردن چوب را توضیح بده." },
  { e: "🎨", cat: TIP_WOOD, t: "رنگ، لکه و لاک چوب", d: "واژه‌ها: stain، varnish، coat، dry. پرداخت سطح را بگو." },
  { e: "🪑", cat: TIP_WOOD, t: "ساخت صندلی و میز", d: "واژه‌ها: chair، table، leg، joint. یک پروژهٔ ساده را توصیف کن." },
  { e: "📐", cat: TIP_WOOD, t: "اتصال چوبی", d: "واژه‌ها: joint، glue، dowel، strong. یک اتصال را توضیح بده." },
  { e: "🗄️", cat: TIP_WOOD, t: "قفسه و کابینت", d: "واژه‌ها: shelf، cabinet، wall، support. یک قفسه را توصیف کن." },
  { e: "🧰", cat: TIP_WOOD, t: "کارگاه و نظم ابزار", d: "واژه‌ها: workshop، bench، organize، safe. نظم کارگاه را بگو." },
  { e: "🛡️", cat: TIP_WOOD, t: "ایمنی کارگاه چوب", d: "واژه‌ها: goggles، mask، gloves، careful. ایمنی را توضیح بده." },
  { e: "🌳", cat: TIP_WOOD, t: "انواع چوب", d: "واژه‌ها: oak، pine، walnut، hard. سه چوب را مقایسه کن." },
  { e: "♻️", cat: TIP_WOOD, t: "چوب بازیافتی", d: "واژه‌ها: reuse، pallet، recycle، save. استفادهٔ دوباره را بگو." },
  { e: "🚪", cat: TIP_WOOD, t: "تعمیر در و پنجره چوبی", d: "واژه‌ها: door، hinge، frame، fix. یک تعمیر را توصیف کن." },
  { e: "🪚", cat: TIP_WOOD, t: "کنده‌کاری و حکاکی", d: "واژه‌ها: carve، pattern، tool، art. یک طرح را توضیح بده." },
  { e: "📦", cat: TIP_WOOD, t: "ساخت جعبه و ظرف چوبی", d: "واژه‌ها: box، lid، corner، finish. یک جعبه را توصیف کن." },
  { e: "🧸", cat: TIP_WOOD, t: "اسباب‌بازی چوبی", d: "واژه‌ها: toy، child، safe، paint. یک اسباب‌بازی را بگو." },
  { e: "🧽", cat: TIP_WOOD, t: "تمیزکاری و نگهداری", d: "واژه‌ها: clean، oil، cloth، protect. نگهداری را توضیح بده." },
  { e: "⏱️", cat: TIP_WOOD, t: "صبر و زمان در نجاری", d: "واژه‌ها: patience، dry، step، measure. اهمیت صبر را بگو." },
  { e: "🗣️", cat: TIP_WOOD, t: "از نجاری‌ات بگو", d: "واژه‌ها: craft، pride، learn، build. تجربه‌ات را در سه جمله بگو." },

  // ── 🪂 چتربازی، پاراگلایدر و ورزش‌های هوایی ──
  { e: "🪂", cat: TIP_AIRSPORT, t: "واژه‌های پایهٔ پرواز هوایی", d: "واژه‌ها: jump، parachute، altitude، land. یک پرش را توصیف کن." },
  { e: "🎈", cat: TIP_AIRSPORT, t: "پاراگلایدر و بادبادک", d: "واژه‌ها: glide، wind، launch، control. یک پرواز را بگو." },
  { e: "🧑‍🏫", cat: TIP_AIRSPORT, t: "آموزش و مربی", d: "واژه‌ها: instructor، lesson، tandem، safe. آموزش را توضیح بده." },
  { e: "⛑️", cat: TIP_AIRSPORT, t: "تجهیزات ایمنی پرواز", d: "واژه‌ها: harness، helmet، reserve، check. تجهیزات را نام ببر." },
  { e: "📋", cat: TIP_AIRSPORT, t: "چک‌لیست پیش از پرش", d: "واژه‌ها: checklist، gear، weather، go. مراحل را به ترتیب بگو." },
  { e: "🌤️", cat: TIP_AIRSPORT, t: "آب‌وهوا و باد", d: "واژه‌ها: wind، cloud، visibility، safe. شرایط مناسب را بگو." },
  { e: "😌", cat: TIP_AIRSPORT, t: "غلبه بر ترس ارتفاع", d: "واژه‌ها: fear، breathe، trust، brave. حس اول را توصیف کن." },
  { e: "📸", cat: TIP_AIRSPORT, t: "فیلم و عکس در پرواز", d: "واژه‌ها: camera، view، capture، memory. یک صحنه را توصیف کن." },
  { e: "🏔️", cat: TIP_AIRSPORT, t: "مکان‌های معروف پرواز", d: "واژه‌ها: mountain، coast، valley، spot. یک مکان را توصیف کن." },
  { e: "💪", cat: TIP_AIRSPORT, t: "آمادگی جسمانی", d: "واژه‌ها: fitness، core، balance، strong. تمرین لازم را بگو." },
  { e: "⚖️", cat: TIP_AIRSPORT, t: "وزن و محدودیت", d: "واژه‌ها: weight، limit، rule، check. محدودیت‌ها را توضیح بده." },
  { e: "🩹", cat: TIP_AIRSPORT, t: "آسیب و پیشگیری هوایی", d: "واژه‌ها: ankle، knee، land، stretch. پیشگیری را بگو." },
  { e: "💰", cat: TIP_AIRSPORT, t: "هزینه و رزرو", d: "واژه‌ها: price، book، package، pay. رزرو را توضیح بده." },
  { e: "🗓️", cat: TIP_AIRSPORT, t: "فصل و زمان مناسب", d: "واژه‌ها: season، morning، calm، avoid. زمان مناسب را بگو." },
  { e: "✈️", cat: TIP_AIRSPORT, t: "انواع ورزش‌های هوایی", d: "واژه‌ها: skydive، hang glide، paramotor، balloon. سه نوع را مقایسه کن." },
  { e: "🧭", cat: TIP_AIRSPORT, t: "ناوبری و جهت", d: "واژه‌ها: direction، wind، steer، target. ناوبری را توضیح بده." },
  { e: "🎉", cat: TIP_AIRSPORT, t: "جشن نام‌نویسی هوایی", d: "واژه‌ها: milestone، celebrate، goal، proud. یک مناسبت را بگو." },
  { e: "👥", cat: TIP_AIRSPORT, t: "جامعهٔ پرواز و دوستان", d: "واژه‌ها: club، community، share، meet. یک دورهمی را توصیف کن." },
  { e: "🌍", cat: TIP_AIRSPORT, t: "احساس آزادی در آسمان", d: "واژه‌ها: freedom، silence، sky، peace. حس پرواز را بگو." },
  { e: "🗣️", cat: TIP_AIRSPORT, t: "از تجربهٔ پروازت بگو", d: "واژه‌ها: thrill، view، brave، once. تجربه‌ات را در سه جمله بگو." },
];
