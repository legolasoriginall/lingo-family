import type { StudyTip } from "./study-tips";

export const TIP_THEATER = "🎭 تئاتر، موسیقی زنده و هنرهای اجرایی";
export const TIP_MARTIAL = "🥋 هنرهای رزمی و دفاع شخصی";
export const TIP_INTERIOR = "🪑 طراحی داخلی، دکور و چیدمان خانه";
export const TIP_TABLETOP = "🎲 بازی‌های رومیزی، پازل و سرگرمی خانوادگی";

export const ROUND29_TIP_CATS = [TIP_THEATER, TIP_MARTIAL, TIP_INTERIOR, TIP_TABLETOP] as const;

/**
 * ۸۰ نکتهٔ تازه در چهار دستهٔ کاملاً جدید (هر دسته ۲۰ نکته) برای یادگیرندهٔ «صفر تا صد»:
 * هنرهای اجرایی، هنرهای رزمی، طراحی داخلی، و بازی‌های رومیزی و سرگرمی خانوادگی.
 * هیچ دسته یا تیتری با ۱۲۱ دستهٔ قبلی هم‌پوشانی ندارد (بررسی‌شده با اسکریپت دسته‌بندی).
 */
export const TIPS_ROUND29: StudyTip[] = [
  // ── 🎭 تئاتر، موسیقی زنده و هنرهای اجرایی ──
  { e: "🎭", cat: TIP_THEATER, t: "واژه‌های پایهٔ تئاتر", d: "با واژه‌ها آشنا شو: theater، stage، play، actor. صحنهٔ نمایش را توصیف کن." },
  { e: "🎟️", cat: TIP_THEATER, t: "خرید بلیت نمایش", d: "واژه‌ها: ticket، seat، row، showtime. یک بلیت را رزرو کن." },
  { e: "🎬", cat: TIP_THEATER, t: "انواع نمایش", d: "واژه‌ها را بدان: comedy، drama، musical، opera. یک نمایش را دسته‌بندی کن." },
  { e: "🎤", cat: TIP_THEATER, t: "کنسرت و اجرای زنده", d: "واژه‌ها: concert، band، live، encore. یک کنسرت را توصیف کن." },
  { e: "🎻", cat: TIP_THEATER, t: "سازها و نوازندگان", d: "با سازها آشنا شو: guitar، piano، violin، drummer. ساز محبوبت را بگو." },
  { e: "🩰", cat: TIP_THEATER, t: "رقص و باله", d: "واژه‌ها: dance، ballet، stage، perform. یک اجرای رقص را توصیف کن." },
  { e: "🎭", cat: TIP_THEATER, t: "نقش و شخصیت نمایشی", d: "واژه‌ها: role، character، hero، villain. نقش یک شخصیت را توضیح بده." },
  { e: "📜", cat: TIP_THEATER, t: "فیلم‌نامه و دیالوگ", d: "با واژه‌ها آشنا شو: script، line، scene، act. یک صحنه را خلاصه کن." },
  { e: "👏", cat: TIP_THEATER, t: "تحسین و نقد نمایش", d: "واژه‌ها: applause، review، critic، rating. دربارهٔ یک نمایش نظر بده." },
  { e: "🎬", cat: TIP_THEATER, t: "کارگردان و عوامل اجرا", d: "واژه‌ها: director، producer، crew، cast. عوامل یک نمایش را نام ببر." },
  { e: "🎼", cat: TIP_THEATER, t: "سبک‌های موسیقی", d: "با سبک‌ها آشنا شو: pop، rock، jazz، classical. سبک دلخواهت را توصیف کن." },
  { e: "🎧", cat: TIP_THEATER, t: "آلبوم و ترانه", d: "واژه‌ها: album، track، lyrics، single. یک آلبوم را معرفی کن." },
  { e: "🎫", cat: TIP_THEATER, t: "پشت صحنه و تمرین", d: "واژه‌ها: rehearsal، backstage، costume، props. یک تمرین را توصیف کن." },
  { e: "🌟", cat: TIP_THEATER, t: "ستاره و شهرت هنری", d: "واژه‌ها: star، famous، talent، fan. یک هنرمند مشهور را توصیف کن." },
  { e: "🎪", cat: TIP_THEATER, t: "نمایش خیابانی و سیرک", d: "واژه‌ها: circus، clown، acrobat، trick. یک اجرای خیابانی را بگو." },
  { e: "🎭", cat: TIP_THEATER, t: "انتقال حس با لحن بازیگر", d: "با بیان آشنا شو: tone، emotion، expression، gesture. یک حس را اجرا کن." },
  { e: "🎬", cat: TIP_THEATER, t: "ژانرهای نمایشی", d: "واژه‌ها: tragedy، thriller، farce، sketch. ژانرها را از هم تفکیک کن." },
  { e: "🎤", cat: TIP_THEATER, t: "کمدی استندآپ", d: "واژه‌ها: joke، punchline، audience، laughter. یک جوک را تعریف کن." },
  { e: "🎶", cat: TIP_THEATER, t: "هم‌خوانی و گروه کُر", d: "با واژه‌ها آشنا شو: choir، harmony، chorus، sing along. یک گروه را توصیف کن." },
  { e: "🎭", cat: TIP_THEATER, t: "گیشه و فروش بلیت", d: "واژه‌ها: box office، sold out، tour، encore. از فروش بلیت بگو." },

  // ── 🥋 هنرهای رزمی و دفاع شخصی ──
  { e: "🥋", cat: TIP_MARTIAL, t: "واژه‌های پایهٔ رزمی", d: "با واژه‌ها آشنا شو: martial arts، belt، dojo، train. باشگاه را توصیف کن." },
  { e: "🥊", cat: TIP_MARTIAL, t: "بوکس و ضربهٔ مشت", d: "واژه‌ها: punch، jab، hook، guard. یک حرکت را توضیح بده." },
  { e: "🦵", cat: TIP_MARTIAL, t: "لگد و ضربهٔ پا", d: "واژه‌ها: kick، knee، roundhouse، stance. یک تکنیک را بگو." },
  { e: "🤼", cat: TIP_MARTIAL, t: "کشتی و گرفتن", d: "واژه‌ها: wrestle، grip، throw، pin. یک فن را توصیف کن." },
  { e: "🥋", cat: TIP_MARTIAL, t: "کمربند و رتبه", d: "با رتبه‌ها آشنا شو: white belt، brown belt، black belt، rank. رتبه‌ات را بگو." },
  { e: "🥋", cat: TIP_MARTIAL, t: "کاتا و فرم", d: "واژه‌ها: kata، form، sequence، stance. یک فرم را توصیف کن." },
  { e: "🎯", cat: TIP_MARTIAL, t: "تمرکز و انضباط رزمی", d: "واژه‌ها: focus، discipline، breathing، calm. تمرکز در تمرین را بگو." },
  { e: "🛡️", cat: TIP_MARTIAL, t: "دفاع شخصی", d: "با واژه‌ها آشنا شو: self-defense، block، escape، awareness. یک تکنیک دفاعی را بگو." },
  { e: "🥋", cat: TIP_MARTIAL, t: "گرم‌کردن و کشش", d: "واژه‌ها: warm-up، stretch، flexibility، injury. گرم‌کردن را توصیف کن." },
  { e: "🤕", cat: TIP_MARTIAL, t: "ایمنی و آسیب رزمی", d: "واژه‌ها: injury، sprain، protective gear، recover. از یک آسیب بگو." },
  { e: "🥋", cat: TIP_MARTIAL, t: "ووشو و کونگ‌فو", d: "واژه‌ها: kung fu، wushu، master، skill. یک سبک را معرفی کن." },
  { e: "🥋", cat: TIP_MARTIAL, t: "کاراته و تکواندو", d: "واژه‌ها: karate، taekwondo، judo، aikido. سبک‌ها را از هم جدا کن." },
  { e: "⚔️", cat: TIP_MARTIAL, t: "شمشیربازی و سلاح تمرینی", d: "واژه‌ها: sword، kendo، spar، blade. یک تمرین شمشیربازی را بگو." },
  { e: "🧘", cat: TIP_MARTIAL, t: "احترام و آیین رزمی", d: "واژه‌ها: respect، bow، discipline، honor. با واژه‌های آیین رزمی آشنا شو." },
  { e: "🥋", cat: TIP_MARTIAL, t: "مسابقه و داوری رزمی", d: "واژه‌ها: match، referee، score، disqualify. یک مسابقه را توصیف کن." },
  { e: "💪", cat: TIP_MARTIAL, t: "آمادگی جسمانی رزمی", d: "واژه‌ها: strength، stamina، agility، power. آمادگی‌ات را توصیف کن." },
  { e: "🥋", cat: TIP_MARTIAL, t: "تبادل ضربه و دفاع", d: "واژه‌ها: strike، counter، parry، dodge. یک تبادل ضربه را بگو." },
  { e: "📖", cat: TIP_MARTIAL, t: "اصطلاح‌های رزمی", d: "واژه‌ها: sensei، master، dojo، student of the art. یک اصطلاح را توضیح بده." },
  { e: "🥋", cat: TIP_MARTIAL, t: "تمرین انفرادی و دونفره", d: "واژه‌ها: sparring، partner، drill، shadow practice. یک تمرین را توصیف کن." },
  { e: "🏅", cat: TIP_MARTIAL, t: "ارتقای رتبه و آزمون کمربند", d: "واژه‌ها: promotion، test، grading، dan. از ارتقای رتبه بگو." },

  // ── 🪑 طراحی داخلی، دکور و چیدمان خانه ──
  { e: "🪑", cat: TIP_INTERIOR, t: "واژه‌های پایهٔ دکور", d: "با واژه‌ها آشنا شو: decor، furniture، style، layout. خانه‌ات را توصیف کن." },
  { e: "🛋️", cat: TIP_INTERIOR, t: "مبلمان و چیدمان", d: "واژه‌ها: sofa، armchair، rug، arrange. چیدمان اتاق نشیمن را بگو." },
  { e: "🎨", cat: TIP_INTERIOR, t: "رنگ و پالت رنگی", d: "واژه‌ها: palette، shade، accent، neutral. پالت رنگی خانه‌ات را بگو." },
  { e: "💡", cat: TIP_INTERIOR, t: "نورپردازی خانه", d: "واژه‌ها: lighting، lamp، chandelier، dim. نور اتاق را توصیف کن." },
  { e: "🖼️", cat: TIP_INTERIOR, t: "دیوار و تزئینات", d: "واژه‌ها: wall art، frame، shelf، hang. تزئین دیوار را توصیف کن." },
  { e: "🪴", cat: TIP_INTERIOR, t: "گیاه آپارتمانی", d: "واژه‌ها: houseplant، pot، watering، greenery. یک گیاه را معرفی کن." },
  { e: "🏠", cat: TIP_INTERIOR, t: "سبک‌های دکوراسیون", d: "واژه‌ها: modern، rustic، minimalist، vintage. سبک دلخواهت را بگو." },
  { e: "📐", cat: TIP_INTERIOR, t: "فضا و متراژ", d: "واژه‌ها: space، layout، open plan، corner. فضا را توصیف کن." },
  { e: "🛏️", cat: TIP_INTERIOR, t: "اتاق‌خواب و راحتی", d: "واژه‌ها: headboard، bedding، cozy، mattress. اتاق‌خواب را توصیف کن." },
  { e: "🍽️", cat: TIP_INTERIOR, t: "میز غذاخوری و آشپزخانه", d: "واژه‌ها: dining table، cabinet، countertop، island. آشپزخانه را توصیف کن." },
  { e: "🪞", cat: TIP_INTERIOR, t: "آینه و تناسب ابعاد", d: "واژه‌ها: mirror، size، proportion، placement. از آینه و جای آن بگو." },
  { e: "🧺", cat: TIP_INTERIOR, t: "سازمان‌دهی و انبار خانه", d: "واژه‌ها: storage، organize، cabinet، clutter. نظم خانه را توصیف کن." },
  { e: "🪟", cat: TIP_INTERIOR, t: "پنجره و پرده", d: "واژه‌ها: curtain، blinds، natural light، view. پنجره و پرده را بگو." },
  { e: "🖌️", cat: TIP_INTERIOR, t: "بازسازی و تغییر دکور", d: "واژه‌ها: renovate، repaint، remodel، update. یک تغییر را توصیف کن." },
  { e: "🧵", cat: TIP_INTERIOR, t: "بافت و جنس پارچه", d: "واژه‌ها: fabric، texture، linen، velvet. جنس و بافت را توصیف کن." },
  { e: "🛒", cat: TIP_INTERIOR, t: "خرید وسایل خانه", d: "واژه‌ها: shop for، budget، discount، delivery. یک خرید را برنامه‌ریزی کن." },
  { e: "🪑", cat: TIP_INTERIOR, t: "کاربردی و زیبایی", d: "واژه‌ها: functional، aesthetic، practical، stylish. یک انتخاب را توجیه کن." },
  { e: "🧹", cat: TIP_INTERIOR, t: "نظافت و نگهداری خانه", d: "واژه‌ها: clean، maintain، dust، polish. نگهداری را توصیف کن." },
  { e: "🖼️", cat: TIP_INTERIOR, t: "کتابخانه و قفسه", d: "واژه‌ها: bookshelf، display، organize، collection. قفسه‌ات را توصیف کن." },
  { e: "✨", cat: TIP_INTERIOR, t: "جزئیات و اکسسوری", d: "واژه‌ها: accessory، cushion، vase، detail. یک جزئیات را توصیف کن." },

  // ── 🎲 بازی‌های رومیزی، پازل و سرگرمی خانوادگی ──
  { e: "🎲", cat: TIP_TABLETOP, t: "واژه‌های پایهٔ بازی رومیزی", d: "با واژه‌ها آشنا شو: board game، player، rule، turn. یک بازی را توضیح بده." },
  { e: "♟️", cat: TIP_TABLETOP, t: "شطرنج", d: "واژه‌ها: chess، checkmate، piece، strategy. یک حرکت را توصیف کن." },
  { e: "🎲", cat: TIP_TABLETOP, t: "تاس و کارت", d: "واژه‌ها: dice، deck، shuffle، deal. یک دست بازی را توصیف کن." },
  { e: "🃏", cat: TIP_TABLETOP, t: "ورق‌بازی", d: "واژه‌ها: card game، suit، trick، hand. یک بازی ورق را توضیح بده." },
  { e: "🧩", cat: TIP_TABLETOP, t: "پازل و معما", d: "واژه‌ها: puzzle، clue، solve، riddle. یک معما را حل کن." },
  { e: "🎯", cat: TIP_TABLETOP, t: "بازی مهارتی خانوادگی", d: "واژه‌ها: darts، ring toss، aim، score. یک بازی مهارتی را بگو." },
  { e: "📖", cat: TIP_TABLETOP, t: "قانون‌های بازی", d: "واژه‌ها: rules، instructions، fair، penalty. قانون یک بازی را توضیح بده." },
  { e: "🏆", cat: TIP_TABLETOP, t: "برد و باخت بازی", d: "واژه‌ها: win، lose، tie، rematch. نتیجهٔ یک بازی را بگو." },
  { e: "🤝", cat: TIP_TABLETOP, t: "بازی گروهی", d: "واژه‌ها: team، teammate، cooperate، opponent. یک بازی گروهی را توصیف کن." },
  { e: "🧠", cat: TIP_TABLETOP, t: "بازی فکری و حافظه", d: "واژه‌ها: memory game، logic، brain، focus. یک بازی فکری را بگو." },
  { e: "⏱️", cat: TIP_TABLETOP, t: "بازی زمان‌دار", d: "واژه‌ها: timer، countdown، speed، rush. یک بازی زمان‌دار را توصیف کن." },
  { e: "🎨", cat: TIP_TABLETOP, t: "بازی خلاقیت و نقاشی", d: "واژه‌ها: draw، guess، charades، create. یک بازی خلاق را توصیف کن." },
  { e: "🗣️", cat: TIP_TABLETOP, t: "بازی کلمات", d: "واژه‌ها: word game، clue، define، describe. یک بازی کلمه‌ای را بگو." },
  { e: "🎲", cat: TIP_TABLETOP, t: "نقش‌آفرینی رومیزی", d: "واژه‌ها: role، character، quest، adventure. یک بازی نقش‌آفرینی را توصیف کن." },
  { e: "🏠", cat: TIP_TABLETOP, t: "شب بازی خانوادگی", d: "واژه‌ها: family night، snacks، gather، fun. شب بازی را برنامه‌ریزی کن." },
  { e: "🧒", cat: TIP_TABLETOP, t: "بازی کودکان", d: "واژه‌ها: hide and seek، tag، hopscotch، playground. یک بازی کودکانه را بگو." },
  { e: "🎁", cat: TIP_TABLETOP, t: "امتیاز و جایزه", d: "واژه‌ها: points، prize، bonus، leaderboard. سیستم امتیاز را توضیح بده." },
  { e: "📱", cat: TIP_TABLETOP, t: "بازی موبایلی و آنلاین", d: "واژه‌ها: app، level، multiplayer، download. یک بازی موبایلی را توصیف کن." },
  { e: "🧩", cat: TIP_TABLETOP, t: "پازل منطقی و حل مسئله", d: "واژه‌ها: Rubik، sudoku، pattern، solve. یک پازل را توصیف کن." },
  { e: "🎓", cat: TIP_TABLETOP, t: "بازی آموزشی واژگان", d: "واژه‌ها: quiz، flashcard، learn، practice. یک بازی آموزشی را بگو." },
];
