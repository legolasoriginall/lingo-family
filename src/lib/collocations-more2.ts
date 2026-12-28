import type { Collocation, CollocationGroup } from "./collocations";

const C = (
  verb: string, en: string, fa: string, exEn: string, exFa: string,
  level: Collocation["level"], note?: string,
): Collocation => ({
  id: `${verb}-${en.replace(/\s+/g, "-")}`,
  verb, en, fa, exEn, exFa, level, ...(note ? { note } : {}),
});

/** ۸ گروه فعلی تازه (۸۰ هم‌نشینی) — مکمل ۲۰۰ هم‌نشینی موجود. */
export const COLLOCATION_GROUPS_MORE2: CollocationGroup[] = [
  { verb: "bring", fa: "آوردن / به همراه داشتن", emoji: "🎒", tip: "bring برای آوردن چیزی به سمت گوینده و همچنین آوردن نتیجه: bring good news, bring results" },
  { verb: "set", fa: "تنظیم کردن / تعیین کردن", emoji: "⚙️", tip: "set برای تعیین و تنظیم: set a goal, set the table, set a record" },
  { verb: "meet", fa: "دیدار کردن / برآورده کردن", emoji: "🤝", tip: "meet هم دیدار است هم برآورده کردن: meet a friend, meet a deadline" },
  { verb: "wear", fa: "پوشیدن / به تن داشتن", emoji: "👕", tip: "wear برای چیزی که روی بدن داری: wear glasses, wear a seatbelt" },
  { verb: "write", fa: "نوشتن", emoji: "✍️", tip: "write با انواع متن می‌آید: write a report, write an email" },
  { verb: "play", fa: "بازی کردن / نواختن", emoji: "🎮", tip: "play برای بازی، ساز و نقش: play the piano, play a role" },
  { verb: "work", fa: "کار کردن", emoji: "🛠️", tip: "work با قیدها و شرایط کار می‌آید: work hard, work under pressure" },
  { verb: "show", fa: "نشان دادن", emoji: "👁️", tip: "show برای نشان دادن احساس و رفتار: show respect, show interest" },
];

