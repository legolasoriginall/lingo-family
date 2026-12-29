import type { SeedVocab } from "./family-data";
import type { UnitExtra } from "./family-extra-starter";

const V = (en: string, fa: string, ph: string, exEn: string, exFa: string, emoji: string, pos: string): SeedVocab =>
  ({ en, fa, ph, exEn, exFa, emoji, pos });

/** +۴ واژه و +۲ عبارت برای هر درس سطح ۲ (درس ماه‌ها ۶ واژه می‌گیرد تا ۱۲ ماه کامل شود). */
export const EXTRA_LEVEL2: Record<number, UnitExtra> = {
  1: { vocab: [
    V("hobby", "سرگرمی", "/ˈhɒbi/", "My hobby is painting.", "سرگرمی‌ام نقاشی است.", "🎨", "اسم"),
    V("skate", "اسکیت‌سواری", "/skeɪt/", "I skate on Sundays.", "یکشنبه‌ها اسکیت می‌کنم.", "⛸️", "فعل"),
    V("paint", "نقاشی کردن", "/peɪnt/", "I paint flowers.", "گل نقاشی می‌کنم.", "🖌️", "فعل"),
    V("sing", "آواز خواندن", "/sɪŋ/", "She sings well.", "او خوب آواز می‌خواند.", "🎤", "فعل"),
  ], phrases: [{ en: "What do you do in your free time?", fa: "در وقت آزادت چه کار می‌کنی؟" }, { en: "I like drawing.", fa: "نقاشی کشیدن را دوست دارم." }] },
  2: { vocab: [
    V("grass", "چمن", "/ɡrɑːs/", "Don't walk on the grass.", "روی چمن راه نرو.", "🌱", "اسم"),
    V("path", "مسیر / راه باریک", "/pɑːθ/", "Follow the path.", "مسیر را دنبال کن.", "🛤️", "اسم"),
    V("bench", "نیمکت", "/bentʃ/", "Sit on the bench.", "روی نیمکت بنشین.", "🪑", "اسم"),
    V("duck", "اردک", "/dʌk/", "The duck is in the lake.", "اردک در دریاچه است.", "🦆", "اسم"),
  ], phrases: [{ en: "Let's walk in the park.", fa: "بیا در پارک قدم بزنیم." }, { en: "Don't pick the flowers.", fa: "گل‌ها را نچین." }] },
  3: { vocab: [
    V("nurse", "پرستار", "/nɜːrs/", "The nurse is kind.", "پرستار مهربان است.", "🧑‍⚕️", "اسم"),
    V("vet", "دامپزشک", "/vet/", "The vet helps animals.", "دامپزشک به حیوانات کمک می‌کند.", "🐾", "اسم"),
    V("driver", "راننده", "/ˈdraɪvər/", "The driver is careful.", "راننده محتاط است.", "🚌", "اسم"),
    V("pilot", "خلبان", "/ˈpaɪlət/", "The pilot flies the plane.", "خلبان هواپیما را می‌راند.", "🧑‍✈️", "اسم"),
  ], phrases: [{ en: "What does your dad do?", fa: "پدرت چه کار می‌کند؟" }, { en: "She's a doctor.", fa: "او دکتر است." }] },
  4: { vocab: [
    V("sweater", "پلیور", "/ˈswetər/", "The sweater is warm.", "پلیور گرم است.", "🧶", "اسم"),
    V("shorts", "شلوارک", "/ʃɔːrts/", "I wear shorts in summer.", "تابستان شلوارک می‌پوشم.", "🩳", "اسم"),
    V("skirt", "دامن", "/skɜːrt/", "The skirt is blue.", "دامن آبی است.", "👗", "اسم"),
    V("uniform", "یونیفرم", "/ˈjuːnɪfɔːrm/", "We wear a uniform at school.", "در مدرسه یونیفرم می‌پوشیم.", "👔", "اسم"),
  ], phrases: [{ en: "Put on your jacket.", fa: "کاپشنت را بپوش." }, { en: "These shoes are new.", fa: "این کفش‌ها نو هستند." }] },
  5: { vocab: [
    V("fog", "مه", "/fɒɡ/", "The fog is thick.", "مه غلیظ است.", "🌫️", "اسم"),
    V("storm", "طوفان", "/stɔːrm/", "A storm is coming.", "طوفانی در راه است.", "⛈️", "اسم"),
    V("temperature", "دما", "/ˈtemprətʃər/", "The temperature is low.", "دما پایین است.", "🌡️", "اسم"),
    V("degree", "درجه", "/dɪˈɡriː/", "It's twenty degrees.", "بیست درجه است.", "🌡️", "اسم"),
  ], phrases: [{ en: "What's the weather like?", fa: "هوا چطور است؟" }, { en: "It's cloudy today.", fa: "امروز ابری است." }] },
  6: { vocab: [
    V("cinema", "سینما", "/ˈsɪnəmə/", "The cinema is near the park.", "سینما نزدیک پارک است.", "🎬", "اسم"),
    V("museum", "موزه", "/mjuːˈziːəm/", "We visit the museum.", "از موزه بازدید می‌کنیم.", "🏛️", "اسم"),
    V("station", "ایستگاه", "/ˈsteɪʃən/", "The station is on the left.", "ایستگاه سمت چپ است.", "🚉", "اسم"),
    V("supermarket", "سوپرمارکت", "/ˈsuːpərmɑːrkɪt/", "Mom is at the supermarket.", "مامان در سوپرمارکت است.", "🛒", "اسم"),
  ], phrases: [{ en: "Where is the library?", fa: "کتابخانه کجاست؟" }, { en: "Turn left at the bank.", fa: "کنار بانک بپیچ چپ." }] },
  7: { vocab: [
    V("cheap", "ارزان", "/tʃiːp/", "The bread is cheap.", "نان ارزان است.", "🏷️", "صفت"),
    V("expensive", "گران", "/ɪkˈspensɪv/", "The toy is expensive.", "اسباب‌بازی گران است.", "💰", "صفت"),
    V("shop", "مغازه", "/ʃɒp/", "The shop opens at nine.", "مغازه ساعت نه باز می‌شود.", "🏪", "اسم"),
    V("pay", "پرداخت کردن", "/peɪ/", "I pay with cash.", "نقدی پرداخت می‌کنم.", "💵", "فعل"),
  ], phrases: [{ en: "How much is it?", fa: "چقدر است؟" }, { en: "I'll take it.", fa: "برمی‌دارمش." }] },
  8: { vocab: [
    V("weekend", "آخر هفته", "/ˌwiːkˈend/", "We play at the weekend.", "آخر هفته بازی می‌کنیم.", "🗓️", "اسم"),
    V("today", "امروز", "/təˈdeɪ/", "Today is Monday.", "امروز دوشنبه است.", "📅", "قید"),
    V("tomorrow", "فردا", "/təˈmɒroʊ/", "Tomorrow is Tuesday.", "فردا سه‌شنبه است.", "⏭️", "قید"),
    V("yesterday", "دیروز", "/ˈjestərdeɪ/", "Yesterday was Sunday.", "دیروز یکشنبه بود.", "⏮️", "قید"),
  ], phrases: [{ en: "What day is it today?", fa: "امروز چه روزی است؟" }, { en: "See you on Monday.", fa: "دوشنبه می‌بینمت." }] },
  9: { vocab: [
    V("July", "ژوئیه", "/dʒuːˈlaɪ/", "July is hot.", "ژوئیه گرم است.", "☀️", "اسم"),
    V("August", "اوت", "/ˈɔːɡəst/", "We travel in August.", "در اوت سفر می‌کنیم.", "🏖️", "اسم"),
    V("September", "سپتامبر", "/sepˈtembər/", "School starts in September.", "مدرسه در سپتامبر شروع می‌شود.", "🎒", "اسم"),
    V("October", "اکتبر", "/ɒkˈtoʊbər/", "October is windy.", "اکتبر بادی است.", "🍁", "اسم"),
    V("November", "نوامبر", "/noʊˈvembər/", "November is rainy.", "نوامبر بارانی است.", "🌧️", "اسم"),
    V("December", "دسامبر", "/dɪˈsembər/", "December is cold.", "دسامبر سرد است.", "❄️", "اسم"),
  ], phrases: [{ en: "When is your birthday?", fa: "تولدت کی است؟" }, { en: "It's in March.", fa: "در مارس است." }] },
  10: { vocab: [
    V("run", "دویدن", "/rʌn/", "I run fast.", "تند می‌دوم.", "🏃", "فعل"),
    V("jump", "پریدن", "/dʒʌmp/", "He jumps high.", "او بلند می‌پرد.", "🦘", "فعل"),
    V("win", "بردن", "/wɪn/", "We win the race.", "مسابقه را می‌بریم.", "🏆", "فعل"),
    V("lose", "باختن", "/luːz/", "Don't be sad if you lose.", "اگر باختی ناراحت نباش.", "🤝", "فعل"),
  ], phrases: [{ en: "Good luck!", fa: "موفق باشی!" }, { en: "Well done!", fa: "آفرین!" }] },
  11: { vocab: [
    V("elephant", "فیل", "/ˈelɪfənt/", "The elephant is big.", "فیل بزرگ است.", "🐘", "اسم"),
    V("monkey", "میمون", "/ˈmʌŋki/", "The monkey climbs trees.", "میمون از درخت بالا می‌رود.", "🐵", "اسم"),
    V("tiger", "ببر", "/ˈtaɪɡər/", "The tiger has stripes.", "ببر راه‌راه است.", "🐯", "اسم"),
    V("lion", "شیر", "/ˈlaɪən/", "The lion is strong.", "شیر قوی است.", "🦁", "اسم"),
  ], phrases: [{ en: "The giraffe is tall.", fa: "زرافه بلند است." }, { en: "Look at the panda!", fa: "به پاندا نگاه کن!" }] },
  12: { vocab: [
    V("cook", "آشپزی کردن", "/kʊk/", "Dad cooks dinner.", "بابا شام می‌پزد.", "🍳", "فعل"),
    V("sweep", "جارو کردن", "/swiːp/", "I sweep the floor.", "کف را جارو می‌کنم.", "🧹", "فعل"),
    V("tidy", "مرتب کردن", "/ˈtaɪdi/", "Tidy your room.", "اتاقت را مرتب کن.", "✨", "فعل"),
    V("set", "چیدن (میز)", "/set/", "Set the table, please.", "میز را بچین لطفاً.", "🍽️", "فعل"),
  ], phrases: [{ en: "Can you help me?", fa: "می‌توانی کمکم کنی؟" }, { en: "I'll set the table.", fa: "من میز را می‌چینم." }] },
  13: { vocab: [
    V("passport", "گذرنامه", "/ˈpɑːspɔːrt/", "Take your passport.", "گذرنامه‌ات را ببر.", "🛂", "اسم"),
    V("airport", "فرودگاه", "/ˈeərpɔːrt/", "We go to the airport.", "به فرودگاه می‌رویم.", "✈️", "اسم"),
    V("plane", "هواپیما", "/pleɪn/", "The plane is big.", "هواپیما بزرگ است.", "🛫", "اسم"),
    V("map", "نقشه", "/mæp/", "Look at the map.", "به نقشه نگاه کن.", "🗺️", "اسم"),
  ], phrases: [{ en: "Have a good trip!", fa: "سفر خوبی داشته باشی!" }, { en: "Where is the hotel?", fa: "هتل کجاست؟" }] },
  14: { vocab: [
    V("soup", "سوپ", "/suːp/", "The soup is hot.", "سوپ داغ است.", "🍲", "اسم"),
    V("salad", "سالاد", "/ˈsæləd/", "I eat salad.", "سالاد می‌خورم.", "🥗", "اسم"),
    V("dessert", "دسر", "/dɪˈzɜːrt/", "Dessert is sweet.", "دسر شیرین است.", "🍨", "اسم"),
    V("fork", "چنگال", "/fɔːrk/", "Use a fork.", "از چنگال استفاده کن.", "🍴", "اسم"),
  ], phrases: [{ en: "Can I see the menu?", fa: "می‌توانم منو را ببینم؟" }, { en: "The soup is delicious.", fa: "سوپ خوشمزه است." }] },
  15: { vocab: [
    V("perform", "اجرا کردن", "/pərˈfɔːrm/", "We perform a song.", "یک آهنگ اجرا می‌کنیم.", "🎭", "فعل"),
    V("practise", "تمرین کردن", "/ˈpræktɪs/", "Practise every day.", "هر روز تمرین کن.", "🔁", "فعل"),
    V("proud", "سربلند / مفتخر", "/praʊd/", "We are proud of you.", "به تو افتخار می‌کنیم.", "🌟", "صفت"),
    V("song", "آهنگ", "/sɒŋ/", "The song is beautiful.", "آهنگ زیباست.", "🎵", "اسم"),
  ], phrases: [{ en: "You did a great job!", fa: "عالی کار کردی!" }, { en: "Let's clap for them.", fa: "بیا برایشان دست بزنیم." }] },
};