import type { SeedVocab } from "./family-data";
import type { UnitExtra } from "./family-extra-starter";

const V = (en: string, fa: string, ph: string, exEn: string, exFa: string, emoji: string, pos: string): SeedVocab =>
  ({ en, fa, ph, exEn, exFa, emoji, pos });

/** +۴ واژه و +۲ عبارت برای هر درس سطح ۵. */
export const EXTRA_LEVEL5: Record<number, UnitExtra> = {
  1: { vocab: [
    V("continent", "قاره", "/ˈkɒntɪnənt/", "Africa is a continent.", "آفریقا یک قاره است.", "🌍", "اسم"),
    V("ocean", "اقیانوس", "/ˈoʊʃən/", "The Pacific is the biggest ocean.", "اقیانوس آرام بزرگ‌ترین اقیانوس است.", "🌊", "اسم"),
    V("capital", "پایتخت", "/ˈkæpɪtəl/", "Tehran is the capital of Iran.", "تهران پایتخت ایران است.", "🏙️", "اسم"),
    V("population", "جمعیت", "/ˌpɒpjuˈleɪʃən/", "The city has a big population.", "شهر جمعیت زیادی دارد.", "👥", "اسم"),
  ], phrases: [{ en: "The Nile is the longest river.", fa: "نیل طولانی‌ترین رود است." }, { en: "Which is the biggest desert?", fa: "بزرگ‌ترین بیابان کدام است؟" }] },
  2: { vocab: [
    V("hypothesis", "فرضیه", "/haɪˈpɒθəsɪs/", "Test your hypothesis.", "فرضیه‌ات را آزمایش کن.", "🧪", "اسم"),
    V("result", "نتیجه", "/rɪˈzʌlt/", "The result was surprising.", "نتیجه شگفت‌انگیز بود.", "📊", "اسم"),
    V("measure", "اندازه گرفتن", "/ˈmeʒər/", "Measure the water carefully.", "آب را با دقت اندازه بگیر.", "📏", "فعل"),
    V("observe", "مشاهده کردن", "/əbˈzɜːrv/", "Observe the plants every day.", "هر روز گیاهان را مشاهده کن.", "🔬", "فعل"),
  ], phrases: [{ en: "We did an experiment.", fa: "یک آزمایش انجام دادیم." }, { en: "Mix the two liquids.", fa: "دو مایع را مخلوط کن." }] },
  3: { vocab: [
    V("headline", "تیتر خبر", "/ˈhedlaɪn/", "Read the headline first.", "اول تیتر را بخوان.", "📰", "اسم"),
    V("article", "مقاله / خبر", "/ˈɑːrtɪkəl/", "The article is well written.", "خبر خوب نوشته شده.", "📄", "اسم"),
    V("source", "منبع", "/sɔːrs/", "Check the source.", "منبع را بررسی کن.", "🔗", "اسم"),
    V("reliable", "قابل اعتماد", "/rɪˈlaɪəbəl/", "Is this website reliable?", "آیا این وب‌سایت قابل اعتماد است؟", "✅", "صفت"),
  ], phrases: [{ en: "Check the source of the news.", fa: "منبع خبر را بررسی کن." }, { en: "Is this story true?", fa: "آیا این خبر واقعی است؟" }] },
  4: { vocab: [
    V("carbon", "کربن", "/ˈkɑːrbən/", "We must cut carbon emissions.", "باید انتشار کربن را کم کنیم.", "💨", "اسم"),
    V("renewable", "تجدیدپذیر", "/rɪˈnjuːəbəl/", "Wind is renewable energy.", "باد انرژی تجدیدپذیر است.", "🌬️", "صفت"),
    V("campaign", "کارزار / پویش", "/kæmˈpeɪn/", "Join the clean-up campaign.", "به پویش پاک‌سازی بپیوند.", "📢", "اسم"),
    V("pollution", "آلودگی", "/pəˈluːʃən/", "Air pollution is a big problem.", "آلودگی هوا مشکل بزرگی است.", "🏭", "اسم"),
  ], phrases: [{ en: "We should use less plastic.", fa: "باید پلاستیک کمتری مصرف کنیم." }, { en: "Join the clean-up campaign.", fa: "به پویش پاک‌سازی بپیوند." }] },
  5: { vocab: [
    V("improve", "بهبود یافتن", "/ɪmˈpruːv/", "You improve with practice.", "با تمرین بهتر می‌شوی.", "📈", "فعل"),
    V("effort", "تلاش", "/ˈefərt/", "Success needs effort.", "موفقیت تلاش می‌خواهد.", "💪", "اسم"),
    V("champion", "قهرمان", "/ˈtʃæmpiən/", "She became the champion.", "او قهرمان شد.", "🏆", "اسم"),
    V("routine", "روتین / برنامهٔ ثابت", "/ruːˈtiːn/", "A good routine helps.", "روتین خوب کمک می‌کند.", "🔁", "اسم"),
  ], phrases: [{ en: "Practice makes progress.", fa: "تمرین پیشرفت می‌آورد." }, { en: "Never give up.", fa: "هرگز تسلیم نشو." }] },
  6: { vocab: [
    V("design", "طراحی کردن", "/dɪˈzaɪn/", "Design your own robot.", "ربات خودت را طراحی کن.", "📐", "فعل"),
    V("create", "خلق کردن", "/kriˈeɪt/", "Create something new.", "چیز تازه‌ای خلق کن.", "✨", "فعل"),
    V("original", "اصیل / بدیع", "/əˈrɪdʒənəl/", "Her idea is original.", "ایده‌اش بدیع است.", "💡", "صفت"),
    V("story", "داستان", "/ˈstɔːri/", "Write a short story.", "یک داستان کوتاه بنویس.", "📖", "اسم"),
  ], phrases: [{ en: "Use your imagination.", fa: "از تخیلت استفاده کن." }, { en: "What would you invent?", fa: "تو چه اختراع می‌کردی؟" }] },
  7: { vocab: [
    V("earn", "درآمد داشتن", "/ɜːrn/", "I earn money by tutoring.", "با تدریس خصوصی پول درمی‌آورم.", "💵", "فعل"),
    V("coin", "سکه", "/kɔɪn/", "The coin is old.", "سکه قدیمی است.", "🪙", "اسم"),
    V("note", "اسکناس", "/noʊt/", "He paid with a note.", "با اسکناس پرداخت کرد.", "💷", "اسم"),
    V("afford", "از پس هزینه‌اش برآمدن", "/əˈfɔːrd/", "I can't afford it.", "از پس هزینه‌اش برنمی‌آیم.", "🛒", "فعل"),
  ], phrases: [{ en: "I'm saving for a bike.", fa: "برای دوچرخه پس‌انداز می‌کنم." }, { en: "It's too expensive for me.", fa: "برای من خیلی گران است." }] },
  8: { vocab: [
    V("audience", "حضار / مخاطبان", "/ˈɔːdiəns/", "The audience clapped.", "حضار دست زدند.", "👏", "اسم"),
    V("slide", "اسلاید", "/slaɪd/", "Show the first slide.", "اسلاید اول را نشان بده.", "🖼️", "اسم"),
    V("confident", "بااعتمادبه‌نفس", "/ˈkɒnfɪdənt/", "Speak in a confident voice.", "با صدای بااعتمادبه‌نفس حرف بزن.", "😎", "صفت"),
    V("conclusion", "نتیجه‌گیری", "/kənˈkluːʒən/", "End with a conclusion.", "با نتیجه‌گیری تمام کن.", "🏁", "اسم"),
  ], phrases: [{ en: "In my opinion…", fa: "به نظر من…" }, { en: "Thank you for listening.", fa: "ممنون که گوش دادید." }] },
  9: { vocab: [
    V("boarding pass", "کارت پرواز", "/ˈbɔːrdɪŋ pɑːs/", "Show your boarding pass.", "کارت پروازت را نشان بده.", "🎫", "اسم"),
    V("luggage", "بار / چمدان‌ها", "/ˈlʌɡɪdʒ/", "My luggage is heavy.", "بارم سنگین است.", "🧳", "اسم"),
    V("delay", "تأخیر", "/dɪˈleɪ/", "The flight has a delay.", "پرواز تأخیر دارد.", "🕐", "اسم"),
    V("customs", "گمرک", "/ˈkʌstəmz/", "We passed through customs.", "از گمرک گذشتیم.", "🛃", "اسم"),
  ], phrases: [{ en: "Where is gate twelve?", fa: "گیت دوازده کجاست؟" }, { en: "My flight is delayed.", fa: "پروازم تأخیر دارد." }] },
  10: { vocab: [
    V("semi-final", "نیمه‌نهایی", "/ˌsemi ˈfaɪnəl/", "We reached the semi-final.", "به نیمه‌نهایی رسیدیم.", "🥈", "اسم"),
    V("opponent", "حریف", "/əˈpoʊnənt/", "Our opponent is strong.", "حریف ما قوی است.", "🤼", "اسم"),
    V("coach", "مربی", "/koʊtʃ/", "The coach gave us advice.", "مربی به ما نصیحت کرد.", "🧢", "اسم"),
    V("trophy", "جام", "/ˈtroʊfi/", "The trophy is gold.", "جام طلایی است.", "🏆", "اسم"),
  ], phrases: [{ en: "We reached the final!", fa: "به فینال رسیدیم!" }, { en: "Our rival is strong.", fa: "حریف ما قوی است." }] },
  11: { vocab: [
    V("exhibition", "نمایشگاه", "/ˌeksɪˈbɪʃən/", "The exhibition is free.", "نمایشگاه رایگان است.", "🖼️", "اسم"),
    V("sculpture", "مجسمه", "/ˈskʌlptʃər/", "The sculpture is made of stone.", "مجسمه از سنگ است.", "🗿", "اسم"),
    V("gallery", "گالری", "/ˈɡæləri/", "We visited the gallery.", "از گالری بازدید کردیم.", "🏛️", "اسم"),
    V("masterpiece", "شاهکار", "/ˈmæstərpiːs/", "This painting is a masterpiece.", "این نقاشی شاهکار است.", "🌟", "اسم"),
  ], phrases: [{ en: "Don't touch the paintings.", fa: "به نقاشی‌ها دست نزن." }, { en: "The exhibition is free.", fa: "نمایشگاه رایگان است." }] },
  12: { vocab: [
    V("charity", "خیریه", "/ˈtʃærəti/", "The charity helps children.", "خیریه به کودکان کمک می‌کند.", "💝", "اسم"),
    V("shelter", "پناهگاه", "/ˈʃeltər/", "We volunteer at the shelter.", "در پناهگاه داوطلبی می‌کنیم.", "🏠", "اسم"),
    V("neighbourhood", "محله", "/ˈneɪbərhʊd/", "Our neighbourhood is quiet.", "محلهٔ ما آرام است.", "🏘️", "اسم"),
    V("support", "حمایت کردن", "/səˈpɔːrt/", "Support your local heroes.", "از قهرمانان محله‌ات حمایت کن.", "🤝", "فعل"),
  ], phrases: [{ en: "We volunteer at the shelter.", fa: "در پناهگاه داوطلبی می‌کنیم." }, { en: "Small actions help the town.", fa: "کارهای کوچک به شهر کمک می‌کنند." }] },
  13: { vocab: [
    V("limit", "محدودیت / محدود کردن", "/ˈlɪmɪt/", "Limit your screen time.", "زمان صفحه‌نمایش را محدود کن.", "⏳", "فعل/اسم"),
    V("notification", "اعلان", "/ˌnoʊtɪfɪˈkeɪʃən/", "Turn off notifications.", "اعلان‌ها را خاموش کن.", "🔔", "اسم"),
    V("offline", "آفلاین / بدون اینترنت", "/ˌɒfˈlaɪn/", "Spend an hour offline.", "یک ساعت آفلاین بگذران.", "📴", "صفت"),
    V("balance", "تعادل", "/ˈbæləns/", "Keep a balance between phone and life.", "بین گوشی و زندگی تعادل نگه دار.", "⚖️", "اسم"),
  ], phrases: [{ en: "Put your phone away at dinner.", fa: "سر شام گوشی را کنار بگذار." }, { en: "Too much screen time hurts your eyes.", fa: "زمان زیاد صفحه‌نمایش به چشم آسیب می‌زند." }] },
  14: { vocab: [
    V("deadline", "مهلت", "/ˈdedlaɪn/", "The deadline is Friday.", "مهلت جمعه است.", "⏰", "اسم"),
    V("milestone", "نقطهٔ عطف", "/ˈmaɪlstoʊn/", "Each milestone is a win.", "هر نقطهٔ عطف یک برد است.", "🏁", "اسم"),
    V("track", "ردیابی کردن", "/træk/", "Track your progress.", "پیشرفتت را ردیابی کن.", "📈", "فعل"),
    V("motivate", "انگیزه دادن", "/ˈmoʊtɪveɪt/", "Small wins motivate you.", "بردهای کوچک به تو انگیزه می‌دهند.", "🔥", "فعل"),
  ], phrases: [{ en: "Set a small goal each week.", fa: "هر هفته یک هدف کوچک بگذار." }, { en: "Track your progress in a diary.", fa: "پیشرفتت را در دفتر ثبت کن." }] },
  15: { vocab: [
    V("ceremony", "مراسم", "/ˈserəməni/", "The ceremony was beautiful.", "مراسم زیبا بود.", "🎓", "اسم"),
    V("speech", "سخنرانی", "/spiːtʃ/", "She gave a short speech.", "سخنرانی کوتاهی کرد.", "🎤", "اسم"),
    V("friendship", "دوستی", "/ˈfrendʃɪp/", "Our friendship is strong.", "دوستی ما محکم است.", "🫂", "اسم"),
    V("future", "آینده", "/ˈfjuːtʃər/", "The future is bright.", "آینده روشن است.", "🌅", "اسم"),
  ], phrases: [{ en: "We made it!", fa: "موفق شدیم!" }, { en: "Keep in touch!", fa: "در تماس بمان!" }] },
};