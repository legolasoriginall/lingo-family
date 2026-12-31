/** تمرین شنیداری کوتاه برای هر درس دورهٔ صفر تا صد: متن انگلیسی + ترجمهٔ فارسی. */

export type HeroListening = { en: string; fa: string };

export const HERO_LISTENING: Record<string, HeroListening> = {
  "a1-hello": {
    en: "Good morning! My name is Ali. I am a student. Nice to meet you.",
    fa: "صبح بخیر! اسم من علی است. دانش‌آموزم. از آشنایی با تو خوشحالم.",
  },
  "a1-alphabet": {
    en: "Please spell your last name for me. Is it R-A-M-I-N?",
    fa: "لطفاً نام خانوادگی‌ات را برایم هجی کن. آیا R-A-M-I-N است؟",
  },
  "a1-numbers": {
    en: "I am fourteen years old. My brother is forty. We live at number twelve.",
    fa: "من چهارده سال دارم. برادرم چهل ساله است. در شمارهٔ دوازده زندگی می‌کنیم.",
  },
  "a1-family": {
    en: "This is my family. My mother is a nurse and my father is a teacher.",
    fa: "این خانوادهٔ من است. مادرم پرستار است و پدرم معلم.",
  },
  "a1-colors-objects": {
    en: "My bag is green and my shoes are white. What color is your bag?",
    fa: "کیسهٔ من سبز است و کفش‌هایم سفید. رنگ کیسهٔ تو چیست؟",
  },
  "a2-routine": {
    en: "I wake up at six, eat breakfast, and go to work at seven thirty.",
    fa: "ساعت شش بیدار می‌شوم، صبحانه می‌خورم و ساعت هفت و نیم سر کار می‌روم.",
  },
  "a2-past": {
    en: "Last night we watched a film and went to bed very late.",
    fa: "دیشب یک فیلم دیدیم و خیلی دیر خوابیدیم.",
  },
  "a2-shopping": {
    en: "How much is this shirt? I would like to pay by card, please.",
    fa: "این پیراهن چند است؟ لطفاً می‌خواهم با کارت پرداخت کنم.",
  },
  "a2-directions": {
    en: "Go straight, turn left at the bank, and the park is next to the bakery.",
    fa: "مستقیم برو، سر بانک به چپ بپیچ، و پارک کنار نانوایی است.",
  },
  "a2-weather": {
    en: "It is windy and cold today. When it rains, we stay at home.",
    fa: "امروز باد است و سرد. وقتی باران می‌آید، خانه می‌مانیم.",
  },
  "b1-opinion": {
    en: "In my opinion, reading every day is the best way to learn a language.",
    fa: "به نظر من، خواندن هر روز بهترین راه یادگیری زبان است.",
  },
  "b1-present-perfect": {
    en: "I have worked here for five years. I have never been to Paris.",
    fa: "پنج سال است اینجا کار کرده‌ام. هرگز به پاریس نرفته‌ام.",
  },
  "b1-future": {
    en: "We are going to move next spring. I will call you tomorrow morning.",
    fa: "بهار آینده نقل مکان می‌کنیم. فردا صبح به تو زنگ می‌زنم.",
  },
  "b1-health": {
    en: "I have had a sore throat since Tuesday. I think I should see a doctor.",
    fa: "از سه‌شنبه گلودرد دارم. فکر می‌کنم باید پزشک ببینم.",
  },
  "b1-travel": {
    en: "I would like to book a room for three nights. Our flight was delayed.",
    fa: "می‌خواهم یک اتاق برای سه شب رزرو کنم. پرواز ما تأخیر داشت.",
  },
  "b2-conditionals": {
    en: "If I had more time, I would learn another language. If it rains, we will stay home.",
    fa: "اگر وقت بیشتری داشتم، زبان دیگری یاد می‌گرفتم. اگر باران بیاید، خانه می‌مانیم.",
  },
  "b2-passive": {
    en: "The bridge was built in 1920. The results will be announced on Monday.",
    fa: "پل در سال ۱۹۲۰ ساخته شد. نتایج دوشنبه اعلام می‌شود.",
  },
  "b2-formal": {
    en: "Dear Ms Brown, I am writing about the course. I look forward to hearing from you.",
    fa: "خانم براون عزیز، دربارهٔ دوره می‌نویسم. مشتاق شنیدن پاسخ شما هستم.",
  },
  "b2-reported": {
    en: "She said that she was tired. He asked me where I lived.",
    fa: "او گفت که خسته است. او از من پرسید کجا زندگی می‌کنم.",
  },
  "b2-argument": {
    en: "Firstly, more buses mean fewer cars. In conclusion, the plan is good.",
    fa: "اول، اتوبوس بیشتر یعنی ماشین کمتر. در نتیجه، این طرح خوب است.",
  },
  "c1-linking": {
    en: "The plan was cheap; however, it carried serious risks. It rained; consequently, the match was cancelled.",
    fa: "این طرح ارزان بود؛ با این حال، خطرهای جدی داشت. باران آمد؛ در نتیجه مسابقه لغو شد.",
  },
  "c1-hedging": {
    en: "The data suggest that the policy might not work as intended. It seems that prices are rising.",
    fa: "داده‌ها نشان می‌دهند که سیاست ممکن است آن‌طور که می‌خواستیم کار نکند. به نظر می‌رسد قیمت‌ها بالا می‌روند.",
  },
  "c1-phrasal": {
    en: "They called off the meeting. It took me a while to catch up with the new system.",
    fa: "جلسه را لغو کردند. کمی طول کشید تا با سیستم جدید هم‌سطح شوم.",
  },
  "c1-collocations": {
    en: "We need to make a decision before Friday. She took full responsibility for the mistake.",
    fa: "باید تا جمعه تصمیمی بگیریم. او مسئولیت کامل اشتباه را پذیرفت.",
  },
  "c1-argument": {
    en: "Critics argue that remote work reduces teamwork. This argument overlooks the value of focused time.",
    fa: "منتقدان می‌گویند دورکاری کار تیمی را کم می‌کند. این استدلال ارزش تمرکز را نادیده می‌گیرد.",
  },
  "c2-register": {
    en: "We regret to inform you that the event has been postponed. Sorry, they pushed it back.",
    fa: "متأسفانه به اطلاع می‌رسانیم که رویداد به تعویق افتاده است. ببخشید، آن را عقب انداختند.",
  },
  "c2-idioms": {
    en: "She let the cat out of the bag. The project is on the back burner for now.",
    fa: "او راز را لو داد. این پروژه فعلاً در اولویت پایین است.",
  },
  "c2-style": {
    en: "Never have I seen such a result. Not only did she finish first, but she also helped others.",
    fa: "هرگز چنین نتیجه‌ای ندیده‌ام. نه تنها اول شد، بلکه به دیگران هم کمک کرد.",
  },
  "c2-connotation": {
    en: "He is confident, not arrogant. The room was small but cozy.",
    fa: "او با اعتماد به نفس است، نه متکبر. اتاق کوچک بود، اما دنج.",
  },
  "c2-humor": {
    en: "Oh great, another meeting that could have been an email. I just like to think in extra detail.",
    fa: "عالی شد، یک جلسهٔ دیگر که می‌توانست یک ایمیل باشد! فقط جزئیات بیشتری را دوست دارم.",
  },
};

/** مورد شنیداری درس؛ اگر نبود، undefined. */
export function lessonListening(lessonId: string): HeroListening | undefined {
  return HERO_LISTENING[lessonId];
}
