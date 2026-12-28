import { PHRASAL_VERBS_MORE } from "./phrasal-verbs-more";
import { PHRASAL_VERBS_MORE2 } from "./phrasal-more2";
import { PHRASAL_VERBS_MORE3 } from "./phrasal-verbs-more3";

export type PhrasalVerb = {
  en: string;
  fa: string;
  meaning: string;
  exEn: string;
  exFa: string;
  emoji: string;
  level: "پایه" | "متوسط" | "پیشرفته";
  base: string;
};

const P = (
  en: string, fa: string, meaning: string, exEn: string, exFa: string,
  emoji: string, level: PhrasalVerb["level"],
): PhrasalVerb => ({ en, fa, meaning, exEn, exFa, emoji, level, base: en.split(" ")[0] });

export const PHRASAL_LEVELS = ["همه", "پایه", "متوسط", "پیشرفته"] as const;

/**
 * ۱۲۸ فعل عبارتی پرکاربرد که در صفحهٔ اصطلاح‌ها (۳۲ فعل عبارتی) وجود ندارند.
 * هر کدام: معنی، توضیح کوتاه، مثال انگلیسی و فارسی.
 */
const PHRASAL_VERBS_BASE: PhrasalVerb[] = [
  // get
  P("get on", "سوار شدن", "سوار اتوبوس، قطار یا هواپیما شدن", "Get on the bus, it's leaving!", "سوار اتوبوس شو، دارد می‌رود!", "🚌", "پایه"),
  P("get off", "پیاده شدن", "از وسیلهٔ نقلیه پیاده شدن", "We get off at the next stop.", "ایستگاه بعد پیاده می‌شویم.", "🚏", "پایه"),
  P("get over", "بهبود یافتن / غلبه کردن", "از بیماری یا ناراحتی عبور کردن", "She got over her cold in two days.", "او در دو روز سرما را رد کرد.", "💪", "متوسط"),
  P("get together", "دور هم جمع شدن", "جمع شدن با دوستان یا خانواده", "Let's get together on Friday.", "بیا جمعه دور هم جمع شویم.", "👫", "پایه"),
  P("get back", "برگشتن / پس گرفتن", "بازگشتن به جایی", "What time did you get back?", "چه ساعتی برگشتی؟", "🔙", "پایه"),
  P("get in", "وارد شدن", "وارد ماشین یا خانه شدن", "Get in the car, it's raining.", "سوار ماشین شو، باران می‌آید.", "🚗", "پایه"),
  P("get away", "فرار کردن / دور شدن", "از جایی یا کسی فرار کردن", "The bird got away from the cat.", "پرنده از دست گربه فرار کرد.", "🏃", "متوسط"),
  P("get rid of", "خلاص شدن از", "چیزی را دور انداختن یا از شرش راحت شدن", "I need to get rid of these old shoes.", "باید از این کفش‌های کهنه خلاص شوم.", "🗑️", "متوسط"),
  // take
  P("take up", "شروع کردن (سرگرمی)", "سرگرمی یا عادت تازه را آغاز کردن", "She took up painting last year.", "او سال پیش نقاشی را شروع کرد.", "🎨", "متوسط"),
  P("take over", "تحویل گرفتن / تصاحب کردن", "کنترل کاری را به دست گرفتن", "A new manager took over the company.", "مدیر جدید شرکت را تحویل گرفت.", "💼", "متوسط"),
  P("take after", "شبیه بودن", "شبیه پدر، مادر یا فامیل بودن", "He takes after his father.", "او شبیه پدرش است.", "👨", "متوسط"),
  P("take part in", "شرکت کردن", "در فعالیتی حاضر شدن", "Will you take part in the race?", "در مسابقه شرکت می‌کنی؟", "🏅", "متوسط"),
  P("take place", "اتفاق افتادن", "رویدادی رخ دادن", "The party will take place at 7.", "جشن ساعت ۷ برگزار می‌شود.", "📍", "متوسط"),
  P("take back", "پس گرفتن / پس بردن", "چیزی را به فروشگاه یا جای اول برگرداندن", "This shirt is too small; I'll take it back.", "این پیراهن کوچک است؛ پسش می‌برم.", "🔄", "پایه"),
  // look
  P("look up", "جستجو کردن / بالا نگاه کردن", "معنی چیزی را پیدا کردن", "Look up the word in a dictionary.", "معنی کلمه را در دیکشنری پیدا کن.", "🔎", "پایه"),
  P("look into", "بررسی کردن", "موضوعی را دقیق بررسی کردن", "The police are looking into the case.", "پلیس در حال بررسی پرونده است.", "🕵️", "متوسط"),
  P("look out", "مراقب بودن", "هشدار برای احتیاط", "Look out! There's a car!", "مواظب باش! ماشین!", "⚠️", "پایه"),
  P("look up to", "الگو گرفتن از", "کسی را محترم و الگو دانستن", "I look up to my grandfather.", "من پدربزرگم را الگو می‌دانم.", "🌟", "متوسط"),
  P("look down on", "دست‌کم گرفتن", "کسی را پایین‌تر دیدن", "Never look down on others.", "هرگز دیگران را دست‌کم نگیر.", "🙅", "متوسط"),
  // come
  P("come back", "برگشتن", "به جایی بازگشتن", "Come back before dark.", "قبل از تاریکی برگرد.", "🔙", "پایه"),
  P("come out", "بیرون آمدن / منتشر شدن", "از جایی بیرون آمدن؛ کتاب یا فیلم منتشر شدن", "The new game comes out next week.", "بازی جدید هفتهٔ بعد منتشر می‌شود.", "📀", "پایه"),
  P("come up with", "به ذهن رسیدن / ساختن", "ایده یا راه‌حل تازه پیدا کردن", "She came up with a great idea.", "او ایدهٔ عالی به ذهنش رسید.", "💡", "متوسط"),
  P("come over", "سر زدن / آمدن", "به خانهٔ کسی آمدن", "Come over for dinner tonight.", "امشب برای شام بیا خانهٔ ما.", "🏠", "پایه"),
  P("come across", "اتفاقی برخوردن", "چیزی یا کسی را تصادفی دیدن", "I came across an old photo.", "به یک عکس قدیمی برخوردم.", "📷", "متوسط"),
  P("come along", "همراه آمدن / پیشرفت کردن", "با کسی آمدن", "Can I come along?", "می‌توانم همراهتان بیایم؟", "🚶", "پایه"),
  // go
  P("go on", "ادامه دادن", "کاری را ادامه دادن", "Please go on with your story.", "لطفاً داستانت را ادامه بده.", "▶️", "پایه"),
  P("go back", "برگشتن", "به جای قبلی بازگشتن", "I want to go back home.", "می‌خواهم برگردم خانه.", "🔙", "پایه"),
  P("go up", "بالا رفتن", "بالا رفتن قیمت، دما یا طبقه", "Prices go up every year.", "قیمت‌ها هر سال بالا می‌رود.", "📈", "پایه"),
  P("go down", "پایین رفتن", "کاهش یافتن", "The temperature went down at night.", "دما شب پایین آمد.", "📉", "پایه"),
  P("go after", "دنبال چیزی رفتن", "تلاش برای به دست آوردن", "He went after his dream.", "او دنبال رؤیایش رفت.", "🎯", "متوسط"),
  P("go ahead", "جلو رفتن / ادامه دادن", "اجازه خواستن یا شروع کردن", "Go ahead, ask your question.", "بفرمایید، سوالتان را بپرسید.", "👍", "پایه"),
  P("go through", "تجربه کردن / مرور کردن", "دورهٔ سختی را گذراندن", "She went through a hard time.", "او دوران سختی را گذراند.", "🌧️", "متوسط"),
  P("go off", "زنگ خوردن / منفجر شدن", "زنگ ساعت یا دستگاه به صدا درآمدن", "My alarm went off at 6.", "زنگ ساعتم ساعت ۶ به صدا درآمد.", "⏰", "متوسط"),
  P("go over", "مرور کردن", "چیزی را دوباره بررسی کردن", "Let's go over the lesson again.", "بیا درس را دوباره مرور کنیم.", "📖", "متوسط"),
  // turn
  P("turn up", "زیاد کردن صدا / پیدا شدن", "بلندتر کردن صدا", "Turn up the music!", "صدای موسیقی را زیاد کن!", "🔊", "پایه"),
  P("turn down", "کم کردن صدا / رد کردن", "پایین آوردن صدا یا رد کردن پیشنهاد", "Turn down the TV, please.", "لطفاً صدای تلویزیون را کم کن.", "🔉", "پایه"),
  P("turn into", "تبدیل شدن", "به چیزی دیگر تغییر کردن", "The frog turned into a prince.", "قورباغه به شاهزاده تبدیل شد.", "🐸", "متوسط"),
  P("turn back", "برگشتن", "از راه برگشتن", "It's too late to turn back.", "برای برگشتن خیلی دیر است.", "↩️", "متوسط"),
  P("turn out", "از آب درآمدن", "نتیجه‌اش چیزی شدن", "The film turned out to be great.", "فیلم خیلی خوب از آب درآمد.", "🎬", "متوسط"),
  // put
  P("put off", "به تعویق انداختن", "کاری را به زمان دیگر موکول کردن", "Don't put off your homework.", "تکالیفت را عقب نینداز.", "⏳", "متوسط"),
  P("put up", "نصب کردن / مقاومت کردن", "چیزی را روی دیوار نصب کردن", "We put up some pictures.", "ما چند عکس روی دیوار نصب کردیم.", "🖼️", "متوسط"),
  P("put up with", "تحمل کردن", "چیز آزاردهنده را تحمل کردن", "I can't put up with this noise.", "این سر و صدا را تحمل نمی‌کنم.", "😤", "پیشرفته"),
  P("put down", "زمین گذاشتن", "چیزی را از دست روی سطح گذاشتن", "Put down your bag.", "کیفت را زمین بگذار.", "🎒", "پایه"),
  P("put out", "خاموش کردن / بیرون گذاشتن", "آتش یا سیگار را خاموش کردن", "Put out the fire!", "آتش را خاموش کن!", "🔥", "متوسط"),
  P("put together", "سرهم کردن", "قطعات را کنار هم گذاشتن", "We put the puzzle together.", "ما پازل را سرهم کردیم.", "🧩", "متوسط"),
  // make
  P("make up", "ساختن / جبران کردن / آرایش کردن", "داستان یا بهانه ساختن", "He made up an excuse.", "او یک بهانه ساخت.", "🎭", "متوسط"),
  P("make out", "فهمیدن / تشخیص دادن", "با سختی دیدن یا شنیدن", "I can't make out what he says.", "نمی‌فهمم چه می‌گوید.", "👂", "پیشرفته"),
  P("make it", "رسیدن / موفق شدن", "به موقع رسیدن یا موفق شدن", "I will make it to the party.", "خودم را به مهمانی می‌رسانم.", "🎉", "پایه"),
  // give
  P("give back", "پس دادن", "چیزی را به صاحبش برگرداندن", "Give back my pen!", "خودکارم را پس بده!", "🔄", "پایه"),
  P("give in", "تسلیم شدن", "به خواستهٔ کسی تن دادن", "He gave in and said yes.", "او تسلیم شد و بله گفت.", "🏳️", "متوسط"),
  P("give away", "بخشیدن / افشا کردن", "چیزی را مجانی دادن", "She gave away her old toys.", "او اسباب‌بازی‌های کهنه‌اش را بخشید.", "🎁", "متوسط"),
  P("give out", "توزیع کردن", "چیزی را بین مردم پخش کردن", "They gave out free water.", "آن‌ها آب مجانی پخش کردند.", "🥤", "متوسط"),
  // run
  P("run into", "اتفاقی دیدن", "کسی را تصادفی ملاقات کردن", "I ran into my teacher at the mall.", "در پاساژ تصادفی معلمم را دیدم.", "🎯", "متوسط"),
  P("run away", "فرار کردن", "از جایی گریختن", "The dog ran away.", "سگ فرار کرد.", "🐕", "پایه"),
  P("run over", "زیر گرفتن", "ماشین از روی چیزی رد شدن", "A car almost ran over the cat.", "یک ماشین تقریباً گربه را زیر گرفت.", "🚗", "پیشرفته"),
  // break
  P("break up", "جدا شدن / تمام شدن", "رابطه یا گروه از هم پاشیدن", "They broke up last month.", "آن‌ها ماه پیش از هم جدا شدند.", "💔", "متوسط"),
  P("break in", "وارد شدن با زور", "با شکستن در وارد خانه شدن", "Someone broke in last night.", "دیشب کسی به زور وارد شد.", "🚪", "متوسط"),
  P("break out", "شروع شدن ناگهانی", "آتش یا جنگ ناگهان آغاز شدن", "A fire broke out in the kitchen.", "آتش‌سوزی در آشپزخانه شروع شد.", "🔥", "متوسط"),
  P("break into", "دستبرد زدن", "به جایی دزدی کردن", "Thieves broke into the shop.", "دزدها به مغازه دستبرد زدند.", "🥷", "پیشرفته"),
  // bring
  P("bring up", "بزرگ کردن / مطرح کردن", "بچه را بزرگ کردن؛ موضوعی را مطرح کردن", "She brought up three children.", "او سه فرزند را بزرگ کرد.", "👩‍👧", "متوسط"),
  P("bring back", "پس آوردن / یادآوری", "چیزی را برگرداندن", "Bring back my book, please.", "لطفاً کتابم را پس بیاور.", "🔄", "پایه"),
  P("bring about", "باعث شدن", "تغییر یا نتیجه‌ای ایجاد کردن", "The new law brought about many changes.", "قانون جدید تغییرات زیادی ایجاد کرد.", "🌐", "پیشرفته"),
  // call
  P("call off", "لغو کردن", "برنامه‌ای را لغو کردن", "They called off the match.", "آن‌ها مسابقه را لغو کردند.", "📵", "متوسط"),
  P("call back", "پس تماس گرفتن", "دوباره تلفن زدن", "I'll call you back in five minutes.", "پنج دقیقه دیگر دوباره بهت زنگ می‌زنم.", "📞", "پایه"),
  P("call on", "سر زدن / درخواست کردن", "از کسی خواستن", "The teacher called on me to answer.", "معلم از من خواست جواب بدهم.", "🙋", "متوسط"),
  P("call for", "نیاز داشتن", "چیزی را لازم داشتن", "This situation calls for patience.", "این وضعیت صبر لازم دارد.", "🧘", "پیشرفته"),
  // carry
  P("carry on", "ادامه دادن", "به کار ادامه دادن", "Carry on with your work.", "به کارت ادامه بده.", "▶️", "متوسط"),
  P("carry out", "انجام دادن", "دستور یا طرحی را اجرا کردن", "They carried out the plan.", "آن‌ها طرح را اجرا کردند.", "✅", "متوسط"),
  // keep
  P("keep on", "ادامه دادن", "بی‌وقفه ادامه دادن", "Keep on trying!", "به تلاش ادامه بده!", "🔁", "پایه"),
  P("keep up with", "همگام شدن", "هم‌سرعت شدن با کسی", "She keeps up with her classmates.", "او با هم‌کلاسی‌هایش همگام است.", "🏃", "متوسط"),
  P("keep away from", "دور ماندن", "از چیزی دور بودن", "Keep away from the fire.", "از آتش دور بمان.", "🚫", "پایه"),
  // hold
  P("hold on", "صبر کردن / منتظر ماندن", "لحظه‌ای منتظر ماندن", "Hold on, I'm coming.", "صبر کن، دارم می‌آیم.", "✋", "پایه"),
  P("hold up", "بالا نگه داشتن / تأخیر", "بالا نگه داشتن؛ معطل کردن", "Hold up your hand.", "دستت را بالا نگه دار.", "🙌", "متوسط"),
  P("hold back", "بازداشتن", "جلوی کسی یا چیزی را گرفتن", "Don't hold back your tears.", "اشک‌هایت را حبس نکن.", "🤐", "پیشرفته"),
  // stand
  P("stand for", "نماد بودن / تحمل کردن", "نمایش دادن چیزی", "What does UN stand for?", "UN مخفف چیست؟", "🏛️", "متوسط"),
  P("stand by", "حمایت کردن", "کنار کسی ماندن", "I will stand by you.", "من کنارت می‌مانم.", "🤝", "متوسط"),
  P("stand out", "متمایز بودن", "در میان جمع به چشم آمدن", "Her red dress stood out.", "پیراهن قرمزش به چشم آمد.", "✨", "متوسط"),
  // fall
  P("fall apart", "از هم پاشیدن", "خراب شدن یا فروپاشی", "The old chair fell apart.", "صندلی کهنه از هم پاشید.", "🪑", "متوسط"),
  P("fall behind", "عقب ماندن", "از جمع عقب افتادن", "Don't fall behind in your studies.", "در درست از بقیه عقب نمان.", "🐢", "متوسط"),
  P("fall in love", "عاشق شدن", "دلبسته شدن", "They fell in love at first sight.", "آن‌ها در نگاه اول عاشق شدند.", "❤️", "پایه"),
  // cut
  P("cut off", "قطع کردن", "ارتباط یا برق را قطع کردن", "The phone got cut off.", "تلفن قطع شد.", "✂️", "متوسط"),
  P("cut down on", "کم کردن مصرف", "مصرف چیزی را کاهش دادن", "You should cut down on sugar.", "باید مصرف شکر را کم کنی.", "🍬", "متوسط"),
  P("cut out", "بریدن / حذف کردن", "چیزی را با قیچی بریدن", "Cut out the picture.", "عکس را ببر.", "✂️", "پایه"),
  // pass
  P("pass away", "فوت کردن", "درگذشتن (محترمانه)", "His grandfather passed away last year.", "پدربزرگش سال پیش فوت کرد.", "🕊️", "متوسط"),
  P("pass out", "غش کردن", "از هوش رفتن", "She passed out from the heat.", "او از گرما غش کرد.", "😵", "متوسط"),
  P("pass on", "منتقل کردن", "چیزی را به دیگری دادن", "Please pass on the message.", "لطفاً پیام را برسان.", "📨", "متوسط"),
  // point
  P("point out", "تذکر دادن", "چیزی را به توجه دیگری آوردن", "She pointed out my mistake.", "او اشتباهم را نشانم داد.", "👉", "متوسط"),
  P("point at", "اشاره کردن", "با انگشت نشان دادن", "Don't point at people.", "با انگشت به مردم اشاره نکن.", "☝️", "پایه"),
  // pull
  P("pull over", "کنار زدن ماشین", "ماشین را به کنار جاده بردن", "The police asked me to pull over.", "پلیس از من خواست کنار بزنم.", "🚓", "متوسط"),
  P("pull off", "موفق شدن (کار سخت)", "کار دشواری را انجام دادن", "They pulled off a great show.", "آن‌ها نمایش بزرگی اجرا کردند.", "🎪", "پیشرفته"),
  // throw
  P("throw away", "دور انداختن", "چیزی را به زباله انداختن", "Don't throw away that box.", "آن جعبه را دور نریز.", "🗑️", "پایه"),
  P("throw up", "استفراغ کردن", "بالا آوردن", "He threw up after the ride.", "او بعد از بازی بالا آورد.", "🤢", "متوسط"),
  // try
  P("try on", "پرو کردن", "لباس را برای امتحان پوشیدن", "Can I try on this jacket?", "می‌توانم این کاپشن را پرو کنم؟", "👕", "پایه"),
  P("try out", "امتحان کردن", "چیزی را برای اولین بار آزمودن", "Let's try out the new game.", "بیا بازی جدید را امتحان کنیم.", "🎮", "پایه"),
  // wear
  P("wear out", "فرسوده شدن", "کهنه و مستعمل شدن", "My shoes wore out quickly.", "کفش‌هایم زود فرسوده شد.", "👟", "متوسط"),
  // hand
  P("hand in", "تحویل دادن", "تکلیف یا برگه را دادن", "Hand in your homework.", "تکالیفت را تحویل بده.", "📄", "پایه"),
  P("hand out", "پخش کردن", "چیزی را بین افراد پخش کردن", "The teacher handed out books.", "معلم کتاب‌ها را پخش کرد.", "📚", "پایه"),
  // move
  P("move in", "اسباب‌کشی به خانهٔ جدید", "به خانهٔ جدید رفتن", "We moved in last week.", "هفتهٔ پیش اسباب‌کشی کردیم.", "📦", "پایه"),
  P("move out", "از خانه بیرون رفتن", "خانه را ترک کردن", "They moved out yesterday.", "آن‌ها دیروز از خانه رفتند.", "🚚", "پایه"),
  P("move on", "به مرحلهٔ بعد رفتن", "از موضوعی گذشتن", "Let's move on to the next lesson.", "بیا برویم درس بعدی.", "⏭️", "متوسط"),
  // drop
  P("drop off", "پیاده کردن / تحویل دادن", "کسی را سر راه پیاده کردن", "Can you drop me off at school?", "می‌توانی مرا سر راه مدرسه پیاده کنی؟", "🚗", "پایه"),
  P("drop out", "ترک تحصیل کردن", "تحصیل را رها کردن", "He dropped out of school.", "او مدرسه را رها کرد.", "🎓", "متوسط"),
  // pay
  P("pay back", "پس دادن پول", "قرض را برگرداندن", "I'll pay you back tomorrow.", "فردا پولت را پس می‌دهم.", "💵", "پایه"),
  P("pay off", "تسویه کردن / به صرفه بودن", "قرض را کامل دادن", "We paid off the loan.", "ما وام را تسویه کردیم.", "🏦", "متوسط"),
  // show
  P("show up", "سر و کله پیدا کردن", "به قرار رسیدن", "He showed up late again.", "او باز دیر رسید.", "🕐", "متوسط"),
  P("show off", "پز دادن", "به توانایی‌اش فخرفروشی کردن", "He likes to show off his bike.", "او دوست دارد به دوچرخه‌اش پز بدهد.", "😎", "متوسط"),
  // others
  P("catch up with", "به کسی رسیدن", "عقب‌افتادگی را جبران کردن", "Wait! I can't catch up with you.", "صبر کن! نمی‌توانم بهت برسم.", "🏃", "متوسط"),
  P("catch on", "جا افتادن / فهمیدن", "محبوب یا فهمیده شدن", "The new song caught on quickly.", "آهنگ جدید زود جا افتاد.", "🎵", "پیشرفته"),
  P("calm down", "آرام شدن", "از هیجان یا عصبانیت درآمدن", "Calm down and take a breath.", "آرام شو و یک نفس بکش.", "🧘", "پایه"),
  P("care about", "اهمیت دادن", "برای کسی یا چیزی ارزش قائل شدن", "I care about my friends.", "من برای دوستانم ارزش قائلم.", "💙", "پایه"),
  P("clear up", "روشن شدن / جمع کردن", "هوا صاف شدن", "The sky cleared up after the rain.", "بعد از باران آسمان صاف شد.", "🌤️", "متوسط"),
  P("close down", "تعطیل شدن", "کسب‌وکار بسته شدن", "The shop closed down last month.", "مغازه ماه پیش تعطیل شد.", "🏪", "متوسط"),
  P("count on", "تکیه کردن", "به کسی اعتماد کردن", "You can count on me.", "می‌توانی روی من حساب کنی.", "🤝", "متوسط"),
  P("end up", "سر از جایی درآوردن", "نهایتاً به جایی رسیدن", "We ended up at a small café.", "آخرش سر از یک کافهٔ کوچک درآوردیم.", "🏁", "متوسط"),
  P("deal with", "رسیدگی کردن", "حل کردن مشکل", "I'll deal with this problem.", "خودم این مشکل را حل می‌کنم.", "🛠️", "متوسط"),
  P("fill in", "پر کردن (فرم)", "فرم را کامل کردن", "Fill in this form, please.", "لطفاً این فرم را پر کنید.", "📝", "پایه"),
  P("focus on", "تمرکز کردن", "توجه را روی چیزی گذاشتن", "Focus on your pronunciation.", "روی تلفظت تمرکز کن.", "🎯", "متوسط"),
  P("hang up", "قطع کردن تلفن / آویزان کردن", "تلفن را قطع کردن", "Don't hang up on me!", "تلفن را به رویم قطع نکن!", "📵", "پایه"),
  P("laugh at", "مسخره کردن / خندیدن به", "به کسی خندیدن", "Don't laugh at your friends.", "به دوستانت نخند.", "😄", "پایه"),
  P("live up to", "برآورده کردن انتظار", "به انتظارها پاسخ دادن", "The film lived up to my expectations.", "فیلم انتظارم را برآورده کرد.", "🌟", "پیشرفته"),
  P("pick out", "انتخاب کردن", "از میان چند چیز یکی را برگزیدن", "Pick out a book for me.", "برایم یک کتاب انتخاب کن.", "🎁", "پایه"),
  P("send back", "پس فرستادن", "چیزی را برگرداندن", "Send back the package.", "بسته را پس بفرست.", "📦", "پایه"),
  P("shut down", "خاموش شدن / تعطیل شدن", "دستگاه یا شرکت از کار افتادن", "The factory shut down.", "کارخانه تعطیل شد.", "🏭", "متوسط"),
  P("sort out", "حل کردن / مرتب کردن", "مشکل را مرتب کردن", "We'll sort out the problem.", "مشکل را حل می‌کنیم.", "🗂️", "متوسط"),
  P("think over", "بازاندیشی کردن", "دربارهٔ چیزی خوب فکر کردن", "Think it over before you decide.", "قبل از تصمیم خوب فکر کن.", "🤔", "متوسط"),
  P("warm up", "گرم کردن", "بدن را برای ورزش آماده کردن", "Warm up before you run.", "قبل از دویدن بدن‌گرمی کن.", "🤸", "پایه"),
  P("watch out", "مواظب بودن", "احتیاط کردن", "Watch out for cars!", "مواظب ماشین‌ها باش!", "👀", "پایه"),
  P("work on", "کار کردن روی چیزی", "روی پروژه‌ای تلاش کردن", "I'm working on my project.", "من روی پروژه‌ام کار می‌کنم.", "🛠️", "پایه"),
];

