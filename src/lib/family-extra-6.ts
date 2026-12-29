import type { SeedVocab } from "./family-data";
import type { UnitExtra } from "./family-extra-starter";

const V = (en: string, fa: string, ph: string, exEn: string, exFa: string, emoji: string, pos: string): SeedVocab =>
  ({ en, fa, ph, exEn, exFa, emoji, pos });

/** +۴ واژه و +۲ عبارت برای هر درس سطح ۶. */
export const EXTRA_LEVEL6: Record<number, UnitExtra> = {
  1: { vocab: [
    V("explore", "کاوش کردن", "/ɪkˈsplɔːr/", "We explored the old town.", "شهر قدیمی را کاوش کردیم.", "🧭", "فعل"),
    V("route", "مسیر", "/ruːt/", "The route crosses two borders.", "مسیر از دو مرز می‌گذرد.", "🛣️", "اسم"),
    V("scenery", "منظره", "/ˈsiːnəri/", "The scenery is breathtaking.", "منظره نفس‌گیر است.", "🏞️", "اسم"),
    V("journey", "سفر", "/ˈdʒɜːrni/", "The journey took ten hours.", "سفر ده ساعت طول کشید.", "🚆", "اسم"),
  ], phrases: [{ en: "Have you ever been abroad?", fa: "تا حالا خارج بوده‌ای؟" }, { en: "The view is amazing.", fa: "منظره شگفت‌انگیز است." }] },
  2: { vocab: [
    V("artifact", "شیء باستانی", "/ˈɑːrtɪfækt/", "The artifact is in the museum.", "شیء باستانی در موزه است.", "🏺", "اسم"),
    V("ruins", "ویرانه‌ها", "/ˈruːɪnz/", "We visited the ancient ruins.", "از ویرانه‌های باستانی بازدید کردیم.", "🏛️", "اسم"),
    V("dynasty", "دودمان", "/ˈdɪnəsti/", "The dynasty ruled for centuries.", "دودمان قرن‌ها حکومت کرد.", "👑", "اسم"),
    V("excavate", "حفاری کردن", "/ˈekskəveɪt/", "They excavated the old city.", "شهر قدیمی را حفاری کردند.", "⛏️", "فعل"),
  ], phrases: [{ en: "long ago", fa: "خیلی وقت پیش" }, { en: "It belongs to the past.", fa: "به گذشته تعلق دارد." }] },
  3: { vocab: [
    V("innovation", "نوآوری", "/ˌɪnəˈveɪʃən/", "Innovation changes our lives.", "نوآوری زندگی ما را تغییر می‌دهد.", "💡", "اسم"),
    V("robotics", "رباتیک", "/roʊˈbɒtɪks/", "Robotics is a growing field.", "رباتیک رشته‌ای در حال رشد است.", "🤖", "اسم"),
    V("digital", "دیجیتال", "/ˈdɪdʒɪtəl/", "We live in a digital world.", "در دنیای دیجیتال زندگی می‌کنیم.", "💻", "صفت"),
    V("invention", "اختراع", "/ɪnˈvenʃən/", "The invention was accidental.", "اختراع تصادفی بود.", "🔧", "اسم"),
  ], phrases: [{ en: "in the near future", fa: "در آیندهٔ نزدیک" }, { en: "Technology is changing fast.", fa: "فناوری به‌سرعت در حال تغییر است." }] },
  4: { vocab: [
    V("recycling", "بازیافت", "/riːˈsaɪklɪŋ/", "Recycling saves resources.", "بازیافت منابع را نجات می‌دهد.", "♻️", "اسم"),
    V("wildlife", "حیات‌وحش", "/ˈwaɪldlaɪf/", "We must protect wildlife.", "باید از حیات‌وحش محافظت کنیم.", "🦌", "اسم"),
    V("climate", "اقلیم", "/ˈklaɪmət/", "The climate is changing.", "اقلیم در حال تغییر است.", "🌡️", "اسم"),
    V("greenhouse", "گلخانه‌ای", "/ˈɡriːnhaʊs/", "Greenhouse gases warm the planet.", "گازهای گلخانه‌ای سیاره را گرم می‌کنند.", "🏭", "صفت"),
  ], phrases: [{ en: "take action", fa: "اقدام کردن" }, { en: "Every small action counts.", fa: "هر کار کوچک اهمیت دارد." }] },
  5: { vocab: [
    V("stress", "استرس", "/stres/", "Exercise reduces stress.", "ورزش استرس را کم می‌کند.", "😰", "اسم"),
    V("relax", "آرام شدن", "/rɪˈlæks/", "Relax before bed.", "قبل خواب آرام شو.", "🧘", "فعل"),
    V("fitness", "تناسب اندام", "/ˈfɪtnəs/", "Fitness needs consistency.", "تناسب اندام تداوم می‌خواهد.", "🏋️", "اسم"),
    V("habit", "عادت", "/ˈhæbɪt/", "Small habits change lives.", "عادت‌های کوچک زندگی را عوض می‌کنند.", "🔁", "اسم"),
  ], phrases: [{ en: "get enough sleep", fa: "خواب کافی داشتن" }, { en: "Listen to your body.", fa: "به بدنت گوش بده." }] },
  6: { vocab: [
    V("exhibition", "نمایشگاه", "/ˌeksɪˈbɪʃən/", "The exhibition opens today.", "نمایشگاه امروز افتتاح می‌شود.", "🖼️", "اسم"),
    V("portrait", "پرتره", "/ˈpɔːrtrət/", "The portrait is of a queen.", "پرتره از یک ملکه است.", "👩‍🎨", "اسم"),
    V("sculpture", "مجسمه", "/ˈskʌlptʃər/", "The sculpture is huge.", "مجسمه عظیم است.", "🗿", "اسم"),
    V("inspire", "الهام بخشیدن", "/ɪnˈspaɪər/", "Art inspires people.", "هنر به مردم الهام می‌بخشد.", "✨", "فعل"),
  ], phrases: [{ en: "be made of…", fa: "از… ساخته شدن" }, { en: "It makes me feel calm.", fa: "به من آرامش می‌دهد." }] },
  7: { vocab: [
    V("rumor", "شایعه", "/ˈruːmər/", "Don't spread rumors.", "شایعه پخش نکن.", "🗣️", "اسم"),
    V("verify", "راستی‌آزمایی کردن", "/ˈverɪfaɪ/", "Verify the story first.", "اول خبر را راستی‌آزمایی کن.", "✅", "فعل"),
    V("clickbait", "تیتر فریبنده", "/ˈklɪkbeɪt/", "That headline is clickbait.", "آن تیتر فریبنده است.", "🎣", "اسم"),
    V("subscribe", "مشترک شدن", "/səbˈskraɪb/", "Subscribe to reliable channels.", "مشترک کانال‌های معتبر شو.", "📩", "فعل"),
  ], phrases: [{ en: "according to…", fa: "به گفتهٔ…" }, { en: "Don't believe everything online.", fa: "هر چیزی را آنلاین باور نکن." }] },
  8: { vocab: [
    V("destination", "مقصد", "/ˌdestɪˈneɪʃən/", "Our destination is the coast.", "مقصد ما ساحل است.", "📍", "اسم"),
    V("departure", "حرکت / خروج", "/dɪˈpɑːrtʃər/", "Departure is at noon.", "حرکت ظهر است.", "🛫", "اسم"),
    V("arrival", "رسیدن / ورود", "/əˈraɪvəl/", "Arrival is delayed.", "ورود با تأخیر است.", "🛬", "اسم"),
    V("souvenir", "سوغاتی", "/ˌsuːvəˈnɪər/", "I bought a small souvenir.", "سوغاتی کوچکی خریدم.", "🎁", "اسم"),
  ], phrases: [{ en: "have a safe trip", fa: "سفر بی‌خطری داشته باشی" }, { en: "We got lost, but it was fun.", fa: "گم شدیم، ولی خوش گذشت." }] },
  9: { vocab: [
    V("application", "درخواست (شغل)", "/ˌæplɪˈkeɪʃən/", "Send your application today.", "درخواستت را امروز بفرست.", "📄", "اسم"),
    V("qualification", "صلاحیت / مدرک", "/ˌkwɒlɪfɪˈkeɪʃən/", "List your qualifications.", "صلاحیت‌هایت را فهرست کن.", "📜", "اسم"),
    V("colleague", "همکار", "/ˈkɒliːɡ/", "My colleagues are helpful.", "همکارانم کمک‌کننده‌اند.", "🤝", "اسم"),
    V("promotion", "ترفیع", "/prəˈmoʊʃən/", "She got a promotion.", "ترفیع گرفت.", "📈", "اسم"),
  ], phrases: [{ en: "apply for…", fa: "درخواست… دادن" }, { en: "Good luck with your interview.", fa: "در مصاحبه موفق باشی." }] },
  10: { vocab: [
    V("research", "پژوهش", "/rɪˈsɜːrtʃ/", "Research takes time.", "پژوهش زمان می‌برد.", "🔬", "اسم"),
    V("experiment", "آزمایش", "/ɪkˈsperɪmənt/", "The experiment worked.", "آزمایش جواب داد.", "🧪", "اسم"),
    V("data", "داده", "/ˈdeɪtə/", "Collect the data carefully.", "داده‌ها را با دقت جمع کن.", "📊", "اسم"),
    V("conclusion", "نتیجه‌گیری", "/kənˈkluːʒən/", "What's your conclusion?", "نتیجه‌گیری‌ات چیست؟", "🏁", "اسم"),
  ], phrases: [{ en: "do an experiment", fa: "آزمایش انجام دادن" }, { en: "The results show that…", fa: "نتایج نشان می‌دهند که…" }] },
  11: { vocab: [
    V("endurance", "استقامت", "/ɪnˈdjʊərəns/", "Marathons need endurance.", "ماراتن استقامت می‌خواهد.", "🏃", "اسم"),
    V("injury", "مصدومیت", "/ˈɪndʒəri/", "The injury kept him out.", "مصدومیت او را از بازی دور نگه داشت.", "🩹", "اسم"),
    V("recover", "بهبود یافتن", "/rɪˈkʌvər/", "He recovered quickly.", "سریع بهبود یافت.", "💪", "فعل"),
    V("determination", "عزم", "/dɪˌtɜːrmɪˈneɪʃən/", "Determination beats talent.", "عزم بر استعداد پیروز می‌شود.", "🔥", "اسم"),
  ], phrases: [{ en: "never give up", fa: "هرگز تسلیم نشو" }, { en: "Practice makes progress.", fa: "تمرین پیشرفت می‌آورد." }] },
  12: { vocab: [
    V("anniversary", "سالگرد", "/ˌænɪˈvɜːrsəri/", "It's their tenth anniversary.", "سالگرد دهمشان است.", "💍", "اسم"),
    V("tradition", "سنت", "/trəˈdɪʃən/", "Every family has traditions.", "هر خانواده سنت‌هایی دارد.", "🏮", "اسم"),
    V("decorate", "تزیین کردن", "/ˈdekəreɪt/", "We decorated the hall.", "سالن را تزیین کردیم.", "🎈", "فعل"),
    V("gather", "گرد آمدن", "/ˈɡæðər/", "The family gathered for dinner.", "خانواده برای شام گرد آمدند.", "🫂", "فعل"),
  ], phrases: [{ en: "Happy anniversary!", fa: "سالگرد مبارک!" }, { en: "Let's make a toast.", fa: "بیا به سلامتی بنوشیم." }] },
  13: { vocab: [
    V("get through", "وصل شدن (تلفن)", "/ɡet θruː/", "I finally got through.", "بالاخره وصل شدم.", "📞", "فعل عبارتی"),
    V("take down", "یادداشت کردن", "/teɪk daʊn/", "Take down the number.", "شماره را یادداشت کن.", "📝", "فعل عبارتی"),
    V("make up", "ساختن (داستان) / آشتی کردن", "/meɪk ʌp/", "Don't make up excuses.", "بهانه نساز.", "🎭", "فعل عبارتی"),
    V("point out", "اشاره کردن (به نکته)", "/pɔɪnt aʊt/", "She pointed out my mistake.", "او به اشتباهم اشاره کرد.", "👉", "فعل عبارتی"),
  ], phrases: [{ en: "Could you repeat that?", fa: "می‌توانی تکرار کنی؟" }, { en: "Let me get this straight.", fa: "بگذار درست متوجه شوم." }] },
  14: { vocab: [
    V("habitat", "زیستگاه", "/ˈhæbɪtæt/", "The forest is their habitat.", "جنگل زیستگاه آن‌هاست.", "🌲", "اسم"),
    V("adapt", "سازگار شدن", "/əˈdæpt/", "Animals adapt to cold.", "حیوانات با سرما سازگار می‌شوند.", "🦊", "فعل"),
    V("nocturnal", "شب‌زی", "/nɒkˈtɜːrnəl/", "Owls are nocturnal.", "جغدها شب‌زی‌اند.", "🦉", "صفت"),
    V("track", "ردیابی کردن", "/træk/", "We tracked the fox.", "روباه را ردیابی کردیم.", "🐾", "فعل"),
  ], phrases: [{ en: "It must be…", fa: "حتماً… است" }, { en: "It might be hungry.", fa: "شاید گرسنه باشد." }] },
  15: { vocab: [
    V("achieve", "به دست آوردن", "/əˈtʃiːv/", "You achieved your goal.", "به هدفت رسیدی.", "🌟", "فعل"),
    V("proud", "مفتخر", "/praʊd/", "We're proud of you.", "به تو افتخار می‌کنیم.", "🎓", "صفت"),
    V("opportunity", "فرصت", "/ˌɒpərˈtjuːnəti/", "New opportunities await.", "فرصت‌های تازه در انتظارند.", "🚪", "اسم"),
    V("believe", "باور داشتن", "/bɪˈliːv/", "Believe in yourself.", "به خودت باور داشته باش.", "💫", "فعل"),
  ], phrases: [{ en: "Believe in yourself.", fa: "به خودت باور داشته باش." }, { en: "This is just the beginning.", fa: "این تازه شروع است." }] },
};