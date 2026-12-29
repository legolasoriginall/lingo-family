import type { StudyTip } from "./study-tips";

export const TIP_ARCHERY = "🏹 تیراندازی با کمان و نشانه‌روی";
export const TIP_CLIMB = "🧗 سنگ‌نوردی، کوهنوردی و صخره‌نوردی";
export const TIP_RACKET = "🎾 ورزش‌های راکتی: تنیس، بدمینتون و اسکواش";
export const TIP_BIRDWATCH = "🦜 پرنده‌نگری، پرندگان و حیات‌وحش";

export const ROUND34_TIP_CATS = [TIP_ARCHERY, TIP_CLIMB, TIP_RACKET, TIP_BIRDWATCH] as const;

/**
 * ۸۰ نکتهٔ تازه در چهار دستهٔ کاملاً جدید (هر دسته ۲۰ نکته):
 * تیراندازی با کمان، سنگ‌نوردی و کوهنوردی، ورزش‌های راکتی، و پرنده‌نگری.
 * هیچ دسته یا تیتری با ۱۴۱ دستهٔ قبلی هم‌پوشانی ندارد (بررسی‌شده با اسکریپت دسته‌بندی/تکرار).
 */
export const TIPS_ROUND34: StudyTip[] = [
  // ── 🏹 تیراندازی با کمان و نشانه‌روی ──
  { e: "🏹", cat: TIP_ARCHERY, t: "واژه‌های پایهٔ کمان‌داری", d: "با واژه‌ها آشنا شو: bow، arrow، target، aim. یک جلسهٔ تیراندازی را توصیف کن." },
  { e: "🎯", cat: TIP_ARCHERY, t: "انواع کمان", d: "واژه‌ها: recurve، compound، longbow، bowstring. سه نوع کمان را مقایسه کن." },
  { e: "🧰", cat: TIP_ARCHERY, t: "تجهیزات کمان", d: "واژه‌ها: quiver، arrowhead، nock، fletching. ابزارها را نام ببر." },
  { e: "🧍", cat: TIP_ARCHERY, t: "حالت ایستادن و تعادل", d: "واژه‌ها: stance، posture، balance، feet. حالت درست بدن را توضیح بده." },
  { e: "➰", cat: TIP_ARCHERY, t: "کشیدن و رها کردن زه", d: "واژه‌ها: draw، anchor، release، follow-through. حرکت زه را مرحله‌به‌مرحله بگو." },
  { e: "👁️", cat: TIP_ARCHERY, t: "نشانه‌گیری و دقت", d: "واژه‌ها: sight، aim، bullseye، precision. یک شلیک دقیق را توصیف کن." },
  { e: "📊", cat: TIP_ARCHERY, t: "مسابقه و امتیازشماری", d: "واژه‌ها: round، score، points، ranking. قواعد امتیاز را توضیح بده." },
  { e: "🏛️", cat: TIP_ARCHERY, t: "کمان‌داری سنتی و تاریخی", d: "واژه‌ها: archer، medieval، legend، ancient. از کمان‌داران قدیم بگو." },
  { e: "🥇", cat: TIP_ARCHERY, t: "تیراندازی در المپیک", d: "واژه‌ها: Olympic، team، medal، event. یک رقابت المپیکی را توصیف کن." },
  { e: "🚨", cat: TIP_ARCHERY, t: "ایمنی میدان تیر", d: "واژه‌ها: range، whistle، cease fire، safety. قوانین ایمنی را بگو." },
  { e: "🧴", cat: TIP_ARCHERY, t: "مراقبت از کمان", d: "واژه‌ها: string، wax، store، humidity. نگهداری کمان را توضیح بده." },
  { e: "🧘", cat: TIP_ARCHERY, t: "تمرکز و آرامش ذهنی", d: "واژه‌ها: focus، breath، calm، routine. تمرین ذهنی پیش از شلیک را بگو." },
  { e: "🦌", cat: TIP_ARCHERY, t: "کمان و شکار", d: "واژه‌ها: hunt، stalk، deer، ethical. شکار مسئولانه را توصیف کن." },
  { e: "🎓", cat: TIP_ARCHERY, t: "آموزش گام‌به‌گام مبتدی", d: "واژه‌ها: coach، beginner، lesson، practice. اولین درس را توضیح بده." },
  { e: "🌬️", cat: TIP_ARCHERY, t: "باد و شرایط جوی", d: "واژه‌ها: wind، drift، adjust، rain. اثر باد بر تیر را بگو." },
  { e: "💪", cat: TIP_ARCHERY, t: "آمادگی جسمانی کمان‌دار", d: "واژه‌ها: strength، shoulder، back، warm-up. تمرین‌های بدنی را نام ببر." },
  { e: "🏟️", cat: TIP_ARCHERY, t: "باشگاه و هم‌تیمی‌ها", d: "واژه‌ها: club، member، tournament، join. عضویت در باشگاه را توضیح بده." },
  { e: "🛒", cat: TIP_ARCHERY, t: "خرید کمان مناسب", d: "واژه‌ها: budget، draw weight، length، fit. انتخاب کمان را توضیح بده." },
  { e: "🩹", cat: TIP_ARCHERY, t: "آسیب و پیشگیری", d: "واژه‌ها: injury، tendon، overuse، rest. پیشگیری از آسیب را بگو." },
  { e: "❓", cat: TIP_ARCHERY, t: "پرسش‌وپاسخ دربارهٔ کمان‌داری", d: "واژه‌ها: favorite، improve، difficulty، journey. تجربه‌ات را در سه جمله بگو." },

  // ── 🧗 سنگ‌نوردی، کوهنوردی و صخره‌نوردی ──
  { e: "🧗", cat: TIP_CLIMB, t: "واژه‌های پایهٔ صعود", d: "با واژه‌ها آشنا شو: climb، rock، wall، route. یک مسیر را توصیف کن." },
  { e: "🪢", cat: TIP_CLIMB, t: "تجهیزات اصلی", d: "واژه‌ها: harness، rope، carabiner، helmet. تجهیزات را نام ببر." },
  { e: "👟", cat: TIP_CLIMB, t: "کفش و گچ دست", d: "واژه‌ها: shoes، chalk، grip، rubber. نقش گچ را توضیح بده." },
  { e: "🗺️", cat: TIP_CLIMB, t: "انواع سنگ‌نوردی", d: "واژه‌ها: bouldering، lead، top-rope، free solo. سبک‌ها را مقایسه کن." },
  { e: "🪢", cat: TIP_CLIMB, t: "گره زدن طناب و اتصال", d: "واژه‌ها: knot، figure-eight، tie-in، secure. یک گره را توضیح بده." },
  { e: "✊", cat: TIP_CLIMB, t: "دستگیره و جای پا", d: "واژه‌ها: hold، crimp، jug، foothold. یک حرکت را توصیف کن." },
  { e: "🛡️", cat: TIP_CLIMB, t: "حمایت و ایمنی با طناب", d: "واژه‌ها: belay، anchor، fall، catch. نقش حامی را بگو." },
  { e: "⛰️", cat: TIP_CLIMB, t: "کوهنوردی و ارتفاع", d: "واژه‌ها: altitude، summit، ridge، ascent. صعود به قله را توصیف کن." },
  { e: "🌩️", cat: TIP_CLIMB, t: "آب‌وهوای کوهستان", d: "واژه‌ها: storm، fog، cold، forecast. تصمیم در شرایط بد را بگو." },
  { e: "🏋️", cat: TIP_CLIMB, t: "آمادگی جسمانی صعود", d: "واژه‌ها: endurance، core، flexibility، strength. تمرین‌ها را نام ببر." },
  { e: "🧭", cat: TIP_CLIMB, t: "مسیر و ناوبری", d: "واژه‌ها: map، compass، trail، cairn. پیدا کردن مسیر را توضیح بده." },
  { e: "⛺", cat: TIP_CLIMB, t: "کمپ و شب‌مانی", d: "واژه‌ها: tent، camp، base، sleep. اردوگاه را توصیف کن." },
  { e: "💧", cat: TIP_CLIMB, t: "تغذیه و آب‌رسانی", d: "واژه‌ها: hydrate، snack، energy، ration. برنامهٔ خوراک را بگو." },
  { e: "🚑", cat: TIP_CLIMB, t: "خطر و امداد کوهستان", d: "واژه‌ها: rescue، injury، call، emergency. یک امداد را توصیف کن." },
  { e: "🏢", cat: TIP_CLIMB, t: "سالن سنگ‌نوردی", d: "واژه‌ها: gym، mat، session، wall. تمرین در سالن را بگو." },
  { e: "🏅", cat: TIP_CLIMB, t: "درجه‌بندی سختی مسیر", d: "واژه‌ها: grade، difficulty، V-scale، rating. یک مسیر را رتبه‌بندی کن." },
  { e: "🍃", cat: TIP_CLIMB, t: "احترام به طبیعت", d: "واژه‌ها: leave no trace، litter، respect، protect. رفتار مسئولانه را بگو." },
  { e: "🛒", cat: TIP_CLIMB, t: "خرید تجهیزات صعود", d: "واژه‌ها: price، weight، brand، review. انتخاب تجهیزات را توضیح بده." },
  { e: "🧠", cat: TIP_CLIMB, t: "روان‌شناسی صعود", d: "واژه‌ها: fear، trust، focus، breathe. غلبه بر ترس را توصیف کن." },
  { e: "🗣️", cat: TIP_CLIMB, t: "تعریف یک صعود به‌یادماندنی", d: "واژه‌ها: adventure، challenge، achievement، memory. خاطره‌ات را در چهار جمله بگو." },

  // ── 🎾 ورزش‌های راکتی: تنیس، بدمینتون و اسکواش ──
  { e: "🎾", cat: TIP_RACKET, t: "واژه‌های پایهٔ تنیس", d: "با واژه‌ها آشنا شو: tennis، racket، ball، court. یک بازی را توصیف کن." },
  { e: "🏓", cat: TIP_RACKET, t: "ضربه‌های اصلی", d: "واژه‌ها: serve، forehand، backhand، volley. سه ضربه را توضیح بده." },
  { e: "🔢", cat: TIP_RACKET, t: "امتیازشماری تنیس", d: "واژه‌ها: love، deuce، ace، game. قواعد امتیاز را بگو." },
  { e: "🌱", cat: TIP_RACKET, t: "زمین و سطح بازی", d: "واژه‌ها: grass، clay، hard court، net. سه نوع زمین را مقایسه کن." },
  { e: "🏸", cat: TIP_RACKET, t: "بدمینتون", d: "واژه‌ها: shuttlecock، smash، drop، rally. یک رالی را توصیف کن." },
  { e: "🧱", cat: TIP_RACKET, t: "اسکواش", d: "واژه‌ها: squash، wall، rally، shot. بازی اسکواش را توضیح بده." },
  { e: "🪡", cat: TIP_RACKET, t: "راکت و زه", d: "واژه‌ها: strings، grip، tension، frame. نگهداری راکت را بگو." },
  { e: "⚖️", cat: TIP_RACKET, t: "قوانین و داوری", d: "واژه‌ها: umpire، fault، let، out. یک تصمیم داور را توضیح بده." },
  { e: "🧑‍🏫", cat: TIP_RACKET, t: "تمرین و مربی", d: "واژه‌ها: coach، drill، footwork، practice. یک جلسهٔ تمرین را بگو." },
  { e: "💨", cat: TIP_RACKET, t: "آمادگی جسمانی راکتی", d: "واژه‌ها: agility، speed، stamina، reflex. تمرین‌ها را نام ببر." },
  { e: "🏆", cat: TIP_RACKET, t: "تورنمنت و مرحله‌ها", d: "واژه‌ها: tournament، seed، round، final. مسیر قهرمانی را توصیف کن." },
  { e: "👥", cat: TIP_RACKET, t: "بازی دو‌نفره", d: "واژه‌ها: doubles، partner، positioning، teamwork. همکاری را توضیح بده." },
  { e: "🩹", cat: TIP_RACKET, t: "آسیب‌های رایج راکتی", d: "واژه‌ها: sprain، stretch، rest، pain. پیشگیری را بگو." },
  { e: "🧠", cat: TIP_RACKET, t: "تاکتیک و نقشهٔ زمین", d: "واژه‌ها: tactic، angle، pace، approach. یک نقشهٔ بازی را توضیح بده." },
  { e: "🏓", cat: TIP_RACKET, t: "تنیس روی میز", d: "واژه‌ها: table tennis، paddle، spin، bounce. یک بازی سریع را توصیف کن." },
  { e: "📣", cat: TIP_RACKET, t: "تماشای مسابقه", d: "واژه‌ها: spectator، stadium، cheer، match point. حال‌وهوای ورزشگاه را بگو." },
  { e: "📈", cat: TIP_RACKET, t: "رتبه و لیگ", d: "واژه‌ها: ranking، league، points، qualify. صعود در جدول را توضیح بده." },
  { e: "🎓", cat: TIP_RACKET, t: "شروع از مبتدی", d: "واژه‌ها: beginner، grip، basics، lesson. اولین قدم‌ها را بگو." },
  { e: "🧘", cat: TIP_RACKET, t: "تمرکز و کنترل اعصاب", d: "واژه‌ها: focus، nerves، routine، confidence. پیش از سرویس را توصیف کن." },
  { e: "🗣️", cat: TIP_RACKET, t: "دربارهٔ ورزش راکتی محبوبت بگو", d: "واژه‌ها: favorite، improve، fun، partner. علاقه‌ات را در سه جمله بگو." },

  // ── 🦜 پرنده‌نگری، پرندگان و حیات‌وحش ──
  { e: "🦜", cat: TIP_BIRDWATCH, t: "واژه‌های پایهٔ پرنده‌نگری", d: "با واژه‌ها آشنا شو: bird، watch، binoculars، spot. یک روز پرنده‌نگری را توصیف کن." },
  { e: "🐦", cat: TIP_BIRDWATCH, t: "انواع پرنده", d: "واژه‌ها: sparrow، robin، eagle، owl. چهار پرنده را معرفی کن." },
  { e: "🔭", cat: TIP_BIRDWATCH, t: "دوربین و تجهیزات", d: "واژه‌ها: binoculars، scope، lens، field guide. ابزارها را نام ببر." },
  { e: "🏞️", cat: TIP_BIRDWATCH, t: "محل تماشای پرنده", d: "واژه‌ها: wetland، forest، garden، park. یک زیستگاه را توصیف کن." },
  { e: "🍂", cat: TIP_BIRDWATCH, t: "فصل و مهاجرت", d: "واژه‌ها: migration، season، flock، route. کوچ پرندگان را توضیح بده." },
  { e: "🎵", cat: TIP_BIRDWATCH, t: "صدا و آواز پرنده", d: "واژه‌ها: call، song، chirp، identify. شناخت از روی صدا را بگو." },
  { e: "🔎", cat: TIP_BIRDWATCH, t: "شناسایی پرنده", d: "واژه‌ها: plumage، beak، wing، size. روش شناسایی را توضیح بده." },
  { e: "🌾", cat: TIP_BIRDWATCH, t: "دانخوری و تغذیه", d: "واژه‌ها: feeder، seed، nectar، water. ساختن دانخوری را بگو." },
  { e: "🥚", cat: TIP_BIRDWATCH, t: "لانه و تخم", d: "واژه‌ها: nest، egg، hatch، chick. لانه‌سازی را توصیف کن." },
  { e: "🛡️", cat: TIP_BIRDWATCH, t: "حفاظت از پرندگان", d: "واژه‌ها: conserve، habitat، endangered، protect. از حفاظت بگو." },
  { e: "🦅", cat: TIP_BIRDWATCH, t: "پرندگان شکاری", d: "واژه‌ها: hawk، falcon، talon، prey. یک شکارچی را توصیف کن." },
  { e: "🦆", cat: TIP_BIRDWATCH, t: "پرندگان آبزی", d: "واژه‌ها: duck، heron، swan، shore. پرندگان ساحلی را معرفی کن." },
  { e: "📓", cat: TIP_BIRDWATCH, t: "ثبت مشاهده‌ها", d: "واژه‌ها: checklist، log، photo، count. دفتر مشاهده را توضیح بده." },
  { e: "👥", cat: TIP_BIRDWATCH, t: "گشت گروهی و راهنما", d: "واژه‌ها: club، trip، guide، group. یک گشت را توصیف کن." },
  { e: "🪶", cat: TIP_BIRDWATCH, t: "رفتار پرنده", d: "واژه‌ها: foraging، preening، courtship، territory. یک رفتار را بگو." },
  { e: "🌴", cat: TIP_BIRDWATCH, t: "پرندگان استوایی", d: "واژه‌ها: parrot، toucan، tropical، plumage. پرندهٔ گرمسیری را توصیف کن." },
  { e: "🌅", cat: TIP_BIRDWATCH, t: "زمان و آب‌وهوای مناسب", d: "واژه‌ها: dawn، dusk، weather، patience. بهترین زمان را بگو." },
  { e: "📜", cat: TIP_BIRDWATCH, t: "پرنده در فرهنگ و ادبیات", d: "واژه‌ها: symbol، myth، freedom، poetry. نماد پرنده را توضیح بده." },
  { e: "🌍", cat: TIP_BIRDWATCH, t: "اکوتوریسم و پرنده‌نگری", d: "واژه‌ها: ecotourism، tour، income، local. گردشگری پایدار را بگو." },
  { e: "🗣️", cat: TIP_BIRDWATCH, t: "تعریف یک مشاهدهٔ نادر", d: "واژه‌ها: rare، lucky، moment، thrill. لحظه‌ات را در چهار جمله بگو." },
];
