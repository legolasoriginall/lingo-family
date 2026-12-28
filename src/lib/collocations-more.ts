import type { Collocation, CollocationLevel } from "./collocations";

const C = (
  verb: string, en: string, fa: string, exEn: string, exFa: string,
  level: CollocationLevel, note?: string,
): Collocation => ({
  id: `${verb}-${en.replace(/\s+/g, "-")}`,
  verb, en, fa, exEn, exFa, level, note,
});

/** ۴۰ هم‌نشینی تازه روی دوازده فعل پرکاربرد — مکمل ۱۲۰ هم‌نشینی فعلی (جمعاً ۱۶۰). */
export const COLLOCATIONS_MORE: Collocation[] = [
  // ---- make ----
  C("make", "make a noise", "سروصدا کردن", "Don't make a noise; the baby is asleep.", "سروصدا نکن؛ بچه خواب است.", "پایه"),
  C("make", "make a difference", "تفاوت ایجاد کردن", "Small steps make a big difference.", "قدم‌های کوچک تفاوت بزرگی می‌سازند.", "متوسط"),
  C("make", "make a mess", "شلخته‌کاری کردن", "He made a mess in the kitchen.", "او در آشپزخانه شلخته‌کاری کرد.", "پایه"),
  C("make", "make an appointment", "وقت گرفتن", "I made an appointment with the dentist.", "از دندان‌پزشک وقت گرفتم.", "متوسط"),

  // ---- do ----
  C("do", "do the shopping", "خرید کردن", "I usually do the shopping on Friday.", "معمولاً جمعه‌ها خرید می‌کنم.", "پایه"),
  C("do", "do a test", "آزمایش انجام دادن", "The doctor did a blood test.", "دکتر آزمایش خون انجام داد.", "پایه"),
  C("do", "do harm", "آسیب زدن", "Too much sugar does harm to your teeth.", "شکر زیاد به دندان‌هایت آسیب می‌زند.", "متوسط"),
  C("do", "do a deal", "معامله کردن", "They did a deal with a big company.", "آن‌ها با شرکت بزرگی معامله کردند.", "متوسط"),

  // ---- take ----
  C("take", "take a look", "نگاهی انداختن", "Take a look at this picture.", "به این عکس نگاهی بینداز.", "پایه"),
  C("take", "take a walk", "قدم زدن", "We took a walk in the park.", "در پارک قدم زدیم.", "پایه"),
  C("take", "take part", "شرکت کردن", "She took part in the competition.", "او در مسابقه شرکت کرد.", "متوسط"),
  C("take", "take a message", "پیام گرفتن", "Can I take a message?", "می‌توانم پیام بگیرم؟", "پایه"),

  // ---- have ----
  C("have", "have a break", "استراحت کردن", "Let's have a break for ten minutes.", "بیا ده دقیقه استراحت کنیم.", "پایه"),
  C("have", "have a drink", "نوشیدنی خوردن", "Would you like to have a drink?", "دوست داری چیزی بنوشی؟", "پایه"),
  C("have", "have a go", "امتحان کردن", "Come on, have a go!", "بیا، یک بار امتحان کن!", "متوسط"),
  C("have", "have an idea", "ایده داشتن", "I have an idea for the project.", "برای پروژه ایده‌ای دارم.", "پایه"),

  // ---- get ----
  C("get", "get a lift", "سوار ماشین کسی شدن", "Can I get a lift to the station?", "می‌شود مرا تا ایستگاه برسانی؟", "متوسط"),
  C("get", "get a message", "پیام گرفتن", "I got a message from my teacher.", "از معلمم پیام گرفتم.", "پایه"),
  C("get", "get a surprise", "غافلگیر شدن", "We got a big surprise at the party.", "در مهمانی غافلگیر شدیم.", "پایه"),
  C("get", "get a degree", "مدرک گرفتن", "She got a degree in engineering.", "او مدرک مهندسی گرفت.", "متوسط"),

  // ---- give ----
  C("give", "give a reason", "دلیل آوردن", "Please give a reason for your answer.", "لطفاً برای جوابت دلیلی بیاور.", "متوسط"),
  C("give", "give a warning", "هشدار دادن", "The teacher gave us a warning.", "معلم به ما هشدار داد.", "متوسط"),
  C("give", "give it a try", "امتحان کردن", "Give it a try; it's easy.", "امتحانش کن؛ آسان است.", "پایه"),
  C("give", "give an order", "دستور دادن", "The captain gave an order.", "کاپیتان دستوری داد.", "متوسط"),

  // ---- go ----
  C("go", "go to sleep", "خوابیدن", "I go to sleep at ten.", "ساعت ده می‌خوابم.", "پایه"),
  C("go", "go for a run", "دویدن رفتن", "He goes for a run every morning.", "او هر صبح برای دویدن می‌رود.", "پایه"),
  C("go", "go mad", "دیوانه شدن", "The noise is driving me mad.", "این سروصدا دیوانه‌ام می‌کند.", "متوسط"),
  C("go", "go well", "خوب پیش رفتن", "Did the interview go well?", "مصاحبه خوب پیش رفت؟", "پایه"),

  // ---- keep ----
  C("keep", "keep in mind", "به یاد داشتن", "Keep in mind that the test is on Monday.", "به یاد داشته باش که آزمون دوشنبه است.", "متوسط"),
  C("keep", "keep track of", "پی چیزی را داشتن", "Keep track of your daily progress.", "پیشرفت روزانه‌ات را پیگیری کن.", "پیشرفته"),
  C("keep", "keep on", "ادامه دادن", "Keep on trying; you're close.", "ادامه بده؛ نزدیک هستی.", "پایه"),
  C("keep", "keep warm", "خود را گرم نگه داشتن", "Keep warm; it is very cold outside.", "خودت را گرم نگه دار؛ بیرون خیلی سرد است.", "پایه"),

  // ---- break ----
  C("break", "break the silence", "سکوت را شکستن", "A laugh broke the silence.", "خنده‌ای سکوت را شکست.", "پیشرفته"),
  C("break", "break a bone", "استخوان شکستن", "He broke a bone in his arm.", "او استخوان دستش را شکست.", "پایه"),
  C("break", "break someone's heart", "دل کسی را شکستن", "He broke her heart with one sentence.", "او با یک جمله دلش را شکست.", "متوسط"),

  // ---- catch ----
  C("catch", "catch a ball", "توپ گرفتن", "Can you catch the ball?", "می‌توانی توپ را بگیری؟", "پایه"),
  C("catch", "catch the sun", "آفتاب سوختن", "You'll catch the sun without a hat.", "بدون کلاه آفتاب‌سوخته می‌شوی.", "متوسط"),

  // ---- pay ----
  C("pay", "pay a fine", "جریمه پرداختن", "He had to pay a fine for parking.", "او باید جریمهٔ پارک کردن می‌پرداخت.", "متوسط"),
  C("pay", "pay the bill", "صورتحساب را پرداختن", "Could you pay the bill, please?", "لطفاً صورت‌حساب را می‌پردازید؟", "پایه"),

  // ---- come ----
  C("come", "come to an agreement", "به توافق رسیدن", "After hours, they came to an agreement.", "بعد از چند ساعت به توافق رسیدند.", "پیشرفته"),
  C("come", "come to a stop", "متوقف شدن", "The bus came to a stop near the school.", "اتوبوس نزدیک مدرسه متوقف شد.", "متوسط"),
];
