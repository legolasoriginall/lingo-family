import type { StudyTip } from "./study-tips";

export const TIP_INDUSTRY = "🏭 صنعت، کارخانه و تولید";
export const TIP_ROBOT = "🤖 رباتیک، اینترنت اشیا و خانهٔ هوشمند";
export const TIP_RECYCLE = "♻️ بازیافت، پسماند و استفادهٔ دوباره";
export const TIP_GEO = "🗺️ جغرافیا، نقشه و مکان‌ها";

export const ROUND24_TIP_CATS = [TIP_INDUSTRY, TIP_ROBOT, TIP_RECYCLE, TIP_GEO] as const;

/**
 * ۸۰ نکتهٔ تازه در چهار دستهٔ کاملاً جدید (هر دسته ۲۰ نکته) برای یادگیرندهٔ «صفر تا صد»:
 * صنعت و تولید، رباتیک و اینترنت اشیا، بازیافت و پسماند، و جغرافیا و نقشه.
 * هیچ دسته یا تیتری با ۱۰۱ دستهٔ قبلی هم‌پوشانی ندارد (بررسی‌شده با اسکریپت تطبیق).
 */
export const TIPS_ROUND24: StudyTip[] = [
  // ── 🏭 صنعت، کارخانه و تولید ──
  { e: "🏭", cat: TIP_INDUSTRY, t: "واژه‌های پایهٔ صنعت", d: "با واژه‌های پایه آشنا شو: factory، industry، production، machine. ستون گفتارِ صنعتی همین‌ها هستند." },
  { e: "⚙️", cat: TIP_INDUSTRY, t: "خط تولید", d: "واژه‌ها را بدان: assembly line، conveyor، worker، shift. خط تولید را ساده توضیح بده." },
  { e: "🔧", cat: TIP_INDUSTRY, t: "تجهیزات صنعتی", d: "با واژه‌ها آشنا شو: machine، tool، engine، motor. تجهیزاتِ یک کارگاه را نام ببر." },
  { e: "🦺", cat: TIP_INDUSTRY, t: "ایمنی کارخانه", d: "واژه‌های ایمنی را یاد بگیر: safety، helmet، gloves، warning. یک قانونِ ایمنی بگو." },
  { e: "✅", cat: TIP_INDUSTRY, t: "کیفیت و کنترل", d: "با واژه‌ها آشنا شو: quality control، standard، inspect. اهمیتِ کنترل کیفیت را بگو." },
  { e: "🪨", cat: TIP_INDUSTRY, t: "مواد اولیه", d: "واژه‌ها را بدان: raw material، steel، plastic، metal. مسیرِ ماده تا محصول را توضیح بده." },
  { e: "📐", cat: TIP_INDUSTRY, t: "مهندسی و طراحی", d: "با واژه‌ها آشنا شو: design، engineer، blueprint، prototype. یک طرحِ صنعتی را توصیف کن." },
  { e: "⚡", cat: TIP_INDUSTRY, t: "انرژی در صنعت", d: "واژه‌های انرژی را یاد بگیر: power، electricity، generator. مصرفِ انرژی را توصیف کن." },
  { e: "🚚", cat: TIP_INDUSTRY, t: "زنجیرهٔ تأمین", d: "با واژه‌ها آشنا شو: supply chain، supplier، logistics. زنجیرهٔ تأمین را ساده توضیح بده." },
  { e: "📦", cat: TIP_INDUSTRY, t: "بسته‌بندی و ارسال", d: "واژه‌ها را بدان: packaging، box، label، ship. مراحلِ بسته‌بندی را بگو." },
  { e: "🛠️", cat: TIP_INDUSTRY, t: "نگهداری و تعمیر", d: "با واژه‌ها آشنا شو: maintenance، repair، technician. یک تعمیر را توصیف کن." },
  { e: "👷", cat: TIP_INDUSTRY, t: "مدیریت و سرپرست", d: "واژه‌های مدیریت را یاد بگیر: manager، supervisor، team، report. نقشِ سرپرست را بگو." },
  { e: "📈", cat: TIP_INDUSTRY, t: "بهره‌وری", d: "با واژه‌ها آشنا شو: efficiency، output، productivity. راهِ افزایشِ بهره‌وری را بگو." },
  { e: "🤖", cat: TIP_INDUSTRY, t: "ربات و اتوماسیون", d: "واژه‌ها را بدان: robot، automation، sensor. نقشِ اتوماسیون را توضیح بده." },
  { e: "🧑‍💼", cat: TIP_INDUSTRY, t: "محیط کار و اتحادیه", d: "با واژه‌ها آشنا شو: workplace، union، wage. حقوقِ کارگر را ساده بگو." },
  { e: "🛳️", cat: TIP_INDUSTRY, t: "صادرات و واردات", d: "واژه‌های تجارت را یاد بگیر: export، import، customs، freight. یک محموله را توصیف کن." },
  { e: "⚠️", cat: TIP_INDUSTRY, t: "خطا و خرابی", d: "با واژه‌ها آشنا شو: defect، failure، downtime. علتِ یک خرابی را تحلیل کن." },
  { e: "🌱", cat: TIP_INDUSTRY, t: "تولید سبز", d: "واژه‌ها را بدان: eco-friendly، waste، recycle. یک اقدامِ سبز در کارخانه را بگو." },
  { e: "🌍", cat: TIP_INDUSTRY, t: "اصطلاح‌های کاری", d: "با اصطلاح‌ها آشنا شو: «back to the drawing board»، «on the line». هرکدام را در یک جمله به کار ببر." },
  { e: "✍️", cat: TIP_INDUSTRY, t: "توصیف کار در کارخانه", d: "یک پاراگراف بنویس: چه کالایی، با چه ماشینی، در چند شیفت. روایت، واژگان را زنده می‌کند." },

  // ── 🤖 رباتیک، اینترنت اشیا و خانهٔ هوشمند ──
  { e: "🤖", cat: TIP_ROBOT, t: "واژه‌های پایهٔ رباتیک", d: "با واژه‌های پایه آشنا شو: robot، machine، sensor، program. ستون گفتارِ فناوری همین‌ها هستند." },
  { e: "📡", cat: TIP_ROBOT, t: "حسگرها", d: "واژه‌ها را بدان: sensor، detect، measure، signal. کارِ یک حسگر را توضیح بده." },
  { e: "🏠", cat: TIP_ROBOT, t: "خانهٔ هوشمند", d: "با واژه‌ها آشنا شو: smart home، device، app، control. یک خانهٔ هوشمند را توصیف کن." },
  { e: "🗣️", cat: TIP_ROBOT, t: "دستیار صوتی", d: "واژه‌های صوتی را یاد بگیر: voice assistant، command، wake word. یک دستور صوتی مثال بزن." },
  { e: "🌐", cat: TIP_ROBOT, t: "اینترنت اشیا", d: "با واژه‌ها آشنا شو: IoT، connected، network، device. مفهومِ IoT را ساده بگو." },
  { e: "🔄", cat: TIP_ROBOT, t: "اتوماسیون", d: "واژه‌ها را بدان: automation، automate، routine، schedule. یک کارِ خودکار را توصیف کن." },
  { e: "🩺", cat: TIP_ROBOT, t: "رباتیک صنعتی و پزشکی", d: "با واژه‌ها آشنا شو: industrial robot، surgery، drone. کاربردِ ربات در پزشکی را بگو." },
  { e: "🧠", cat: TIP_ROBOT, t: "هوش مصنوعی و یادگیری ماشین", d: "واژه‌های هوش مصنوعی را یاد بگیر: AI، machine learning، model، data. یک کاربرد را بگو." },
  { e: "🔐", cat: TIP_ROBOT, t: "امنیت دستگاه‌های هوشمند", d: "با واژه‌ها آشنا شو: secure، hack، password، update. یک توصیهٔ امنیتی بگو." },
  { e: "💡", cat: TIP_ROBOT, t: "چراغ و دمای هوشمند", d: "واژه‌ها را بدان: light، thermostat، temperature، remote. کنترل از راه دور را توصیف کن." },
  { e: "🚗", cat: TIP_ROBOT, t: "خودروی خودران", d: "با واژه‌ها آشنا شو: self-driving، autonomous، lidar. مزیت و خطرِ خودران را بگو." },
  { e: "🔋", cat: TIP_ROBOT, t: "باتری و انرژی", d: "واژه‌های انرژی را یاد بگیر: battery، charge، solar. انرژیِ پاک را توضیح بده." },
  { e: "💻", cat: TIP_ROBOT, t: "برنامه‌نویسی و کد", d: "با واژه‌ها آشنا شو: code، program، algorithm، loop. یک الگوریتمِ ساده را توصیف کن." },
  { e: "🔌", cat: TIP_ROBOT, t: "ریزپردازنده و مدار", d: "واژه‌ها را بدان: chip، processor، memory، circuit. نقشِ پردازنده را بگو." },
  { e: "🧹", cat: TIP_ROBOT, t: "ربات‌های خدماتی", d: "با واژه‌ها آشنا شو: vacuum robot، delivery robot، helper. یک ربات خدماتی را توصیف کن." },
  { e: "🌾", cat: TIP_ROBOT, t: "کاربرد در کشاورزی و خانه", d: "واژه‌ها را بدان: smart farm، irrigation، monitor. اتوماسیون کشاورزی را توضیح بده." },
  { e: "☁️", cat: TIP_ROBOT, t: "داده و حریم خصوصی", d: "با واژه‌ها آشنا شو: data، privacy، consent، cloud. خطرِ داده‌های هوشمند را بگو." },
  { e: "🔀", cat: TIP_ROBOT, t: "فرق ربات و ماشین", d: "«robot» برنامه‌پذیر و خودکار است و «machine» هر ابزارِ مکانیکی. تفاوت را در دو جمله بگو." },
  { e: "🌍", cat: TIP_ROBOT, t: "اصطلاح‌های فناوری", d: "با اصطلاح‌ها آشنا شو: «cutting-edge»، «user-friendly». هرکدام را در یک جمله به کار ببر." },
  { e: "✍️", cat: TIP_ROBOT, t: "نوشتن دربارهٔ فناوری آینده", d: "یک پاراگراف بنویس: چه فناوری، چه فایده، چه خطر. نگارشِ پیش‌بینی تمرین کن." },

  // ── ♻️ بازیافت، پسماند و استفادهٔ دوباره ──
  { e: "♻️", cat: TIP_RECYCLE, t: "واژه‌های پایهٔ بازیافت", d: "با واژه‌های پایه آشنا شو: recycle، waste، reuse، bin. ستون گفتارِ محیط‌زیست همین‌ها هستند." },
  { e: "🗑️", cat: TIP_RECYCLE, t: "انواع زباله", d: "واژه‌ها را بدان: plastic، paper، glass، metal، organic. زباله‌های خانه‌ات را دسته‌بندی کن." },
  { e: "🔵", cat: TIP_RECYCLE, t: "جداسازی زباله", d: "با واژه‌ها آشنا شو: separate، sort، category، bin colour. روشِ جداسازی را توضیح بده." },
  { e: "3️⃣", cat: TIP_RECYCLE, t: "سه اصلِ کاهش، استفادهٔ دوباره، بازیافت", d: "با سه واژهٔ کلیدی آشنا شو: reduce، reuse، recycle. ترتیبِ اهمیتشان را بگو." },
  { e: "🍂", cat: TIP_RECYCLE, t: "کمپوست", d: "واژه‌ها را بدان: compost، organic، decompose. کمپوست را ساده توضیح بده." },
  { e: "☣️", cat: TIP_RECYCLE, t: "زبالهٔ خطرناک", d: "با واژه‌ها آشنا شو: hazardous، battery، chemical، dispose. دفعِ ایمن را بگو." },
  { e: "📄", cat: TIP_RECYCLE, t: "بازیافت کاغذ و پلاستیک", d: "واژه‌های فرآیند را یاد بگیر: melt، process، pellet. چرخهٔ بازیافت را توصیف کن." },
  { e: "📱", cat: TIP_RECYCLE, t: "زبالهٔ الکترونیکی", d: "با واژه‌ها آشنا شو: e-waste، device، donate. راهِ درستِ دفعِ لوازم برقی را بگو." },
  { e: "🥤", cat: TIP_RECYCLE, t: "کاهش پلاستیک", d: "واژه‌ها را بدان: single-use، reusable bag، straw. یک جایگزینِ سبز پیشنهاد بده." },
  { e: "🏞️", cat: TIP_RECYCLE, t: "آلودگی و اثرش", d: "با واژه‌ها آشنا شو: pollution، landfill، litter. اثرِ زباله بر طبیعت را بگو." },
  { e: "🔄", cat: TIP_RECYCLE, t: "اقتصاد چرخشی", d: "واژه‌های اقتصاد را یاد بگیر: circular economy، sustainable، loop. ایدهٔ چرخشی را توضیح بده." },
  { e: "🔨", cat: TIP_RECYCLE, t: "استفادهٔ دوباره", d: "با واژه‌ها آشنا شو: upcycle، repair، repurpose، donate. یک نمونهٔ استفادهٔ دوباره بگو." },
  { e: "👣", cat: TIP_RECYCLE, t: "مصرف مسئولانه", d: "واژه‌ها را بدان: conscious، eco-friendly، footprint. یک انتخابِ مسئولانه را توصیف کن." },
  { e: "🛒", cat: TIP_RECYCLE, t: "خرید سبز", d: "با واژه‌ها آشنا شو: green product، label، package. نشانهٔ یک محصولِ سبز را بگو." },
  { e: "⚡", cat: TIP_RECYCLE, t: "انرژی از پسماند", d: "واژه‌های انرژی را یاد بگیر: biogas، energy recovery. تبدیلِ زباله به انرژی را توضیح بده." },
  { e: "💧", cat: TIP_RECYCLE, t: "آب و صرفه‌جویی", d: "با واژه‌ها آشنا شو: save water، leak، conserve. راهِ صرفه‌جویی در آب را بگو." },
  { e: "🏛️", cat: TIP_RECYCLE, t: "نقشِ شهر و قانون", d: "واژه‌ها را بدان: municipality، law، ban، fine. یک قانونِ پسماند را توضیح بده." },
  { e: "🏠", cat: TIP_RECYCLE, t: "عادت‌های خانگی", d: "با واژه‌ها آشنا شو: habit، routine، tidy. یک عادتِ سبزِ روزانه را بگو." },
  { e: "🌍", cat: TIP_RECYCLE, t: "اصطلاح‌های محیطی", d: "با اصطلاح‌ها آشنا شو: «go green»، «carbon footprint». هرکدام را در یک جمله به کار ببر." },
  { e: "✍️", cat: TIP_RECYCLE, t: "نوشتن دربارهٔ کاهش زباله", d: "یک پاراگراف بنویس: مشکل، راه‌حل، اقدام. نگارشِ راهبردی تمرین کن." },

  // ── 🗺️ جغرافیا، نقشه و مکان‌ها ──
  { e: "🗺️", cat: TIP_GEO, t: "واژه‌های پایهٔ جغرافیا", d: "با واژه‌های پایه آشنا شو: geography، map، place، region. ستون گفتارِ مکانی همین‌ها هستند." },
  { e: "🌍", cat: TIP_GEO, t: "قاره و اقیانوس", d: "واژه‌ها را بدان: continent، ocean، Asia، Europe. قاره‌ها را به‌ترتیب نام ببر." },
  { e: "🏳️", cat: TIP_GEO, t: "کشور و پایتخت", d: "با واژه‌ها آشنا شو: country، capital، border، nation. کشورهای همسایه را بگو." },
  { e: "🧭", cat: TIP_GEO, t: "جهت‌ها", d: "واژه‌های جهت را یاد بگیر: north، south، east، west. مسیرِ خانه تا مدرسه را با جهت بگو." },
  { e: "📍", cat: TIP_GEO, t: "نقشه و مختصات", d: "با واژه‌ها آشنا شو: map، scale، coordinates، legend. یک مکان را روی نقشه پیدا کن." },
  { e: "⛰️", cat: TIP_GEO, t: "کوه، دشت، صحرا", d: "واژه‌ها را بدان: mountain، plain، desert، valley. یک منظرهٔ طبیعی را توصیف کن." },
  { e: "🏞️", cat: TIP_GEO, t: "رود و دریاچه", d: "با واژه‌ها آشنا شو: river، lake، coast، source. مسیرِ یک رود را توضیح بده." },
  { e: "🌦️", cat: TIP_GEO, t: "اقلیم و آب‌وهوا", d: "واژه‌های اقلیم را یاد بگیر: climate، tropical، arid، polar. اقلیم ایران را توصیف کن." },
  { e: "🏙️", cat: TIP_GEO, t: "جمعیت و شهر", d: "با واژه‌ها آشنا شو: population، city، rural، urban. تفاوتِ شهر و روستا را بگو." },
  { e: "🛢️", cat: TIP_GEO, t: "منابع طبیعی", d: "واژه‌ها را بدان: resource، oil، mineral، water. منابعِ کشورت را نام ببر." },
  { e: "🕰️", cat: TIP_GEO, t: "منطقهٔ زمانی", d: "با واژه‌ها آشنا شو: time zone، longitude، GMT. اختلافِ ساعتِ دو شهر را بگو." },
  { e: "🚧", cat: TIP_GEO, t: "مرز و مهاجرت", d: "واژه‌ها را بدان: border، migration، region، citizenship. مهاجرت را ساده توضیح بده." },
  { e: "🧭", cat: TIP_GEO, t: "فاصله و مسیر", d: "با واژه‌ها آشنا شو: distance، route، landmark. مسیرِ یک سفر را توصیف کن." },
  { e: "🗺️", cat: TIP_GEO, t: "نقشه‌خوانی", d: "واژه‌های نقشه را یاد بگیر: locate، symbol، north arrow. یک نمادِ نقشه را توضیح بده." },
  { e: "🌋", cat: TIP_GEO, t: "ساختار زمین", d: "با واژه‌ها آشنا شو: crust، volcano، earthquake، plate. پدیده‌ای زمین‌شناختی را توضیح بده." },
  { e: "🌴", cat: TIP_GEO, t: "اقلیم‌های جهان", d: "واژه‌ها را بدان: rainforest، tundra، monsoon. یک اقلیمِ خاص را توصیف کن." },
  { e: "🇮🇷", cat: TIP_GEO, t: "جغرافیای ایران", d: "با واژه‌ها آشنا شو: Tehran، Caspian، Zagros، desert. یک ناحیهٔ ایران را معرفی کن." },
  { e: "🔀", cat: TIP_GEO, t: "فرق city و town", d: "«city» شهرِ بزرگ و «town» شهرِ کوچک‌تر است. تفاوت را در دو جمله بگو." },
  { e: "🌍", cat: TIP_GEO, t: "اصطلاح‌های مکانی", d: "با اصطلاح‌ها آشنا شو: «in the middle of nowhere»، «off the map». هرکدام را در یک جمله به کار ببر." },
  { e: "✍️", cat: TIP_GEO, t: "توصیف زادگاهت", d: "یک پاراگراف بنویس: کجاست، چه آب‌وهوایی، چه جاذبه‌ای. توصیفِ مکان تمرین کن." },
];
