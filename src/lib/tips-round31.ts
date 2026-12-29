import type { StudyTip } from "./study-tips";

export const TIP_EMERGING = "🔬 فناوری‌های نوظهور و ابزار هوشمند";
export const TIP_BOTANY = "🌳 جنگل، گیاه‌شناسی و درختان";
export const TIP_CAFE = "☕ قهوه، چای و فرهنگ کافه";
export const TIP_AVIATION = "🚁 هوانوردی، فرودگاه و پرواز";

export const ROUND31_TIP_CATS = [TIP_EMERGING, TIP_BOTANY, TIP_CAFE, TIP_AVIATION] as const;

/**
 * ۸۰ نکتهٔ تازه در چهار دستهٔ کاملاً جدید (هر دسته ۲۰ نکته) برای یادگیرندهٔ «صفر تا صد»:
 * فناوری‌های نوظهور، جنگل و گیاه‌شناسی، قهوه و کافه، و هوانوردی و فرودگاه.
 * هیچ دسته یا تیتری با ۱۲۹ دستهٔ قبلی هم‌پوشانی ندارد (بررسی‌شده با اسکریپت دسته‌بندی).
 */
export const TIPS_ROUND31: StudyTip[] = [
  // ── 🔬 فناوری‌های نوظهور و ابزار هوشمند ──
  { e: "🔬", cat: TIP_EMERGING, t: "واژه‌های پایهٔ فناوری نوظهور", d: "با واژه‌ها آشنا شو: innovation، device، gadget، smart. یک فناوری تازه را توصیف کن." },
  { e: "🥽", cat: TIP_EMERGING, t: "واقعیت افزوده و مجازی", d: "واژه‌ها: augmented reality، virtual reality، headset، immersive. یک تجربهٔ AR/VR را توصیف کن." },
  { e: "⌚", cat: TIP_EMERGING, t: "پوشیدنی هوشمند", d: "واژه‌ها: wearable، smartwatch، sensor، track. یک ساعت هوشمند را توصیف کن." },
  { e: "🗣️", cat: TIP_EMERGING, t: "دستیار صوتی", d: "واژه‌ها: voice assistant، command، wake word، respond. با دستیار صوتی کار کن." },
  { e: "🚗", cat: TIP_EMERGING, t: "خودروی خودران", d: "واژه‌ها: autonomous، self-driving، sensor، lane. یک خودروی خودران را توصیف کن." },
  { e: "🛸", cat: TIP_EMERGING, t: "پهپاد", d: "واژه‌ها: drone، fly، camera، remote. یک پرواز پهپاد را توصیف کن." },
  { e: "🖨️", cat: TIP_EMERGING, t: "چاپ سه‌بعدی", d: "واژه‌ها: 3D printing، layer، filament، prototype. یک نمونهٔ چاپ‌شده را توصیف کن." },
  { e: "🧵", cat: TIP_EMERGING, t: "پوشاک هوشمند", d: "واژه‌ها: e-textile، fabric، embed، monitor. یک لباس هوشمند را توصیف کن." },
  { e: "🏠", cat: TIP_EMERGING, t: "خانهٔ هوشمند نوظهور", d: "واژه‌ها: hub، automate، connect، control. یک خانهٔ هوشمند را توصیف کن." },
  { e: "🔋", cat: TIP_EMERGING, t: "باتری و شارژ سریع", d: "واژه‌ها: battery، charge، wireless، fast. یک باتری تازه را توصیف کن." },
  { e: "🔐", cat: TIP_EMERGING, t: "امنیت ابزار هوشمند", d: "واژه‌ها: encrypt، secure، biometric، unlock. امنیت یک دستگاه را توضیح بده." },
  { e: "❤️", cat: TIP_EMERGING, t: "پوشیدنی سلامت", d: "واژه‌ها: heart rate، step، sleep، monitor. یک پوشیدنی سلامت را معرفی کن." },
  { e: "🧠", cat: TIP_EMERGING, t: "هوش مصنوعی مولد", d: "واژه‌ها: generate، prompt، model، output. یک ابزار مولد را توصیف کن." },
  { e: "🕶️", cat: TIP_EMERGING, t: "متاورس و دنیای مجازی", d: "واژه‌ها: metaverse، avatar، virtual world، interact. یک فضای مجازی را توصیف کن." },
  { e: "🛰️", cat: TIP_EMERGING, t: "اینترنت ماهواره‌ای", d: "واژه‌ها: satellite، coverage، remote area، connect. پوشش اینترنت را توصیف کن." },
  { e: "🤖", cat: TIP_EMERGING, t: "ربات خدمتکار", d: "واژه‌ها: robot، service، automate، task. یک ربات خدمتکار را توصیف کن." },
  { e: "📱", cat: TIP_EMERGING, t: "فناوری صفحه‌نمایش", d: "واژه‌ها: foldable، display، resolution، flex. یک صفحهٔ تازه را توصیف کن." },
  { e: "💳", cat: TIP_EMERGING, t: "پرداخت بی‌تماس", d: "واژه‌ها: contactless، tap، payment، wallet. یک پرداخت بی‌تماس را توضیح بده." },
  { e: "🚀", cat: TIP_EMERGING, t: "نوآوری فناورانه", d: "واژه‌ها: innovate، launch، prototype، scale. یک نوآوری را معرفی کن." },
  { e: "⚖️", cat: TIP_EMERGING, t: "اخلاق و آیندهٔ فناوری", d: "واژه‌ها: ethics، privacy، future، impact. دربارهٔ اثر فناوری بحث کن." },

  // ── 🌳 جنگل، گیاه‌شناسی و درختان ──
  { e: "🌳", cat: TIP_BOTANY, t: "واژه‌های پایهٔ جنگل", d: "با واژه‌ها آشنا شو: forest، tree، leaf، branch. یک جنگل را توصیف کن." },
  { e: "🌱", cat: TIP_BOTANY, t: "گیاه‌شناسی", d: "واژه‌ها: botany، plant، species، root. یک گیاه را توصیف کن." },
  { e: "🌲", cat: TIP_BOTANY, t: "انواع درخت", d: "واژه‌ها: oak، pine، maple، willow. یک درخت را معرفی کن." },
  { e: "🍃", cat: TIP_BOTANY, t: "برگ و فتوسنتز", d: "واژه‌ها: chlorophyll، sunlight، photosynthesis، leaf. فتوسنتز را توضیح بده." },
  { e: "🌸", cat: TIP_BOTANY, t: "گل و شکوفه", d: "واژه‌ها: flower، blossom، petal، bloom. یک گل را توصیف کن." },
  { e: "🌰", cat: TIP_BOTANY, t: "دانه و رشد", d: "واژه‌ها: seed، sprout، grow، seedling. مرحله‌های رشد را بگو." },
  { e: "🌴", cat: TIP_BOTANY, t: "جنگل بارانی", d: "واژه‌ها: rainforest، canopy، humidity، dense. یک جنگل بارانی را توصیف کن." },
  { e: "🧑‍🌾", cat: TIP_BOTANY, t: "باغبانی و کاشت", d: "واژه‌ها: sow، water، prune، garden. یک کار باغبانی را توضیح بده." },
  { e: "🌿", cat: TIP_BOTANY, t: "درخت‌کاری و محیط", d: "واژه‌ها: plant a tree، reforestation، shade، oxygen. از درخت‌کاری بگو." },
  { e: "🐛", cat: TIP_BOTANY, t: "آفات و بیماری گیاه", d: "واژه‌ها: pest، disease، wilt، fungus. یک مشکل گیاه را توصیف کن." },
  { e: "🍂", cat: TIP_BOTANY, t: "فصل‌ها و برگ‌ریزان", d: "واژه‌ها: season، autumn، spring، foliage. تغییر فصل را توصیف کن." },
  { e: "🍎", cat: TIP_BOTANY, t: "میوه و برداشت", d: "واژه‌ها: harvest، ripe، orchard، pick. یک برداشت را توصیف کن." },
  { e: "🪴", cat: TIP_BOTANY, t: "خاک و کود", d: "واژه‌ها: soil، compost، fertilizer، nutrient. خاک را توصیف کن." },
  { e: "🦌", cat: TIP_BOTANY, t: "حیات وحش جنگل", d: "واژه‌ها: wildlife، habitat، deer، owl. یک زیستگاه را توصیف کن." },
  { e: "🪵", cat: TIP_BOTANY, t: "الوار و چوب", d: "واژه‌ها: timber، log، lumber، grain. چوب را توصیف کن." },
  { e: "🔥", cat: TIP_BOTANY, t: "آتش‌سوزی جنگل", d: "واژه‌ها: wildfire، blaze، drought، contain. یک آتش‌سوزی را توصیف کن." },
  { e: "🌼", cat: TIP_BOTANY, t: "مرتع و گل وحشی", d: "واژه‌ها: meadow، wildflower، pollinate، bee. یک مرتع را توصیف کن." },
  { e: "🐼", cat: TIP_BOTANY, t: "حفاظت از گونه‌ها", d: "واژه‌ها: endangered، conserve، protect، biodiversity. از گونه‌های در خطر بگو." },
  { e: "🥾", cat: TIP_BOTANY, t: "پیاده‌روی کوهستانی", d: "واژه‌ها: trail، summit، hike، altitude. یک پیاده‌روی را توصیف کن." },
  { e: "🧘", cat: TIP_BOTANY, t: "آرامش در طبیعت", d: "واژه‌ها: calm، fresh air، unwind، serene. یک لحظهٔ آرام را توصیف کن." },

  // ── ☕ قهوه، چای و فرهنگ کافه ──
  { e: "☕", cat: TIP_CAFE, t: "واژه‌های پایهٔ کافه", d: "با واژه‌ها آشنا شو: cafe، coffee، tea، menu. یک کافه را توصیف کن." },
  { e: "🧋", cat: TIP_CAFE, t: "انواع قهوه", d: "واژه‌ها: espresso، latte، cappuccino، americano. سفارش قهوه بده." },
  { e: "📝", cat: TIP_CAFE, t: "سفارش در کافه", d: "واژه‌ها: order، size، milk، sugar. یک سفارش کامل بده." },
  { e: "🍵", cat: TIP_CAFE, t: "چای و دم‌کردن", d: "واژه‌ها: brew، steep، teapot، leaves. دم‌کردن چای را توضیح بده." },
  { e: "👃", cat: TIP_CAFE, t: "طعم و رایحه", d: "واژه‌ها: aroma، flavor، bitter، sweet. یک طعم را توصیف کن." },
  { e: "🌰", cat: TIP_CAFE, t: "دانه و برشته‌کردن", d: "واژه‌ها: bean، roast، grind، dark roast. یک دانه را توصیف کن." },
  { e: "🥛", cat: TIP_CAFE, t: "شیر و کف", d: "واژه‌ها: foam، steamed، dairy-free، froth. یک نوشیدنی شیری را بگو." },
  { e: "🧊", cat: TIP_CAFE, t: "نوشیدنی سرد و یخ", d: "واژه‌ها: iced، cold brew، ice، chill. یک نوشیدنی سرد را سفارش بده." },
  { e: "🥐", cat: TIP_CAFE, t: "دسر و همراه قهوه", d: "واژه‌ها: pastry، croissant، cookie، cake. یک همراه انتخاب کن." },
  { e: "🪑", cat: TIP_CAFE, t: "میز و فضای کافه", d: "واژه‌ها: table، seat، cozy، counter. یک فضای دنج را توصیف کن." },
  { e: "🧑‍🍳", cat: TIP_CAFE, t: "کارکنان کافه", d: "واژه‌ها: barista، waiter، order، tip. یک سفارش را به کارکنان بگو." },
  { e: "🥤", cat: TIP_CAFE, t: "بردن یا خوردن سرجا", d: "واژه‌ها: takeaway، to go، for here، cup. انتخاب خود را بگو." },
  { e: "⚡", cat: TIP_CAFE, t: "کافئین و انرژی", d: "واژه‌ها: caffeine، energy، awake، boost. اثر کافئین را توصیف کن." },
  { e: "💬", cat: TIP_CAFE, t: "فرهنگ کافه‌نشینی", d: "واژه‌ها: hang out، chat، workspace، relax. یک قرار در کافه بگذار." },
  { e: "💳", cat: TIP_CAFE, t: "قیمت و پرداخت", d: "واژه‌ها: price، bill، cash، card. پرداخت را انجام بده." },
  { e: "🌿", cat: TIP_CAFE, t: "چای گیاهی و دمنوش", d: "واژه‌ها: herbal، mint، chamomile، blend. یک دمنوش را معرفی کن." },
  { e: "🌡️", cat: TIP_CAFE, t: "دما و نوشیدنی", d: "واژه‌ها: hot، warm، cool، refreshing. یک نوشیدنی را با دما توصیف کن." },
  { e: "😋", cat: TIP_CAFE, t: "ذائقه و ترجیح", d: "واژه‌ها: preference، taste، strong، mild. ذائقه‌ات را بگو." },
  { e: "🏠", cat: TIP_CAFE, t: "قهوهٔ خانگی", d: "واژه‌ها: home brew، kit، recipe، grind. یک قهوهٔ خانگی را توصیف کن." },
  { e: "🤝", cat: TIP_CAFE, t: "دعوت به کافه", d: "واژه‌ها: invite، treat، meet up، catch up. کسی را به کافه دعوت کن." },

  // ── 🚁 هوانوردی، فرودگاه و پرواز ──
  { e: "✈️", cat: TIP_AVIATION, t: "واژه‌های پایهٔ فرودگاه", d: "با واژه‌ها آشنا شو: airport، flight، gate، boarding. یک سفر هوایی را توصیف کن." },
  { e: "🎫", cat: TIP_AVIATION, t: "بلیت و رزرو پرواز", d: "واژه‌ها: ticket، book، fare، itinerary. یک بلیت را رزرو کن." },
  { e: "🧳", cat: TIP_AVIATION, t: "چک‌این و بار", d: "واژه‌ها: check-in، luggage، baggage، tag. چک‌این را توضیح بده." },
  { e: "🛂", cat: TIP_AVIATION, t: "کنترل امنیتی", d: "واژه‌ها: security، scanner، liquid، belt. از کنترل امنیتی بگو." },
  { e: "📘", cat: TIP_AVIATION, t: "کنترل گذرنامه", d: "واژه‌ها: passport، visa، immigration، stamp. یک بازرسی مرزی را توصیف کن." },
  { e: "🚪", cat: TIP_AVIATION, t: "گیت و سوارشدن", d: "واژه‌ها: gate، boarding pass، seat، aisle. مسیر سوارشدن را بگو." },
  { e: "👩‍✈️", cat: TIP_AVIATION, t: "خدمهٔ پرواز", d: "واژه‌ها: cabin crew، pilot، flight attendant، seatbelt. خدمه را معرفی کن." },
  { e: "🛫", cat: TIP_AVIATION, t: "باند فرود و برخاست", d: "واژه‌ها: runway، takeoff، landing، taxi. لحظهٔ برخاست را توصیف کن." },
  { e: "⏰", cat: TIP_AVIATION, t: "تأخیر و لغو پرواز", d: "واژه‌ها: delay، cancel، gate change، standby. یک تأخیر را توضیح بده." },
  { e: "💺", cat: TIP_AVIATION, t: "کابین و راحتی", d: "واژه‌ها: cabin، overhead bin، tray، recline. صندلی‌ات را توصیف کن." },
  { e: "🍽️", cat: TIP_AVIATION, t: "غذا و نوشیدنی پرواز", d: "واژه‌ها: meal، snack، beverage، cart. غذای پرواز را سفارش بده." },
  { e: "🌤️", cat: TIP_AVIATION, t: "ارتفاع و تلاطم هوا", d: "واژه‌ها: altitude، turbulence، weather، cloud. تلاطم را توصیف کن." },
  { e: "🛩️", cat: TIP_AVIATION, t: "هواپیمای مسافربری", d: "واژه‌ها: aircraft، jet، engine، wing. یک هواپیما را توصیف کن." },
  { e: "🔁", cat: TIP_AVIATION, t: "مسیر و توقف", d: "واژه‌ها: route، stopover، layover، connecting. یک مسیر را توضیح بده." },
  { e: "🛬", cat: TIP_AVIATION, t: "پرواز شخصی و چارتر", d: "واژه‌ها: private jet، charter، hangar، crew. یک پرواز اختصاصی را توصیف کن." },
  { e: "🚁", cat: TIP_AVIATION, t: "هلیکوپتر", d: "واژه‌ها: helicopter، rotor، hover، rescue. یک پرواز هلیکوپتر را بگو." },
  { e: "🦺", cat: TIP_AVIATION, t: "ایمنی پرواز", d: "واژه‌ها: safety، evacuation، oxygen mask، emergency exit. دستورهای ایمنی را بگو." },
  { e: "📟", cat: TIP_AVIATION, t: "شمارهٔ پرواز و ترمینال", d: "واژه‌ها: flight number، terminal، arrival، departure. شمارهٔ پروازت را بگو." },
  { e: "🧳", cat: TIP_AVIATION, t: "چمدان گم‌شده", d: "واژه‌ها: lost luggage، claim، baggage claim، report. یک چمدان گم‌شده را گزارش کن." },
  { e: "🏅", cat: TIP_AVIATION, t: "مایل و امتیاز پروازی", d: "واژه‌ها: miles، loyalty، upgrade، frequent flyer. از امتیاز پروازی بگو." },
];
