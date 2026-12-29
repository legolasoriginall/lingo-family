import type { StudyTip } from "./study-tips";

export const TIP_RELATE = "💞 روابط، دوستی و عشق";
export const TIP_PHOTO = "📸 عکاسی، دوربین و تصویر";
export const TIP_HOTEL = "🏨 هتل، گردشگری و مهمان‌نوازی";
export const TIP_WORLD = "🌎 جهان، فرهنگ‌ها و ملت‌ها";

export const ROUND25_TIP_CATS = [TIP_RELATE, TIP_PHOTO, TIP_HOTEL, TIP_WORLD] as const;

/**
 * ۸۰ نکتهٔ تازه در چهار دستهٔ کاملاً جدید (هر دسته ۲۰ نکته) برای یادگیرندهٔ «صفر تا صد»:
 * روابط و دوستی، عکاسی، هتل و گردشگری، و جهان و فرهنگ‌ها.
 * هیچ دسته یا تیتری با ۱۰۵ دستهٔ قبلی هم‌پوشانی ندارد (بررسی‌شده با اسکریپت تطبیق).
 */
export const TIPS_ROUND25: StudyTip[] = [
  // ── 💞 روابط، دوستی و عشق ──
  { e: "💞", cat: TIP_RELATE, t: "واژه‌های پایهٔ روابط", d: "با واژه‌های پایه آشنا شو: relationship، friend، love، trust. ستون گفتارِ روابط همین‌ها هستند." },
  { e: "🤝", cat: TIP_RELATE, t: "آشنایی و معرفی", d: "واژه‌ها را بدان: meet، introduce، get along. یک آشنایی را توصیف کن." },
  { e: "👯", cat: TIP_RELATE, t: "دوستی و همراهی", d: "با واژه‌ها آشنا شو: friend، hang out، support، buddy. دوست خوب را توصیف کن." },
  { e: "🤗", cat: TIP_RELATE, t: "صمیمیت و اعتماد", d: "واژه‌های صمیمیت را یاد بگیر: close، trust، honest، loyal. ویژگیِ یک دوستِ صمیمی را بگو." },
  { e: "❤️", cat: TIP_RELATE, t: "عشق و احساس", d: "با واژه‌ها آشنا شو: love، crush، affection، care. حسّت را با فعل درست بگو." },
  { e: "🌹", cat: TIP_RELATE, t: "قرار و ملاقات", d: "واژه‌ها را بدان: date، invite، plan، together. یک قرار را برنامه‌ریزی کن." },
  { e: "💬", cat: TIP_RELATE, t: "گفت‌وگوی صمیمی", d: "با واژه‌ها آشنا شو: chat، share، listen، understand. یک گفت‌وگوی صمیمی را توصیف کن." },
  { e: "🕊️", cat: TIP_RELATE, t: "اختلاف و آشتی", d: "واژه‌های آشتی را یاد بگیر: argue، misunderstand، apologize، forgive. یک آشتی را روایت کن." },
  { e: "🫂", cat: TIP_RELATE, t: "حمایت عاطفی", d: "با واژه‌ها آشنا شو: support، comfort، encourage، console. جملهٔ دلگرمی بساز." },
  { e: "🛑", cat: TIP_RELATE, t: "احترام و مرزها", d: "واژه‌ها را بدان: respect، boundary، space، consent. اهمیتِ مرزها را بگو." },
  { e: "👨‍👩‍👧", cat: TIP_RELATE, t: "خانواده و اقوام", d: "با واژه‌ها آشنا شو: relative، cousin، sibling، in-law. اعضای خانواده را معرفی کن." },
  { e: "🎉", cat: TIP_RELATE, t: "دعوت و مهمانی", d: "واژه‌های مهمانی را یاد بگیر: invite، guest، host، celebrate. یک دعوتنامهٔ ساده بگو." },
  { e: "📱", cat: TIP_RELATE, t: "ارتباط آنلاین", d: "با واژه‌ها آشنا شو: message، chat، follow، reply. آدابِ پیام‌دادن را بگو." },
  { e: "🔍", cat: TIP_RELATE, t: "اعتماد و حسادت", d: "واژه‌ها را بدان: trust، jealous، doubt، honest. دربارهٔ اعتماد جمله بساز." },
  { e: "💔", cat: TIP_RELATE, t: "جدایی و دلتنگی", d: "با واژه‌ها آشنا شو: break up، miss، lonely، move on. یک حسِ دلتنگى را توصیف کن." },
  { e: "🙏", cat: TIP_RELATE, t: "تعارف و مهربانی", d: "واژه‌های مهربانی را یاد بگیر: kind، polite، appreciate، thank. یک تشکرِ صمیمی بگو." },
  { e: "💍", cat: TIP_RELATE, t: "عروسی و مناسبات", d: "با واژه‌ها آشنا شو: wedding، engagement، anniversary. یک جشن را توصیف کن." },
  { e: "⚖️", cat: TIP_RELATE, t: "حل تعارض", d: "واژه‌ها را بدان: compromise، calm، talk it out. راهِ حلِ یک اختلاف را بگو." },
  { e: "🗣️", cat: TIP_RELATE, t: "جمله‌های کاربردی روابط", d: "عبارت بساز: «I care about you»، «Let's talk»، «I'm here for you». احساس را بگو." },
  { e: "✍️", cat: TIP_RELATE, t: "نوشتن پیام محبت‌آمیز", d: "یک پیام کوتاه بنویس: تشکر، دلگرمی، دعوت. نگارشِ صمیمی تمرین کن." },

  // ── 📸 عکاسی، دوربین و تصویر ──
  { e: "📸", cat: TIP_PHOTO, t: "واژه‌های پایهٔ عکاسی", d: "با واژه‌های پایه آشنا شو: photo، camera، lens، capture. ستون گفتارِ عکاسی همین‌ها هستند." },
  { e: "🎥", cat: TIP_PHOTO, t: "تجهیزات عکاسی", d: "واژه‌ها را بدان: camera، lens، tripod، flash. تجهیزاتت را توصیف کن." },
  { e: "🖼️", cat: TIP_PHOTO, t: "ترکیب‌بندی", d: "با واژه‌ها آشنا شو: composition، rule of thirds، frame. یک قابِ خوب را توصیف کن." },
  { e: "☀️", cat: TIP_PHOTO, t: "نور و سایه", d: "واژه‌های نور را یاد بگیر: light، shadow، exposure، contrast. نورِ عکس را توضیح بده." },
  { e: "🎨", cat: TIP_PHOTO, t: "رنگ و فیلتر", d: "با واژه‌ها آشنا شو: colour، filter، tone، edit. حال‌وهوای رنگی عکس را بگو." },
  { e: "🗂️", cat: TIP_PHOTO, t: "انواع عکاسی", d: "واژه‌ها را بدان: portrait، landscape، street، macro. سبکِ محبوبت را معرفی کن." },
  { e: "⚙️", cat: TIP_PHOTO, t: "تنظیمات دوربین", d: "با واژه‌ها آشنا شو: aperture، shutter، ISO، focus. کارِ دیافراگم را توضیح بده." },
  { e: "📷", cat: TIP_PHOTO, t: "گرفتن عکس", d: "واژه‌های عمل را یاد بگیر: shoot، capture، zoom، angle. یک صحنهٔ عکاسی را توصیف کن." },
  { e: "🖥️", cat: TIP_PHOTO, t: "ویرایش عکس", d: "با واژه‌ها آشنا شو: crop، retouch، enhance. مراحلِ ویرایش را بگو." },
  { e: "💾", cat: TIP_PHOTO, t: "آلبوم و ذخیره", d: "واژه‌ها را بدان: album، storage، backup، print. نگهداریِ عکس‌ها را توضیح بده." },
  { e: "📱", cat: TIP_PHOTO, t: "عکاسی با موبایل", d: "با واژه‌ها آشنا شو: smartphone، selfie، panorama. یک ترفندِ موبایلی بگو." },
  { e: "🎬", cat: TIP_PHOTO, t: "فیلم و ویدیو", d: "واژه‌های ویدیو را یاد بگیر: record، clip، scene، edit. یک کلیپ را توصیف کن." },
  { e: "🤳", cat: TIP_PHOTO, t: "سلفی و پرتره", d: "با واژه‌ها آشنا شو: selfie، portrait، pose، smile. یک پرترهٔ خوب را توصیف کن." },
  { e: "🏞️", cat: TIP_PHOTO, t: "عکاسی طبیعت", d: "واژه‌ها را بدان: nature، sunset، wildlife، scene. یک منظره را توصیف کن." },
  { e: "📤", cat: TIP_PHOTO, t: "اشتراک‌گذاری", d: "با واژه‌ها آشنا شو: share، upload، post، caption. یک کپشنِ مناسب بنویس." },
  { e: "⚖️", cat: TIP_PHOTO, t: "حق و اخلاق تصویر", d: "واژه‌های حقوقی را یاد بگیر: consent، copyright، permission. یک قاعدهٔ اخلاقی بگو." },
  { e: "🖼️", cat: TIP_PHOTO, t: "چاپ و نمایشگاه", d: "با واژه‌ها آشنا شو: print، gallery، exhibit، frame. یک نمایشگاه را توصیف کن." },
  { e: "🔬", cat: TIP_PHOTO, t: "واژه‌های فنی تصویر", d: "واژه‌ها را بدان: megapixel، resolution، sensor، pixel. کیفیتِ تصویر را توضیح بده." },
  { e: "🌍", cat: TIP_PHOTO, t: "اصطلاح‌های عکاسی", d: "با اصطلاح‌ها آشنا شو: «in focus»، «a picture is worth a thousand words». هرکدام را در یک جمله به کار ببر." },
  { e: "✍️", cat: TIP_PHOTO, t: "توصیف یک عکس", d: "یک عکس را در سه جمله توصیف کن: چه چیزی، کجا، چه حسی. توصیفِ بصری تمرین کن." },

  // ── 🏨 هتل، گردشگری و مهمان‌نوازی ──
  { e: "🏨", cat: TIP_HOTEL, t: "واژه‌های پایهٔ هتل", d: "با واژه‌های پایه آشنا شو: hotel، room، guest، stay. ستون گفتارِ هتلداری همین‌ها هستند." },
  { e: "📅", cat: TIP_HOTEL, t: "رزرو", d: "واژه‌ها را بدان: book، reservation، confirm، check-in. یک رزرو را انجام بده." },
  { e: "🛏️", cat: TIP_HOTEL, t: "انواع اتاق", d: "با واژه‌ها آشنا شو: single، double، suite، view. اتاقِ دلخواهت را درخواست کن." },
  { e: "🛎️", cat: TIP_HOTEL, t: "پذیرش و پذیرایی", d: "واژه‌های پذیرش را یاد بگیر: reception، key، lobby، service. یک خوش‌آمدگویی بنویس." },
  { e: "🧺", cat: TIP_HOTEL, t: "خدمات هتل", d: "با واژه‌ها آشنا شو: room service، laundry، wifi، breakfast. خدمات موردنیازت را بگو." },
  { e: "🗺️", cat: TIP_HOTEL, t: "تور و راهنمای گردشگری", d: "واژه‌ها را بدان: tour، guide، sightseeing، itinerary. یک تور را توصیف کن." },
  { e: "🏛️", cat: TIP_HOTEL, t: "جاذبه‌ها", d: "با واژه‌ها آشنا شو: attraction، monument، landmark. یک جاذبه را معرفی کن." },
  { e: "🚐", cat: TIP_HOTEL, t: "حمل‌ونقل گردشگری", d: "واژه‌های جابه‌جایی را یاد بگیر: shuttle، transfer، airport. مسیرِ فرودگاه تا هتل را بگو." },
  { e: "🍽️", cat: TIP_HOTEL, t: "غذا در سفر", d: "با واژه‌ها آشنا شو: menu، buffet، local cuisine، tip. یک غذا سفارش بده." },
  { e: "💳", cat: TIP_HOTEL, t: "پرداخت و صورت‌حساب", d: "واژه‌ها را بدان: bill، charge، deposit، receipt. یک صورت‌حساب را بررسی کن." },
  { e: "🗣️", cat: TIP_HOTEL, t: "شکایت و درخواست", d: "با واژه‌ها آشنا شو: complain، request، manager، solve. یک درخواستِ مؤدبانه بگو." },
  { e: "🧳", cat: TIP_HOTEL, t: "خروج و بازخورد", d: "واژه‌های خروج را یاد بگیر: check-out، luggage، feedback. یک نظرِ کوتاه بده." },
  { e: "🏕️", cat: TIP_HOTEL, t: "بوم‌گردی و اقامتگاه", d: "با واژه‌ها آشنا شو: hostel، guesthouse، eco-lodge. یک اقامتگاه را توصیف کن." },
  { e: "🤝", cat: TIP_HOTEL, t: "آداب مهمان‌نوازی", d: "واژه‌ها را بدان: welcome، hospitality، host، polite. یک پذیرایی را توصیف کن." },
  { e: "👨‍👩‍👧", cat: TIP_HOTEL, t: "سفر با خانواده", d: "با واژه‌ها آشنا شو: family، package، discount. یک سفرِ خانوادگی را برنامه‌ریزی کن." },
  { e: "⚠️", cat: TIP_HOTEL, t: "مشکلات سفر", d: "واژه‌های مشکل را یاد بگیر: delay، cancel، missing، lost. یک مشکل را حل کن." },
  { e: "⭐", cat: TIP_HOTEL, t: "توصیهٔ مقصد", d: "با واژه‌ها آشنا شو: recommend، must-see، hidden gem. یک مقصد را پیشنهاد بده." },
  { e: "🌱", cat: TIP_HOTEL, t: "گردشگری پایدار", d: "واژه‌ها را بدان: sustainable، local، responsible. یک توصیهٔ سبز بگو." },
  { e: "🌍", cat: TIP_HOTEL, t: "اصطلاح‌های سفر", d: "با اصطلاح‌ها آشنا شو: «off the beaten track»، «home away from home». هرکدام را در یک جمله به کار ببر." },
  { e: "✍️", cat: TIP_HOTEL, t: "نوشتن نقد یک هتل", d: "یک نقدِ سه‌خطی بنویس: چه خوب بود، چه ضعفی داشت، پیشنهاد. نگارشِ نقد تمرین کن." },

  // ── 🌎 جهان، فرهنگ‌ها و ملت‌ها ──
  { e: "🌎", cat: TIP_WORLD, t: "واژه‌های پایهٔ فرهنگ", d: "با واژه‌های پایه آشنا شو: world، culture، nation، tradition. ستون گفتارِ فرهنگی همین‌ها هستند." },
  { e: "🗣️", cat: TIP_WORLD, t: "ملیت‌ها و زبان‌ها", d: "واژه‌ها را بدان: nationality، language، native، foreign. ملیت و زبانت را بگو." },
  { e: "🪆", cat: TIP_WORLD, t: "آداب و رسوم", d: "با واژه‌ها آشنا شو: custom، tradition، festival، ritual. یک رسم را توضیح بده." },
  { e: "🎊", cat: TIP_WORLD, t: "جشن‌های جهانی", d: "واژه‌های جشن را یاد بگیر: festival، celebrate، carnival. یک جشنِ ملل را توصیف کن." },
  { e: "🍜", cat: TIP_WORLD, t: "غذا و فرهنگ ملل", d: "با واژه‌ها آشنا شو: cuisine، dish، spice، staple. یک غذای ملی را معرفی کن." },
  { e: "👗", cat: TIP_WORLD, t: "لباس و پوشش ملل", d: "واژه‌ها را بدان: clothing، costume، traditional، fashion. یک پوششِ سنتی را توصیف کن." },
  { e: "🛕", cat: TIP_WORLD, t: "دین و باور", d: "با واژه‌ها آشنا شو: belief، religion، temple، practice. یک آیین را ساده بگو." },
  { e: "🌍", cat: TIP_WORLD, t: "جغرافیای فرهنگی", d: "واژه‌های منطقه را یاد بگیر: region، continent، community. یک منطقهٔ فرهنگی را معرفی کن." },
  { e: "🔄", cat: TIP_WORLD, t: "جهانی‌سازی", d: "با واژه‌ها آشنا شو: globalization، influence، exchange، blend. اثرِ جهانی‌سازی را بگو." },
  { e: "🤝", cat: TIP_WORLD, t: "احترام به تفاوت", d: "واژه‌ها را بدان: diversity، tolerance، respect، difference. ارزشِ تنوع را توضیح بده." },
  { e: "👀", cat: TIP_WORLD, t: "سفر و مشاهدهٔ فرهنگ", d: "با واژه‌ها آشنا شو: observe، experience، immerse، local. یک تجربهٔ فرهنگی را بگو." },
  { e: "💬", cat: TIP_WORLD, t: "ارتباط بین‌فرهنگی", d: "واژه‌های ارتباط را یاد بگیر: communicate، misunderstand، adapt. یک سوءتفاهم فرهنگی را توصیف کن." },
  { e: "🎶", cat: TIP_WORLD, t: "موسیقی و هنر ملل", d: "با واژه‌ها آشنا شو: folk، melody، dance، art. یک هنرِ ملی را معرفی کن." },
  { e: "🔤", cat: TIP_WORLD, t: "زبان و ترجمه", d: "واژه‌ها را بدان: translate، interpret، nuance، accent. چالشِ ترجمه را توصیف کن." },
  { e: "🕰️", cat: TIP_WORLD, t: "تحول فرهنگی", d: "با واژه‌ها آشنا شو: change، modern، generation، identity. یک تغییرِ فرهنگی را تحلیل کن." },
  { e: "⚖️", cat: TIP_WORLD, t: "حقوق و شهروندی جهانی", d: "واژه‌های حقوق را یاد بگیر: rights، citizenship، equality. یک حقِ جهانی را توضیح بده." },
  { e: "🌱", cat: TIP_WORLD, t: "محیطِ مشترک جهانی", d: "با واژه‌ها آشنا شو: global، climate، cooperation. یک هم‌کاریِ جهانی را بگو." },
  { e: "🚫", cat: TIP_WORLD, t: "کلیشه و پیش‌داوری", d: "واژه‌ها را بدان: stereotype، prejudice، open-minded. راهِ پرهیز از کلیشه را بگو." },
  { e: "🌍", cat: TIP_WORLD, t: "اصطلاح‌های فرهنگی", d: "با اصطلاح‌ها آشنا شو: «when in Rome…»، «melting pot». هرکدام را در یک جمله به کار ببر." },
  { e: "✍️", cat: TIP_WORLD, t: "نوشتن دربارهٔ یک فرهنگ", d: "یک پاراگراف بنویس: کدام فرهنگ، چه ویژگی، چه چیزی یاد گرفتی. نگارشِ فرهنگی تمرین کن." },
];
