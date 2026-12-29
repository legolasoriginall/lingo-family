import type { StudyTip } from "./study-tips";

export const TIP_SKATE = "🛹 اسکیت، اسکیت‌برد و اسکوتر";
export const TIP_INDOORGAME = "🎳 بولینگ، بیلیارد و بازی‌های سالنی";
export const TIP_RUN = "🎽 دویدن، ماراتن و پیاده‌روی";
export const TIP_INSECT = "🦋 حشرات، پروانه‌ها و بندپایان";

export const ROUND35_TIP_CATS = [TIP_SKATE, TIP_INDOORGAME, TIP_RUN, TIP_INSECT] as const;

/**
 * ۸۰ نکتهٔ تازه در چهار دستهٔ کاملاً جدید (هر دسته ۲۰ نکته):
 * اسکیت و اسکوتر، بازی‌های سالنی، دویدن و پیاده‌روی، و حشرات و بندپایان.
 * هیچ دسته یا تیتری با ۱۴۵ دستهٔ قبلی هم‌پوشانی ندارد (بررسی‌شده با اسکریپت تکرار).
 */
export const TIPS_ROUND35: StudyTip[] = [
  // ── 🛹 اسکیت، اسکیت‌برد و اسکوتر ──
  { e: "🛹", cat: TIP_SKATE, t: "واژه‌های پایهٔ اسکیت‌برد", d: "واژه‌ها: skate، board، wheels، ride. یک جلسهٔ اسکیت را توصیف کن." },
  { e: "⛑️", cat: TIP_SKATE, t: "تجهیزات ایمنی اسکیت", d: "واژه‌ها: helmet، pads، knee، wrist. وسایل ایمنی را نام ببر." },
  { e: "🛼", cat: TIP_SKATE, t: "انواع اسکیت و اسکوتر", d: "واژه‌ها: skateboard، rollerblade، scooter، longboard. سه نوع را مقایسه کن." },
  { e: "⚖️", cat: TIP_SKATE, t: "تعادل و حرکت پایه", d: "واژه‌ها: push، balance، turn، brake. حرکت اول را مرحله‌به‌مرحله بگو." },
  { e: "🌀", cat: TIP_SKATE, t: "ترفندهای اسکیت", d: "واژه‌ها: ollie، kickflip، grind، ramp. یک ترفند را توضیح بده." },
  { e: "🏞️", cat: TIP_SKATE, t: "اسکیت‌پارک", d: "واژه‌ها: park، ramp، rail، bowl. یک اسکیت‌پارک را توصیف کن." },
  { e: "🔧", cat: TIP_SKATE, t: "مراقبت از اسکیت", d: "واژه‌ها: bearing، truck، deck، clean. نگهداری را توضیح بده." },
  { e: "👟", cat: TIP_SKATE, t: "کفش و لباس مناسب", d: "واژه‌ها: shoes، grip، fit، comfort. انتخاب کفش را بگو." },
  { e: "💪", cat: TIP_SKATE, t: "افتادن و بلند شدن", d: "واژه‌ها: fall، stand، courage، practice. غلبه بر ترس را توصیف کن." },
  { e: "🏋️", cat: TIP_SKATE, t: "اسکیت به‌عنوان ورزش", d: "واژه‌ها: sport، fitness، stamina، routine. فایده‌های ورزشی را بگو." },
  { e: "🔌", cat: TIP_SKATE, t: "اسکوتر برقی", d: "واژه‌ها: electric، battery، charge، speed. یک اسکوتر برقی را توصیف کن." },
  { e: "📜", cat: TIP_SKATE, t: "قوانین و مسیر مجاز", d: "واژه‌ها: path، lane، rule، safety. قوانین شهری را بگو." },
  { e: "🚦", cat: TIP_SKATE, t: "اسکیت در شهر", d: "واژه‌ها: street، sidewalk، traffic، care. خطرهای مسیر شهری را توصیف کن." },
  { e: "👥", cat: TIP_SKATE, t: "گروه اسکیت و دوستان", d: "واژه‌ها: crew، friend، session، share. یک دورهمی اسکیت را بگو." },
  { e: "🛠️", cat: TIP_SKATE, t: "تعمیر و تنظیم اسکیت", d: "واژه‌ها: tighten، replace، tool، maintain. یک تعمیر ساده را توضیح بده." },
  { e: "☀️", cat: TIP_SKATE, t: "زمین و آب‌وهوای مناسب", d: "واژه‌ها: dry، smooth، wet، avoid. شرایط مناسب را بگو." },
  { e: "🎓", cat: TIP_SKATE, t: "اولین روز اسکیت", d: "واژه‌ها: beginner، lesson، coach، slow. اولین درس را توضیح بده." },
  { e: "🏆", cat: TIP_SKATE, t: "مسابقهٔ اسکیت", d: "واژه‌ها: contest، judge، trick، score. یک رقابت را توصیف کن." },
  { e: "🩹", cat: TIP_SKATE, t: "پیشگیری از آسیب اسکیت", d: "واژه‌ها: injury، sprain، rest، recover. پیشگیری از آسیب را بگو." },
  { e: "🗣️", cat: TIP_SKATE, t: "از علاقه‌ات به اسکیت بگو", d: "واژه‌ها: hobby، improve، exciting، fun. تجربه‌ات را در سه جمله بگو." },

  // ── 🎳 بولینگ، بیلیارد و بازی‌های سالنی ──
  { e: "🎳", cat: TIP_INDOORGAME, t: "واژه‌های پایهٔ بولینگ", d: "واژه‌ها: bowling، ball، pin، lane. یک بازی بولینگ را توصیف کن." },
  { e: "🎯", cat: TIP_INDOORGAME, t: "ضربه و امتیاز بولینگ", d: "واژه‌ها: strike، spare، score، frame. قواعد امتیاز را بگو." },
  { e: "👟", cat: TIP_INDOORGAME, t: "کفش و توپ بولینگ", d: "واژه‌ها: shoes، weight، grip، size. انتخاب توپ را توضیح بده." },
  { e: "🎱", cat: TIP_INDOORGAME, t: "بیلیارد و میز", d: "واژه‌ها: billiards، cue، table، pocket. یک بازی بیلیارد را بگو." },
  { e: "⚪", cat: TIP_INDOORGAME, t: "اسنوکر و توپ سفید", d: "واژه‌ها: snooker، cue ball، break، pot. یک بازی اسنوکر را توصیف کن." },
  { e: "🎯", cat: TIP_INDOORGAME, t: "دارت و هدف‌گیری", d: "واژه‌ها: dart، board، bullseye، throw. پرتاب درست را توضیح بده." },
  { e: "🧰", cat: TIP_INDOORGAME, t: "تجهیزات بازی سالنی", d: "واژه‌ها: chalk، rack، bridge، tip. ابزارها را نام ببر." },
  { e: "⚖️", cat: TIP_INDOORGAME, t: "قوانین و نوبت بازی", d: "واژه‌ها: rule، foul، turn، fair. یک قانون را توضیح بده." },
  { e: "🧠", cat: TIP_INDOORGAME, t: "استراتژی و تمرکز بازی", d: "واژه‌ها: aim، angle، tactic، focus. یک نقشهٔ بازی را بگو." },
  { e: "🏢", cat: TIP_INDOORGAME, t: "سالن و باشگاه بازی", d: "واژه‌ها: alley، club، lane، book. رزرو سالن را توضیح بده." },
  { e: "👫", cat: TIP_INDOORGAME, t: "بازی با دوستان", d: "واژه‌ها: friend، team، fun، match. یک دورهمی بازی را توصیف کن." },
  { e: "🏆", cat: TIP_INDOORGAME, t: "لیگ و مسابقهٔ سالنی", d: "واژه‌ها: league، tournament، opponent، win. یک مسابقه را بگو." },
  { e: "🔢", cat: TIP_INDOORGAME, t: "امتیازشماری بازی", d: "واژه‌ها: points، total، round، lead. جدول امتیاز را توضیح بده." },
  { e: "🔁", cat: TIP_INDOORGAME, t: "تمرین و یکنواختی", d: "واژه‌ها: practice، routine، consistency، improve. تمرین مؤثر را بگو." },
  { e: "🏀", cat: TIP_INDOORGAME, t: "بازی‌های تیمی سرپوشیده", d: "واژه‌ها: team، indoor، court، game. یک بازی تیمی را توصیف کن." },
  { e: "🎁", cat: TIP_INDOORGAME, t: "جایزه و رقابت دوستانه", d: "واژه‌ها: prize، friendly، bet، celebrate. یک شرط‌بندی دوستانه را بگو." },
  { e: "🍿", cat: TIP_INDOORGAME, t: "خوراکی و نوشیدنی سالن", d: "واژه‌ها: snack، drink، order، break. سفارش خوراکی را توضیح بده." },
  { e: "🧥", cat: TIP_INDOORGAME, t: "لباس و آداب سالن", d: "واژه‌ها: dress، etiquette، quiet، respect. آداب بازی را بگو." },
  { e: "🩹", cat: TIP_INDOORGAME, t: "آسیب و پیشگیری سالنی", d: "واژه‌ها: wrist، back، stretch، rest. پیشگیری را توضیح بده." },
  { e: "😌", cat: TIP_INDOORGAME, t: "چرا بازی سالنی آرامش‌بخش است", d: "واژه‌ها: relax، social، enjoy، hobby. حس بازی را توصیف کن." },

  // ── 🎽 دویدن، ماراتن و پیاده‌روی ──
  { e: "🎽", cat: TIP_RUN, t: "واژه‌های پایهٔ دویدن", d: "واژه‌ها: run، jog، pace، track. یک تمرین دویدن را توصیف کن." },
  { e: "👟", cat: TIP_RUN, t: "کفش دویدن", d: "واژه‌ها: cushion، grip، fit، wear. انتخاب کفش را توضیح بده." },
  { e: "🔥", cat: TIP_RUN, t: "گرم و سرد کردن", d: "واژه‌ها: warm-up، cool-down، stretch، muscle. مراحل را بگو." },
  { e: "📏", cat: TIP_RUN, t: "مسافت و سرعت", d: "واژه‌ها: distance، speed، lap، split. یک تمرین سرعتی را توصیف کن." },
  { e: "🏃", cat: TIP_RUN, t: "انواع دویدن", d: "واژه‌ها: sprint، marathon، trail، treadmill. سه نوع را مقایسه کن." },
  { e: "🚶", cat: TIP_RUN, t: "پیاده‌روی روزانه", d: "واژه‌ها: walk، step، path، stroll. یک پیاده‌روی را توصیف کن." },
  { e: "🌬️", cat: TIP_RUN, t: "تنفس و تکنیک دویدن", d: "واژه‌ها: breathe، rhythm، posture، form. تکنیک درست را بگو." },
  { e: "🍌", cat: TIP_RUN, t: "تغذیه و آب دویدن", d: "واژه‌ها: hydrate، energy، fruit، fuel. برنامهٔ خوراک را توضیح بده." },
  { e: "👕", cat: TIP_RUN, t: "لباس ورزشی دویدن", d: "واژه‌ها: shirt، shorts، socks، weather. پوشاک مناسب را بگو." },
  { e: "🎫", cat: TIP_RUN, t: "ثبت‌نام در مسابقه", d: "واژه‌ها: race، register، bib، start line. ثبت‌نام را توضیح بده." },
  { e: "🩹", cat: TIP_RUN, t: "مصدومیت‌های رایج دویدن", d: "واژه‌ها: knee، blister، shin، rest. پیشگیری را بگو." },
  { e: "🎯", cat: TIP_RUN, t: "هدف‌گذاری در دویدن", d: "واژه‌ها: goal، personal best، milestone، train. یک هدف را بنویس." },
  { e: "⌚", cat: TIP_RUN, t: "ساعت هوشمند و سنجش", d: "واژه‌ها: watch، heart rate، steps، app. داده‌ها را توضیح بده." },
  { e: "🌅", cat: TIP_RUN, t: "مسیر و طبیعت", d: "واژه‌ها: park، river، hill، sunrise. یک مسیر زیبا را توصیف کن." },
  { e: "📅", cat: TIP_RUN, t: "جدول هفتگی دویدن", d: "واژه‌ها: schedule، week، rest day، build. یک برنامه را بگو." },
  { e: "💪", cat: TIP_RUN, t: "انگیزه و استمرار", d: "واژه‌ها: motivate، habit، discipline، streak. راز استمرار را بگو." },
  { e: "👥", cat: TIP_RUN, t: "گروه دویدن", d: "واژه‌ها: club، partner، group، community. یک گروه را توصیف کن." },
  { e: "🌦️", cat: TIP_RUN, t: "آب‌وهوا و فصل", d: "واژه‌ها: heat، cold، rain، adjust. دویدن در گرما را بگو." },
  { e: "😴", cat: TIP_RUN, t: "خواب و بازیابی", d: "واژه‌ها: sleep، recovery، relax، stretch. نقش خواب را توضیح بده." },
  { e: "🗣️", cat: TIP_RUN, t: "از تجربهٔ دویدنت بگو", d: "واژه‌ها: energy، health، proud، enjoy. تجربه‌ات را در سه جمله بگو." },

  // ── 🦋 حشرات، پروانه‌ها و بندپایان ──
  { e: "🦋", cat: TIP_INSECT, t: "واژه‌های پایهٔ حشرات", d: "واژه‌ها: insect، bug، antenna، wings. یک حشره را توصیف کن." },
  { e: "🐜", cat: TIP_INSECT, t: "انواع حشره", d: "واژه‌ها: ant، butterfly، beetle، moth. چهار حشره را معرفی کن." },
  { e: "🔬", cat: TIP_INSECT, t: "بدن حشره", d: "واژه‌ها: head، thorax، leg، abdomen. ساختار بدن را توضیح بده." },
  { e: "🦋", cat: TIP_INSECT, t: "پروانه و شاپرک", d: "واژه‌ها: caterpillar، cocoon، nectar، wing. چرخهٔ پروانه را بگو." },
  { e: "🐜", cat: TIP_INSECT, t: "زندگی مورچه", d: "واژه‌ها: colony، queen، worker، nest. یک کلونی را توصیف کن." },
  { e: "🕷️", cat: TIP_INSECT, t: "عنکبوت و تار", d: "واژه‌ها: spider، web، silk، arachnid. تار‌بافی را توضیح بده." },
  { e: "🐞", cat: TIP_INSECT, t: "حشرات مفید باغ", d: "واژه‌ها: pollinator، ladybug، pest control، garden. فایده‌ها را بگو." },
  { e: "🦟", cat: TIP_INSECT, t: "حشرات موذی", d: "واژه‌ها: mosquito، fly، tick، bite. یک آفت را توصیف کن." },
  { e: "🔄", cat: TIP_INSECT, t: "دگردیسی حشرات", d: "واژه‌ها: metamorphosis، larva، pupa، adult. مراحل تغییر را بگو." },
  { e: "🎵", cat: TIP_INSECT, t: "صدای حشرات", d: "واژه‌ها: cricket، buzz، chirp، signal. صدای شب تابستان را توصیف کن." },
  { e: "🌍", cat: TIP_INSECT, t: "حشره و زنجیرهٔ غذایی", d: "واژه‌ها: food chain، decomposer، balance، nature. نقش حشره را بگو." },
  { e: "🫥", cat: TIP_INSECT, t: "استتار و دفاع حشرات", d: "واژه‌ها: camouflage، sting، mimicry، hide. یک روش دفاعی را توضیح بده." },
  { e: "🌾", cat: TIP_INSECT, t: "حشره در کشاورزی", d: "واژه‌ها: pest، crop، pesticide، protect. مدیریت آفت را بگو." },
  { e: "🦀", cat: TIP_INSECT, t: "خرچنگ و سخت‌پوستان", d: "واژه‌ها: crab، shrimp، shell، claw. یک سخت‌پوست را توصیف کن." },
  { e: "🐛", cat: TIP_INSECT, t: "هزارپا و کرم‌ها", d: "واژه‌ها: centipede، millipede، segment، crawl. یک بندپای خاکی را بگو." },
  { e: "🔍", cat: TIP_INSECT, t: "مشاهده و ثبت حشره", d: "واژه‌ها: collect، observe، magnify، record. دفتر مشاهده را توضیح بده." },
  { e: "📖", cat: TIP_INSECT, t: "حشره در افسانه و فرهنگ", d: "واژه‌ها: fable، symbol، patience، story. یک افسانه را بگو." },
  { e: "🩺", cat: TIP_INSECT, t: "نیش و درمان", d: "واژه‌ها: bite، swell، itch، care. کمک اولیه را توضیح بده." },
  { e: "🏞️", cat: TIP_INSECT, t: "حشره و سلامت محیط", d: "واژه‌ها: ecosystem، diversity، habitat، protect. از محیط بگو." },
  { e: "🗣️", cat: TIP_INSECT, t: "از دنیای حشرات بگو", d: "واژه‌ها: curious، discover، respect، nature. کنجکاوی‌ات را در سه جمله بگو." },
];
