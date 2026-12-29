import type { SeedVocab } from "./family-data";
import type { UnitExtra } from "./family-extra-starter";

const V = (en: string, fa: string, ph: string, exEn: string, exFa: string, emoji: string, pos: string): SeedVocab =>
  ({ en, fa, ph, exEn, exFa, emoji, pos });

/** +۴ واژه و +۲ عبارت برای هر درس سطح ۳. */
export const EXTRA_LEVEL3: Record<number, UnitExtra> = {
  1: { vocab: [
    V("wake up", "بیدار شدن", "/weɪk ʌp/", "I wake up at seven.", "ساعت هفت بیدار می‌شوم.", "⏰", "فعل عبارتی"),
    V("shower", "دوش گرفتن", "/ˈʃaʊər/", "I take a shower in the morning.", "صبح دوش می‌گیرم.", "🚿", "اسم"),
    V("dress", "لباس پوشیدن", "/dres/", "I dress quickly.", "سریع لباس می‌پوشم.", "👕", "فعل"),
    V("usually", "معمولاً", "/ˈjuːʒuəli/", "I usually walk to school.", "معمولاً پیاده به مدرسه می‌روم.", "🔁", "قید"),
  ], phrases: [{ en: "What time do you get up?", fa: "چه ساعتی بیدار می‌شوی؟" }, { en: "I always brush my teeth.", fa: "همیشه دندان‌هایم را مسواک می‌زنم." }] },
  2: { vocab: [
    V("sugar", "شکر", "/ˈʃʊɡər/", "Too much sugar is bad.", "شکر زیاد بد است.", "🍬", "اسم"),
    V("salt", "نمک", "/sɔːlt/", "Add a little salt.", "کمی نمک اضافه کن.", "🧂", "اسم"),
    V("fat", "چربی", "/fæt/", "This food has too much fat.", "این غذا چربی زیادی دارد.", "🧈", "اسم"),
    V("energy", "انرژی", "/ˈenərdʒi/", "Fruit gives you energy.", "میوه به تو انرژی می‌دهد.", "⚡", "اسم"),
  ], phrases: [{ en: "Eat more vegetables.", fa: "سبزیجات بیشتری بخور." }, { en: "Too much sugar is bad.", fa: "شکر زیاد بد است." }] },
  3: { vocab: [
    V("hippo", "اسب آبی", "/ˈhɪpoʊ/", "The hippo lives in water.", "اسب آبی در آب زندگی می‌کند.", "🦛", "اسم"),
    V("rhino", "کرگدن", "/ˈraɪnoʊ/", "The rhino is strong.", "کرگدن قوی است.", "🦏", "اسم"),
    V("snake", "مار", "/sneɪk/", "The snake is long.", "مار بلند است.", "🐍", "اسم"),
    V("eagle", "عقاب", "/ˈiːɡəl/", "The eagle flies high.", "عقاب بلند پرواز می‌کند.", "🦅", "اسم"),
  ], phrases: [{ en: "We saw lions yesterday.", fa: "دیروز شیرها را دیدیم." }, { en: "The crocodile is scary.", fa: "تمساح ترسناک است." }] },
  4: { vocab: [
    V("souvenir", "سوغاتی", "/ˌsuːvəˈnɪər/", "I bought a souvenir.", "یک سوغاتی خریدم.", "🎁", "اسم"),
    V("postcard", "کارت پستال", "/ˈpoʊstkɑːrd/", "Send me a postcard.", "برایم کارت پستال بفرست.", "💌", "اسم"),
    V("hotel", "هتل", "/hoʊˈtel/", "The hotel is near the beach.", "هتل نزدیک ساحل است.", "🏨", "اسم"),
    V("museum", "موزه", "/mjuːˈziːəm/", "We visited the museum.", "از موزه بازدید کردیم.", "🏛️", "اسم"),
  ], phrases: [{ en: "Did you enjoy the trip?", fa: "از سفر لذت بردی؟" }, { en: "We visited the beach.", fa: "از ساحل بازدید کردیم." }] },
  5: { vocab: [
    V("screen", "صفحهٔ نمایش", "/skriːn/", "The screen is bright.", "صفحهٔ نمایش روشن است.", "🖥️", "اسم"),
    V("keyboard", "صفحه‌کلید", "/ˈkiːbɔːrd/", "Type on the keyboard.", "روی صفحه‌کلید تایپ کن.", "⌨️", "اسم"),
    V("mouse", "ماوس", "/maʊs/", "Click with the mouse.", "با ماوس کلیک کن.", "🖱️", "اسم"),
    V("website", "وب‌سایت", "/ˈwebsaɪt/", "This website is useful.", "این وب‌سایت مفید است.", "🌐", "اسم"),
  ], phrases: [{ en: "Turn on the computer.", fa: "رایانه را روشن کن." }, { en: "This robot is faster.", fa: "این ربات سریع‌تر است." }] },
  6: { vocab: [
    V("plastic", "پلاستیک", "/ˈplæstɪk/", "Use less plastic.", "پلاستیک کمتری مصرف کن.", "🥤", "اسم"),
    V("bottle", "بطری", "/ˈbɒtəl/", "Recycle the bottle.", "بطری را بازیافت کن.", "🍾", "اسم"),
    V("reuse", "دوباره استفاده کردن", "/riːˈjuːz/", "Reuse the bag.", "کیسه را دوباره استفاده کن.", "♻️", "فعل"),
    V("save", "صرفه‌جویی کردن", "/seɪv/", "Save water.", "در آب صرفه‌جویی کن.", "💧", "فعل"),
  ], phrases: [{ en: "Don't drop rubbish.", fa: "زباله نریز." }, { en: "We should protect the forest.", fa: "باید از جنگل محافظت کنیم." }] },
  7: { vocab: [
    V("history", "تاریخ", "/ˈhɪstəri/", "History is interesting.", "تاریخ جالب است.", "📜", "اسم"),
    V("geography", "جغرافیا", "/dʒiˈɒɡrəfi/", "We study geography.", "جغرافیا می‌خوانیم.", "🗺️", "اسم"),
    V("timetable", "برنامهٔ هفتگی", "/ˈtaɪmteɪbəl/", "Look at the timetable.", "به برنامهٔ هفتگی نگاه کن.", "🗓️", "اسم"),
    V("exam", "امتحان", "/ɪɡˈzæm/", "The exam is on Monday.", "امتحان دوشنبه است.", "📝", "اسم"),
  ], phrases: [{ en: "What's your favourite subject?", fa: "درس مورد علاقه‌ات چیست؟" }, { en: "We have math on Monday.", fa: "دوشنبه ریاضی داریم." }] },
  8: { vocab: [
    V("bored", "کسل / حوصله‌سررفته", "/bɔːrd/", "I'm bored at home.", "در خانه حوصله‌ام سر رفته.", "😑", "صفت"),
    V("excited", "هیجان‌زده", "/ɪkˈsaɪtɪd/", "We're excited about the trip.", "برای سفر هیجان داریم.", "🤩", "صفت"),
    V("worried", "نگران", "/ˈwʌrid/", "She's worried about the exam.", "نگران امتحان است.", "😟", "صفت"),
    V("proud", "مفتخر", "/praʊd/", "I'm proud of my work.", "به کارم افتخار می‌کنم.", "🌟", "صفت"),
  ], phrases: [{ en: "How do you feel?", fa: "چه حسی داری؟" }, { en: "I'm excited about the trip.", fa: "برای سفر هیجان دارم." }] },
  9: { vocab: [
    V("camera", "دوربین", "/ˈkæmərə/", "My camera is new.", "دوربینم نو است.", "📷", "اسم"),
    V("model", "ماکت / مدل", "/ˈmɒdəl/", "I build model planes.", "ماکت هواپیما می‌سازم.", "🛩️", "اسم"),
    V("comic", "کتاب کمیک", "/ˈkɒmɪk/", "I read comics.", "کمیک می‌خوانم.", "📚", "اسم"),
    V("swap", "معاوضه کردن", "/swɒp/", "Let's swap stickers.", "بیا استیکرها را معاوضه کنیم.", "🔄", "فعل"),
  ], phrases: [{ en: "What's your hobby?", fa: "سرگرمی‌ات چیست؟" }, { en: "I collect stickers.", fa: "استیکر جمع می‌کنم." }] },
  10: { vocab: [
    V("fever", "تب", "/ˈfiːvər/", "He has a fever.", "او تب دارد.", "🤒", "اسم"),
    V("flu", "آنفلوآنزا", "/fluː/", "The flu is common in winter.", "آنفلوآنزا در زمستان شایع است.", "🤧", "اسم"),
    V("rest", "استراحت", "/rest/", "You need rest.", "به استراحت نیاز داری.", "🛌", "اسم"),
    V("better", "بهتر", "/ˈbetər/", "I feel better today.", "امروز بهترم.", "😊", "صفت"),
  ], phrases: [{ en: "What's the matter?", fa: "چه مشکلی هست؟" }, { en: "You should see a doctor.", fa: "باید دکتر بروی." }] },
  11: { vocab: [
    V("opposite", "روبه‌رو", "/ˈɒpəzɪt/", "The bank is opposite the park.", "بانک روبه‌روی پارک است.", "↔️", "حرف اضافه"),
    V("between", "بین", "/bɪˈtwiːn/", "The shop is between the bank and the cafe.", "مغازه بین بانک و کافه است.", "🔀", "حرف اضافه"),
    V("turn", "پیچیدن", "/tɜːrn/", "Turn right at the corner.", "سر نبش بپیچ راست.", "↪️", "فعل"),
    V("crossing", "گذرگاه", "/ˈkrɒsɪŋ/", "Use the crossing.", "از گذرگاه استفاده کن.", "🚸", "اسم"),
  ], phrases: [{ en: "Excuse me, where's the bank?", fa: "ببخشید، بانک کجاست؟" }, { en: "Go straight and turn right.", fa: "مستقیم برو و بپیچ راست." }] },
  12: { vocab: [
    V("album", "آلبوم", "/ˈælbəm/", "Look at the photo album.", "به آلبوم عکس نگاه کن.", "📔", "اسم"),
    V("remember", "به یاد آوردن", "/rɪˈmembər/", "I remember that day.", "آن روز را به یاد دارم.", "💭", "فعل"),
    V("beach", "ساحل", "/biːtʃ/", "We played on the beach.", "در ساحل بازی کردیم.", "🏖️", "اسم"),
    V("trip", "سفر کوتاه", "/trɪp/", "The trip was fun.", "سفر خوش گذشت.", "🧳", "اسم"),
  ], phrases: [{ en: "Look at this photo.", fa: "به این عکس نگاه کن." }, { en: "We had a great holiday.", fa: "تعطیلات عالی‌ای داشتیم." }] },
  13: { vocab: [
    V("east", "شرق", "/iːst/", "The sun rises in the east.", "خورشید از شرق طلوع می‌کند.", "🌅", "اسم"),
    V("west", "غرب", "/west/", "The sun sets in the west.", "خورشید در غرب غروب می‌کند.", "🌇", "اسم"),
    V("degree", "درجه", "/dɪˈɡriː/", "It's ten degrees today.", "امروز ده درجه است.", "🌡️", "اسم"),
    V("snowy", "برفی", "/ˈsnoʊi/", "It will be snowy tomorrow.", "فردا برفی خواهد بود.", "🌨️", "صفت"),
  ], phrases: [{ en: "What's the forecast for tomorrow?", fa: "پیش‌بینی فردا چیست؟" }, { en: "It will be stormy.", fa: "طوفانی خواهد بود." }] },
  14: { vocab: [
    V("endangered", "در خطر انقراض", "/ɪnˈdeɪndʒərd/", "Pandas were endangered.", "پانداها در خطر انقراض بودند.", "🐼", "صفت"),
    V("species", "گونه", "/ˈspiːʃiːz/", "This species is rare.", "این گونه کمیاب است.", "🧬", "اسم"),
    V("donate", "اهدا کردن", "/doʊˈneɪt/", "We donate money for animals.", "برای حیوانات پول اهدا می‌کنیم.", "💝", "فعل"),
    V("shelter", "پناهگاه", "/ˈʃeltər/", "The shelter helps stray cats.", "پناهگاه به گربه‌های خیابانی کمک می‌کند.", "🏠", "اسم"),
  ], phrases: [{ en: "We must save wild animals.", fa: "باید حیوانات وحشی را نجات دهیم." }, { en: "They raise money for pandas.", fa: "برای پانداها پول جمع می‌کنند." }] },
  15: { vocab: [
    V("celebrate", "جشن گرفتن", "/ˈselɪbreɪt/", "Let's celebrate!", "بیا جشن بگیریم!", "🎉", "فعل"),
    V("present", "هدیه", "/ˈprezənt/", "The present is for you.", "هدیه برای توست.", "🎁", "اسم"),
    V("invite", "دعوت کردن", "/ɪnˈvaɪt/", "Invite your friends.", "دوستانت را دعوت کن.", "✉️", "فعل"),
    V("welcome", "خوش‌آمد گفتن", "/ˈwelkəm/", "Welcome to the party!", "به مهمانی خوش آمدی!", "🎊", "فعل/عبارت"),
  ], phrases: [{ en: "Thanks for coming!", fa: "ممنون که آمدی!" }, { en: "Let's celebrate!", fa: "بیا جشن بگیریم!" }] },
};