export const COLLOCATIONS_MORE2: Collocation[] = [
  /* bring */
  C("bring", "bring good news", "خبر خوب آوردن", "She brought good news from the doctor.", "او از طرف دکتر خبر خوبی آورد.", "پایه"),
  C("bring", "bring joy", "شادی به همراه آوردن", "Music brings joy to our house.", "موسیقی به خانهٔ ما شادی می‌آورد.", "متوسط"),
  C("bring", "bring bad luck", "بدشانسی آوردن", "Some people think black cats bring bad luck.", "بعضی فکر می‌کنند گربه‌های سیاه بدشانسی می‌آورند.", "متوسط"),
  C("bring", "bring a change", "تغییر به وجود آوردن", "The new teacher brought a big change.", "معلم جدید تغییر بزرگی به وجود آورد.", "متوسط"),
  C("bring", "bring results", "نتیجه دادن", "Hard work brings results.", "کار سخت نتیجه می‌دهد.", "متوسط"),
  C("bring", "bring a friend", "دوستی را همراه آوردن", "Can I bring a friend to the party?", "می‌توانم دوستی را به مهمانی بیاورم؟", "پایه"),
  C("bring", "bring trouble", "دردسر درست کردن", "Lying always brings trouble.", "دروغ گفتن همیشه دردسر درست می‌کند.", "متوسط"),
  C("bring", "bring a smile", "لبخند آوردن", "Your message brought a smile to my face.", "پیامت لبخند به لبم آورد.", "پایه"),
  C("bring", "bring attention to", "توجه را جلب کردن به", "The report brings attention to air pollution.", "گزارش توجه را به آلودگی هوا جلب می‌کند.", "پیشرفته"),
  C("bring", "bring an end to", "پایان دادن به", "The new rule brought an end to the noise.", "قانون جدید به سر و صدا پایان داد.", "پیشرفته"),

  /* set */
  C("set", "set a goal", "هدف تعیین کردن", "Set a small goal for each week.", "برای هر هفته یک هدف کوچک تعیین کن.", "پایه"),
  C("set", "set a record", "رکورد زدن", "She set a new record in swimming.", "او در شنا رکورد تازه‌ای زد.", "متوسط"),
  C("set", "set an alarm", "زنگ ساعت گذاشتن", "I set an alarm for six.", "برای ساعت شش زنگ گذاشتم.", "پایه"),
  C("set", "set an example", "الگو بودن", "Parents should set a good example.", "والدین باید الگوی خوبی باشند.", "متوسط"),
  C("set", "set the table", "میز را چیدن", "Please set the table for dinner.", "لطفاً میز شام را بچین.", "پایه"),
  C("set", "set a date", "تاریخ تعیین کردن", "We set a date for the exam.", "برای امتحان تاریخ تعیین کردیم.", "متوسط"),
  C("set", "set a price", "قیمت گذاشتن", "The shop set a fair price.", "مغازه قیمت منصفانه‌ای گذاشت.", "متوسط"),
  C("set", "set a limit", "محدودیت تعیین کردن", "Set a limit on screen time.", "برای زمان صفحه‌نمایش محدودیت تعیین کن.", "متوسط"),
  C("set", "set the mood", "جو را آماده کردن", "Soft music sets the mood.", "موسیقی ملایم جو را آماده می‌کند.", "پیشرفته"),
  C("set", "set a rule", "قانون گذاشتن", "Our teacher set a simple rule.", "معلم ما یک قانون ساده گذاشت.", "پایه"),

  /* meet */
  C("meet", "meet a deadline", "به مهلت رسیدن", "We worked late to meet the deadline.", "تا دیروقت کار کردیم تا به مهلت برسیم.", "پیشرفته"),
  C("meet", "meet a friend", "دوستی را دیدن", "I'm meeting a friend after school.", "بعد از مدرسه یکی از دوستانم را می‌بینم.", "پایه"),
  C("meet", "meet a need", "نیازی را برآورده کردن", "This app meets a real need.", "این برنامه نیاز واقعی را برآورده می‌کند.", "پیشرفته"),
  C("meet", "meet expectations", "انتظارها را برآورده کردن", "The film met our expectations.", "فیلم انتظارهای ما را برآورده کرد.", "پیشرفته"),
  C("meet", "meet a challenge", "با چالش روبه‌رو شدن", "She met the challenge with a smile.", "او با لبخند با چالش روبه‌رو شد.", "متوسط"),
  C("meet", "meet the requirements", "شرایط را دارا بودن", "Does this laptop meet the requirements?", "آیا این لپ‌تاپ شرایط را دارد؟", "پیشرفته"),
  C("meet", "meet your goals", "به هدف‌ها رسیدن", "A daily plan helps you meet your goals.", "برنامهٔ روزانه کمک می‌کند به هدف‌هایت برسی.", "متوسط"),
  C("meet", "meet a demand", "تقاضا را پاسخ دادن", "The shop couldn't meet the demand.", "مغازه نتوانست پاسخ تقاضا را بدهد.", "پیشرفته"),
  C("meet", "meet halfway", "نیمه‌راه را آمدن", "Let's meet halfway on this problem.", "بیا در این مشکل نیمه‌راه را بیاییم.", "متوسط"),
  C("meet", "meet the cost", "هزینه را تأمین کردن", "The school helps students meet the cost.", "مدرسه کمک می‌کند دانش‌آموزان هزینه را تأمین کنند.", "پیشرفته"),

  /* wear */
  C("wear", "wear a seatbelt", "کمربند ایمنی بستن", "Always wear a seatbelt in the car.", "همیشه در ماشین کمربند ایمنی ببند.", "پایه"),
  C("wear", "wear glasses", "عینک زدن", "I wear glasses for reading.", "برای خواندن عینک می‌زنم.", "پایه"),
  C("wear", "wear a uniform", "لباس فرم پوشیدن", "Students wear a uniform here.", "دانش‌آموزان اینجا لباس فرم می‌پوشند.", "پایه"),
  C("wear", "wear a smile", "لبخند بر لب داشتن", "She wore a smile all day.", "تمام روز لبخند بر لب داشت.", "متوسط"),
  C("wear", "wear a watch", "ساعت مچی بستن", "He wears a watch on his left hand.", "او ساعت مچی به دست چپش می‌بندد.", "پایه"),
  C("wear", "wear a jacket", "کاپشن پوشیدن", "Wear a jacket; it's cold.", "کاپشن بپوش؛ هوا سرد است.", "پایه"),
  C("wear", "wear perfume", "عطر زدن", "She wears light perfume.", "او عطر ملایمی می‌زند.", "متوسط"),
  C("wear", "wear a hat", "کلاه گذاشتن", "Wear a hat in the sun.", "زیر آفتاب کلاه بگذار.", "پایه"),
  C("wear", "wear makeup", "آرایش کردن", "She rarely wears makeup.", "او به‌ندرت آرایش می‌کند.", "متوسط"),
  C("wear", "wear earrings", "گوشواره انداختن", "She wore silver earrings.", "او گوشوارهٔ نقره‌ای انداخته بود.", "متوسط"),

  /* write */
  C("write", "write an email", "ایمیل نوشتن", "I write an email to my teacher every week.", "هر هفته به معلمم ایمیل می‌نویسم.", "پایه"),
  C("write", "write a report", "گزارش نوشتن", "He wrote a report about the trip.", "او دربارهٔ سفر گزارشی نوشت.", "متوسط"),
  C("write", "write a letter", "نامه نوشتن", "My grandmother writes letters by hand.", "مادربزرگم نامه‌ها را با دست می‌نویسد.", "پایه"),
  C("write", "write a note", "یادداشت نوشتن", "She wrote a note for her mum.", "برای مادرش یادداشتی نوشت.", "پایه"),
  C("write", "write a story", "داستان نوشتن", "We write a story every Friday.", "هر جمعه یک داستان می‌نویسیم.", "پایه"),
  C("write", "write a list", "فهرست نوشتن", "Write a list before you go shopping.", "قبل از خرید فهرست بنویس.", "پایه"),
  C("write", "write an essay", "انشا نوشتن", "He wrote an essay about friendship.", "او انشایی دربارهٔ دوستی نوشت.", "متوسط"),
  C("write", "write a review", "نقد نوشتن", "She writes reviews for a website.", "او برای یک وب‌سایت نقد می‌نویسد.", "پیشرفته"),
  C("write", "write a diary", "خاطره‌نویسی کردن", "I write a diary in English.", "من خاطراتم را به انگلیسی می‌نویسم.", "متوسط"),
  C("write", "write a cheque", "چک نوشتن", "He wrote a cheque for the rent.", "برای اجاره چک نوشت.", "پیشرفته"),

  /* play */
  C("play", "play football", "فوتبال بازی کردن", "We play football after school.", "بعد از مدرسه فوتبال بازی می‌کنیم.", "پایه"),
  C("play", "play a game", "بازی کردن", "Let's play a word game.", "بیا یک بازی واژه‌ای بکنیم.", "پایه"),
  C("play", "play the piano", "پیانو نواختن", "She plays the piano very well.", "او خیلی خوب پیانو می‌نوازد.", "پایه", "برای ساز، the لازم است: play the piano"),
  C("play", "play a role", "نقش داشتن", "Practice plays a key role in learning.", "تمرین در یادگیری نقش کلیدی دارد.", "متوسط"),
  C("play", "play a joke", "شوخی کردن", "He played a joke on his brother.", "با برادرش شوخی کرد.", "متوسط"),
  C("play", "play music", "موسیقی پخش کردن", "They played music all night.", "تمام شب موسیقی پخش کردند.", "پایه"),
  C("play", "play cards", "ورق بازی کردن", "We played cards on the train.", "در قطار ورق بازی کردیم.", "پایه"),
  C("play", "play chess", "شطرنج بازی کردن", "My dad taught me to play chess.", "پدرم شطرنج بازی کردن را یادم داد.", "پایه"),
  C("play", "play fair", "منصفانه بازی کردن", "Always play fair, even when you lose.", "همیشه منصفانه بازی کن، حتی وقتی می‌بازی.", "متوسط"),
  C("play", "play a trick", "ترفند زدن / شیطنت کردن", "The kids played a trick on the teacher.", "بچه‌ها با معلم شیطنت کردند.", "متوسط"),

  /* work */
  C("work", "work hard", "سخت کار کردن", "She works hard for her exams.", "او برای امتحان‌هایش سخت کار می‌کند.", "پایه"),
  C("work", "work overtime", "اضافه‌کاری کردن", "He worked overtime last week.", "هفتهٔ پیش اضافه‌کاری کرد.", "متوسط"),
  C("work", "work miracles", "معجزه کردن", "A short nap works miracles.", "یک چرت کوتاه معجزه می‌کند.", "پیشرفته"),
  C("work", "work a shift", "شیفت کار کردن", "Nurses work long shifts.", "پرستارها شیفت‌های طولانی کار می‌کنند.", "متوسط"),
  C("work", "work part-time", "نیمه‌وقت کار کردن", "She works part-time at a café.", "او نیمه‌وقت در یک کافه کار می‌کند.", "متوسط"),
  C("work", "work closely", "نزدیک با هم کار کردن", "We work closely with parents.", "ما نزدیک با والدین کار می‌کنیم.", "پیشرفته"),
  C("work", "work under pressure", "زیر فشار کار کردن", "He works well under pressure.", "او زیر فشار خوب کار می‌کند.", "پیشرفته"),
  C("work", "work long hours", "ساعت‌های طولانی کار کردن", "Doctors often work long hours.", "دکترها اغلب ساعت‌های طولانی کار می‌کنند.", "متوسط"),
  C("work", "work wonders", "خیلی مؤثر بودن", "Speaking daily works wonders.", "هر روز حرف زدن خیلی مؤثر است.", "پیشرفته"),
  C("work", "work a machine", "با ماشین کار کردن", "Can you work this machine?", "می‌توانی با این ماشین کار کنی؟", "متوسط"),

  /* show */
  C("show", "show respect", "احترام نشان دادن", "Show respect to your classmates.", "به هم‌کلاسی‌هایت احترام بگذار.", "متوسط"),
  C("show", "show interest", "علاقه نشان دادن", "He showed interest in science.", "او به علوم علاقه نشان داد.", "متوسط"),
  C("show", "show support", "حمایت نشان دادن", "The whole class showed support.", "تمام کلاس حمایت نشان داد.", "متوسط"),
  C("show", "show courage", "شجاعت نشان دادن", "She showed courage in the interview.", "او در مصاحبه شجاعت نشان داد.", "پیشرفته"),
  C("show", "show concern", "نگرانی نشان دادن", "Parents showed concern about the exam.", "والدین دربارهٔ امتحان نگرانی نشان دادند.", "پیشرفته"),
  C("show", "show emotion", "احساس نشان دادن", "He rarely shows emotion.", "او به‌ندرت احساسش را نشان می‌دهد.", "متوسط"),
  C("show", "show gratitude", "قدردانی کردن", "We showed gratitude to our teacher.", "از معلممان قدردانی کردیم.", "پیشرفته"),
  C("show", "show progress", "پیشرفت نشان دادن", "Your writing shows real progress.", "نوشتهٔ تو پیشرفت واقعی نشان می‌دهد.", "متوسط"),
  C("show", "show a sign", "نشانه‌ای نشان دادن", "He showed no sign of worry.", "هیچ نشانه‌ای از نگرانی نشان نداد.", "متوسط"),
  C("show", "show mercy", "رحم کردن", "The judge showed mercy.", "قاضی رحم کرد.", "پیشرفته"),
];
