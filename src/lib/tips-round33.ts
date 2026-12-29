import type { StudyTip } from "./study-tips";

export const TIP_BEEKEEP = "🐝 زنبورداری، عسل و گرده‌افشانی";
export const TIP_CARNIVAL = "🎢 شهربازی، تفریحات و پارک سرگرمی";
export const TIP_HORSE = "🐎 اسب، سوارکاری و اصطبل";
export const TIP_FISHING = "🎣 ماهیگیری، شیلات و آبزی‌پروری";

export const ROUND33_TIP_CATS = [TIP_BEEKEEP, TIP_CARNIVAL, TIP_HORSE, TIP_FISHING] as const;

/**
 * ۸۰ نکتهٔ تازه در چهار دستهٔ کاملاً جدید (هر دسته ۲۰ نکته) برای یادگیرندهٔ «صفر تا صد»:
 * زنبورداری، شهربازی و تفریحات، اسب و سوارکاری، و ماهیگیری و شیلات.
 * هیچ دسته یا تیتری با ۱۳۷ دستهٔ قبلی هم‌پوشانی ندارد (بررسی‌شده با اسکریپت دسته‌بندی).
 */
export const TIPS_ROUND33: StudyTip[] = [
  // ── 🐝 زنبورداری، عسل و گرده‌افشانی ──
  { e: "🐝", cat: TIP_BEEKEEP, t: "واژه‌های پایهٔ زنبور", d: "با واژه‌ها آشنا شو: bee، hive، honey، buzz. یک کندو را توصیف کن." },
  { e: "🏠", cat: TIP_BEEKEEP, t: "کندو و کلونی", d: "واژه‌ها: hive، colony، frame، box. ساختار یک کندو را توضیح بده." },
  { e: "👑", cat: TIP_BEEKEEP, t: "ملکه، نر و کارگر", d: "واژه‌ها: queen، drone، worker، larva. نقش‌های زنبورها را بگو." },
  { e: "🍯", cat: TIP_BEEKEEP, t: "عسل و شهد", d: "واژه‌ها: honey، nectar، harvest، jar. فرایند تولید عسل را توصیف کن." },
  { e: "🕯️", cat: TIP_BEEKEEP, t: "موم و شان عسل", d: "واژه‌ها: wax، comb، cell، build. موم زنبور را معرفی کن." },
  { e: "🌸", cat: TIP_BEEKEEP, t: "گرده‌افشانی و باغ", d: "واژه‌ها: pollinate، flower، pollen، garden. نقش گرده‌افشانی را توضیح بده." },
  { e: "🥼", cat: TIP_BEEKEEP, t: "لباس و تجهیزات زنبوردار", d: "واژه‌ها: suit، veil، gloves، protect. ایمنی زنبوردار را توضیح بده." },
  { e: "💨", cat: TIP_BEEKEEP, t: "دود کردن کندو", d: "واژه‌ها: smoke، calm، smoker، safe. کاربرد دود را بگو." },
  { e: "🐝", cat: TIP_BEEKEEP, t: "نیش زنبور و واکنش", d: "واژه‌ها: sting، allergy، swell، care. کمک‌های اولیه را توضیح بده." },
  { e: "🦠", cat: TIP_BEEKEEP, t: "بیماری و کنهٔ کندو", d: "واژه‌ها: disease، mite، pest، treat. یک مشکل کندو را توصیف کن." },
  { e: "🚚", cat: TIP_BEEKEEP, t: "کوچ دادن کندو", d: "واژه‌ها: migrate، move، season، field. کوچ کندو را توضیح بده." },
  { e: "🧴", cat: TIP_BEEKEEP, t: "برداشت و بسته‌بندی عسل", d: "واژه‌ها: extract، spin، filter، bottle. برداشت عسل را توصیف کن." },
  { e: "🐝", cat: TIP_BEEKEEP, t: "زنبورهای وحشی و ازدحام", d: "واژه‌ها: wild، swarm، tree، catch. یک ازدحام را توصیف کن." },
  { e: "🌍", cat: TIP_BEEKEEP, t: "زنبور و سلامت محیط", d: "واژه‌ها: ecosystem، biodiversity، pesticide، protect. نقش زنبور در محیط را بگو." },
  { e: "🌼", cat: TIP_BEEKEEP, t: "انواع عسل و طعم", d: "واژه‌ها: floral، wildflower، acacia، taste. دو نوع عسل را مقایسه کن." },
  { e: "🏷️", cat: TIP_BEEKEEP, t: "بازار و فروش عسل", d: "واژه‌ها: label، organic، price، sell. فروش عسل را توضیح بده." },
  { e: "⚠️", cat: TIP_BEEKEEP, t: "کاهش جمعیت زنبورها", d: "واژه‌ها: decline، warning، climate، action. یک هشدار را بنویس." },
  { e: "🔎", cat: TIP_BEEKEEP, t: "بازرسی کندو", d: "واژه‌ها: inspect، check، record، health. یک بازرسی را توصیف کن." },
  { e: "🧰", cat: TIP_BEEKEEP, t: "ابزار زنبورداری", d: "واژه‌ها: tool، brush، knife، hive. ابزارها را معرفی کن." },
  { e: "🌳", cat: TIP_BEEKEEP, t: "زنبور و باغ‌های میوه", d: "واژه‌ها: orchard، crop، yield، pollinate. نقش زنبور در محصول را بگو." },

  // ── 🎢 شهربازی، تفریحات و پارک سرگرمی ──
  { e: "🎢", cat: TIP_CARNIVAL, t: "واژه‌های پایهٔ شهربازی", d: "با واژه‌ها آشنا شو: park، ride، ticket، fun. یک روز تفریح را توصیف کن." },
  { e: "🎢", cat: TIP_CARNIVAL, t: "ترن هوایی", d: "واژه‌ها: roller coaster، loop، thrill، scream. تجربهٔ ترن را توصیف کن." },
  { e: "🎡", cat: TIP_CARNIVAL, t: "چرخ و فلک", d: "واژه‌ها: Ferris wheel، cabin، view، slow. منظره از بالا را توصیف کن." },
  { e: "🚂", cat: TIP_CARNIVAL, t: "قطار تفریحی", d: "واژه‌ها: train، track، tunnel، round. یک سواری آرام را بگو." },
  { e: "👻", cat: TIP_CARNIVAL, t: "خانهٔ ترسناک", d: "واژه‌ها: haunted house، scary، jump، dark. یک لحظهٔ ترسناک را توصیف کن." },
  { e: "💦", cat: TIP_CARNIVAL, t: "سواری آبی", d: "واژه‌ها: water ride، splash، soak، wave. یک سواری آبی را بگو." },
  { e: "🐴", cat: TIP_CARNIVAL, t: "بازی‌های کودکان", d: "واژه‌ها: carousel، pony، gentle، kids. یک بازی کودکانه را توصیف کن." },
  { e: "🎯", cat: TIP_CARNIVAL, t: "بازی مهارتی و جایزه", d: "واژه‌ها: dart، ring toss، aim، prize. یک بازی مهارتی را توضیح بده." },
  { e: "🍿", cat: TIP_CARNIVAL, t: "خوراکی شهربازی", d: "واژه‌ها: popcorn، cotton candy، hot dog، snack. خوراکی‌ها را معرفی کن." },
  { e: "🧍", cat: TIP_CARNIVAL, t: "صف و بلیت فوری", d: "واژه‌ها: queue، wait، line، fast pass. دربارهٔ صف حرف بزن." },
  { e: "📏", cat: TIP_CARNIVAL, t: "ارتفاع و سرعت سواری", d: "واژه‌ها: height، tall، drop، speed. یک سواری سریع را توصیف کن." },
  { e: "🦺", cat: TIP_CARNIVAL, t: "ایمنی در سواری", d: "واژه‌ها: safety، belt، rule، height limit. نکات ایمنی را بگو." },
  { e: "🎟️", cat: TIP_CARNIVAL, t: "بلیت و دستبند ورود", d: "واژه‌ها: ticket، wristband، entry، season. خرید بلیت را توضیح بده." },
  { e: "🗺️", cat: TIP_CARNIVAL, t: "نقشه و برنامهٔ پارک", d: "واژه‌ها: map، zone، show، timetable. یک برنامه را بگو." },
  { e: "🎭", cat: TIP_CARNIVAL, t: "نمایش و رژه", d: "واژه‌ها: show، parade، costume، stage. یک نمایش را توصیف کن." },
  { e: "📸", cat: TIP_CARNIVAL, t: "عکس یادگاری", d: "واژه‌ها: photo، souvenir، stand، memory. یک خاطره را تعریف کن." },
  { e: "😵", cat: TIP_CARNIVAL, t: "سرگیجه و حالت تهوع", d: "واژه‌ها: dizzy، spin، motion، queasy. حالت خود را توصیف کن." },
  { e: "🎆", cat: TIP_CARNIVAL, t: "شب و آتش‌بازی", d: "واژه‌ها: fireworks، night، light، show. شب پارک را توصیف کن." },
  { e: "🧑‍✈️", cat: TIP_CARNIVAL, t: "ازدحام و کمک کارکنان", d: "واژه‌ها: crowd، staff، lost، help. یک مشکل را حل کن." },
  { e: "😄", cat: TIP_CARNIVAL, t: "تعریف یک روز عالی", d: "واژه‌ها: exciting، fun، memorable، recommend. یک روز را توصیه کن." },

  // ── 🐎 اسب، سوارکاری و اصطبل ──
  { e: "🐎", cat: TIP_HORSE, t: "واژه‌های پایهٔ اسب", d: "با واژه‌ها آشنا شو: horse، ride، saddle، gallop. یک اسب را توصیف کن." },
  { e: "🐴", cat: TIP_HORSE, t: "انواع اسب", d: "واژه‌ها: pony، mare، stallion، foal. چند نوع اسب را معرفی کن." },
  { e: "🏠", cat: TIP_HORSE, t: "اصطبل و باکس", d: "واژه‌ها: stable، stall، hay، groom. یک اصطبل را توصیف کن." },
  { e: "🪢", cat: TIP_HORSE, t: "تجهیزات اسب", d: "واژه‌ها: saddle، bridle، reins، stirrup. تجهیزات را نام ببر." },
  { e: "🏇", cat: TIP_HORSE, t: "گام‌های سواری", d: "واژه‌ها: ride، trot، canter، gallop. گام‌های اسب را توضیح بده." },
  { e: "🪥", cat: TIP_HORSE, t: "مراقبت روزانه", d: "واژه‌ها: brush، feed، water، hoof. برنامهٔ مراقبت را بگو." },
  { e: "🩺", cat: TIP_HORSE, t: "سلامت و دامپزشک اسب", d: "واژه‌ها: vet، injury، lame، treat. یک مشکل را توصیف کن." },
  { e: "💞", cat: TIP_HORSE, t: "اسب‌درمانی", d: "واژه‌ها: therapy، calm، trust، help. اثر اسب‌درمانی را بگو." },
  { e: "🏁", cat: TIP_HORSE, t: "مسابقهٔ اسب‌دوانی", d: "واژه‌ها: race، jockey، track، win. یک مسابقه را توصیف کن." },
  { e: "🐎", cat: TIP_HORSE, t: "پرورش و دام‌پروری", d: "واژه‌ها: breed، farm، pasture، raise. پرورش اسب را توضیح بده." },
  { e: "🧲", cat: TIP_HORSE, t: "نعل و نعل‌بند", d: "واژه‌ها: horseshoe، farrier، nail، hoof. نعل‌بندی را توصیف کن." },
  { e: "🗣️", cat: TIP_HORSE, t: "آموزش اسب", d: "واژه‌ها: train، command، voice، patience. روش آموزش را بگو." },
  { e: "🌾", cat: TIP_HORSE, t: "غذای اسب", d: "واژه‌ها: hay، oats، grain، water. جیرهٔ اسب را توضیح بده." },
  { e: "⛑️", cat: TIP_HORSE, t: "ایمنی سوارکار", d: "واژه‌ها: helmet، boots، fall، safe. نکات ایمنی را بگو." },
  { e: "🏆", cat: TIP_HORSE, t: "نمایش و درساژ", d: "واژه‌ها: show، dressage، jump، style. یک نمایش را توصیف کن." },
  { e: "🌵", cat: TIP_HORSE, t: "اسب وحشی و گله", d: "واژه‌ها: wild، herd، mustang، roam. یک گله را توصیف کن." },
  { e: "💰", cat: TIP_HORSE, t: "خرید و فروش اسب", d: "واژه‌ها: buy، sell، value، market. یک معامله را توضیح بده." },
  { e: "🚜", cat: TIP_HORSE, t: "اسب در کار و کشاورزی", d: "واژه‌ها: plough، pull، cart، field. کار اسب را بگو." },
  { e: "🤝", cat: TIP_HORSE, t: "پیوند با اسب", d: "واژه‌ها: companion، loyal، bond، trust. رابطه با اسب را توصیف کن." },
  { e: "🧑🌾", cat: TIP_HORSE, t: "شغل‌های مرتبط با اسب", d: "واژه‌ها: trainer، breeder، vet، groom. یک شغل را معرفی کن." },

  // ── 🎣 ماهیگیری، شیلات و آبزی‌پروری ──
  { e: "🎣", cat: TIP_FISHING, t: "واژه‌های پایهٔ ماهیگیری", d: "با واژه‌ها آشنا شو: fish، rod، bait، catch. یک روز ماهیگیری را توصیف کن." },
  { e: "🪝", cat: TIP_FISHING, t: "تجهیزات ماهیگیری", d: "واژه‌ها: rod، reel، line، hook. تجهیزات را نام ببر." },
  { e: "🐛", cat: TIP_FISHING, t: "طعمه و لور", d: "واژه‌ها: bait، worm، lure، fly. انتخاب طعمه را توضیح بده." },
  { e: "🏞️", cat: TIP_FISHING, t: "محل ماهیگیری", d: "واژه‌ها: lake، river، sea، shore. یک محل را توصیف کن." },
  { e: "🐟", cat: TIP_FISHING, t: "انواع ماهی", d: "واژه‌ها: trout، salmon، carp، bass. چند ماهی را معرفی کن." },
  { e: "🎣", cat: TIP_FISHING, t: "روش صید", d: "واژه‌ها: cast، hook، reel in، wait. مراحل صید را بگو." },
  { e: "🚤", cat: TIP_FISHING, t: "قایق ماهیگیری", d: "واژه‌ها: boat، net، engine، deck. یک قایق را توصیف کن." },
  { e: "🚢", cat: TIP_FISHING, t: "صید صنعتی و سهمیه", d: "واژه‌ها: trawler، net، catch، quota. صید صنعتی را توضیح بده." },
  { e: "🐠", cat: TIP_FISHING, t: "پرورش و آبزی‌پروری", d: "واژه‌ها: farm، pond، feed، harvest. یک مزرعهٔ آبزی را توصیف کن." },
  { e: "🌦️", cat: TIP_FISHING, t: "آب‌وهوا و شرایط", d: "واژه‌ها: weather، wind، tide، season. شرایط مناسب را بگو." },
  { e: "🦺", cat: TIP_FISHING, t: "ایمنی کنار آب", d: "واژه‌ها: life jacket، slip، sun، safe. نکات ایمنی را بگو." },
  { e: "🧊", cat: TIP_FISHING, t: "نگهداری صید", d: "واژه‌ها: ice، cool، clean، store. نگهداری ماهی را توصیف کن." },
  { e: "🍽️", cat: TIP_FISHING, t: "پخت ماهی", d: "واژه‌ها: grill، fry، bake، serve. یک دستور ساده بگو." },
  { e: "📜", cat: TIP_FISHING, t: "مجوز و قانون صید", d: "واژه‌ها: license، permit، rule، limit. قوانین را توضیح بده." },
  { e: "🌊", cat: TIP_FISHING, t: "حفاظت از ذخایر آبزی", d: "واژه‌ها: overfishing، protect، breed، restore. از حفاظت بگو." },
  { e: "🐢", cat: TIP_FISHING, t: "رهاسازی و صید جانبی", d: "واژه‌ها: hook، turtle، release، bycatch. رهاسازی را توصیف کن." },
  { e: "🦐", cat: TIP_FISHING, t: "خرچنگ و صدف", d: "واژه‌ها: crab، shrimp، shell، catch. صید آبزیان را توضیح بده." },
  { e: "🪢", cat: TIP_FISHING, t: "گره‌زنی و اتصال", d: "واژه‌ها: knot، tie، line، secure. یک گره را توصیف کن." },
  { e: "📖", cat: TIP_FISHING, t: "داستان ماهیگیری", d: "واژه‌ها: big، story، lure، fun. یک داستان کوتاه بگو." },
  { e: "🌍", cat: TIP_FISHING, t: "محیط زیست آبی", d: "واژه‌ها: pollution، clean، ecosystem، keep. از پاکی آب بگو." },
];