const PHRASAL_SEEN = new Set<string>();
export const PHRASAL_VERBS: PhrasalVerb[] = [...PHRASAL_VERBS_BASE, ...PHRASAL_VERBS_MORE, ...PHRASAL_VERBS_MORE2, ...PHRASAL_VERBS_MORE3].filter((p) => {
  const key = p.en.trim().toLowerCase();
  if (PHRASAL_SEEN.has(key)) return false;
  PHRASAL_SEEN.add(key);
  return true;
});

/** جست‌وجو در فعل‌های عبارتی با متن انگلیسی یا فارسی. */
export function searchPhrasalVerbs(q: string): PhrasalVerb[] {
  const s = q.trim().toLowerCase();
  if (!s) return PHRASAL_VERBS;
  return PHRASAL_VERBS.filter((p) => p.en.includes(s) || p.fa.includes(s.trim()) || p.meaning.includes(s.trim()) || p.base === s);
}

/** پیدا کردن فعل عبارتی داخل یک پرسش (مثل «معنی get over چیه؟») — فقط تطبیق دقیق عبارت. */
export function findPhrasalVerb(q: string): PhrasalVerb | undefined {
  const latin = q.toLowerCase().replace(/[^a-z' ]/g, " ").replace(/\s+/g, " ").trim();
  if (!latin) return undefined;
  const words = latin.split(" ");
  for (let len = Math.min(4, words.length); len >= 2; len--) {
    for (let i = 0; i + len <= words.length; i++) {
      const phrase = words.slice(i, i + len).join(" ");
      const hit = PHRASAL_VERBS.find((p) => p.en === phrase);
      if (hit) return hit;
    }
  }
  return undefined;
}

/** پیدا کردن فعل عبارتی از روی فعل اصلی (مثل «فعل عبارتی get»). */
export function findPhrasalByBase(q: string): PhrasalVerb | undefined {
  const words = q.toLowerCase().match(/[a-z]+/g) ?? [];
  const base = words.find((w) => PHRASAL_VERBS.some((p) => p.base === w));
  return base ? PHRASAL_VERBS.find((p) => p.base === base) : undefined;
}

export const PHRASAL_BASES: string[] = [...new Set(PHRASAL_VERBS.map((p) => p.base))];

