import type { StudyTip } from "./study-tips";

export const TIP_BUILD = "🏗️ ساختمان، ساخت‌وساز و شهر";
export const TIP_SAFETY = "🚑 ایمنی، کمک‌های اولیه و اضطراری";
export const TIP_FAITH = "🕊️ دین، معنویت و مناسک";
export const TIP_SPACE = "🌌 فضا، نجوم و کاوش";

export const ROUND21_TIP_CATS = [TIP_BUILD, TIP_SAFETY, TIP_FAITH, TIP_SPACE] as const;

/**
 * ۸۰ نکتهٔ تازه در چهار دستهٔ کاملاً جدید (هر دسته ۲۰ نکته) برای یادگیرندهٔ «صفر تا صد»:
 * ساختمان و شهر، ایمنی و کمک‌های اولیه، دین و معنویت، و فضا و نجوم.
 * هیچ دسته یا تیتری با ۸۹ دستهٔ قبلی هم‌پوشانی ندارد (بررسی‌شده با اسکریپت تطبیق).
 */
export const TIPS_ROUND21: StudyTip[] = [
  // ── 🏗️ ساختمان، ساخت‌وساز و شهر ──
  { e: "🏗️", cat: TIP_BUILD, t: "واژه‌های پایهٔ ساختمان", d: "با واژه‌های پایه آشنا شو: building، floor، wall، roof، foundation. ستون گفتارِ ساختمانی همین‌ها هستند." },
  { e: "🏢", cat: TIP_BUILD, t: "بخش‌های ساختمان", d: "نام بخش‌ها را یاد بگیر: ceiling، basement، entrance، corridor. برای توصیفِ فضا لازمشان داری." },
  { e: "🧱", cat: TIP_BUILD, t: "مصالح ساختمانی", d: "با مصالح آشنا شو: cement، brick، steel، wood. جنسِ هر بخش را در جمله بگو." },
  { e: "🔧", cat: TIP_BUILD, t: "ابزار کارگاه", d: "نام ابزارها را بدان: crane، scaffold، shovel، helmet. برای هر ابزار کاربردش را جمله‌وار بگو." },
  { e: "👷", cat: TIP_BUILD, t: "نقش‌ها در کارگاه", d: "نقش‌ها را بشناس: architect، engineer، foreman، worker. وظیفهٔ هرکدام را یک جمله بگو." },
  { e: "📐", cat: TIP_BUILD, t: "مراحل ساخت", d: "ترتیب را یاد بگیر: design، foundation، frame، finish. مراحل را با «first/then/finally» بگو." },
  { e: "⛑️", cat: TIP_BUILD, t: "ایمنی در کارگاه", d: "واژه‌های ایمنی را بدان: hard hat، harness، warning sign. یک توصیهٔ ایمنی به انگلیسی بنویس." },
  { e: "🗺️", cat: TIP_BUILD, t: "خیابان و محله در شهر", d: "با واژه‌های شهری آشنا شو: street، avenue، square، district. مسیر را با همین واژه‌ها توصیف کن." },
  { e: "🔩", cat: TIP_BUILD, t: "تأسیسات و تعمیر", d: "واژه‌های تأسیسات را یاد بگیر: plumbing، wiring، leak، repair. یک مشکلِ رایج را جمله‌وار بگو." },
  { e: "🏠", cat: TIP_BUILD, t: "اجاره و خرید ملک", d: "با واژه‌های ملک آشنا شو: rent، landlord، lease، tenant. دربارهٔ اجاره‌نامه جمله بساز." },
  { e: "📄", cat: TIP_BUILD, t: "قرارداد ساخت‌وساز", d: "واژه‌های قرارداد را بشناس: contractor، bid، deadline، permit. شرایط پروژه را روشن بگو." },
  { e: "🔄", cat: TIP_BUILD, t: "بازسازی و نوسازی", d: "با فعل‌ها آشنا شو: renovate، remodel، demolish، rebuild. یک بازسازیِ ساده را انگلیسی توضیح بده." },
  { e: "🌱", cat: TIP_BUILD, t: "ساخت‌وسازِ پایدار", d: "واژه‌های ساخت سبز را یاد بگیر: green building، insulation، energy-efficient. دربارهٔ صرفه‌جویی انرژی جمله بساز." },
  { e: "🏛️", cat: TIP_BUILD, t: "معماری و سبک", d: "با سبک‌ها آشنا شو: modern، classic، structure، design. یک بنای دلخواه را توصیف کن." },
  { e: "📏", cat: TIP_BUILD, t: "توضیح نقشه به انگلیسی", d: "واژه‌های نقشه را بدان: plan، layout، dimension، scale. یک فضا را با همین‌ها توصیف کن." },
  { e: "🪟", cat: TIP_BUILD, t: "مشکلات ساختمان", d: "واژه‌های عیب را بشناس: crack، damp، noise، damage. مشکل و راه‌حل را جمله‌وار بگو." },
  { e: "🏘️", cat: TIP_BUILD, t: "محله و همسایگی", d: "با واژه‌های محله آشنا شو: neighbourhood، amenities، commute. دربارهٔ محلهٔ خودت چند جمله بگو." },
  { e: "🌉", cat: TIP_BUILD, t: "زیرساخت شهری", d: "واژه‌های زیرساخت را یاد بگیر: road، bridge، tunnel، utility. نقشِ زیرساخت را در یک جمله بگو." },
  { e: "📊", cat: TIP_BUILD, t: "گزارش پیشرفت کار", d: "واژه‌های پروژه را بشناس: progress، on schedule، delay، milestone. یک گزارشِ کوتاه بنویس." },
  { e: "✍️", cat: TIP_BUILD, t: "توصیف یک بنای محبوب", d: "یک ساختمانِ محبوبت را توصیف کن: کجاست، چه شکلی است، چرا دوستش داری. توصیف، واژگان را تثبیت می‌کند." },

  // ── 🚑 ایمنی، کمک‌های اولیه و اضطراری ──
  { e: "🚨", cat: TIP_SAFETY, t: "واژه‌های پایهٔ ایمنی", d: "با واژه‌های پایه آشنا شو: safety، danger، warning، risk. ستون گفتارِ ایمنی همین‌ها هستند." },
  { e: "📞", cat: TIP_SAFETY, t: "تماس اضطراری در انگلیسی", d: "در وضعیت اضطراری روشن بگو: «Call an ambulance!»، «Call the police!». لحنِ فوری را تمرین کن." },
  { e: "🩹", cat: TIP_SAFETY, t: "کمک‌های اولیه: بریدگی", d: "برای بریدگی بگو: cut، bandage، bleed، pressure. مراحل را به‌ترتیب انگلیسی توضیح بده." },
  { e: "🔥", cat: TIP_SAFETY, t: "سوختگی و درمان", d: "با واژه‌های سوختگی آشنا شو: burn، cool water، blister. توصیهٔ ایمنی را جمله‌وار بگو." },
  { e: "🦴", cat: TIP_SAFETY, t: "شکستگی و آسیب", d: "واژه‌های آسیب را یاد بگیر: fracture، sprain، splint، swelling. یک توصیفِ آسیب بساز." },
  { e: "❤️", cat: TIP_SAFETY, t: "احیای قلبی (CPR)", d: "واژه‌های احیا را بدان: chest compressions، rescue breaths، revive. مراحل را به انگلیسی بگو." },
  { e: "🫁", cat: TIP_SAFETY, t: "علائم حیاتی", d: "با واژه‌ها آشنا شو: pulse، breathing، consciousness. وضعیت مصدوم را جمله‌وار گزارش کن." },
  { e: "🤧", cat: TIP_SAFETY, t: "آلرژی و شوک", d: "واژه‌های آلرژی را بشناس: allergic reaction، EpiPen، swelling. یک هشدارِ آلرژی بنویس." },
  { e: "☠️", cat: TIP_SAFETY, t: "مسمومیت", d: "با واژه‌های مسمومیت آشنا شو: poison، swallow، antidote. توصیهٔ فوری را به انگلیسی بگو." },
  { e: "🏊", cat: TIP_SAFETY, t: "غرق‌شدگی و نجات", d: "واژه‌های نجات را یاد بگیر: drown، lifeguard، rescue، float. یک هشدارِ ایمنی بساز." },
  { e: "🧯", cat: TIP_SAFETY, t: "آتش و آتش‌نشانی", d: "با واژه‌های آتش آشنا شو: fire، extinguisher، evacuate، alarm. مسیرِ خروج را جمله‌وار بگو." },
  { e: "🌍", cat: TIP_SAFETY, t: "زلزله و آمادگی", d: "واژه‌های زلزله را بدان: earthquake، shelter، drop-cover-hold. توصیهٔ ایمنی را به انگلیسی بگو." },
  { e: "🚗", cat: TIP_SAFETY, t: "تصادف رانندگی", d: "واژه‌های تصادف را بشناس: crash، injury، witness، report. گزارشِ کوتاهِ حادثه بنویس." },
  { e: "🧰", cat: TIP_SAFETY, t: "جعبهٔ کمک‌های اولیه", d: "محتویات را یاد بگیر: first-aid kit، gauze، plaster، antiseptic. یک فهرست انگلیسی بنویس." },
  { e: "🤝", cat: TIP_SAFETY, t: "کمک به فرد مصدوم", d: "با آرامش بپرس: «Are you okay?»، «Can you hear me?». جمله‌های دلگرم‌کننده را تمرین کن." },
  { e: "🧭", cat: TIP_SAFETY, t: "گم‌شدن و کمک خواستن", d: "واژه‌های کمک را بدان: lost، help، directions، emergency. درخواستِ کمکِ مؤدب بساز." },
  { e: "🔑", cat: TIP_SAFETY, t: "رمز عبور و ورود دومرحله‌ای", d: "با واژه‌های امنیت دیجیتال آشنا شو: password، two-factor، secure. یک توصیهٔ امنیتی به انگلیسی بگو." },
  { e: "🔒", cat: TIP_SAFETY, t: "امنیت در خانه", d: "واژه‌های ایمنی خانه را یاد بگیر: smoke alarm، lock، escape route. دربارهٔ پیشگیری جمله بساز." },
  { e: "⛈️", cat: TIP_SAFETY, t: "هشدار آب‌وهوا", d: "با واژه‌های هشدار آشنا شو: storm warning، take shelter، stay indoors. توصیهٔ ایمنی بساز." },
  { e: "✍️", cat: TIP_SAFETY, t: "نوشتن گزارش حادثه", d: "یک گزارشِ کوتاه بنویس: چه شد، کجا، چه کسی، چه اقدامی. نگارشِ رسمی و روشن." },

  // ── 🕊️ دین، معنویت و مناسک ──
  { e: "🕊️", cat: TIP_FAITH, t: "واژه‌های پایهٔ دین و باور", d: "با واژه‌های پایه آشنا شو: religion، faith، prayer، belief. ستون گفتارِ باور همین‌ها هستند." },
  { e: "🙏", cat: TIP_FAITH, t: "عبادت و نیایش", d: "واژه‌های عبادت را یاد بگیر: worship، pray، temple، mosque، church. دربارهٔ نیایش جمله بساز." },
  { e: "🔀", cat: TIP_FAITH, t: "فرق spiritual و religious", d: "«religious» وابسته به دینِ سازمان‌یافته و «spiritual» معنویتِ شخصی است. این دو را دقیق به کار ببر." },
  { e: "🎎", cat: TIP_FAITH, t: "مناسک و آیین", d: "با واژه‌های آیین آشنا شو: ritual، ceremony، tradition، custom. یک مناسک را انگلیسی توصیف کن." },
  { e: "🌙", cat: TIP_FAITH, t: "ماه رمضان به انگلیسی", d: "با واژه‌های رمضان توضیح بده: Ramadan، fasting، iftar، charity. سه جملهٔ روشن دربارهٔ رمضان بنویس." },
  { e: "🎉", cat: TIP_FAITH, t: "اعیاد مذهبی", d: "واژه‌های عید را بدان: festival، celebrate، holy day. یک عید را در دو جمله معرفی کن." },
  { e: "🤍", cat: TIP_FAITH, t: "اخلاق و مهربانی", d: "با واژه‌های اخلاق آشنا شو: virtue، kindness، honesty، compassion. دربارهٔ یک ارزش جمله بساز." },
  { e: "🧘", cat: TIP_FAITH, t: "مراقبه و آرامش معنوی", d: "واژه‌های مراقبه را یاد بگیر: meditate، reflect، gratitude، peace. تجربهٔ خودت را جمله‌وار بگو." },
  { e: "🧭", cat: TIP_FAITH, t: "معنا و هدف زندگی", d: "با واژه‌های معنا آشنا شو: purpose، meaning، values. دربارهٔ ارزش‌هایت انگلیسی بنویس." },
  { e: "💫", cat: TIP_FAITH, t: "دعا و امید", d: "واژه‌های امید را بدان: bless، hope، peace، guide. یک جملهٔ دعاییِ گرم بساز." },
  { e: "🖤", cat: TIP_FAITH, t: "سوگواری و تسلیت", d: "با واژه‌های تسلیت آشنا شو: condolence، mourn، sympathy، grieve. یک پیامِ تسلیتِ مؤدبانه بنویس." },
  { e: "🏡", cat: TIP_FAITH, t: "مناسک خانوادگی", d: "واژه‌های آیین خانوادگی را یاد بگیر: family tradition، ritual، gathering. یک سنتِ خانوادگی را بگو." },
  { e: "🗣️", cat: TIP_FAITH, t: "گفت‌وگو دربارهٔ باور", d: "محترمانه بگو: «I believe…»، «In my view…». با جملهٔ «I respect your view» مخالفتِ مؤدب بساز." },
  { e: "💭", cat: TIP_FAITH, t: "واژه‌های فلسفی روزمره", d: "با واژه‌ها آشنا شو: soul، spirit، moral، conscience. دربارهٔ یک مفهوم، جملهٔ ساده بساز." },
  { e: "🛕", cat: TIP_FAITH, t: "زیارت و سفر معنوی", d: "واژه‌های زیارت را بدان: pilgrimage، sacred، journey. یک سفرِ معنوی را کوتاه توصیف کن." },
  { e: "🎁", cat: TIP_FAITH, t: "نیکوکاری و انفاق", d: "با واژه‌های بخشش آشنا شو: charity، donate، kindness، give back. دربارهٔ کمک به دیگران جمله بساز." },
  { e: "🙌", cat: TIP_FAITH, t: "دین در گفتار مؤدبانه", d: "عبارت‌های رایج را بشناس: «God bless you»، «Thank God»، «Fingers crossed». کاربردشان را بگو." },
  { e: "🌐", cat: TIP_FAITH, t: "احترام به باور دیگران", d: "واژه‌های احترام را یاد بگیر: respect، tolerance، diversity. دربارهٔ هم‌زیستیِ مسالمت‌آمیز بنویس." },
  { e: "🌾", cat: TIP_FAITH, t: "مراسم شکرگزاری", d: "با واژه‌های سپاس آشنا شو: thankfulness، give thanks، harvest. یک مراسم شکر را توصیف کن." },
  { e: "📓", cat: TIP_FAITH, t: "نوشتن بازتابِ معنوی شخصی", d: "هر روز یک بازتابِ کوتاه بنویس: چه چیزی را قدر دانستی و چرا. تداوم، هم زبان و هم آرامش می‌سازد." },

  // ── 🌌 فضا، نجوم و کاوش ──
  { e: "🌌", cat: TIP_SPACE, t: "واژه‌های پایهٔ فضا", d: "با واژه‌های پایه آشنا شو: space، star، planet، galaxy، orbit. ستون گفتارِ فضایی همین‌ها هستند." },
  { e: "🪐", cat: TIP_SPACE, t: "سیاره‌ها و منظومهٔ شمسی", d: "نام سیاره‌ها را یاد بگیر: Mercury، Venus، Earth، Mars، Jupiter. ترتیبشان را از خورشید بگو." },
  { e: "🌕", cat: TIP_SPACE, t: "ماه، خورشید و زمین", d: "با واژه‌ها آشنا شو: moon، sun، eclipse، gravity. پدیدهٔ خسوف/کسوف را ساده توضیح بده." },
  { e: "✨", cat: TIP_SPACE, t: "ستاره‌ها و صورت‌فلکی", d: "واژه‌های ستاره را بدان: constellation، bright، night sky. یک صورت‌فلکی را توصیف کن." },
  { e: "🚀", cat: TIP_SPACE, t: "کاوش فضایی", d: "با واژه‌ها آشنا شو: astronaut، rocket، launch، mission. یک مأموریت فضایی را کوتاه بگو." },
  { e: "🔭", cat: TIP_SPACE, t: "تلسکوپ و رصد", d: "واژه‌های رصد را یاد بگیر: telescope، observe، discover. یک مشاهدهٔ نجومی را جمله‌وار بگو." },
  { e: "🕳️", cat: TIP_SPACE, t: "سیاه‌چاله و کهکشان", d: "با واژه‌ها آشنا شو: black hole، galaxy، universe. یک مفهوم پیچیده را ساده توضیح بده." },
  { e: "🌑", cat: TIP_SPACE, t: "سفر به ماه", d: "واژه‌های فرود را بدان: landing، footprint، module، mission. یک رویداد تاریخی را کوتاه بگو." },
  { e: "🛰️", cat: TIP_SPACE, t: "ایستگاه فضایی", d: "با واژه‌ها آشنا شو: space station، orbit، weightless. زندگیِ فضانورد را توصیف کن." },
  { e: "☄️", cat: TIP_SPACE, t: "شهاب و دنباله‌دار", d: "واژه‌های شهاب را یاد بگیر: meteor، comet، asteroid، shooting star. فرقشان را ساده بگو." },
  { e: "🔀", cat: TIP_SPACE, t: "فرق astronomy و astrology", d: "«astronomy» دانشِ علمیِ فضا و «astrology» طالع‌بینی است. این دو را قاطی نکن." },
  { e: "📡", cat: TIP_SPACE, t: "ماهواره و فناوری فضایی", d: "با واژه‌ها آشنا شو: satellite، GPS، signal. کاربردِ ماهواره در زندگی روزمره را بگو." },
  { e: "💡", cat: TIP_SPACE, t: "نور و سرعت", d: "واژه‌های فاصله را بدان: light-year، speed of light، distance. دربارهٔ فاصلهٔ ستاره‌ها جمله بساز." },
  { e: "🧲", cat: TIP_SPACE, t: "گرانش و مدار", d: "با واژه‌ها آشنا شو: gravity، orbit، revolve، rotate. تفاوتِ چرخش و گردش را توضیح بده." },
  { e: "🎬", cat: TIP_SPACE, t: "فضا در اخبار و فیلم", d: "واژه‌های رسانه را یاد بگیر: coverage، footage، fictional. دربارهٔ یک فیلمِ فضایی جمله بساز." },
  { e: "👨‍🚀", cat: TIP_SPACE, t: "محیط بدون جاذبه", d: "با واژه‌ها آشنا شو: vacuum، zero gravity، spacesuit. چالش‌های بی‌وزنی را توصیف کن." },
  { e: "🌍", cat: TIP_SPACE, t: "زمین و آب‌وهوا از فضا", d: "واژه‌ها را بدان: atmosphere، climate، view. دربارهٔ زمین از نگاهِ فضانورد جمله بساز." },
  { e: "🤝", cat: TIP_SPACE, t: "کار تیمیِ فضانوردان", d: "با واژه‌ها آشنا شو: teamwork، checklist، training. اهمیتِ کار تیمی را انگلیسی بگو." },
  { e: "❓", cat: TIP_SPACE, t: "پرسش‌های کنجکاوانه دربارهٔ فضا", d: "سؤال بساز: «How far…?»، «What if…?»، «Why does…?». پرسیدن، موتورِ یادگیری است." },
  { e: "🖊️", cat: TIP_SPACE, t: "نوشتن داستان کوتاه علمی‌تخیلی", d: "یک پاراگراف داستان بنویس: sci-fi، imagine، planet. خلاقیت، واژگان را زنده می‌کند." },
];
