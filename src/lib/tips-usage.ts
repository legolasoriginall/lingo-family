import type { StudyTip } from "./study-tips";

export const TIP_FOOD = "🍽️ غذا، رستوران و سفارش";
export const TIP_HEALTH = "🏥 سلامت، بدن و دکتر";
export const TIP_ROAD = "🚗 مسیر، رانندگی و حمل‌ونقل";
export const TIP_HOME = "🏠 خانه، خانواده و مهمانی";
export const TIP_SCHOOL = "🎒 مدرسه، دانشگاه و کلاس";
export const TIP_WEATHER = "🌦️ هوا، فصل و طبیعت";
export const TIP_FEEL = "❤️ احساسات، شخصیت و رابطه";
export const TIP_WORK = "🏢 کار، مصاحبه و محیط اداری";

export const USAGE_TIP_CATS = [
  TIP_FOOD, TIP_HEALTH, TIP_ROAD, TIP_HOME, TIP_SCHOOL, TIP_WEATHER, TIP_FEEL, TIP_WORK,
] as const;

/** ۹۶ نکتهٔ کاربردی در هشت موقعیت روزمره — هر دسته ۱۲ نکته. */
export const TIPS_USAGE: StudyTip[] = [
  // ── 🍽️ غذا، رستوران و سفارش ─────────────────────────────────────────────
  { e: "🍽️", cat: TIP_FOOD, t: "سفارش دادن با «I'd like…»", d: "I'd like a chicken sandwich, please. «I'd like» مؤدبانه‌تر از «I want» است؛ در رستوران همیشه همین را به کار ببر." },
  { e: "🧾", cat: TIP_FOOD, t: "درخواست منو و صورت‌حساب", d: "Could we see the menu, please? / Could we have the bill, please? «Could we» برای جمع و «Could I» برای خودت؛ هر دو با please کامل می‌شوند." },
  { e: "🥗", cat: TIP_FOOD, t: "پیش‌غذا، اصلی و دسر را جدا بگو", d: "starter پیش‌غذا، main course غذای اصلی و dessert دسر است. ترتیب سفارش را در ذهن داشته باش: starter → main → dessert → coffee." },
  { e: "🌶️", cat: TIP_FOOD, t: "تندی و حساسیت را از اول بگو", d: "Is it spicy? / I'm allergic to nuts. / No dairy, please. اگر حساسیت داری، پیش از سفارش بگو تا بعد از غذا دردسر نشود." },
  { e: "🚫", cat: TIP_FOOD, t: "«بدون» را با without بگو", d: "A coffee without sugar, please. / No onions, please. «without» برای ترکیب غذا و «no» برای حذف کامل یک چیز است." },
  { e: "🍕", cat: TIP_FOOD, t: "بیرون‌بر یا داخل رستوران", d: "For here or to go? (آمریکا) / Eat in or takeaway? (بریتانیا). جواب: For here, please. یا To go, please." },
  { e: "💧", cat: TIP_FOOD, t: "نوشیدنی را با «still / sparkling» بخواه", d: "Still or sparkling water? آب بدون گاز (still) و گازدار (sparkling). برای یخ هم بگو: with ice / no ice." },
  { e: "🍰", cat: TIP_FOOD, t: "انعام را با «tip» و «keep the change» بگو", d: "Here's a tip for you. / Keep the change. در آمریکا انعام ۱۵ تا ۲۰ درصد است؛ در بریتانیا اختیاری و کمتر." },
  { e: "🧑‍🍳", cat: TIP_FOOD, t: "از خودت تعریف کن، نه از غذا", d: "This is delicious, thank you! درست است که «غذا» خوشمزه است، ولی جمله را به میزبان یا آشپز نسبت بده تا تعارف طبیعی‌تر شود." },
  { e: "🥡", cat: TIP_FOOD, t: "بسته‌بندی باقی‌مانده را بخواه", d: "Could I get this to go, please? / Could you wrap this up? در رستوران‌های بیرون‌بر و آمریکایی «to go» رایج‌ترین عبارت است." },
  { e: "📅", cat: TIP_FOOD, t: "رزرو میز را تلفنی بگو", d: "I'd like to reserve a table for four at seven. «for» برای تعداد نفرات و «at» برای ساعت؛ همین دو حرف اضافه کل جمله را می‌سازند." },
  { e: "🧂", cat: TIP_FOOD, t: "نظرت را با درجه بگو", d: "It's a bit too salty. / It's just right. «a bit too…» نرم‌تر از «too…» است و شکایت را مؤدبانه می‌کند." },

  // ── 🏥 سلامت، بدن و دکتر ────────────────────────────────────────────────
  { e: "🩺", cat: TIP_HEALTH, t: "درد را با «I have a…» بگو", d: "I have a headache. / I have a stomachache. / I have a fever. برای دردهای اسمی «have a» و برای درد عضوی «My … hurts» به کار می‌رود." },
  { e: "🤕", cat: TIP_HEALTH, t: "«درد دارد» را با hurts بگو", d: "My back hurts. / My leg hurts when I walk. برای عضو مفرد hurts و برای چند عضو hurt: My knees hurt." },
  { e: "⏳", cat: TIP_HEALTH, t: "مدت بیماری را با for بگو", d: "I've had this cough for three days. / I've been sick since Monday. for مدت و since نقطهٔ شروع؛ این دو با هم اشتباه نمی‌شوند." },
  { e: "💊", cat: TIP_HEALTH, t: "دستور دارو را دقیق بپرس", d: "How often should I take it? / How many times a day? / Before or after meals? این سه سؤال از خوردن داروی اشتباه جلوگیری می‌کند." },
  { e: "🚑", cat: TIP_HEALTH, t: "اورژانس را با جملهٔ کوتاه بگو", d: "I need an ambulance. / Call a doctor, please. / It's an emergency. در موقعیت اضطراری جمله‌های کوتاه و صریح بهتر جواب می‌دهند." },
  { e: "🧾", cat: TIP_HEALTH, t: "وقت گرفتن از مطب", d: "I'd like to make an appointment. / Is the doctor available on Tuesday? «available» یعنی وقت دارد؛ کلمهٔ کلیدی هر مکالمهٔ اداری است." },
  { e: "🤒", cat: TIP_HEALTH, t: "علائم را با سه جمله توصیف کن", d: "I feel dizzy. / I can't sleep well. / I have a sore throat. سه جملهٔ کوتاه، شرح حال کاملی به پزشک می‌دهد." },
  { e: "😷", cat: TIP_HEALTH, t: "«سرماخوردگی» و «آنفولانزا» را جدا کن", d: "I have a cold. (سرماخوردگی) / I have the flu. (آنفولانزا). cold با a و flu با the می‌آید؛ این تفاوت کوچک مهم است." },
  { e: "🩹", cat: TIP_HEALTH, t: "آسیب و شکستگی را بگو", d: "I hurt my ankle. / I think I broke my arm. / I sprained my wrist. «hurt» برای درد و «break» برای شکستگی به کار می‌رود." },
  { e: "💉", cat: TIP_HEALTH, t: "واکسن و آزمایش را بپرس", d: "Do I need a blood test? / Do I need a vaccination? برای سفر هم: Do I need any vaccinations before I travel?" },
  { e: "🦷", cat: TIP_HEALTH, t: "دندان‌پزشکی را با «ache» و «sensitive» بگو", d: "I have a toothache. / My tooth is sensitive to cold. «toothache» یک کلمه است و «a» می‌گیرد." },
  { e: "🏃", cat: TIP_HEALTH, t: "عادت سالم را انگلیسی بگو", d: "I work out three times a week. / I get enough sleep. / I eat less sugar. همین سه جمله، موضوع گفت‌وگوی سالم با هر کسی است." },

  // ── 🚗 مسیر، رانندگی و حمل‌ونقل ─────────────────────────────────────────
  { e: "🧭", cat: TIP_ROAD, t: "مسیر را با «How do I get to…» بپرس", d: "Excuse me, how do I get to the station? / Is it far from here? این دو جملهٔ شروع هر مسیرپرسی است." },
  { e: "🚌", cat: TIP_ROAD, t: "اتوبوس و مترو را با «the» بگو", d: "I take the bus. / I'm on the metro. وسیلهٔ نقلیهٔ عمومی همیشه با the می‌آید، ولی با پای پیاده: I go on foot." },
  { e: "🛑", cat: TIP_ROAD, t: "ایستگاه را بپرس", d: "Which stop is for the museum? / Where do I get off? «get off» برای پیاده شدن و «get on» برای سوار شدن است." },
  { e: "🚕", cat: TIP_ROAD, t: "تاکسی گرفتن را بگو", d: "Could you call a taxi for me? / Are you free? / To this address, please. سه جملهٔ کوتاه برای هر تاکسی در هر شهری." },
  { e: "🅿️", cat: TIP_ROAD, t: "پارک کردن را بپرس", d: "Is there parking nearby? / Can I park here? «nearby» یعنی همین حوالی؛ قید رایج و کوتاه." },
  { e: "⛽", cat: TIP_ROAD, t: "بنزین و شارژ را بگو", d: "Fill it up, please. / Could you check the tyres? برای ماشین برقی: Where is the charging station?" },
  { e: "🗺️", cat: TIP_ROAD, t: "آدرس دادن را با سه بخش بگو", d: "Go straight, turn left at the bank, then take the second right. ترتیب: مسیر مستقیم → پیچ → نشانه. همین سه بخش کافی است." },
  { e: "🚦", cat: TIP_ROAD, t: "چراغ راهنما و تقاطع را بشناس", d: "traffic light چراغ، crossroads تقاطع، roundabout میدان، zebra crossing خط عابر. هر چهار واژه در آزمون رانندگی و مکالمهٔ شهری می‌آید." },
  { e: "⏱️", cat: TIP_ROAD, t: "مدت سفر را با «take» بگو", d: "It takes twenty minutes by bus. / The trip takes an hour. ساختار «It takes + زمان + to…» برای هر مدتی کار می‌کند." },
  { e: "🚆", cat: TIP_ROAD, t: "بلیت قطار را بخر", d: "A return ticket to London, please. (رفت‌وبرگشت) / A single ticket. (یک‌طرفه). در آمریکا round-trip و one-way می‌گویند." },
  { e: "🛫", cat: TIP_ROAD, t: "فرودگاه را با چهار جمله اداره کن", d: "Where is the check-in desk? / I'd like a window seat. / How long is the delay? / Where is the gate? همین چهار جمله کافی است." },
  { e: "🚗", cat: TIP_ROAD, t: "کرایه و مقصد را تأیید کن", d: "How much is it to the airport? / Could you drop me off here? «drop off» یعنی پیاده کردن؛ در تاکسی پرکاربرد است." },

  // ── 🏠 خانه، خانواده و مهمانی ───────────────────────────────────────────
  { e: "🏠", cat: TIP_HOME, t: "خانه‌ات را با «There is / There are» توصیف کن", d: "There is a small garden behind our house. / There are two bedrooms upstairs. اول «چیست» بعد «کجاست»؛ همین ترتیب طبیعی است." },
  { e: "👨‍👩‍👧", cat: TIP_HOME, t: "خانواده را با «have» و «there are» بگو", d: "I have one brother. / There are four people in my family. برای تعداد اعضا هر دو ساختار درست است؛ کوتاه‌تر را انتخاب کن." },
  { e: "🧹", cat: TIP_HOME, t: "کارهای خانه را با فعل + مفعول بگو", d: "I do the dishes. / I make the bed. / I take out the rubbish. هر کار یک ترکیب ثابت دارد؛ آن را کامل حفظ کن." },
  { e: "🛋️", cat: TIP_HOME, t: "اتاق‌ها و وسایل را با «in / on / under» بگو", d: "The keys are on the table. / The cat is under the chair. / The milk is in the fridge. حرف اضافه را همراه وسیله حفظ کن." },
  { e: "🎉", cat: TIP_HOME, t: "دعوت کردن را با «Would you like to…» بگو", d: "Would you like to come to dinner on Friday? / We're having a small party. دعوت مؤدبانه با «Would you like» شروع می‌شود." },
  { e: "🎁", cat: TIP_HOME, t: "هدیه دادن و تشکر را بگو", d: "This is for you. / I hope you like it. / Thank you so much! سه جملهٔ کوتاه که کل تعارف را پوشش می‌دهد." },
  { e: "🍲", cat: TIP_HOME, t: "میزبان و مهمان را بگو", d: "Help yourself! / Would you like some more? / I'm full, thank you. «Help yourself» یعنی «تعارف نکن» و در هر مهمانی به کار می‌آید." },
  { e: "🧺", cat: TIP_HOME, t: "لباس و شست‌وشو را بگو", d: "I need to do the laundry. / Hang the clothes outside. / Fold them, please. سه فعل laundry، hang و fold کل چرخه را می‌سازد." },
  { e: "🔒", cat: TIP_HOME, t: "قفل و چراغ را با امری مؤدبانه بگو", d: "Don't forget to lock the door. / Could you turn off the lights? امری با «Don't forget» نرم و با «Could you» مؤدبانه می‌شود." },
  { e: "🛠️", cat: TIP_HOME, t: "خرابی خانه را گزارش کن", d: "The tap is leaking. / The light doesn't work. / The heater is broken. سه ساختار ثابت برای هر خرابی." },
  { e: "🧑‍🤝‍🧑", cat: TIP_HOME, t: "همسایه را با «next door» بگو", d: "My neighbour lives next door. / They live across the street. «next door» و «across the street» دو قید مکان پرکاربردند." },
  { e: "🕰️", cat: TIP_HOME, t: "برنامهٔ روزانه را با «usually» و «after» بگو", d: "I usually have breakfast at seven. / After dinner I study English. قید تکرار + جملهٔ کوتاه، روزت را قابل‌بیان می‌کند." },

  // ── 🎒 مدرسه، دانشگاه و کلاس ────────────────────────────────────────────
  { e: "🙋", cat: TIP_SCHOOL, t: "چهار جملهٔ کلاس را با نقشش حفظ کن", d: "برای معنی: What does … mean? برای تکرار: Could you repeat that? برای نوشتن: Could you write it on the board? برای وقت: Could I have a minute? هر جمله را با نقشش حفظ کن." },
  { e: "📝", cat: TIP_SCHOOL, t: "تکلیف را با «have to / need to» بگو", d: "I have to finish my homework. / I need to read three pages. «have to» الزام و «need to» نیاز را نشان می‌دهد." },
  { e: "📚", cat: TIP_SCHOOL, t: "درس و امتحان را با «for» بگو", d: "I'm studying for the exam. / We have a test on Monday. «study for» ثابت است؛ هرگز «study to» نگو." },
  { e: "🎓", cat: TIP_SCHOOL, t: "رشته و مدرک را بگو", d: "I'm studying engineering. / I got a degree in law. / I'm in my second year. برای سال تحصیلی «in my … year» به کار می‌رود." },
  { e: "👩‍🏫", cat: TIP_SCHOOL, t: "از معلم مؤدبانه سؤال کن", d: "Could you explain this again, please? / I have a question about the last part. سؤال با «I have a question about…» شروع شود، مؤدبانه‌تر است." },
  { e: "🧑‍🎓", cat: TIP_SCHOOL, t: "هم‌کلاسی و گروه را بگو", d: "Let's work together. / Can I join your group? / We have a group project. گروه‌بندی کلاس با همین سه جمله شروع می‌شود." },
  { e: "📖", cat: TIP_SCHOOL, t: "خلاصه و مرور را با «go over» بگو", d: "Let's go over the notes. / I reviewed the chapter twice. «go over» یعنی مرور کردن؛ در کلاس و دانشگاه رایج است." },
  { e: "🗓️", cat: TIP_SCHOOL, t: "مهلت و ددلاین را بپرس", d: "When is the deadline? / Is there an extension? / It's due on Friday. «due» برای مهلت و «deadline» برای آخرین روز است." },
  { e: "✏️", cat: TIP_SCHOOL, t: "نمره و نتیجه را بگو", d: "I got a good mark. / I passed the exam. / I failed the test. «pass» و «fail» فعل‌اند و «mark» اسم نمره." },
  { e: "🧮", cat: TIP_SCHOOL, t: "ریاضی و علوم را با فعل‌های دقیق بگو", d: "Solve the problem. / Draw a graph. / Write the answer. هر دستور یک فعل مشخص دارد؛ جای هم به کار نبر." },
  { e: "🗣️", cat: TIP_SCHOOL, t: "ارائه دادن را با «present» بگو", d: "I'm going to present my project. / My presentation takes five minutes. «present» فعل و «presentation» اسم است." },
  { e: "🎒", cat: TIP_SCHOOL, t: "لوازم مدرسه را با «I forgot…» بگو", d: "I forgot my notebook. / Can I borrow a pen? «borrow» یعنی قرض گرفتن و «lend» یعنی قرض دادن؛ جای هم نمی‌آیند." },

  // ── 🌦️ هوا، فصل و طبیعت ────────────────────────────────────────────────
  { e: "🌤️", cat: TIP_WEATHER, t: "هوا را با «It's» بگو", d: "It's sunny today. / It's very cold. برای هوا همیشه فاعل «it» است؛ هرگز نگو «The weather is cold today» که طولانی است." },
  { e: "🌧️", cat: TIP_WEATHER, t: "باران و برف را با فعل بگو", d: "It's raining. / It's snowing. / It rained all night. اسم rain و snow با «It's» و فعل ing می‌آید." },
  { e: "🌡️", cat: TIP_WEATHER, t: "دما را با «degrees» بگو", d: "It's twenty degrees today. / It's minus five. برای زیر صفر «minus» و برای بالای صفر فقط عدد را بگو." },
  { e: "🍂", cat: TIP_WEATHER, t: "فصل‌ها را با «in» بگو", d: "in spring, in summer, in autumn, in winter. با فصل همیشه «in» و بدون حرف تعریف." },
  { e: "🌪️", cat: TIP_WEATHER, t: "باد و طوفان را توصیف کن", d: "It's very windy. / There was a storm last night. / The wind is strong. اسم windy صفت است و storm اسم." },
  { e: "☀️", cat: TIP_WEATHER, t: "پیش‌بینی هوا را بپرس", d: "What's the weather like tomorrow? / What's the forecast? «What's … like» ساختار ثابت پرسیدن توصیف است." },
  { e: "🏖️", cat: TIP_WEATHER, t: "طبیعت را با «there is» توصیف کن", d: "There is a lake near the village. / The beach is clean. برای مکان‌های طبیعی از there is/are و صفت‌های ساده استفاده کن." },
  { e: "🌳", cat: TIP_WEATHER, t: "محیط زیست را با «should» بگو", d: "We should protect the environment. / We shouldn't waste water. «should» برای توصیهٔ عمومی و اخلاقی به کار می‌رود." },
  { e: "🐦", cat: TIP_WEATHER, t: "حیوانات را با «there are» و مکان بگو", d: "There are birds in the tree. / I saw a fox near the river. ترتیب: تعداد → حیوان → مکان." },
  { e: "🌊", cat: TIP_WEATHER, t: "دریا و ساحل را بگو", d: "The sea is calm today. / The waves are big. / We sat on the beach. calm و big صفت‌های پرکاربرد دریا هستند." },
  { e: "🌄", cat: TIP_WEATHER, t: "غروب و طلوع را بگو", d: "The sun is rising. / The sun is setting. / It's getting dark. «getting + صفت» یعنی «دارد … می‌شود»." },
  { e: "🧥", cat: TIP_WEATHER, t: "پوشش مناسب هوا را توصیه کن", d: "Take an umbrella. / Wear a warm coat. / You'll need a hat. برای هوا، فعل‌های take و wear و need کافی است." },

  // ── ❤️ احساسات، شخصیت و رابطه ───────────────────────────────────────────
  { e: "😊", cat: TIP_FEEL, t: "احساس را با «I feel» بگو", d: "I feel happy. / I feel tired. / I feel nervous. «feel + صفت» ساده‌ترین و طبیعی‌ترین راه بیان حال است." },
  { e: "😢", cat: TIP_FEEL, t: "«غمگین» و «ناراحت» را با «sad about» بگو", d: "I'm sad about the news. / I'm upset about what happened. حرف اضافهٔ feelings همیشه «about» است." },
  { e: "😡", cat: TIP_FEEL, t: "عصبانی بودن را نرم بگو", d: "I'm a bit annoyed. / That really bothers me. «a bit» شدت را کم می‌کند و شکایت را مؤدبانه‌تر می‌کند." },
  { e: "😍", cat: TIP_FEEL, t: "علاقه را با «I'm into» بگو", d: "I'm into music. / I'm really into football. «be into» یعنی علاقه‌مند بودن؛ غیررسمی و بسیار رایج." },
  { e: "🤝", cat: TIP_FEEL, t: "شخصیت را با صفت‌های درست بگو", d: "She is kind and patient. / He is a bit shy. صفت شخصیت با «be» می‌آید و برای تخفیف «a bit» اضافه کن." },
  { e: "💬", cat: TIP_FEEL, t: "نظر دادن را با «I think» بگو", d: "I think it's a good idea. / In my opinion, … / I'm not sure about that. سه سطح قطعیت برای هر بحث." },
  { e: "🙏", cat: TIP_FEEL, t: "عذرخواهی و پذیرش آن", d: "I'm really sorry about that. / That's okay, don't worry. عذرخواهی کوتاه + پذیرش کوتاه؛ هر دو را با هم یاد بگیر." },
  { e: "🎉", cat: TIP_FEEL, t: "تهنیت را با «Congratulations on…» بگو", d: "Congratulations on your new job! / Well done! / Good luck! «on» بعد از congratulations حرف اضافهٔ ثابت است." },
  { e: "🤗", cat: TIP_FEEL, t: "دلجویی کردن را بگو", d: "I'm sorry to hear that. / I hope you feel better soon. / Let me know if you need anything. سه جملهٔ همدلی." },
  { e: "🗣️", cat: TIP_FEEL, t: "دعوت و پیشنهاد را با «Why don't we…» بگو", d: "Why don't we go for a walk? / How about tonight? «Why don't we» و «How about» دو قالب پیشنهاد غیررسمی‌اند." },
  { e: "🧠", cat: TIP_FEEL, t: "استرس و آرامش را بگو", d: "I'm stressed about the exam. / I need to relax. / Take it easy. «take it easy» یعنی آرام باش؛ در هر گفت‌وگو کاربرد دارد." },
  { e: "❤️", cat: TIP_FEEL, t: "رابطه را با «get on well» بگو", d: "I get on well with my sister. / We're close friends. «get on well with» یعنی رابطهٔ خوب داشتن." },

  // ── 🏢 کار، مصاحبه و محیط اداری ─────────────────────────────────────────
  { e: "💼", cat: TIP_WORK, t: "خودت را در مصاحبه معرفی کن", d: "I'm a nurse with five years of experience. / I work as a teacher. «work as» برای شغل و «work in» برای حوزه: I work in sales." },
  { e: "🎤", cat: TIP_WORK, t: "نقطهٔ قوت را با «good at» بگو", d: "I'm good at working in a team. / I'm good at solving problems. بعد از «good at» همیشه اسم یا ing می‌آید." },
  { e: "📧", cat: TIP_WORK, t: "ایمیل را با سه بخش بنویس", d: "موضوع کوتاه → یک پاراگراف کوتاه → Best regards. برای درخواست: Could you please…? برای پیگیری: I'm writing to follow up on…" },
  { e: "🤝", cat: TIP_WORK, t: "جلسه را با عبارت‌های ثابت بگردان", d: "Let's get started. / What do you think? / Could you clarify that? / Let's move on. چهار جمله برای شروع، پرسش، توضیح و ادامه." },
  { e: "📞", cat: TIP_WORK, t: "تماس کاری را حرفه‌ای شروع کن", d: "Hello, this is Sara from Lingo. / Could I speak to Mr. Karimi? / Could you hold on a moment? سه جملهٔ استاندارد تلفن کاری." },
  { e: "🗓️", cat: TIP_WORK, t: "قرار کاری را تنظیم کن", d: "Are you available on Tuesday at ten? / Does that work for you? / I'll send you an invitation. سه جملهٔ کامل یک قرار." },
  { e: "📊", cat: TIP_WORK, t: "گزارش دادن را با زمان‌های دقیق بگو", d: "We finished the project ahead of schedule. / The report is due on Friday. «ahead of schedule» یعنی جلوتر از برنامه." },
  { e: "⬆️", cat: TIP_WORK, t: "ارتقا و مسئولیت را بگو", d: "I was promoted to manager. / I'm in charge of the team. «in charge of» یعنی مسئولِ؛ عبارت کلیدی محیط کاری." },
  { e: "⏰", cat: TIP_WORK, t: "مرخصی و اضافه‌کاری را بپرس", d: "I'd like to take a day off. / Do I need to work overtime? / Can I leave early today? سه درخواست رایج اداری." },
  { e: "🧾", cat: TIP_WORK, t: "فاکتور و پرداخت را بگو", d: "Could you send me the invoice? / Payment is due in thirty days. «due in» برای مهلت پرداخت و «invoice» برای فاکتور است." },
  { e: "👥", cat: TIP_WORK, t: "همکار و مدیر را با «colleague» بگو", d: "My colleague helped me with the report. / I report to the manager. «colleague» همکار و «report to» زیر نظر کسی کار کردن است." },
  { e: "💬", cat: TIP_WORK, t: "مخالفت مؤدبانه در جلسه", d: "I see your point, but… / I'm not sure that would work. / Could we look at another option? سه جمله برای مخالفت بدون درگیری." },
];
