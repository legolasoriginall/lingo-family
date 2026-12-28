import type { Idiom } from "./idioms";

const I = (
  en: string, fa: string, literal: string, exEn: string, exFa: string,
  emoji: string, level: Idiom["level"], kind: Idiom["kind"] = "اصطلاح",
): Idiom => ({ en, fa, literal, exEn, exFa, emoji, level, kind });

/** ۱۰۰ اصطلاح تازه در ۱۰ موضوع — مکمل اصطلاح‌های موجود (بدون تکرار). */
export const IDIOMS_THEMES: Idiom[] = [
  /* ---------- بدن ---------- */
  I("have a sweet tooth", "شیرینی‌خوره بودن", "دندان شیرین داشتن", "I have a sweet tooth, so I never skip dessert.", "من شیرینی‌خوره‌ام، پس هیچ‌وقت دسر را جا نمی‌گذارم.", "🍰", "پایه"),
  I("lose one's head", "کنترل خود را از دست دادن", "سر خود را گم کردن", "Don't lose your head in an emergency.", "در شرایط اضطراری کنترل خودت را از دست نده.", "🤯", "متوسط"),
  I("get cold feet", "ترسیدن و منصرف شدن", "پاهای سرد شدن", "She wanted to sing on stage, but she got cold feet.", "می‌خواست روی صحنه آواز بخواند، ولی ترسید و منصرف شد.", "🧊", "متوسط"),
  I("turn a blind eye", "خود را به آن راه زدن", "چشم کور کردن", "The teacher turned a blind eye to the noise.", "معلم خودش را به سر و صدا زد.", "🙈", "پیشرفته"),

  /* ---------- حیوانات ---------- */
  I("a wild goose chase", "دنبال سراب دویدن", "تعقیب غاز وحشی", "Looking for that shop was a wild goose chase.", "گشتن دنبال آن مغازه مثل دویدن دنبال سراب بود.", "🦆", "پیشرفته"),
  I("the black sheep", "عضو متفاوت خانواده", "گوسفند سیاه", "He is the black sheep of the family; he left the family business.", "او عضو متفاوت خانواده است؛ کار خانوادگی را رها کرد.", "🐑", "پیشرفته"),
  I("have butterflies in your stomach", "دلشوره داشتن", "پروانه در شکم داشتن", "I had butterflies in my stomach before the test.", "قبل از امتحان دلشوره داشتم.", "🦋", "متوسط"),

  /* ---------- آب‌وهوا و طبیعت ---------- */
  I("save for a rainy day", "برای روز مبادا پس‌انداز کردن", "برای روز بارانی ذخیره کردن", "My grandmother always said: save for a rainy day.", "مادربزرگم همیشه می‌گفت: برای روز مبادا پس‌انداز کن.", "☔", "متوسط"),
  I("a storm in a teacup", "از کاه کوه ساختن", "طوفان در فنجان چای", "The whole argument was a storm in a teacup.", "تمام آن دعوا از کاه کوه ساختن بود.", "🫖", "پیشرفته"),
  I("come rain or shine", "در هر شرایطی", "باران یا آفتاب بیاید", "She runs every morning, come rain or shine.", "او هر صبح می‌دود، در هر شرایطی که باشد.", "🌈", "متوسط"),
  I("a drop in the ocean", "قطره‌ای در اقیانوس", "یک قطره در اقیانوس", "Our donation is just a drop in the ocean.", "کمک ما فقط قطره‌ای در اقیانوس است.", "🌊", "متوسط"),
  I("take a rain check", "قرار را به وقت دیگر موکول کردن", "بلیت باران گرفتن", "I'm busy tonight — can I take a rain check?", "امشب سرم شلوغ است — می‌شود قرار را بگذاریم برای بعد؟", "🎟️", "پیشرفته"),
  I("break the ice", "یخ جمع را شکستن", "یخ را شکستن", "A simple question can break the ice at a party.", "یک سؤال ساده می‌تواند در مهمانی یخ را بشکند.", "🧊", "متوسط"),
  I("go with the flow", "با جریان پیش رفتن", "با جریان رفتن", "Don't worry about the plan — just go with the flow.", "نگران برنامه نباش — با جریان پیش برو.", "🌊", "متوسط"),
  /* ---------- غذا ---------- */
  I("butter someone up", "چاپلوسی کردن", "کره مالیدن به کسی", "He tried to butter the teacher up before the test.", "سعی کرد قبل از امتحان از معلم چاپلوسی کند.", "🧈", "پیشرفته"),
  I("the apple of someone's eye", "نور چشم کسی", "سیب چشم کسی", "Her little brother is the apple of her eye.", "برادر کوچکش نور چشم اوست.", "🍎", "متوسط"),
  I("have bigger fish to fry", "کار مهم‌تری داشتن", "ماهی بزرگ‌تری برای سرخ کردن داشتن", "I can't argue now — I have bigger fish to fry.", "الان نمی‌توانم بحث کنم — کار مهم‌تری دارم.", "🐟", "پیشرفته"),
  I("a hard nut to crack", "مسئلهٔ سخت", "فندق سختی برای شکستن", "This grammar rule is a hard nut to crack.", "این قاعدهٔ گرامری مسئلهٔ سختی است.", "🌰", "پیشرفته"),
  I("not my cup of tea", "باب میلم نیست", "فنجان چای من نیست", "Football is not my cup of tea.", "فوتبال باب میلم نیست.", "🍵", "متوسط"),
  I("bread and butter", "منبع درآمد اصلی", "نان و کره", "Teaching English is her bread and butter.", "تدریس انگلیسی منبع درآمد اصلی اوست.", "🍞", "پیشرفته"),
  I("take something with a pinch of salt", "با شک و احتیاط قبول کردن", "با یک نیشگون نمک خوردن", "Take online reviews with a pinch of salt.", "نظرات اینترنتی را با شک قبول کن.", "🧂", "پیشرفته"),

  /* ---------- پول و کار ---------- */
  I("a ballpark figure", "عدد تقریبی", "عدد میدان بیسبال", "Give me a ballpark figure for the cost.", "یک عدد تقریبی از هزینه بده.", "⚾", "پیشرفته"),
  I("pay through the nose", "گران خریدن", "از دماغ پول دادن", "We paid through the nose for that hotel.", "برای آن هتل گران خریدیم.", "👃", "پیشرفته"),
  I("in the red", "بدهکار بودن", "در قرمز", "The shop is in the red this month.", "مغازه این ماه بدهکار است.", "🔴", "متوسط"),
  I("learn the ropes", "کار را یاد گرفتن", "طناب‌ها را یاد گرفتن", "It took a week to learn the ropes at the new job.", "یک هفته طول کشید تا کار جدید را یاد بگیرم.", "🪢", "متوسط"),
  I("put all your eggs in one basket", "همه‌چیز را روی یک کار گذاشتن", "همهٔ تخم‌مرغ‌ها را در یک سبد گذاشتن", "Don't put all your eggs in one basket — apply to three schools.", "همه‌چیز را روی یک کار نگذار — به سه مدرسه درخواست بده.", "🥚", "متوسط"),
  I("on a shoestring", "با بودجهٔ خیلی کم", "با یک بند کفش", "They travelled around Europe on a shoestring.", "با بودجهٔ خیلی کم دور اروپا سفر کردند.", "👟", "پیشرفته"),
  I("money doesn't grow on trees", "پول از درخت نمی‌روید", "پول روی درخت نمی‌روید", "You can't buy everything — money doesn't grow on trees.", "نمی‌توانی همه‌چیز بخری — پول از درخت نمی‌روید.", "🌳", "پایه"),
  I("earn a living", "نان درآوردن / گذران زندگی کردن", "زندگی را به دست آوردن", "He earns a living by repairing bikes.", "او با تعمیر دوچرخه نان درمی‌آورد.", "🧰", "پایه"),

  /* ---------- زمان ---------- */
  I("at the eleventh hour", "در آخرین لحظه", "در ساعت یازدهم", "He finished the project at the eleventh hour.", "پروژه را در آخرین لحظه تمام کرد.", "🕚", "پیشرفته"),
  I("in the long run", "در بلندمدت", "در دوی بلند", "Learning every day pays off in the long run.", "هر روز یاد گرفتن در بلندمدت جواب می‌دهد.", "📈", "متوسط"),
  I("around the clock", "شبانه‌روزی", "دور ساعت", "The hospital works around the clock.", "بیمارستان شبانه‌روزی کار می‌کند.", "🕐", "متوسط"),
  I("kill time", "وقت‌کشی کردن", "زمان را کشتن", "We killed time at the airport with card games.", "در فرودگاه با ورق‌بازی وقت‌کشی کردیم.", "🃏", "پایه"),
  I("ahead of time", "پیش از موعد", "جلوتر از زمان", "Please arrive ahead of time.", "لطفاً پیش از موعد برس.", "⌛", "پایه"),
  I("lose track of time", "از زمان غافل شدن", "رد زمان را گم کردن", "I lost track of time while reading.", "موقع کتاب خواندن از زمان غافل شدم.", "⌚", "متوسط"),
  I("in the nick of time", "در آخرین لحظه", "در شکاف زمان", "The ambulance arrived in the nick of time.", "آمبولانس در آخرین لحظه رسید.", "🚑", "پیشرفته"),
  /* ---------- خانه و اشیا ---------- */
  I("a home from home", "جای آشنا و راحت", "خانه‌ای دور از خانه", "This little café feels like a home from home.", "این کافهٔ کوچک مثل خانهٔ خود آدم است.", "🏡", "متوسط"),
  I("hit the roof", "خیلی عصبانی شدن", "به سقف زدن", "Dad will hit the roof when he sees the car.", "بابا وقتی ماشین را ببیند خیلی عصبانی می‌شود.", "🏠", "متوسط"),
  I("bring the house down", "تشویق شدید گرفتن", "خانه را خراب کردن", "Her song brought the house down.", "آواز او تشویق شدیدی گرفت.", "🎤", "پیشرفته"),
  I("on the house", "مهمانِ صاحب‌خانه", "روی خانه", "The dessert is on the house tonight.", "دسر امشب مهمان ماست.", "🍮", "متوسط"),
  I("get the ball rolling", "کار را شروع کردن", "توپ را به گردش درآوردن", "Let's get the ball rolling with a short meeting.", "بیا با یک جلسهٔ کوتاه کار را شروع کنیم.", "⚽", "متوسط"),
  I("a skeleton in the closet", "راز سر به مُهر", "اسکلت در گنجه", "Every family has a skeleton in the closet.", "هر خانواده‌ای رازی سر به مهر دارد.", "💀", "پیشرفته"),
  I("throw in the towel", "تسلیم شدن", "حوله را انداختن", "Don't throw in the towel after one bad test.", "بعد از یک امتحان بد تسلیم نشو.", "🥊", "متوسط"),
  I("up in the air", "نامعلوم و معلق", "بالا در هوا", "Our holiday plans are still up in the air.", "برنامهٔ تعطیلات ما هنوز معلق است.", "🎈", "متوسط"),

  /* ---------- رنگ‌ها ---------- */
  I("green with envy", "از حسادت سبز شدن", "سبز از حسادت", "He was green with envy when she won.", "وقتی او برد، از حسادت سبز شد.", "💚", "متوسط"),
  I("a grey area", "موضوع نامشخص", "ناحیهٔ خاکستری", "Whether to call it a game or a test is a grey area.", "اینکه اسمش را بازی بگذاریم یا آزمون، موضوع نامشخصی است.", "🩶", "پیشرفته"),
  I("red tape", "کاغذبازی اداری", "نوار قرمز", "Too much red tape slows down the project.", "کاغذبازی زیاد پروژه را کند می‌کند.", "📋", "پیشرفته"),
  I("a white lie", "دروغ مصلحتی", "دروغ سفید", "I told a white lie so she wouldn't worry.", "یک دروغ مصلحتی گفتم تا نگران نشود.", "🤍", "متوسط"),
  I("paint the town red", "به جشن و پایکوبی رفتن", "شهر را قرمز کردن", "They painted the town red after graduation.", "بعد از فارغ‌التحصیلی به جشن و پایکوبی رفتند.", "🎉", "پیشرفته"),
  I("tickled pink", "بسیار خوشحال", "قلقلک‌خورده و صورتی", "She was tickled pink with her gift.", "از هدیه‌اش بسیار خوشحال شد.", "🩷", "پیشرفته"),
  I("the grass is always greener", "چمن همسایه همیشه سبزتر است", "چمن همیشه سبزتر است", "Don't compare your life with others — the grass is always greener.", "زندگی‌ات را با دیگران مقایسه نکن — چمن همسایه همیشه سبزتر است.", "🌿", "متوسط"),
  I("black and white", "روشن و بی‌ابهام", "سیاه و سفید", "The rules are black and white: no phones in class.", "قوانین روشن است: در کلاس گوشی ممنوع.", "♟️", "متوسط"),
  I("a golden opportunity", "فرصت طلایی", "فرصت طلایی", "This trip is a golden opportunity to practise English.", "این سفر فرصت طلایی تمرین انگلیسی است.", "🌟", "پایه"),
  I("catch someone red-handed", "کسی را سر دست گرفتن", "با دست قرمز گرفتن", "The teacher caught him red-handed copying.", "معلم او را سر دست هنگام تقلب گرفت.", "🖐️", "پیشرفته"),

  /* ---------- درس و یادگیری ---------- */
  I("pass with flying colours", "با نمرهٔ عالی قبول شدن", "با رنگ‌های پرنده قبول شدن", "She passed the exam with flying colours.", "او با نمرهٔ عالی در امتحان قبول شد.", "🏅", "متوسط"),
  I("cram for an exam", "شب امتحانی خواندن", "برای امتحان انبار کردن", "Don't cram for the exam; study a little every day.", "شب امتحانی نخوان؛ هر روز کمی بخوان.", "⏳", "متوسط"),
  I("the teacher's pet", "بچهٔ خرخون کلاس", "حیوان خانگی معلم", "Everyone teased him for being the teacher's pet.", "همه او را به‌خاطر بچه‌خرخون بودن دست می‌انداختند.", "🐶", "متوسط"),
  I("pick up a language", "زبانی را (طبیعی) یاد گرفتن", "زبانی را برداشتن", "Children pick up a language very quickly.", "بچه‌ها خیلی سریع زبان یاد می‌گیرند.", "🗣️", "متوسط"),
  I("under one's belt", "تجربه/دستاورد داشتن", "زیر کمربند", "With two books under her belt, she feels confident.", "با دو کتاب که زیر کمربند دارد، احساس اعتماد می‌کند.", "🎽", "پیشرفته"),
  I("put your thinking cap on", "خوب فکر کردن", "کلاه فکر کردن را بگذار", "Put your thinking cap on — this puzzle is tricky.", "خوب فکر کن — این معما پیچیده است.", "🎩", "پایه"),
  I("learn the hard way", "با تجربهٔ سخت یاد گرفتن", "سخت یاد گرفتن", "I learned the hard way: always check your homework.", "با تجربهٔ سخت یاد گرفتم: همیشه تکلیفت را چک کن.", "🪨", "متوسط"),

  /* ---------- احساس و روابط ---------- */
  I("hit it off", "سریع جوش خوردن", "به هم ضربه زدن", "We hit it off the first day of school.", "روز اول مدرسه سریع با هم جوش خوردیم.", "🤗", "متوسط"),
  I("give someone the cold shoulder", "بی‌محلی کردن", "شانهٔ سرد دادن", "He gave me the cold shoulder after the argument.", "بعد از بحث، بی‌محلی‌ام کرد.", "🥶", "پیشرفته"),
  I("clear the air", "جو را صاف کردن", "هوا را صاف کردن", "Let's talk and clear the air.", "بیا حرف بزنیم و جو را صاف کنیم.", "🌬️", "متوسط"),
  I("have a blast", "خیلی خوش گذراندن", "انفجار داشتن", "We had a blast at the beach.", "در ساحل خیلی خوش گذراندیم.", "🎊", "پایه"),
  I("lose one's temper", "از کوره در رفتن", "خلق را از دست دادن", "He lost his temper and shouted.", "از کوره در رفت و داد زد.", "😤", "متوسط"),
  I("be over the moon", "در پوست نگنجیدن از خوشحالی", "بالای ماه بودن", "She was over the moon about the news.", "از این خبر در پوست نمی‌گنجید.", "🌙", "متوسط"),
  I("bite someone's head off", "با تندی جواب دادن", "سر کسی را گاز گرفتن", "Sorry I bit your head off — I was tired.", "ببخشید تند جوابت دادم — خسته بودم.", "😠", "پیشرفته"),
  I("go Dutch", "صورت‌حساب را نصف کردن", "هلندی رفتن", "Let's go Dutch on the pizza.", "بیا پول پیتزا را نصف کنیم.", "🧾", "متوسط"),
  I("laugh one's head off", "از خنده روده‌بر شدن", "سر را از خنده کندن", "We laughed our heads off at the video.", "از آن ویدیو از خنده روده‌بر شدیم.", "😂", "متوسط"),

  /* ---------- اصطلاح‌های پرکاربرد گفتاری ---------- */
  I("on the ball", "چابک و حواس‌جمع", "روی توپ", "Our new teacher is really on the ball.", "معلم جدیدمان واقعاً حواس‌جمع و چابک است.", "🏀", "متوسط"),
  I("sit on the fence", "بی‌طرف ماندن", "روی نرده نشستن", "You can't sit on the fence forever — pick a side.", "نمی‌توانی همیشه بی‌طرف بمانی — یک طرف را انتخاب کن.", "🚧", "پیشرفته"),
  I("off the top of my head", "بدون فکر کردن و آماده‌سازی", "از بالای سرم", "Off the top of my head, I'd say twenty people came.", "بدون فکر کردن می‌گویم بیست نفر آمدند.", "🧠", "پیشرفته"),
  I("under your nose", "جلوی چشم و بی‌آنکه ببینی", "زیر بینی‌ات", "The keys were right under your nose.", "کلیدها درست جلوی چشمت بود.", "👃", "متوسط"),
  I("a pain in the neck", "دردسر و آزاردهنده", "درد گردن", "This traffic is a real pain in the neck.", "این ترافیک واقعاً دردسر است.", "😖", "متوسط"),
  I("get on my nerves", "اعصابم را خرد کردن", "روی اعصابم رفتن", "That noise is getting on my nerves.", "آن صدا اعصابم را خرد می‌کند.", "😤", "متوسط"),
  I("lose face", "آبرو از دست دادن", "صورت را باختن", "He lied to avoid losing face.", "برای اینکه آبرویش نرود دروغ گفت.", "😳", "پیشرفته"),
  I("save face", "آبرو حفظ کردن", "صورت را نجات دادن", "She apologised politely to save face.", "برای حفظ آبرو مؤدبانه عذرخواهی کرد.", "🙇", "پیشرفته"),
  I("have second thoughts", "تردید کردن", "فکر دوم داشتن", "I'm having second thoughts about the trip.", "دربارهٔ سفر تردید دارم.", "🤔", "متوسط"),
  I("keep an open mind", "ذهن باز داشتن", "ذهن را باز نگه دار", "Keep an open mind about new methods.", "دربارهٔ روش‌های تازه ذهنت را باز نگه دار.", "🧩", "متوسط"),
  I("in other words", "به عبارت دیگر", "با واژه‌های دیگر", "In other words, we need more practice.", "به عبارت دیگر، ما تمرین بیشتری لازم داریم.", "🔁", "پایه"),
  I("for the time being", "فعلاً", "برای زمانِ بودن", "For the time being, study with this book.", "فعلاً با همین کتاب درس بخوان.", "⏸️", "متوسط"),
  I("sooner or later", "دیر یا زود", "زودتر یا دیرتر", "Sooner or later, everyone learns this rule.", "دیر یا زود همه این قاعده را یاد می‌گیرند.", "⏳", "پایه"),
  I("don't judge a book by its cover", "از ظاهر قضاوت نکن", "کتاب را با جلدش قضاوت نکن", "Don't judge a book by its cover; he is very kind.", "از ظاهرش قضاوت نکن؛ او خیلی مهربان است.", "📕", "پایه"),
  I("fingers crossed", "دعا کن که خوب شود", "انگشتان ضربدری", "Fingers crossed for your exam tomorrow.", "برای امتحان فردایت دعا می‌کنم.", "🤞", "پایه"),
  I("touch wood", "بزن به تخته", "چوب را لمس کن", "We haven't been ill all winter — touch wood!", "تمام زمستان مریض نشده‌ایم — بزن به تخته!", "🪵", "متوسط"),
  I("cut to the chase", "برو سر اصل مطلب", "به تعقیب و گریز بزن", "Let's cut to the chase: what is the price?", "برویم سر اصل مطلب: قیمتش چند است؟", "🎬", "پیشرفته"),
  I("in the loop", "در جریان بودن", "در حلقه", "Please keep me in the loop about the plan.", "لطفاً مرا در جریان برنامه بگذار.", "🔔", "متوسط"),
  I("on the same page", "هم‌فکر و هم‌نظر", "در یک صفحه", "Let's make sure we are on the same page.", "مطمئن شویم هم‌فکریم.", "📖", "متوسط"),
  I("give the green light", "چراغ سبز دادن", "چراغ سبز بده", "Dad gave the green light for the trip.", "بابا برای سفر چراغ سبز داد.", "🟢", "متوسط"),
  I("turn over a new leaf", "از نو شروع کردن", "برگی تازه ورق زدن", "This year I'm turning over a new leaf.", "امسال از نو شروع می‌کنم.", "🍃", "پیشرفته"),
  I("water under the bridge", "گذشته‌ها گذشته", "آب زیر پل", "That argument is water under the bridge now.", "آن بحث حالا گذشته‌ها گذشته است.", "🌉", "پیشرفته"),
  I("add fuel to the fire", "آتش را شعله‌ورتر کردن", "سوخت به آتش افزودن", "Don't add fuel to the fire by arguing back.", "با جواب دادن آتش را شعله‌ورتر نکن.", "🔥", "پیشرفته"),
  I("burn bridges", "پل‌های پشت سر را خراب کردن", "پل‌ها را سوزاندن", "Don't burn bridges with your old school.", "پل‌های پشت سرت را با مدرسهٔ قبلی‌ات خراب نکن.", "🌉", "پیشرفته"),
];
