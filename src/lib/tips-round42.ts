import type { StudyTip } from "./study-tips";

export const TIP_ANATOMY = "🦴 کالبدشناسی، استخوان و عضله";
export const TIP_MICROBE = "🦠 میکروب، ویروس و ایمنی‌شناسی";
export const TIP_CIRCUS = "🎪 سیرک، آکروبات و نمایش خیابانی";
export const TIP_POLAR = "🧊 قطب، یخ و حیات قطبی";

export const ROUND42_TIP_CATS = [TIP_ANATOMY, TIP_MICROBE, TIP_CIRCUS, TIP_POLAR] as const;

/**
 * ۸۰ نکتهٔ تازه در چهار دستهٔ کاملاً جدید (هر دسته ۲۰ نکته):
 * کالبدشناسی، میکروب و ایمنی، سیرک و آکروبات، و قطب و حیات قطبی.
 * هیچ دسته یا تیتری با ۱۷۳ دستهٔ قبلی هم‌پوشانی ندارد (بررسی‌شده با اسکریپت تکرار).
 */
export const TIPS_ROUND42: StudyTip[] = [
  // ── 🦴 کالبدشناسی، استخوان و عضله ──
  { e: "🦴", cat: TIP_ANATOMY, t: "واژه‌های پایهٔ کالبدشناسی", d: "واژه‌ها: bone، muscle، joint، organ. یک بخش را معرفی کن." },
  { e: "🩻", cat: TIP_ANATOMY, t: "اسکلت و استخوان‌ها", d: "واژه‌ها: skull، rib، spine، skeleton. سه استخوان را بگو." },
  { e: "💪", cat: TIP_ANATOMY, t: "عضلات و حرکت بدن", d: "واژه‌ها: muscle، flex، tendon، move. یک عضله را توصیف کن." },
  { e: "🦵", cat: TIP_ANATOMY, t: "مفصل و غضروف", d: "واژه‌ها: joint، cartilage، knee، bend. یک مفصل را بگو." },
  { e: "🍽️", cat: TIP_ANATOMY, t: "دستگاه گوارش", d: "واژه‌ها: stomach، intestine، digest، food. مسیر غذا را توضیح بده." },
  { e: "❤️", cat: TIP_ANATOMY, t: "قلب و گردش خون", d: "واژه‌ها: heart، blood، artery، pump. یک نکته بگو." },
  { e: "🧠", cat: TIP_ANATOMY, t: "مغز و دستگاه عصبی", d: "واژه‌ها: brain، nerve، signal، think. یک نکته بگو." },
  { e: "🫁", cat: TIP_ANATOMY, t: "ریه و تنفس", d: "واژه‌ها: lung، breathe، oxygen، chest. یک نکته بگو." },
  { e: "👁️", cat: TIP_ANATOMY, t: "چشم و بینایی", d: "واژه‌ها: eye، retina، vision، focus. یک نکته بگو." },
  { e: "👂", cat: TIP_ANATOMY, t: "گوش و شنوایی", d: "واژه‌ها: ear، sound، balance، hear. یک نکته بگو." },
  { e: "🧴", cat: TIP_ANATOMY, t: "پوست و محافظت بدن", d: "واژه‌ها: skin، layer، protect، sense. یک نکته بگو." },
  { e: "🧍", cat: TIP_ANATOMY, t: "دستگاه اسکلتی و وضعیت بدن", d: "واژه‌ها: framework، shape، support، posture. یک نکته بگو." },
  { e: "🩸", cat: TIP_ANATOMY, t: "خون و گروه خونی", d: "واژه‌ها: blood type، donate، red، cell. یک نکته بگو." },
  { e: "⚗️", cat: TIP_ANATOMY, t: "هورمون و غدد", d: "واژه‌ها: hormone، gland، growth، balance. یک نکته بگو." },
  { e: "🥛", cat: TIP_ANATOMY, t: "سلامتی استخوان‌ها", d: "واژه‌ها: calcium، density، exercise، strong. یک نکته بگو." },
  { e: "🏃", cat: TIP_ANATOMY, t: "کالبدشناسی در ورزش", d: "واژه‌ها: warm up، injury، stretch، recover. یک نکته بگو." },
  { e: "🛌", cat: TIP_ANATOMY, t: "مراقبت از عضلات", d: "واژه‌ها: train، rest، sore، recover. یک نکته بگو." },
  { e: "🫀", cat: TIP_ANATOMY, t: "نام اندام‌ها در جمله", d: "واژه‌ها: liver، kidney، lung، heart. سه جمله بگو." },
  { e: "📷", cat: TIP_ANATOMY, t: "تصویربرداری پزشکی", d: "واژه‌ها: x-ray، scan، image، diagnose. یک نکته بگو." },
  { e: "🗣️", cat: TIP_ANATOMY, t: "از بدن و اندام‌ها بگو", d: "واژه‌ها: body، organ، healthy، care. سه جمله بگو." },

  // ── 🦠 میکروب، ویروس و ایمنی‌شناسی ──
  { e: "🦠", cat: TIP_MICROBE, t: "واژه‌های پایهٔ میکروب", d: "واژه‌ها: germ، bacteria، virus، microbe. یک مورد را معرفی کن." },
  { e: "🧫", cat: TIP_MICROBE, t: "باکتری‌های مفید و مضر", d: "واژه‌ها: bacteria، gut، helpful، harmful. یک نکته بگو." },
  { e: "🦟", cat: TIP_MICROBE, t: "ویروس و راه‌های سرایت", d: "واژه‌ها: virus، spread، infect، contagious. یک نکته بگو." },
  { e: "🛡️", cat: TIP_MICROBE, t: "سیستم ایمنی بدن", d: "واژه‌ها: immune، antibody، defend، white cell. یک نکته بگو." },
  { e: "💉", cat: TIP_MICROBE, t: "واکسن و ایمن‌سازی", d: "واژه‌ها: vaccine، immunity، booster، protect. سه فایدهٔ واکسن را بگو." },
  { e: "🧼", cat: TIP_MICROBE, t: "بهداشت دست", d: "واژه‌ها: wash، soap، germs، clean. یک نکته بگو." },
  { e: "💊", cat: TIP_MICROBE, t: "پادزیست و مصرف درست", d: "واژه‌ها: antibiotic، dose، finish، resist. یک نکته بگو." },
  { e: "🌡️", cat: TIP_MICROBE, t: "تب و علائم بیماری", d: "واژه‌ها: fever، symptom، temperature، rest. یک نکته بگو." },
  { e: "🤧", cat: TIP_MICROBE, t: "سرماخوردگی و آنفلوآنزا", d: "واژه‌ها: cold، flu، sneeze، cough. یک نکته بگو." },
  { e: "🔬", cat: TIP_MICROBE, t: "آزمایشگاه میکروب‌شناسی", d: "واژه‌ها: microscope، culture، sample، observe. یک نکته بگو." },
  { e: "🍄", cat: TIP_MICROBE, t: "قارچ و انگل", d: "واژه‌ها: fungus، parasite، infection، treat. یک نکته بگو." },
  { e: "🌾", cat: TIP_MICROBE, t: "حساسیت فصلی و آلرژی", d: "واژه‌ها: allergy، sneeze، pollen، mild. یک تجربهٔ حساسیت را بگو." },
  { e: "👥", cat: TIP_MICROBE, t: "ایمنی جمعی و جامعه", d: "واژه‌ها: herd، community، spread، safe. یک نکته بگو." },
  { e: "🧽", cat: TIP_MICROBE, t: "ضدعفونی سطوح", d: "واژه‌ها: disinfect، surface، virus، safe. یک نکته بگو." },
  { e: "✈️", cat: TIP_MICROBE, t: "سفر و سلامت", d: "واژه‌ها: travel، vaccine، water، safe. یک نکته بگو." },
  { e: "🥗", cat: TIP_MICROBE, t: "غذا و مسمومیت غذایی", d: "واژه‌ها: fresh، store، bacteria، sick. یک نکته بگو." },
  { e: "😴", cat: TIP_MICROBE, t: "خواب کافی و ایمنی بدن", d: "واژه‌ها: sleep، rest، recover، strong. یک نکته بگو." },
  { e: "🍊", cat: TIP_MICROBE, t: "تغذیه برای تقویت ایمنی", d: "واژه‌ها: vitamin، fruit، balance، defend. یک نکته بگو." },
  { e: "🧪", cat: TIP_MICROBE, t: "دانشمندان و کشف‌های پزشکی", d: "واژه‌ها: discovery، research، cure، science. یک نکته بگو." },
  { e: "🗣️", cat: TIP_MICROBE, t: "از سلامت و پیشگیری بگو", d: "واژه‌ها: health، prevent، clean، strong. سه جمله بگو." },

  // ── 🎪 سیرک، آکروبات و نمایش خیابانی ──
  { e: "🎪", cat: TIP_CIRCUS, t: "واژه‌های پایهٔ سیرک", d: "واژه‌ها: circus، tent، clown، acrobat. یک مورد را معرفی کن." },
  { e: "🤸", cat: TIP_CIRCUS, t: "آکروبات و توازن", d: "واژه‌ها: balance، flip، tumble، flexible. یک حرکت را توصیف کن." },
  { e: "🪢", cat: TIP_CIRCUS, t: "بندبازی و طناب", d: "واژه‌ها: rope، tightrope، balance، step. یک حرکت را بگو." },
  { e: "🎩", cat: TIP_CIRCUS, t: "شعبده‌بازی و تردستی", d: "واژه‌ها: magic، trick، card، illusion. یک نمایش را توصیف کن." },
  { e: "🤡", cat: TIP_CIRCUS, t: "دلقک و خنداندن", d: "واژه‌ها: clown، joke، funny، costume. یک شخصیت را بگو." },
  { e: "🤹", cat: TIP_CIRCUS, t: "ژانگلر و شعبده با توپ", d: "واژه‌ها: juggle، ball، hand، rhythm. یک مهارت را توصیف کن." },
  { e: "🎭", cat: TIP_CIRCUS, t: "نمایش خیابانی", d: "واژه‌ها: street، perform، crowd، tip. یک اجرا را بگو." },
  { e: "🐘", cat: TIP_CIRCUS, t: "حیوانات در سیرک و اخلاق", d: "واژه‌ها: animal، train، care، respect. یک نکته بگو." },
  { e: "🎪", cat: TIP_CIRCUS, t: "تراپیز و پرواز در هوا", d: "واژه‌ها: trapeze، swing، air، brave. یک حرکت را بگو." },
  { e: "💄", cat: TIP_CIRCUS, t: "لباس و گریم نمایش", d: "واژه‌ها: costume، makeup، color، show. یک ظاهر را توصیف کن." },
  { e: "🥁", cat: TIP_CIRCUS, t: "موسیقی نمایش", d: "واژه‌ها: drum، tune، dramatic، beat. یک حس را بگو." },
  { e: "🛡️", cat: TIP_CIRCUS, t: "تمرین آکروبات و ایمنی", d: "واژه‌ها: practice، safety، net، careful. یک نکته بگو." },
  { e: "👏", cat: TIP_CIRCUS, t: "تماشاگر و تشویق", d: "واژه‌ها: audience، clap، cheer، amazed. یک واکنش را بگو." },
  { e: "🎆", cat: TIP_CIRCUS, t: "آتش‌بازی و نمایش نور", d: "واژه‌ها: fire، spark، light، danger. یک نکتهٔ ایمنی بگو." },
  { e: "🦁", cat: TIP_CIRCUS, t: "ریسک و شجاعت در نمایش", d: "واژه‌ها: brave، risk، focus، control. یک جمله بگو." },
  { e: "🚚", cat: TIP_CIRCUS, t: "سیرک سیار و سفر", d: "واژه‌ها: travel، town، setup، tent. یک سفر را بگو." },
  { e: "🎶", cat: TIP_CIRCUS, t: "هنرهای نمایشی ترکیبی", d: "واژه‌ها: dance، music، act، combine. یک اجرا را توصیف کن." },
  { e: "📜", cat: TIP_CIRCUS, t: "تاریخ سیرک", d: "واژه‌ها: history، tradition، classic، evolve. یک نکته بگو." },
  { e: "🤝", cat: TIP_CIRCUS, t: "کار تیمی در آکروبات", d: "واژه‌ها: team، trust، support، together. یک نکته بگو." },
  { e: "🗣️", cat: TIP_CIRCUS, t: "از سیرک و نمایش بگو", d: "واژه‌ها: favorite، act، amazing، enjoy. سه جمله بگو." },

  // ── 🧊 قطب، یخ و حیات قطبی ──
  { e: "🧊", cat: TIP_POLAR, t: "واژه‌های پایهٔ قطب", d: "واژه‌ها: polar، ice، snow، Arctic. یک مورد را معرفی کن." },
  { e: "🐻‍❄️", cat: TIP_POLAR, t: "خرس قطبی و حیات وحش", d: "واژه‌ها: polar bear، seal، survive، cold. یک جانور را معرفی کن." },
  { e: "🐧", cat: TIP_POLAR, t: "پنگوئن و جنوبگان", d: "واژه‌ها: penguin، Antarctica، colony، swim. یک نکته بگو." },
  { e: "🏔️", cat: TIP_POLAR, t: "یخچال طبیعی و ورقهٔ یخ", d: "واژه‌ها: glacier، ice sheet، melt، flow. یک نکته بگو." },
  { e: "❄️", cat: TIP_POLAR, t: "آب‌وهوای قطبی", d: "واژه‌ها: freezing، wind، blizzard، cold. یک شرایط را بگو." },
  { e: "🌗", cat: TIP_POLAR, t: "شب و روز قطبی", d: "واژه‌ها: daylight، midnight sun، polar night، season. یک نکته بگو." },
  { e: "🧭", cat: TIP_POLAR, t: "اکتشاف قطب", d: "واژه‌ها: expedition، explorer، sled، journey. یک سفر را بگو." },
  { e: "🛷", cat: TIP_POLAR, t: "سورتمه و سگ‌های هاسکی", d: "واژه‌ها: sled، husky، team، snow. یک نکته بگو." },
  { e: "🧥", cat: TIP_POLAR, t: "لباس و بقا در سرما", d: "واژه‌ها: coat، layer، warm، protect. یک نکته بگو." },
  { e: "🏅", cat: TIP_POLAR, t: "کاوشگران معروف قطب", d: "واژه‌ها: South Pole، North Pole، reach، famous. یک نکته بگو." },
  { e: "🌊", cat: TIP_POLAR, t: "ذوب یخ و تغییر اقلیم", d: "واژه‌ها: melt، climate، ocean، level. یک نکته بگو." },
  { e: "🐋", cat: TIP_POLAR, t: "حیوانات مهاجر قطبی", d: "واژه‌ها: migrate، whale، bird، season. یک نکته بگو." },
  { e: "🐟", cat: TIP_POLAR, t: "ماهی و غذای قطبی", d: "واژه‌ها: fish، hunt، fresh، store. یک نکته بگو." },
  { e: "🔬", cat: TIP_POLAR, t: "ایستگاه تحقیقاتی قطبی", d: "واژه‌ها: station، scientist، research، data. یک نکته بگو." },
  { e: "🦐", cat: TIP_POLAR, t: "حیات زیر یخ دریا", d: "واژه‌ها: plankton، krill، whale، food chain. یک نکته بگو." },
  { e: "🏳️", cat: TIP_POLAR, t: "منظرهٔ یخی و رنگ‌ها", d: "واژه‌ها: white، blue، vast، silent. یک منظره را توصیف کن." },
  { e: "🤫", cat: TIP_POLAR, t: "صدا و سکوت قطب", d: "واژه‌ها: silent، wind، echo، calm. یک حس را بگو." },
  { e: "🛖", cat: TIP_POLAR, t: "بومیان قطب شمال", d: "واژه‌ها: Inuit، tradition، igloo، hunt. یک نکته بگو." },
  { e: "🛡️", cat: TIP_POLAR, t: "حفاظت از قطب", d: "واژه‌ها: protect، reserve، fragile، future. یک نکته بگو." },
  { e: "🗣️", cat: TIP_POLAR, t: "از سرما و قطب بگو", d: "واژه‌ها: cold، ice، wonder، brave. سه جمله بگو." },
];
