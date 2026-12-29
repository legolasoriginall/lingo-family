import type { StudyTip } from "./study-tips";

export const TIP_SHIPPING = "🚢 حمل‌ونقل دریایی، بندر و کشتی";
export const TIP_POST = "📮 پست، مرسوله و خدمات پیک";
export const TIP_TELECOM = "📡 مخابرات، شبکه و اینترنت";
export const TIP_CRIME = "🕵️ جرم، پلیس و تحقیقات";

export const ROUND32_TIP_CATS = [TIP_SHIPPING, TIP_POST, TIP_TELECOM, TIP_CRIME] as const;

/**
 * ۸۰ نکتهٔ تازه در چهار دستهٔ کاملاً جدید (هر دسته ۲۰ نکته) برای یادگیرندهٔ «صفر تا صد»:
 * حمل‌ونقل دریایی، پست و مرسوله، مخابرات و شبکه، و جرم و پلیس.
 * هیچ دسته یا تیتری با ۱۳۳ دستهٔ قبلی هم‌پوشانی ندارد (بررسی‌شده با اسکریپت دسته‌بندی).
 */
export const TIPS_ROUND32: StudyTip[] = [
  // ── 🚢 حمل‌ونقل دریایی، بندر و کشتی ──
  { e: "🚢", cat: TIP_SHIPPING, t: "واژه‌های پایهٔ حمل دریایی", d: "با واژه‌ها آشنا شو: ship، port، cargo، sail. یک سفر دریایی را توصیف کن." },
  { e: "⚓", cat: TIP_SHIPPING, t: "لنگر و بندرگاه", d: "واژه‌ها: anchor، harbor، dock، berth. یک بندر را توصیف کن." },
  { e: "📦", cat: TIP_SHIPPING, t: "بار و محمولهٔ کشتی", d: "واژه‌ها: cargo، container، load، freight. یک محموله را توصیف کن." },
  { e: "🧭", cat: TIP_SHIPPING, t: "ناوبری دریایی", d: "واژه‌ها: navigate، compass، route، bearing. مسیر یک کشتی را توضیح بده." },
  { e: "👨‍✈️", cat: TIP_SHIPPING, t: "خدمهٔ کشتی", d: "واژه‌ها: crew، captain، sailor، deckhand. نقش‌های خدمه را بگو." },
  { e: "🚤", cat: TIP_SHIPPING, t: "انواع شناور", d: "واژه‌ها: ferry، tugboat، yacht، vessel. یک شناور را معرفی کن." },
  { e: "🛳️", cat: TIP_SHIPPING, t: "کشتی مسافربری و کروز", d: "واژه‌ها: cruise، passenger، cabin، voyage. یک کروز را توصیف کن." },
  { e: "🏗️", cat: TIP_SHIPPING, t: "بارگیری و تخلیهٔ بندر", d: "واژه‌ها: crane، unload، stack، warehouse. عملیات بندر را توضیح بده." },
  { e: "🌊", cat: TIP_SHIPPING, t: "موج، جزرومد و جریان دریا", d: "واژه‌ها: wave، tide، swell، current. وضعیت دریا را توصیف کن." },
  { e: "🧾", cat: TIP_SHIPPING, t: "اسناد گمرکی دریایی", d: "واژه‌ها: customs، manifest، clearance، duty. ترخیص بار را توضیح بده." },
  { e: "📅", cat: TIP_SHIPPING, t: "زمان‌بندی خط کشتیرانی", d: "واژه‌ها: schedule، departure، arrival، delay. یک برنامهٔ سفر را بگو." },
  { e: "🗺️", cat: TIP_SHIPPING, t: "خطوط و کانال‌های کشتیرانی", d: "واژه‌ها: route، lane، channel، canal. یک مسیر دریایی را توصیف کن." },
  { e: "🚨", cat: TIP_SHIPPING, t: "ایمنی سرنشینان کشتی", d: "واژه‌ها: lifeboat، lifejacket، distress، rescue. نکات ایمنی را بگو." },
  { e: "🛠️", cat: TIP_SHIPPING, t: "تعمیر و نگهداری کشتی", d: "واژه‌ها: maintenance، dry dock، repair، hull. یک تعمیر را توصیف کن." },
  { e: "⛽", cat: TIP_SHIPPING, t: "سوخت و مصرف کشتی", d: "واژه‌ها: fuel، bunker، consumption، efficient. مصرف سوخت را توضیح بده." },
  { e: "📡", cat: TIP_SHIPPING, t: "ارتباطات رادیویی دریا", d: "واژه‌ها: radio، signal، SOS، transmit. یک تماس دریایی را توصیف کن." },
  { e: "🌦️", cat: TIP_SHIPPING, t: "هواشناسی دریایی", d: "واژه‌ها: forecast، storm، fog، visibility. هوای دریا را توصیف کن." },
  { e: "🐋", cat: TIP_SHIPPING, t: "حیات دریایی در مسیر کشتی", d: "واژه‌ها: whale، dolphin، migration، marine. یک مشاهده را توصیف کن." },
  { e: "⚖️", cat: TIP_SHIPPING, t: "تجارت بین‌الملل دریایی", d: "واژه‌ها: import، export، trade، tariff. یک معامله را توضیح بده." },
  { e: "🧑‍🔧", cat: TIP_SHIPPING, t: "شغل‌های بندر و اسکله", d: "واژه‌ها: stevedore، pilot، agent، inspector. یک شغل بندری را معرفی کن." },

  // ── 📮 پست، مرسوله و خدمات پیک ──
  { e: "📮", cat: TIP_POST, t: "واژه‌های پایهٔ پست", d: "با واژه‌ها آشنا شو: post، mail، letter، parcel. یک مرسوله را توصیف کن." },
  { e: "✉️", cat: TIP_POST, t: "پاکت و تمبر", d: "واژه‌ها: envelope، stamp، address، postcode. یک نامه را آماده کن." },
  { e: "📦", cat: TIP_POST, t: "بسته‌بندی مرسوله", d: "واژه‌ها: package، wrap، fragile، label. یک بسته را بسته‌بندی کن." },
  { e: "🚚", cat: TIP_POST, t: "پیک و تحویل", d: "واژه‌ها: courier، deliver، pickup، dispatch. یک تحویل را توضیح بده." },
  { e: "🔢", cat: TIP_POST, t: "کد رهگیری مرسوله", d: "واژه‌ها: tracking، code، status، transit. وضعیت مرسوله را بگو." },
  { e: "🏤", cat: TIP_POST, t: "ادارهٔ پست", d: "واژه‌ها: post office، counter، clerk، queue. یک مراجعه را توصیف کن." },
  { e: "⚖️", cat: TIP_POST, t: "وزن و کرایهٔ پستی", d: "واژه‌ها: weight، postage، rate، charge. هزینه را حساب کن." },
  { e: "📝", cat: TIP_POST, t: "فرم ارسال مرسوله", d: "واژه‌ها: form، fill، sender، recipient. یک فرم را پر کن." },
  { e: "🌍", cat: TIP_POST, t: "ارسال بین‌المللی پستی", d: "واژه‌ها: international، customs، declare، destination. یک ارسال خارجی را توضیح بده." },
  { e: "⏱️", cat: TIP_POST, t: "ارسال سریع و فوری", d: "واژه‌ها: express، overnight، priority، urgent. یک ارسال فوری را بگو." },
  { e: "🔒", cat: TIP_POST, t: "ارسال امن و بیمه‌شده", d: "واژه‌ها: insured، secure، signature، receipt. یک ارسال امن را توصیف کن." },
  { e: "🏠", cat: TIP_POST, t: "تحویل درب منزل", d: "واژه‌ها: doorstep، delivery، slot، notify. یک تحویل خانگی را بگو." },
  { e: "↩️", cat: TIP_POST, t: "مرجوعی و مرسولهٔ گم‌شده", d: "واژه‌ها: return، lost، claim، refund. یک مشکل را توضیح بده." },
  { e: "📬", cat: TIP_POST, t: "صندوق پست", d: "واژه‌ها: mailbox، slot، collect، daily. صندوق پست را توصیف کن." },
  { e: "💳", cat: TIP_POST, t: "پرداخت هزینهٔ پستی", d: "واژه‌ها: pay، cash، card، online. پرداخت را توضیح بده." },
  { e: "🧑‍💼", cat: TIP_POST, t: "پشتیبانی مشتری پستی", d: "واژه‌ها: inquiry، support، complaint، resolve. یک گفت‌وگو را بنویس." },
  { e: "📅", cat: TIP_POST, t: "زمان تخمینی تحویل", d: "واژه‌ها: estimated، schedule، delay، deliver. زمان تحویل را بگو." },
  { e: "🖊️", cat: TIP_POST, t: "نوشتن آدرس صحیح", d: "واژه‌ها: street، city، province، zip. یک آدرس را بنویس." },
  { e: "♻️", cat: TIP_POST, t: "بسته‌بندی پایدار و بازیافتی", d: "واژه‌ها: recycle، reusable، eco، reduce. بسته‌بندی سبز را توصیف کن." },
  { e: "🌐", cat: TIP_POST, t: "تجارت الکترونیک و ارسال", d: "واژه‌ها: order، ship، invoice، deliver. یک سفارش را توضیح بده." },

  // ── 📡 مخابرات، شبکه و اینترنت ──
  { e: "📡", cat: TIP_TELECOM, t: "واژه‌های پایهٔ مخابرات", d: "با واژه‌ها آشنا شو: network، signal، connect، bandwidth. یک شبکه را توصیف کن." },
  { e: "📱", cat: TIP_TELECOM, t: "تلفن همراه و سیم‌کارت", d: "واژه‌ها: SIM، plan، data، coverage. یک بستهٔ موبایل را بگو." },
  { e: "🛜", cat: TIP_TELECOM, t: "وای‌فای و روتر", d: "واژه‌ها: Wi-Fi، router، password، hotspot. اتصال را توضیح بده." },
  { e: "📶", cat: TIP_TELECOM, t: "قدرت سیگنال و پوشش", d: "واژه‌ها: signal، strength، dead zone، reception. کیفیت شبکه را بگو." },
  { e: "🌐", cat: TIP_TELECOM, t: "اینترنت و پهنای باند", d: "واژه‌ها: internet، bandwidth، speed، provider. اینترنت را توصیف کن." },
  { e: "🔌", cat: TIP_TELECOM, t: "کابل و فیبر نوری", d: "واژه‌ها: cable، fiber، plug، socket. یک اتصال را توضیح بده." },
  { e: "🗼", cat: TIP_TELECOM, t: "برج و آنتن مخابراتی", d: "واژه‌ها: tower، antenna، transmit، broadcast. یک برج مخابراتی را توصیف کن." },
  { e: "☁️", cat: TIP_TELECOM, t: "خدمات ابری و سرور", d: "واژه‌ها: cloud، server، storage، sync. یک سرویس ابری را بگو." },
  { e: "🔐", cat: TIP_TELECOM, t: "امنیت شبکه و فایروال", d: "واژه‌ها: firewall، encrypt، secure، VPN. امنیت شبکه را توضیح بده." },
  { e: "📊", cat: TIP_TELECOM, t: "سرعت و حجم مصرف اینترنت", d: "واژه‌ها: speed، usage، limit، unlimited. مصرف را توصیف کن." },
  { e: "🧑‍🔧", cat: TIP_TELECOM, t: "پشتیبانی فنی شبکه", d: "واژه‌ها: support، restart، troubleshoot، resolve. یک مشکل را حل کن." },
  { e: "📞", cat: TIP_TELECOM, t: "تماس اینترنتی و VoIP", d: "واژه‌ها: call، VoIP، voice، connect. یک تماس اینترنتی را بگو." },
  { e: "🛰️", cat: TIP_TELECOM, t: "اینترنت ماهواره‌ای و مناطق دور", d: "واژه‌ها: satellite، remote، latency، coverage. پوشش دورافتاده را توصیف کن." },
  { e: "⚡", cat: TIP_TELECOM, t: "نسل‌های شبکهٔ موبایل", d: "واژه‌ها: 5G، generation، fast، mobile. یک نسل شبکه را توضیح بده." },
  { e: "🏢", cat: TIP_TELECOM, t: "شبکهٔ اداری و اشتراک", d: "واژه‌ها: LAN، office، share، printer. یک شبکهٔ دفتری را بگو." },
  { e: "📉", cat: TIP_TELECOM, t: "قطعی و اختلال شبکه", d: "واژه‌ها: outage، downtime، disrupt، restore. یک قطعی را توصیف کن." },
  { e: "🧾", cat: TIP_TELECOM, t: "قبض و اشتراک اینترنت", d: "واژه‌ها: bill، subscription، renew، provider. پرداخت قبض را بگو." },
  { e: "🌍", cat: TIP_TELECOM, t: "رومینگ و سفر", d: "واژه‌ها: roaming، abroad، charge، local. رومینگ را توضیح بده." },
  { e: "🛠️", cat: TIP_TELECOM, t: "نصب و راه‌اندازی شبکه", d: "واژه‌ها: install، setup، configure، activate. نصب را توضیح بده." },
  { e: "🚀", cat: TIP_TELECOM, t: "آیندهٔ ارتباطات", d: "واژه‌ها: future، innovation، ultra-fast، connected. آیندهٔ شبکه را توصیف کن." },

  // ── 🕵️ جرم، پلیس و تحقیقات ──
  { e: "🕵️", cat: TIP_CRIME, t: "واژه‌های پایهٔ جرم و پلیس", d: "با واژه‌ها آشنا شو: crime، police، suspect، evidence. یک ماجرا را توصیف کن." },
  { e: "🚓", cat: TIP_CRIME, t: "گشت و تماس با پلیس", d: "واژه‌ها: patrol، officer، report، emergency. یک تماس را توضیح بده." },
  { e: "🧑‍⚖️", cat: TIP_CRIME, t: "متهم و بازداشت", d: "واژه‌ها: arrest، detain، charge، rights. یک بازداشت را بگو." },
  { e: "🔍", cat: TIP_CRIME, t: "تحقیق و سرنخ", d: "واژه‌ها: investigate، clue، lead، witness. یک تحقیق را توصیف کن." },
  { e: "📸", cat: TIP_CRIME, t: "صحنهٔ جرم", d: "واژه‌ها: scene، fingerprint، forensic، sample. صحنه را توصیف کن." },
  { e: "🗣️", cat: TIP_CRIME, t: "بازجویی و شهادت", d: "واژه‌ها: interrogation، testimony، statement، question. بازجویی را توضیح بده." },
  { e: "🚗", cat: TIP_CRIME, t: "سرقت و دزدی", d: "واژه‌ها: theft، burglar، robbery، steal. یک سرقت را توصیف کن." },
  { e: "🎭", cat: TIP_CRIME, t: "کلاهبرداری و فریب", d: "واژه‌ها: fraud، scam، deceive، victim. یک کلاهبرداری را بگو." },
  { e: "🚨", cat: TIP_CRIME, t: "هشدار و تهدید", d: "واژه‌ها: alert، danger، threaten، warn. یک خطر را توصیف کن." },
  { e: "📄", cat: TIP_CRIME, t: "گزارش پلیس", d: "واژه‌ها: report، file، record، detail. یک گزارش را بنویس." },
  { e: "🏛️", cat: TIP_CRIME, t: "دادگاه و محاکمه", d: "واژه‌ها: court، trial، judge، verdict. یک محاکمه را توصیف کن." },
  { e: "🔒", cat: TIP_CRIME, t: "زندان و مجازات", d: "واژه‌ها: prison، sentence، punishment، release. مجازات را توضیح بده." },
  { e: "🧾", cat: TIP_CRIME, t: "مدرک و دلیل جرم", d: "واژه‌ها: document، proof، alibi، exhibit. مدرک را توصیف کن." },
  { e: "🕶️", cat: TIP_CRIME, t: "کارآگاه خصوصی", d: "واژه‌ها: detective، private، track، follow. یک کارآگاه را معرفی کن." },
  { e: "🚧", cat: TIP_CRIME, t: "پیشگیری از جرم", d: "واژه‌ها: prevent، safety، camera، alarm. پیشگیری را توضیح بده." },
  { e: "📱", cat: TIP_CRIME, t: "جرایم سایبری", d: "واژه‌ها: cyber، hack، phishing، identity. یک جرم سایبری را بگو." },
  { e: "🆘", cat: TIP_CRIME, t: "کمک به قربانی", d: "واژه‌ها: victim، rescue، support، shelter. کمک را توصیف کن." },
  { e: "📰", cat: TIP_CRIME, t: "خبر جرم در رسانه", d: "واژه‌ها: headline، coverage، rumor، source. یک خبر را بنویس." },
  { e: "⚖️", cat: TIP_CRIME, t: "وکیل و دفاع", d: "واژه‌ها: lawyer، defense، argue، innocent. دفاع را توضیح بده." },
  { e: "🏅", cat: TIP_CRIME, t: "عدالت و قانون", d: "واژه‌ها: justice، law، fair، punish. دربارهٔ عدالت بحث کن." },
];
