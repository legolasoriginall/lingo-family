import type { StudyTip } from "./study-tips";

export const TIP_FARM = "🌾 کشاورزی، باغ و زندگی روستایی";
export const TIP_HIST = "🏺 تاریخ، تمدن و گذشته";
export const TIP_SLEEP = "😴 خواب، استراحت و بازیابی ذهن";
export const TIP_GAME = "🎮 گیمینگ، بازی ویدیویی و ورزش الکترونیک";

export const ROUND22_TIP_CATS = [TIP_FARM, TIP_HIST, TIP_SLEEP, TIP_GAME] as const;

/**
 * ۸۰ نکتهٔ تازه در چهار دستهٔ کاملاً جدید (هر دسته ۲۰ نکته) برای یادگیرندهٔ «صفر تا صد»:
 * کشاورزی و روستا، تاریخ و تمدن، خواب و بازیابی ذهن، و گیمینگ.
 * هیچ دسته یا تیتری با ۹۳ دستهٔ قبلی هم‌پوشانی ندارد (بررسی‌شده با اسکریپت تطبیق).
 */
export const TIPS_ROUND22: StudyTip[] = [
  // ── 🌾 کشاورزی، باغ و زندگی روستایی ──
  { e: "🌾", cat: TIP_FARM, t: "واژه‌های پایهٔ کشاورزی", d: "با واژه‌های پایه آشنا شو: farm، field، crop، harvest، soil. ستون گفتارِ کشاورزی همین‌ها هستند." },
  { e: "🌱", cat: TIP_FARM, t: "باغ و باغبانی", d: "واژه‌های باغبانی را یاد بگیر: garden، plant، seed، weed. کارهای روزانهٔ باغ را جمله‌وار بگو." },
  { e: "🚜", cat: TIP_FARM, t: "ابزار کشاورزی", d: "نام ابزارها را بدان: tractor، plow، shovel، rake. برای هر ابزار کاربردش را بگو." },
  { e: "🌦️", cat: TIP_FARM, t: "فصل کاشت و برداشت", d: "با فعل‌ها آشنا شو: sow، grow، ripen، harvest. چرخهٔ یک محصول را به‌ترتیب توضیح بده." },
  { e: "🐄", cat: TIP_FARM, t: "حیوانات مزرعه", d: "نام حیوانات را یاد بگیر: cow، sheep، chicken، goat. از حیوان محبوب مزرعه بگو." },
  { e: "💧", cat: TIP_FARM, t: "آبیاری و منابع آب", d: "واژه‌های آب را بدان: irrigate، well، drought، reservoir. دربارهٔ کم‌آبی جمله بساز." },
  { e: "🪴", cat: TIP_FARM, t: "خاک و کود", d: "با واژه‌های خاک آشنا شو: soil، fertilizer، compost، nutrient. سلامت خاک را ساده توضیح بده." },
  { e: "🍚", cat: TIP_FARM, t: "محصولات اصلی", d: "نام محصولات را یاد بگیر: wheat، rice، corn، barley. از هر کدام یک جمله بساز." },
  { e: "🏡", cat: TIP_FARM, t: "زندگی روستایی", d: "واژه‌های روستا را بدان: village، rural، countryside، calm. زندگی روستایی را توصیف کن." },
  { e: "🛒", cat: TIP_FARM, t: "بازار و فروش محصول", d: "با واژه‌های فروش آشنا شو: market، sell، fresh، organic. دربارهٔ فروشِ محصول محلی حرف بزن." },
  { e: "♻️", cat: TIP_FARM, t: "کشاورزی پایدار", d: "واژه‌های پایداری را یاد بگیر: sustainable farming، crop rotation، pesticide. مزایایش را بگو." },
  { e: "🍎", cat: TIP_FARM, t: "باغ میوه", d: "با واژه‌های باغ میوه آشنا شو: orchard، tree، pick، ripe. فصل برداشت را توصیف کن." },
  { e: "🪴", cat: TIP_FARM, t: "نگهداری گل و گیاه خانگی", d: "واژه‌های مراقبت را بدان: pot، sunlight، water، prune. روتین مراقبت را جمله‌وار بگو." },
  { e: "🐝", cat: TIP_FARM, t: "زنبورداری و عسل", d: "با واژه‌ها آشنا شو: beehive، honey، bee، pollinate. نقش زنبور در طبیعت را توضیح بده." },
  { e: "🐑", cat: TIP_FARM, t: "دامداری", d: "واژه‌های دامداری را یاد بگیر: cattle، herd، dairy، milk. کارهای دامداری را بگو." },
  { e: "🌧️", cat: TIP_FARM, t: "آب‌وهوا و کشاورزی", d: "با واژه‌ها آشنا شو: rainfall، frost، season، climate. تأثیر آب‌وهوا بر محصول را بگو." },
  { e: "🐛", cat: TIP_FARM, t: "آفات و بیماری گیاه", d: "واژه‌های آفت را بدان: pest، disease، insect، protect. راه مقابله را جمله‌وار بگو." },
  { e: "🌅", cat: TIP_FARM, t: "کار در مزرعه", d: "با واژه‌ها آشنا شو: chores، labour، teamwork، sunrise. یک روزِ کاری در مزرعه را توصیف کن." },
  { e: "🥗", cat: TIP_FARM, t: "غذای محلی و محصول فصلی", d: "واژه‌های غذای محلی را یاد بگیر: local produce، homemade، seasonal. مزیتِ آن را بگو." },
  { e: "✍️", cat: TIP_FARM, t: "توصیف یک روز در روستا", d: "یک پاراگراف دربارهٔ یک روزِ روستایی بنویس: صبح، کار، غروب. روایت، واژگان را زنده می‌کند." },

  // ── 🏺 تاریخ، تمدن و گذشته ──
  { e: "🏺", cat: TIP_HIST, t: "واژه‌های پایهٔ تاریخ", d: "با واژه‌های پایه آشنا شو: history، past، ancient، century، era. ستون گفتارِ تاریخی همین‌ها هستند." },
  { e: "🏛️", cat: TIP_HIST, t: "تمدن‌های کهن", d: "نام تمدن‌ها را یاد بگیر: civilization، Mesopotamia، Egypt، Persia. یکی را کوتاه معرفی کن." },
  { e: "👑", cat: TIP_HIST, t: "امپراتوری‌ها و سلسله‌ها", d: "با واژه‌ها آشنا شو: empire، emperor، kingdom، dynasty. یک امپراتوری را توصیف کن." },
  { e: "⚔️", cat: TIP_HIST, t: "جنگ و صلح", d: "واژه‌های جنگ را بدان: war، peace، treaty، army. دربارهٔ ارزشِ صلح جمله بساز." },
  { e: "🔥", cat: TIP_HIST, t: "انقلاب و تغییر", d: "با واژه‌ها آشنا شو: revolution، reform، independence. یک تغییرِ تاریخی را کوتاه بگو." },
  { e: "🔍", cat: TIP_HIST, t: "باستان‌شناسی", d: "واژه‌های کاوش را یاد بگیر: archaeology، excavate، artifact، ruin. کار باستان‌شناس را توضیح بده." },
  { e: "🖼️", cat: TIP_HIST, t: "موزه و آثار", d: "با واژه‌ها آشنا شو: museum، exhibit، relic، monument. یک بازدید از موزه را توصیف کن." },
  { e: "✍️", cat: TIP_HIST, t: "خط و نوشتار باستانی", d: "واژه‌ها را بدان: script، inscription، tablet، hieroglyph. ارزشِ نوشتارِ کهن را توضیح بده." },
  { e: "🦁", cat: TIP_HIST, t: "تاریخ ایران", d: "با واژه‌ها آشنا شو: Persia، Persepolis، Cyrus، Silk Road. یک دورهٔ تاریخ ایران را معرفی کن." },
  { e: "🏰", cat: TIP_HIST, t: "قرون وسطی", d: "واژه‌های این دوره را یاد بگیر: medieval، castle، knight، feudalism. زندگیِ آن دوره را توصیف کن." },
  { e: "🧭", cat: TIP_HIST, t: "کشف‌ها و اکتشافات", d: "با واژه‌ها آشنا شو: discover، voyage، explorer، trade route. یک اکتشاف را کوتاه بگو." },
  { e: "🪑", cat: TIP_HIST, t: "پادشاهان و حکومت", d: "واژه‌های حکومت را بدان: king، queen، throne، reign. تفاوت حکومت‌ها را ساده بگو." },
  { e: "👥", cat: TIP_HIST, t: "مردم و طبقات اجتماعی", d: "با واژه‌ها آشنا شو: citizen، noble، peasant، guild. ساختار جامعهٔ قدیم را توضیح بده." },
  { e: "💰", cat: TIP_HIST, t: "اقتصادِ گذشته", d: "واژه‌های مبادله را یاد بگیر: trade، barter، currency، caravan. تفاوت مبادله و پول را بگو." },
  { e: "🛕", cat: TIP_HIST, t: "دین در تاریخ", d: "با واژه‌ها آشنا شو: temple، ritual، belief، scripture. نقشِ باور در تاریخ را توضیح بده." },
  { e: "📜", cat: TIP_HIST, t: "منابع و گاه‌شماری", d: "واژه‌ها را بدان: source، timeline، century، decade. یک رویداد را روی خطِ زمان بچین." },
  { e: "🗣️", cat: TIP_HIST, t: "تاریخ شفاهی", d: "با واژه‌ها آشنا شو: oral history، memory، ancestor، tradition. یک خاطرهٔ کهن را بازگو کن." },
  { e: "🔀", cat: TIP_HIST, t: "مقایسهٔ گذشته و حال", d: "با عبارات مقایسه بگو: «in the past»، «these days»، «unlike before». یک تغییر را مقایسه کن." },
  { e: "💡", cat: TIP_HIST, t: "درس‌های تاریخ", d: "واژه‌های تحلیل را یاد بگیر: cause، effect، consequence. علت و نتیجهٔ یک رویداد را بگو." },
  { e: "✍️", cat: TIP_HIST, t: "نوشتن دربارهٔ یک رخداد تاریخی", d: "یک پاراگراف بنویس: چه شد، چه وقت، چه کسی، چه نتیجه‌ای. نگارشِ تاریخی تمرین کن." },

  // ── 😴 خواب، استراحت و بازیابی ذهن ──
  { e: "😴", cat: TIP_SLEEP, t: "واژه‌های پایهٔ خواب", d: "با واژه‌های پایه آشنا شو: sleep، rest، nap، tired، wake. ستون گفتارِ خواب همین‌ها هستند." },
  { e: "🔄", cat: TIP_SLEEP, t: "چرخهٔ خواب", d: "واژه‌های چرخه را یاد بگیر: cycle، deep sleep، REM، stage. مراحل خواب را ساده توضیح بده." },
  { e: "🌙", cat: TIP_SLEEP, t: "بی‌خوابی و مشکلات خواب", d: "با واژه‌ها آشنا شو: insomnia، sleepless، restless، nightmare. دربارهٔ یک مشکلِ خواب حرف بزن." },
  { e: "🕯️", cat: TIP_SLEEP, t: "روتین قبل از خواب", d: "واژه‌های روتین را بدان: bedtime، routine، wind down، relax. برنامهٔ شبِ خودت را بگو." },
  { e: "🛏️", cat: TIP_SLEEP, t: "محیط اتاق خواب", d: "با واژه‌ها آشنا شو: dark، quiet، comfortable، mattress، pillow. اتاقِ ایده‌آل را توصیف کن." },
  { e: "🥱", cat: TIP_SLEEP, t: "کم‌خوابی و اثرش", d: "واژه‌های کم‌خوابی را یاد بگیر: sleep deprivation، fatigue، focus. اثرِ کم‌خوابی بر روز را بگو." },
  { e: "💤", cat: TIP_SLEEP, t: "چرت روزانه", d: "با واژه‌ها آشنا شو: power nap، refresh، recharged. فایدهٔ چرت کوتاه را توضیح بده." },
  { e: "✨", cat: TIP_SLEEP, t: "رویا و خواب دیدن", d: "واژه‌های رویا را بدان: dream، vivid، dreamer. یک خوابِ به‌یادماندنی را تعریف کن." },
  { e: "😪", cat: TIP_SLEEP, t: "خستگی و استراحت", d: "با واژه‌ها آشنا شو: exhausted، drained، recover، rest. تفاوت خستگی و بی‌حالی را بگو." },
  { e: "❤️", cat: TIP_SLEEP, t: "خواب کافی و سلامتی", d: "واژه‌ها را بدان: health، immune، mood، energy. رابطهٔ خواب و سلامتی را توضیح بده." },
  { e: "☕", cat: TIP_SLEEP, t: "عادت‌های سالمِ شبانه", d: "با واژه‌ها آشنا شو: screen time، caffeine، late meal. یک عادتِ شبانهٔ سالم را بگو." },
  { e: "🧘", cat: TIP_SLEEP, t: "تن‌آرامی و آرامش", d: "واژه‌های آرامش را یاد بگیر: relax، breathe، calm، unwind. یک تمرین آرامش را توصیف کن." },
  { e: "🌅", cat: TIP_SLEEP, t: "بیدار شدن با انرژی", d: "با واژه‌ها آشنا شو: alarm، fresh، morning routine. صبحِ خوبِ خودت را توصیف کن." },
  { e: "🔀", cat: TIP_SLEEP, t: "فرق sleep، rest و relax", d: "«sleep» خوابیدن، «rest» استراحت‌دادن به بدن و «relax» آرام‌شدنِ ذهن است. این سه را دقیق به کار ببر." },
  { e: "⏸️", cat: TIP_SLEEP, t: "استراحت بین کار", d: "واژه‌های وقفه را بدان: break، pause، recharge، focus. اهمیتِ وقفهٔ کوتاه را بگو." },
  { e: "⚖️", cat: TIP_SLEEP, t: "تعادل کار و استراحت", d: "با واژه‌ها آشنا شو: balance، burnout، overwork. راهِ پیشگیری از فرسودگی را بگو." },
  { e: "✈️", cat: TIP_SLEEP, t: "تغییر ساعت و جت‌لگ", d: "واژه‌ها را بدان: jet lag، adjust، time zone. راهِ سازگاری با ساعت جدید را توضیح بده." },
  { e: "🧠", cat: TIP_SLEEP, t: "خواب و یادگیری", d: "با واژه‌ها آشنا شو: memory، consolidate، retain. نقشِ خواب در تثبیتِ آموخته‌ها را بگو." },
  { e: "🗣️", cat: TIP_SLEEP, t: "صحبت دربارهٔ خوابت", d: "عبارت بساز: «I slept well»، «I'm a night owl»، «I feel refreshed». وضعیت خوابت را بگو." },
  { e: "📓", cat: TIP_SLEEP, t: "نوشتن ژورنال شبانه", d: "هر شب سه خط بنویس: چه چیزی خوب بود، چه چیزی یاد گرفتی، فردا چه می‌کنی. آرامش و زبان با هم رشد می‌کنند." },

  // ── 🎮 گیمینگ، بازی ویدیویی و ورزش الکترونیک ──
  { e: "🎮", cat: TIP_GAME, t: "واژه‌های پایهٔ گیمینگ", d: "با واژه‌های پایه آشنا شو: game، player، level، score، console. ستون گفتارِ گیمینگ همین‌ها هستند." },
  { e: "🗂️", cat: TIP_GAME, t: "انواع بازی", d: "ژانرها را یاد بگیر: action، strategy، puzzle، RPG. ژانرِ محبوبت را معرفی کن." },
  { e: "🕹️", cat: TIP_GAME, t: "کنسول و دستگاه‌ها", d: "نام‌ها را بدان: console، controller، joystick، PC. تجهیزاتِ بازیِ خودت را توصیف کن." },
  { e: "🏆", cat: TIP_GAME, t: "ورزش الکترونیک", d: "با واژه‌ها آشنا شو: esports، tournament، team، competition. یک تورنمنت را کوتاه توضیح بده." },
  { e: "🎯", cat: TIP_GAME, t: "کنترل و حرکات", d: "فعل‌های بازی را یاد بگیر: move، jump، aim، dodge. یک صحنهٔ بازی را توصیف کن." },
  { e: "📈", cat: TIP_GAME, t: "مراحل و پیشرفت", d: "واژه‌ها را بدان: level up، checkpoint، boss، quest. پیشرفتت در بازی را بگو." },
  { e: "📊", cat: TIP_GAME, t: "امتیاز و رتبه‌بندی", d: "با واژه‌ها آشنا شو: score، rank، leaderboard، win، lose. یک مسابقه را گزارش کن." },
  { e: "👥", cat: TIP_GAME, t: "بازی چندنفره", d: "واژه‌های چندنفره را یاد بگیر: multiplayer، online، co-op، match. یک بازی گروهی را توصیف کن." },
  { e: "🦸", cat: TIP_GAME, t: "شخصیت و نقش", d: "واژه‌ها را بدان: character، avatar، skill، ability. قهرمانِ محبوبت را توصیف کن." },
  { e: "📺", cat: TIP_GAME, t: "استریم و تماشا", d: "با واژه‌ها آشنا شو: stream، viewer، chat، live. یک استریم را توصیف کن." },
  { e: "🎧", cat: TIP_GAME, t: "وسایل و تجهیزات", d: "واژه‌های سخت‌افزار را یاد بگیر: headset، monitor، mouse، keyboard. ستِ بازیِ خودت را بگو." },
  { e: "🧠", cat: TIP_GAME, t: "استراتژی بازی", d: "با واژه‌ها آشنا شو: tactic، plan، attack، defend. یک استراتژی را توضیح بده." },
  { e: "🤝", cat: TIP_GAME, t: "همکاری تیمی", d: "واژه‌های تیم را بدان: teamwork، communicate، support، role. ارزشِ همکاری را بگو." },
  { e: "🔀", cat: TIP_GAME, t: "فرق play، game و match", d: "«play» بازی‌کردن، «game» بازی و «match» مسابقه است. این سه را درست به کار ببر." },
  { e: "⏰", cat: TIP_GAME, t: "ایمنی و مدیریت زمان", d: "با واژه‌ها آشنا شو: screen time، moderation، balance. یک توصیهٔ سالم برای گیمینگ بگو." },
  { e: "📚", cat: TIP_GAME, t: "بازی‌های آموزشی", d: "واژه‌ها را بدان: learning game، quiz، practice. یک بازیِ آموزشی را معرفی کن." },
  { e: "🌐", cat: TIP_GAME, t: "فرهنگ بازی", d: "با واژه‌ها آشنا شو: community، forum، update، patch. یک بخش از فرهنگِ گیمینگ را توضیح بده." },
  { e: "🗣️", cat: TIP_GAME, t: "حرف زدن دربارهٔ بازی محبوبت", d: "بگو «My favourite game is…» و دلیلش را توضیح بده. لذتِ صحبت‌کردن، انگیزه می‌سازد." },
  { e: "🌍", cat: TIP_GAME, t: "اصطلاح‌های گیمینگ", d: "با اصطلاح‌ها آشنا شو: «level up»، «GG»، «grind». هرکدام را در یک جمله به کار ببر." },
  { e: "✍️", cat: TIP_GAME, t: "نوشتن نقد کوتاه یک بازی", d: "یک نقدِ سه‌خطی بنویس: چه خوب بود، چه ضعفی داشت، به چه کسی پیشنهاد می‌کنی." },
];
