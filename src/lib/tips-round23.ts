import type { StudyTip } from "./study-tips";

export const TIP_SECURE = "🔐 امنیت، رمز و حریم خصوصی آنلاین";
export const TIP_CRYPTO = "🪙 رمزارز، بلاک‌چین و فناوری مالی";
export const TIP_CAMP = "🏕️ کمپینگ، طبیعت‌گردی و ماجراجویی";
export const TIP_SEA = "🌊 دریا، ساحل و ورزش‌های آبی";

export const ROUND23_TIP_CATS = [TIP_SECURE, TIP_CRYPTO, TIP_CAMP, TIP_SEA] as const;

/**
 * ۸۰ نکتهٔ تازه در چهار دستهٔ کاملاً جدید (هر دسته ۲۰ نکته) برای یادگیرندهٔ «صفر تا صد»:
 * امنیت آنلاین، رمزارز، کمپینگ و طبیعت‌گردی، و دریا و ورزش‌های آبی.
 * هیچ دسته یا تیتری با ۹۷ دستهٔ قبلی هم‌پوشانی ندارد (بررسی‌شده با اسکریپت تطبیق).
 */
export const TIPS_ROUND23: StudyTip[] = [
  // ── 🔐 امنیت، رمز و حریم خصوصی آنلاین ──
  { e: "🔐", cat: TIP_SECURE, t: "واژه‌های پایهٔ امنیت", d: "با واژه‌های پایه آشنا شو: security، password، privacy، protect. ستون گفتارِ امنیت همین‌ها هستند." },
  { e: "🔑", cat: TIP_SECURE, t: "رمز عبور قوی", d: "واژه‌ها را بدان: strong password، passphrase، symbol. برای رمزِ قوی یک دستورِ کوتاه بگو." },
  { e: "📲", cat: TIP_SECURE, t: "احراز هویت دو مرحله‌ای", d: "با واژه‌ها آشنا شو: two-factor authentication، verification code، verify. فایده‌اش را توضیح بده." },
  { e: "🎣", cat: TIP_SECURE, t: "فیشینگ و کلاهبرداری", d: "واژه‌های فیشینگ را یاد بگیر: phishing، scam، suspicious link. نشانه‌های یک پیامِ جعلی را بگو." },
  { e: "🦠", cat: TIP_SECURE, t: "بدافزار و ویروس", d: "با واژه‌ها آشنا شو: malware، virus، antivirus، scan. راهِ پیشگیری را توضیح بده." },
  { e: "🛡️", cat: TIP_SECURE, t: "حریم خصوصی و تنظیمات", d: "واژه‌ها را بدان: privacy settings، public، private. تنظیماتِ حسابِ خودت را توصیف کن." },
  { e: "📶", cat: TIP_SECURE, t: "شبکهٔ عمومی و وای‌فای", d: "با واژه‌ها آشنا شو: public Wi-Fi، VPN، encrypt. خطرِ وای‌فایِ عمومی را بگو." },
  { e: "🔄", cat: TIP_SECURE, t: "به‌روزرسانی و وصله", d: "واژه‌های به‌روزرسانی را یاد بگیر: update، patch، vulnerable. چرا به‌روزرسانی مهم است؟" },
  { e: "💾", cat: TIP_SECURE, t: "پشتیبان‌گیری", d: "با واژه‌ها آشنا شو: backup، restore، secure. یک برنامهٔ پشتیبان‌گیری را توصیه کن." },
  { e: "🤝", cat: TIP_SECURE, t: "اشتراک‌گذاری اطلاعات", d: "واژه‌ها را بدان: share، consent، permission. دربارهٔ رضایتِ اطلاعاتی جمله بساز." },
  { e: "🚫", cat: TIP_SECURE, t: "کلاهبرداری تلفنی و پیامکی", d: "با واژه‌ها آشنا شو: spam، smishing، report. یک پیامِ مشکوک را توصیف کن." },
  { e: "🔒", cat: TIP_SECURE, t: "رمزنگاری", d: "واژه‌های رمزنگاری را یاد بگیر: encryption، cipher، decrypt. لزومِ رمزنگاری را توضیح بده." },
  { e: "👣", cat: TIP_SECURE, t: "اثر انگشت دیجیتال", d: "با واژه‌ها آشنا شو: digital footprint، trace، online reputation. ردِ پایِ آنلاینِ خودت را بگو." },
  { e: "👤", cat: TIP_SECURE, t: "حساب‌های کاربری", d: "واژه‌ها را بدان: login، logout، account، session. روشِ مدیریتِ حساب‌ها را توضیح بده." },
  { e: "🛒", cat: TIP_SECURE, t: "امنیت خرید آنلاین", d: "با واژه‌ها آشنا شو: secure payment، checkout، fraud. نشانهٔ یک فروشگاهِ امن را بگو." },
  { e: "🧱", cat: TIP_SECURE, t: "هک و نفوذ", d: "واژه‌های نفوذ را یاد بگیر: hack، breach، firewall. یک نفوذِ خبری را کوتاه توضیح بده." },
  { e: "🧒", cat: TIP_SECURE, t: "ایمنی کودکان آنلاین", d: "با واژه‌ها آشنا شو: parental control، safe browsing، age limit. یک توصیهٔ ایمنی بگو." },
  { e: "📜", cat: TIP_SECURE, t: "واژه‌های حقوقی امنیت", d: "واژه‌ها را بدان: data protection، policy، user agreement. یک شرطِ حریم خصوصی را ساده بگو." },
  { e: "🆘", cat: TIP_SECURE, t: "گزارش و بازیابی", d: "با واژه‌ها آشنا شو: report، block، recover account. مراحلِ بازیابیِ حساب را توضیح بده." },
  { e: "🗣️", cat: TIP_SECURE, t: "جمله‌های کاربردی امنیت", d: "عبارت بساز: «I think my account was hacked»، «Change your password». توصیهٔ امنیتی بده." },

  // ── 🪙 رمزارز، بلاک‌چین و فناوری مالی ──
  { e: "🪙", cat: TIP_CRYPTO, t: "واژه‌های پایهٔ رمزارز", d: "با واژه‌های پایه آشنا شو: cryptocurrency، bitcoin، token، wallet. ستون گفتارِ رمزارز همین‌ها هستند." },
  { e: "⛓️", cat: TIP_CRYPTO, t: "بلاک‌چین", d: "واژه‌ها را بدان: blockchain، block، ledger، decentralized. بلاک‌چین را ساده توضیح بده." },
  { e: "👛", cat: TIP_CRYPTO, t: "کیف پول دیجیتال", d: "با واژه‌ها آشنا شو: wallet، address، private key، seed phrase. امنیتِ کیف پول را بگو." },
  { e: "🔁", cat: TIP_CRYPTO, t: "صرافی و معامله", d: "واژه‌های معامله را یاد بگیر: exchange، trade، buy، sell. یک معامله را توصیف کن." },
  { e: "⛏️", cat: TIP_CRYPTO, t: "ماینینگ", d: "با واژه‌ها آشنا شو: mining، miner، hash، reward. ماینینگ را کوتاه توضیح بده." },
  { e: "🧩", cat: TIP_CRYPTO, t: "سکه و توکن", d: "واژه‌ها را بدان: coin، token، altcoin، supply. تفاوتِ سکه و توکن را بگو." },
  { e: "📈", cat: TIP_CRYPTO, t: "نوسان و بازار", d: "با واژه‌ها آشنا شو: volatility، bull market، bear market، market cap. بازار را توصیف کن." },
  { e: "🏷️", cat: TIP_CRYPTO, t: "خرید و فروش", d: "واژه‌های سفارش را یاد بگیر: bid، ask، order، price. یک سفارش را توضیح بده." },
  { e: "🖼️", cat: TIP_CRYPTO, t: "توکن‌های غیرمثلی (NFT)", d: "با واژه‌ها آشنا شو: NFT، digital art، mint. یک NFT را توصیف کن." },
  { e: "📝", cat: TIP_CRYPTO, t: "قرارداد هوشمند", d: "واژه‌ها را بدان: smart contract، dApp، gas fee. کاربردِ قرارداد هوشمند را بگو." },
  { e: "❄️", cat: TIP_CRYPTO, t: "امنیت دارایی", d: "با واژه‌ها آشنا شو: cold wallet، hot wallet، scam. توصیهٔ امنیتی بده." },
  { e: "⚖️", cat: TIP_CRYPTO, t: "مالیات و قانون رمزارز", d: "واژه‌های قانونی را یاد بگیر: regulation، tax، legal. وضعیتِ قانونی را ساده بگو." },
  { e: "📱", cat: TIP_CRYPTO, t: "پرداخت دیجیتال", d: "با واژه‌ها آشنا شو: digital payment، QR code، transfer. یک پرداخت را توصیف کن." },
  { e: "🗣️", cat: TIP_CRYPTO, t: "حرف زدن دربارهٔ سرمایه‌گذاری", d: "عبارت بساز: «I invest in…»، «Crypto is risky». نظرت را بگو." },
  { e: "📊", cat: TIP_CRYPTO, t: "تحلیل و پیش‌بینی", d: "واژه‌ها را بدان: trend، chart، forecast. یک پیش‌بینیِ محتاطانه بگو." },
  { e: "🌍", cat: TIP_CRYPTO, t: "اصطلاح‌های بازار", d: "با اصطلاح‌ها آشنا شو: «HODL»، «to the moon»، «whale». هرکدام را در یک جمله به کار ببر." },
  { e: "🔀", cat: TIP_CRYPTO, t: "فرق بلاک‌چین و بانک", d: "«blockchain» دفترِ غیرمتمرکز و «bank» نهادِ متمرکز است. تفاوت را در دو جمله بگو." },
  { e: "📚", cat: TIP_CRYPTO, t: "یادگیری و مطالعه", d: "واژه‌های پژوهش را یاد بگیر: research، whitepaper، community. یک منبعِ معتبر را معرفی کن." },
  { e: "⚠️", cat: TIP_CRYPTO, t: "خطرها و هشدار", d: "با واژه‌ها آشنا شو: risk، loss، fraud. یک هشدارِ سرمایه‌گذاری بگو." },
  { e: "✍️", cat: TIP_CRYPTO, t: "نوشتن دربارهٔ رمزارز", d: "یک پاراگرافِ نظری بنویس: مزیت، خطر، پیشنهاد. نگارشِ تحلیلی تمرین کن." },

  // ── 🏕️ کمپینگ، طبیعت‌گردی و ماجراجویی ──
  { e: "🏕️", cat: TIP_CAMP, t: "واژه‌های پایهٔ کمپینگ", d: "با واژه‌های پایه آشنا شو: camp، hike، trail، adventure. ستون گفتارِ کمپینگ همین‌ها هستند." },
  { e: "🎒", cat: TIP_CAMP, t: "تجهیزات کمپینگ", d: "واژه‌ها را بدان: tent، sleeping bag، backpack، lantern. کوله‌ات را توصیف کن." },
  { e: "🧭", cat: TIP_CAMP, t: "مسیرنوردی", d: "با واژه‌ها آشنا شو: trail، path، map، compass. یک مسیر را توصیف کن." },
  { e: "🔥", cat: TIP_CAMP, t: "آتش و آشپزی در طبیعت", d: "واژه‌های آتش را یاد بگیر: campfire، matches، kettle. راهِ روشن‌کردنِ آتش را بگو." },
  { e: "🚰", cat: TIP_CAMP, t: "آب و بقا", d: "با واژه‌ها آشنا شو: purify، stream، ration. تأمینِ آبِ سالم را توضیح بده." },
  { e: "🩹", cat: TIP_CAMP, t: "ایمنی در طبیعت", d: "واژه‌ها را بدان: safety، first aid، signal. یک توصیهٔ ایمنی بگو." },
  { e: "⛅", cat: TIP_CAMP, t: "هوا و پناهگاه", d: "با واژه‌ها آشنا شو: forecast، storm، shelter. برنامهٔ هوای نامساعد را بگو." },
  { e: "🦌", cat: TIP_CAMP, t: "حیات وحش", d: "واژه‌های حیات وحش را یاد بگیر: wildlife، observe، distance. رعایتِ فاصله را توضیح بده." },
  { e: "🌿", cat: TIP_CAMP, t: "رعایتِ طبیعت", d: "با واژه‌ها آشنا شو: leave no trace، litter، respect. یک قانونِ طبیعت‌دوستانه بگو." },
  { e: "🗺️", cat: TIP_CAMP, t: "برنامه‌ریزی سفر", d: "واژه‌ها را بدان: plan، route، permit، gear. برنامهٔ سفرت را بگو." },
  { e: "✨", cat: TIP_CAMP, t: "شب و ستاره‌ها", d: "با واژه‌ها آشنا شو: stars، night، silence. یک شبِ کمپینگ را توصیف کن." },
  { e: "⛰️", cat: TIP_CAMP, t: "کوهنوردی", d: "واژه‌های کوه را یاد بگیر: climb، summit، altitude، rope. یک صعود را توصیف کن." },
  { e: "🎣", cat: TIP_CAMP, t: "ماهیگیری", d: "با واژه‌ها آشنا شو: fishing، rod، bait، catch. تجربهٔ ماهیگیری را بگو." },
  { e: "🚲", cat: TIP_CAMP, t: "دوچرخه و پیاده‌روی", d: "واژه‌ها را بدان: biking، trekking، route. یک سفرِ دوچرخه‌ای را توصیف کن." },
  { e: "🆘", cat: TIP_CAMP, t: "کمک و نجات", d: "با واژه‌ها آشنا شو: injured، rescue، call for help. مراحلِ کمک‌خواستن را بگو." },
  { e: "👨‍👩‍👧", cat: TIP_CAMP, t: "کمپینگ خانوادگی", d: "واژه‌های خانواده را یاد بگیر: family، kids، fun، games. یک سفرِ خانوادگی را توصیف کن." },
  { e: "💨", cat: TIP_CAMP, t: "باد و باران", d: "با واژه‌ها آشنا شو: wind، rain، waterproof. آماده‌بودن برای باران را بگو." },
  { e: "📷", cat: TIP_CAMP, t: "خاطره‌نویسی سفر", d: "واژه‌ها را بدان: memory، photo، journal. یک خاطرهٔ ماجراجویی را بازگو کن." },
  { e: "🌍", cat: TIP_CAMP, t: "اصطلاح‌های ماجراجویی", d: "با اصطلاح‌ها آشنا شو: «off the beaten path»، «rough it». هرکدام را در یک جمله به کار ببر." },
  { e: "✍️", cat: TIP_CAMP, t: "نوشتن روایت یک سفر", d: "یک پاراگراف بنویس: کجا، چه وقت، چه دیدی، چه حسّی داشتی. روایت، واژگان را زنده می‌کند." },

  // ── 🌊 دریا، ساحل و ورزش‌های آبی ──
  { e: "🌊", cat: TIP_SEA, t: "واژه‌های پایهٔ دریا", d: "با واژه‌های پایه آشنا شو: sea، ocean، beach، wave. ستون گفتارِ دریا همین‌ها هستند." },
  { e: "🏊", cat: TIP_SEA, t: "شنا و حرکت در آب", d: "واژه‌ها را بدان: swim، float، dive، pool. مهارتِ شنا کردنِ خودت را بگو." },
  { e: "🌊", cat: TIP_SEA, t: "موج و جزرومد", d: "با واژه‌ها آشنا شو: tide، current، high tide، low tide. جزرومد را ساده توضیح بده." },
  { e: "🥽", cat: TIP_SEA, t: "تجهیزات شنا", d: "واژه‌های تجهیزات را یاد بگیر: goggles، swimsuit، towel، fin. وسایلت را بشمار." },
  { e: "🏄", cat: TIP_SEA, t: "ورزش‌های آبی", d: "با واژه‌ها آشنا شو: surfing، kayak، snorkel، sailing. یک ورزشِ آبی را توصیف کن." },
  { e: "🦺", cat: TIP_SEA, t: "ایمنی در آب", d: "واژه‌ها را بدان: life jacket، lifeguard، dangerous. یک قانونِ ایمنی بگو." },
  { e: "🤿", cat: TIP_SEA, t: "غواصی", d: "با واژه‌ها آشنا شو: scuba، oxygen، depth، underwater. یک غواصی را توصیف کن." },
  { e: "🐬", cat: TIP_SEA, t: "حیات دریایی", d: "واژه‌های دریایی را یاد بگیر: fish، coral، dolphin، whale. یک موجودِ دریایی را معرفی کن." },
  { e: "🏖️", cat: TIP_SEA, t: "ساحل و آفتاب", d: "با واژه‌ها آشنا شو: sunbathe، sunscreen، shade. توصیهٔ سلامتِ آفتاب را بگو." },
  { e: "⛵", cat: TIP_SEA, t: "قایقرانی", d: "واژه‌ها را بدان: boat، sail، anchor، captain. یک سفرِ قایقی را توصیف کن." },
  { e: "🎣", cat: TIP_SEA, t: "ماهیگیری دریایی", d: "با واژه‌ها آشنا شو: rod، bait، hook، catch. شکارِ دریایی را توصیف کن." },
  { e: "🌬️", cat: TIP_SEA, t: "آب‌وهوای دریایی", d: "واژه‌های هوا را یاد بگیر: breeze، storm، calm. هوای ساحلی را توصیف کن." },
  { e: "♻️", cat: TIP_SEA, t: "آلودگی دریا", d: "با واژه‌ها آشنا شو: plastic، pollution، protect. راهِ کاهشِ آلودگی را بگو." },
  { e: "🌙", cat: TIP_SEA, t: "جزرومد و ماه", d: "واژه‌ها را بدان: moon، gravity، tide. نقشِ ماه در جزرومد را توضیح بده." },
  { e: "🐚", cat: TIP_SEA, t: "ساحل‌نشینی", d: "با واژه‌ها آشنا شو: seashell، sand، sandcastle، picnic. یک روزِ ساحلی را توصیف کن." },
  { e: "⚠️", cat: TIP_SEA, t: "خطرهای دریا", d: "واژه‌های خطر را یاد بگیر: riptide، jellyfish، warning flag. یک هشدار بگو." },
  { e: "⚓", cat: TIP_SEA, t: "حرفه‌های دریایی", d: "با واژه‌ها آشنا شو: sailor، fisherman، harbor. یک شغلِ دریایی را معرفی کن." },
  { e: "🌍", cat: TIP_SEA, t: "اصطلاح‌های دریایی", d: "با اصطلاح‌ها آشنا شو: «a sea of…»، «smooth sailing». هرکدام را در یک جمله به کار ببر." },
  { e: "🗣️", cat: TIP_SEA, t: "حرف زدن دربارهٔ تعطیلات ساحلی", d: "عبارت بساز: «We went to the beach»، «The water was warm». سفرت را بگو." },
  { e: "✍️", cat: TIP_SEA, t: "نوشتن خاطرهٔ یک روز ساحلی", d: "یک پاراگراف بنویس: صبح، آب، آفتاب، غروب. خاطره‌نویسی، واژگان را تثبیت می‌کند." },
];
