import type { StudyTip } from "./study-tips";

export const TIP_LOGISTICS = "🚚 لجستیک، انبار و زنجیرهٔ تأمین";
export const TIP_GEOHAZARD = "🌋 زمین‌شناسی، زلزله و بلایای طبیعی";
export const TIP_WINTER = "🎿 ورزش‌های زمستانی، برف و اسکی";
export const TIP_AUDIOMEDIA = "📻 رسانهٔ صوتی: پادکست، رادیو و کتاب صوتی";

export const ROUND28_TIP_CATS = [TIP_LOGISTICS, TIP_GEOHAZARD, TIP_WINTER, TIP_AUDIOMEDIA] as const;

/**
 * ۸۰ نکتهٔ تازه در چهار دستهٔ کاملاً جدید (هر دسته ۲۰ نکته) برای یادگیرندهٔ «صفر تا صد»:
 * لجستیک و انبار، زمین‌شناسی و بلایای طبیعی، ورزش‌های زمستانی، و رسانهٔ صوتی.
 * هیچ دسته یا تیتری با ۱۱۷ دستهٔ قبلی هم‌پوشانی ندارد (بررسی‌شده با اسکریپت تطبیق).
 */
export const TIPS_ROUND28: StudyTip[] = [
  // ── 🚚 لجستیک، انبار و زنجیرهٔ تأمین ──
  { e: "🚚", cat: TIP_LOGISTICS, t: "واژه‌های پایهٔ لجستیک", d: "با واژه‌های پایه آشنا شو: logistics، supply، warehouse، delivery. ستون گفتارِ لجستیک همین‌هاست." },
  { e: "🔗", cat: TIP_LOGISTICS, t: "زنجیرهٔ تأمین", d: "واژه‌ها را بدان: supply chain، supplier، flow، order. یک زنجیرهٔ ساده را توصیف کن." },
  { e: "🏬", cat: TIP_LOGISTICS, t: "انبار و قفسه‌بندی", d: "با واژه‌ها آشنا شو: warehouse، shelf، stock، bin. چیدمان انبار را توضیح بده." },
  { e: "📦", cat: TIP_LOGISTICS, t: "کنترل موجودی", d: "واژه‌ها را بدان: inventory، stock level، shortage، reorder. دربارهٔ کمبود موجودی بگو." },
  { e: "🚛", cat: TIP_LOGISTICS, t: "حمل‌ونقل کالا", d: "با واژه‌ها آشنا شو: freight، cargo، truck، shipment. یک محموله را توصیف کن." },
  { e: "🏷️", cat: TIP_LOGISTICS, t: "بسته‌بندی و بارگیری", d: "واژه‌ها را بدان: package، pallet، load، label. مراحل بسته‌بندی را بگو." },
  { e: "🗄️", cat: TIP_LOGISTICS, t: "انبارش و انبارگردانی", d: "با واژه‌ها آشنا شو: storage، count، audit، organize. یک انبارگردانی را توضیح بده." },
  { e: "📍", cat: TIP_LOGISTICS, t: "رهگیری محموله", d: "واژه‌ها را بدان: tracking، status، transit، ETA. وضعیت یک ارسال را بپرس." },
  { e: "🛃", cat: TIP_LOGISTICS, t: "ترخیص و گمرک", d: "با واژه‌ها آشنا شو: customs، clearance، duty، declaration. مراحل ترخیص را توضیح بده." },
  { e: "↩️", cat: TIP_LOGISTICS, t: "لجستیک معکوس و مرجوعی", d: "واژه‌ها را بدان: return، reverse logistics، repair، recycle. یک مرجوعی را مدیریت کن." },
  { e: "🧾", cat: TIP_LOGISTICS, t: "مدیریت سفارش", d: "با واژه‌ها آشنا شو: order، pick، pack، dispatch. چرخهٔ سفارش را بگو." },
  { e: "📡", cat: TIP_LOGISTICS, t: "فناوری انبار", d: "واژه‌ها را بدان: barcode، scanner، RFID، system. کاربرد یک ابزار را توضیح بده." },
  { e: "🚐", cat: TIP_LOGISTICS, t: "ناوگان و راننده", d: "با واژه‌ها آشنا شو: fleet، route، driver، fuel. یک مسیر پخش را برنامه‌ریزی کن." },
  { e: "🏭", cat: TIP_LOGISTICS, t: "مرکز توزیع", d: "واژه‌ها را بدان: distribution center، hub، zone، dock. نقش یک مرکز را بگو." },
  { e: "⛑️", cat: TIP_LOGISTICS, t: "ایمنی در انبار", d: "با واژه‌ها آشنا شو: safety، helmet، forklift، hazard. یک توصیهٔ ایمنی بده." },
  { e: "⚙️", cat: TIP_LOGISTICS, t: "کارایی و کاهش هزینه", d: "واژه‌ها را بدان: efficiency، lead time، optimize، cost. یک راه بهبود را بگو." },
  { e: "📈", cat: TIP_LOGISTICS, t: "برنامه‌ریزی و پیش‌بینی تقاضا", d: "با واژه‌ها آشنا شو: forecast، demand، schedule، plan. تقاضای یک کالا را پیش‌بینی کن." },
  { e: "🧠", cat: TIP_LOGISTICS, t: "اشتباه‌های رایج در سفارش‌دادن", d: "«send to me» نادرست است؛ بگو «send me» یا «send it to me». ساختار درست را به کار ببر." },
  { e: "💬", cat: TIP_LOGISTICS, t: "جمله‌های کاربردی لجستیک", d: "عبارت بساز: «When will it arrive؟»، «It's out of stock»، «We shipped it yesterday»." },
  { e: "✍️", cat: TIP_LOGISTICS, t: "نوشتن ایمیل پیگیری محموله", d: "یک ایمیل کوتاه بنویس: شمارهٔ سفارش، وضعیت، درخواست. لحن رسمی و روشن را تمرین کن." },

  // ── 🌋 زمین‌شناسی، زلزله و بلایای طبیعی ──
  { e: "🌍", cat: TIP_GEOHAZARD, t: "واژه‌های پایهٔ زمین‌شناسی", d: "با واژه‌های پایه آشنا شو: earth، rock، layer، crust. ستون گفتارِ زمین‌شناسی همین‌هاست." },
  { e: "🧅", cat: TIP_GEOHAZARD, t: "ساختار لایه‌های زمین", d: "واژه‌ها را بدان: core، mantle، crust، plate. لایه‌های زمین را نام ببر." },
  { e: "🌐", cat: TIP_GEOHAZARD, t: "زمین‌لرزه", d: "با واژه‌ها آشنا شو: earthquake، quake، magnitude، epicenter. یک زلزله را توصیف کن." },
  { e: "🌋", cat: TIP_GEOHAZARD, t: "آتشفشان", d: "واژه‌ها را بدان: volcano، lava، erupt، ash. فوران یک آتشفشان را روایت کن." },
  { e: "🌊", cat: TIP_GEOHAZARD, t: "سونامی و سیل", d: "با واژه‌ها آشنا شو: tsunami، flood، wave، surge. خطر یک سیل را بگو." },
  { e: "🌀", cat: TIP_GEOHAZARD, t: "طوفان و گردباد", d: "واژه‌ها را بدان: storm، hurricane، tornado، wind. یک طوفان را توصیف کن." },
  { e: "🏜️", cat: TIP_GEOHAZARD, t: "خشکسالی و بیابان", d: "با واژه‌ها آشنا شو: drought، desert، arid، dry. اثر خشکسالی را بگو." },
  { e: "⛰️", cat: TIP_GEOHAZARD, t: "رانش زمین و بهمن", d: "واژه‌ها را بدان: landslide، avalanche، slope، collapse. یک خطر کوهستانی را توصیف کن." },
  { e: "📉", cat: TIP_GEOHAZARD, t: "گسل، لرزه و صفحات زمین", d: "با واژه‌ها آشنا شو: fault، tremor، seismic، shift. حرکتِ یک گسل را توضیح بده." },
  { e: "📏", cat: TIP_GEOHAZARD, t: "شدت، مقیاس و هشدار", d: "واژه‌ها را بدان: scale، Richter، warning، level. شدت یک رویداد را بگو." },
  { e: "🚁", cat: TIP_GEOHAZARD, t: "آمادگی و امداد", d: "با واژه‌ها آشنا شو: emergency، rescue، relief، shelter. یک عملیات امداد را توصیف کن." },
  { e: "🚨", cat: TIP_GEOHAZARD, t: "هشدار و تخلیه", d: "واژه‌ها را بدان: alert، forecast، evacuate، safe. دستور تخلیه را بگو." },
  { e: "🌡️", cat: TIP_GEOHAZARD, t: "تغییر اقلیم و سازگاری", d: "با واژه‌ها آشنا شو: climate، warming، emission، adaptation. اثر گرمایش را توضیح بده." },
  { e: "💎", cat: TIP_GEOHAZARD, t: "کانی‌ها و سنگ‌ها", d: "واژه‌ها را بدان: mineral، granite، crystal، sediment. یک سنگ را توصیف کن." },
  { e: "🦕", cat: TIP_GEOHAZARD, t: "فسیل و تاریخ زمین", d: "با واژه‌ها آشنا شو: fossil، era، extinct، prehistoric. یک دورهٔ زمین‌شناسی را بگو." },
  { e: "🕳️", cat: TIP_GEOHAZARD, t: "غار و آب زیرزمینی", d: "واژه‌ها را بدان: cave، groundwater، spring، aquifer. یک غار را توصیف کن." },
  { e: "🌱", cat: TIP_GEOHAZARD, t: "خاک و فرسایش", d: "با واژه‌ها آشنا شو: soil، erosion، deposit، nutrient. فرسایش خاک را توضیح بده." },
  { e: "🧠", cat: TIP_GEOHAZARD, t: "اشتباه‌های رایج در توصیف رویدادها", d: "«happened to me» یعنی «برایم اتفاق افتاد» و «happened in Tehran» یعنی «در تهران رخ داد»؛ حرف اضافه را درست بگو." },
  { e: "💬", cat: TIP_GEOHAZARD, t: "جمله‌های کاربردی دربارهٔ بلایا", d: "عبارت بساز: «There was an earthquake»، «Stay safe»، «It measured 6.0»." },
  { e: "✍️", cat: TIP_GEOHAZARD, t: "نوشتن گزارش یک رویداد طبیعی", d: "گزارشی کوتاه بنویس: چه، کجا، چه وقت، شدت و واکنش. ترتیب زمانی را رعایت کن." },

  // ── 🎿 ورزش‌های زمستانی، برف و اسکی ──
  { e: "❄️", cat: TIP_WINTER, t: "واژه‌های پایهٔ زمستان", d: "با واژه‌های پایه آشنا شو: snow، ice، cold، winter. ستون گفتارِ زمستان همین‌هاست." },
  { e: "⛷️", cat: TIP_WINTER, t: "اسکی و اسنوبرد", d: "واژه‌ها را بدان: ski، snowboard، slope، piste. یک روز اسکی را توصیف کن." },
  { e: "🧤", cat: TIP_WINTER, t: "تجهیزات زمستانی", d: "با واژه‌ها آشنا شو: jacket، glove، goggle، helmet. تجهیزاتت را نام ببر." },
  { e: "🚡", cat: TIP_WINTER, t: "پیست و تله‌کابین", d: "واژه‌ها را بدان: lift، gondola، run، track. مسیر پیست را توضیح بده." },
  { e: "⛄", cat: TIP_WINTER, t: "برف‌بازی و سرگرمی", d: "با واژه‌ها آشنا شو: snowball، sled، snowman، skate. یک بازی برفی را بگو." },
  { e: "⛸️", cat: TIP_WINTER, t: "اسکیت روی یخ", d: "واژه‌ها را بدان: ice skate، rink، blade، glide. یک تمرین اسکیت را توصیف کن." },
  { e: "🌨️", cat: TIP_WINTER, t: "هوا و پیش‌بینی برف", d: "با واژه‌ها آشنا شو: snowfall، forecast، blizzard، freeze. پیش‌بینی هوا را بگو." },
  { e: "🗺️", cat: TIP_WINTER, t: "مسیر و ایمنی زمستانی", d: "واژه‌ها را بدان: avalanche، warning، rescue، trail. یک توصیهٔ ایمنی بده." },
  { e: "🧥", cat: TIP_WINTER, t: "لباس گرم و لایه‌ها", d: "با واژه‌ها آشنا شو: layer، thermal، waterproof، insulation. روشِ لایه‌پوشی را بگو." },
  { e: "🏔️", cat: TIP_WINTER, t: "اقامت کوهستانی و هتل", d: "واژه‌ها را بدان: chalet، lodge، fireplace، booking. یک اقامت را رزرو کن." },
  { e: "🎓", cat: TIP_WINTER, t: "آموزش اسکی و تعادل", d: "با واژه‌ها آشنا شو: instructor، lesson، beginner، balance. یک درس را توصیف کن." },
  { e: "🩹", cat: TIP_WINTER, t: "آسیب و کمک اولیه در سرما", d: "واژه‌ها را بدان: injury، frostbite، warm، first aid. یک کمک اولیه را توضیح بده." },
  { e: "🥇", cat: TIP_WINTER, t: "مسابقات زمستانی", d: "با واژه‌ها آشنا شو: competition، medal، race، champion. یک مسابقه را روایت کن." },
  { e: "🐻", cat: TIP_WINTER, t: "حیات در سرما", d: "واژه‌ها را بدان: polar، hibernate، migrate، survive. سازگاری یک حیوان را بگو." },
  { e: "🧹", cat: TIP_WINTER, t: "پاک‌سازی برف", d: "با واژه‌ها آشنا شو: shovel، plow، salt، clear. یک کار زمستانی را توصیف کن." },
  { e: "🚗", cat: TIP_WINTER, t: "یخ‌زدگی جاده و رانندگی", d: "واژه‌ها را بدان: black ice، grip، chain، caution. یک هشدار رانندگی بده." },
  { e: "💪", cat: TIP_WINTER, t: "زمستان و سلامت", d: "با واژه‌ها آشنا شو: vitamin، immune، seasonal، mood. یک توصیهٔ سلامتی بگو." },
  { e: "🧠", cat: TIP_WINTER, t: "اشتباه‌های رایج در گفتن سرما", d: "«It's cold» یعنی هوا سرد است و «I'm cold» یعنی خودم سردم؛ این دو را قاطی نکن." },
  { e: "💬", cat: TIP_WINTER, t: "جمله‌های کاربردی زمستانی", d: "عبارت بساز: «It's snowing»، «Bundle up!»، «Drive safely»." },
  { e: "✍️", cat: TIP_WINTER, t: "نوشتن خاطرهٔ یک روز برفی", d: "یک پاراگراف بنویس: شروع، رویداد، احساس. فعل‌های گذشته را درست به کار ببر." },

  // ── 📻 رسانهٔ صوتی: پادکست، رادیو و کتاب صوتی ──
  { e: "📻", cat: TIP_AUDIOMEDIA, t: "واژه‌های پایهٔ رسانهٔ صوتی", d: "با واژه‌های پایه آشنا شو: podcast، radio، audio، listen. ستون گفتارِ رسانهٔ صوتی همین‌هاست." },
  { e: "🎙️", cat: TIP_AUDIOMEDIA, t: "پادکست و اپیزود", d: "واژه‌ها را بدان: episode، host، guest، season. یک اپیزود را معرفی کن." },
  { e: "🔔", cat: TIP_AUDIOMEDIA, t: "اشتراک و دنبال‌کردن", d: "با واژه‌ها آشنا شو: subscribe، follow، feed، notify. دربارهٔ یک کانال بگو." },
  { e: "📶", cat: TIP_AUDIOMEDIA, t: "رادیو و ایستگاه", d: "واژه‌ها را بدان: station، frequency، broadcast، channel. یک ایستگاه را توصیف کن." },
  { e: "📚", cat: TIP_AUDIOMEDIA, t: "کتاب صوتی و گوینده", d: "با واژه‌ها آشنا شو: audiobook، narrator، chapter، voice. یک کتاب صوتی را توصیه کن." },
  { e: "🎵", cat: TIP_AUDIOMEDIA, t: "موسیقی و آهنگ", d: "واژه‌ها را بدان: track، playlist، lyrics، album. یک آهنگ را معرفی کن." },
  { e: "🎚️", cat: TIP_AUDIOMEDIA, t: "ضبط و ویرایش صدا", d: "با واژه‌ها آشنا شو: record، edit، microphone، mix. مراحل ضبط را توضیح بده." },
  { e: "⏩", cat: TIP_AUDIOMEDIA, t: "سرعت و تنظیمات پخش", d: "واژه‌ها را بدان: speed، skip، rewind، pause. تنظیمات پخش را توصیف کن." },
  { e: "📰", cat: TIP_AUDIOMEDIA, t: "محتوای خبری صوتی", d: "با واژه‌ها آشنا شو: news، headline، report، interview. یک خبر شنیداری را خلاصه کن." },
  { e: "🎓", cat: TIP_AUDIOMEDIA, t: "محتوای آموزشی صوتی", d: "واژه‌ها را بدان: lesson، course، tutorial، explain. یک درس شنیداری را توصیف کن." },
  { e: "💳", cat: TIP_AUDIOMEDIA, t: "اشتراک پولی و حمایت", d: "با واژه‌ها آشنا شو: subscription، premium، donate، support. یک طرح را توضیح بده." },
  { e: "⭐", cat: TIP_AUDIOMEDIA, t: "نظر و امتیاز پادکست", d: "واژه‌ها را بدان: review، rating، recommend، feedback. یک نظر کوتاه بنویس." },
  { e: "🎬", cat: TIP_AUDIOMEDIA, t: "ساخت پادکست خودت", d: "با واژه‌ها آشنا شو: plan، script، record، publish. مراحل ساخت را بگو." },
  { e: "📣", cat: TIP_AUDIOMEDIA, t: "تبلیغ و اسپانسر", d: "واژه‌ها را بدان: ad، sponsor، promotion، audience. دربارهٔ حمایت مالی بگو." },
  { e: "📝", cat: TIP_AUDIOMEDIA, t: "ترنسکریپت و زیرنویس", d: "با واژه‌ها آشنا شو: transcript، caption، subtitle، text. کاربرد آن‌ها را توضیح بده." },
  { e: "🎧", cat: TIP_AUDIOMEDIA, t: "گوش‌دادن فعال", d: "واژه‌ها را بدان: note، pause، repeat، shadow. روشِ گوش‌دادن فعال را بگو." },
  { e: "🧠", cat: TIP_AUDIOMEDIA, t: "اشتباه‌های رایج در گفتن گوش‌دادن", d: "«listen music» نادرست است؛ بگو «listen to music». حرف اضافهٔ to را فراموش نکن." },
  { e: "💬", cat: TIP_AUDIOMEDIA, t: "جمله‌های کاربردی پادکست", d: "عبارت بساز: «In this episode…»، «Stay tuned»، «We'll be right back»." },
  { e: "👍", cat: TIP_AUDIOMEDIA, t: "توصیهٔ پادکست به دوست", d: "با واژه‌ها آشنا شو: recommend، worth، try، fascinating. یک پادکست را توصیه کن." },
  { e: "✍️", cat: TIP_AUDIOMEDIA, t: "نوشتن خلاصهٔ یک اپیزود", d: "خلاصه‌ای کوتاه بنویس: موضوع، نکتهٔ کلیدی، برداشت من. ساختار را رعایت کن." },
];
