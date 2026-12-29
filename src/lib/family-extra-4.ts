import type { SeedVocab } from "./family-data";
import type { UnitExtra } from "./family-extra-starter";

const V = (en: string, fa: string, ph: string, exEn: string, exFa: string, emoji: string, pos: string): SeedVocab =>
  ({ en, fa, ph, exEn, exFa, emoji, pos });

/** +۴ واژه و +۲ عبارت برای هر درس سطح ۴. */
export const EXTRA_LEVEL4: Record<number, UnitExtra> = {
  1: { vocab: [
    V("ancient", "باستانی", "/ˈeɪnʃənt/", "The pyramid is ancient.", "هرم باستانی است.", "🏺", "صفت"),
    V("pharaoh", "فرعون", "/ˈfeəroʊ/", "The pharaoh ruled Egypt.", "فرعون بر مصر حکومت می‌کرد.", "👑", "اسم"),
    V("tomb", "آرامگاه", "/tuːm/", "The tomb was full of gold.", "آرامگاه پر از طلا بود.", "⚰️", "اسم"),
    V("treasure", "گنج", "/ˈtreʒər/", "They found the treasure.", "گنج را پیدا کردند.", "💎", "اسم"),
  ], phrases: [{ en: "The pyramid is very old.", fa: "هرم بسیار قدیمی است." }, { en: "They built it long ago.", fa: "آن را خیلی وقت پیش ساختند." }] },
  2: { vocab: [
    V("gravity", "گرانش", "/ˈɡrævəti/", "Gravity keeps us on Earth.", "گرانش ما را روی زمین نگه می‌دارد.", "🍎", "اسم"),
    V("orbit", "مدار", "/ˈɔːrbɪt/", "The moon orbits Earth.", "ماه به دور زمین می‌گردد.", "🛰️", "اسم/فعل"),
    V("satellite", "ماهواره", "/ˈsætəlaɪt/", "The satellite sends signals.", "ماهواره سیگنال می‌فرستد.", "📡", "اسم"),
    V("galaxy", "کهکشان", "/ˈɡæləksi/", "Our galaxy is the Milky Way.", "کهکشان ما راه شیری است.", "🌌", "اسم"),
  ], phrases: [{ en: "The moon goes around Earth.", fa: "ماه به دور زمین می‌گردد." }, { en: "Astronauts float in space.", fa: "فضانوردها در فضا شناورند." }] },
  3: { vocab: [
    V("recycle", "بازیافت کردن", "/riːˈsaɪkəl/", "We recycle paper.", "کاغذ را بازیافت می‌کنیم.", "♻️", "فعل"),
    V("energy", "انرژی", "/ˈenərdʒi/", "Solar energy is clean.", "انرژی خورشیدی پاک است.", "⚡", "اسم"),
    V("wind", "باد", "/wɪnd/", "Wind power is growing.", "انرژی باد در حال رشد است.", "🌬️", "اسم"),
    V("reduce", "کم کردن", "/rɪˈdjuːs/", "Reduce your waste.", "زباله‌ات را کم کن.", "📉", "فعل"),
  ], phrases: [{ en: "We should use solar power.", fa: "باید از انرژی خورشیدی استفاده کنیم." }, { en: "Ride a bike to school.", fa: "با دوچرخه به مدرسه برو." }] },
  4: { vocab: [
    V("coach", "مربی", "/koʊtʃ/", "The coach trains the team.", "مربی تیم را تمرین می‌دهد.", "🧢", "اسم"),
    V("referee", "داور", "/ˌrefəˈriː/", "The referee blew the whistle.", "داور سوت زد.", "🟨", "اسم"),
    V("stadium", "استادیوم", "/ˈsteɪdiəm/", "The stadium is full.", "استادیوم پر است.", "🏟️", "اسم"),
    V("trophy", "جام", "/ˈtroʊfi/", "They lifted the trophy.", "جام را بالا بردند.", "🏆", "اسم"),
  ], phrases: [{ en: "Our team won the match.", fa: "تیم ما بازی را برد." }, { en: "He scored a goal.", fa: "او گل زد." }] },
  5: { vocab: [
    V("tradition", "سنت", "/trəˈdɪʃən/", "This tradition is very old.", "این سنت بسیار قدیمی است.", "🏮", "اسم"),
    V("custom", "رسم", "/ˈkʌstəm/", "Every country has customs.", "هر کشوری رسم‌هایی دارد.", "🎎", "اسم"),
    V("celebrate", "جشن گرفتن", "/ˈselɪbreɪt/", "We celebrate the new year.", "سال نو را جشن می‌گیریم.", "🎆", "فعل"),
    V("greeting", "احوال‌پرسی / درود", "/ˈɡriːtɪŋ/", "Greetings are different in each culture.", "درودها در هر فرهنگ متفاوت‌اند.", "🙏", "اسم"),
  ], phrases: [{ en: "Every country has its culture.", fa: "هر کشور فرهنگ خودش را دارد." }, { en: "We should respect traditions.", fa: "باید به سنت‌ها احترام بگذاریم." }] },
  6: { vocab: [
    V("engineer", "مهندس", "/ˌendʒɪˈnɪər/", "She wants to be an engineer.", "می‌خواهد مهندس شود.", "👷", "اسم"),
    V("scientist", "دانشمند", "/ˈsaɪəntɪst/", "The scientist does experiments.", "دانشمند آزمایش می‌کند.", "🥼", "اسم"),
    V("university", "دانشگاه", "/ˌjuːnɪˈvɜːrsəti/", "He studies at university.", "در دانشگاه درس می‌خواند.", "🎓", "اسم"),
    V("achieve", "به دست آوردن / موفق شدن", "/əˈtʃiːv/", "You can achieve your dream.", "می‌توانی به رؤیایت برسی.", "🌟", "فعل"),
  ], phrases: [{ en: "I want to be a pilot.", fa: "می‌خواهم خلبان شوم." }, { en: "I'm going to study hard.", fa: "قرار است سخت درس بخوانم." }] },
  7: { vocab: [
    V("wheel", "چرخ", "/wiːl/", "The wheel changed travel.", "چرخ سفر را تغییر داد.", "🛞", "اسم"),
    V("printing", "چاپ", "/ˈprɪntɪŋ/", "Printing made books cheap.", "چاپ کتاب‌ها را ارزان کرد.", "🖨️", "اسم"),
    V("internet", "اینترنت", "/ˈɪntərnet/", "The internet connects people.", "اینترنت مردم را وصل می‌کند.", "🌐", "اسم"),
    V("discover", "کشف کردن", "/dɪˈskʌvər/", "They discovered a new island.", "جزیرهٔ تازه‌ای کشف کردند.", "🔭", "فعل"),
  ], phrases: [{ en: "Who invented the bulb?", fa: "چه کسی لامپ را اختراع کرد؟" }, { en: "The plane changed travel.", fa: "هواپیما سفر را تغییر داد." }] },
  8: { vocab: [
    V("diet", "رژیم غذایی", "/ˈdaɪət/", "A healthy diet helps you.", "رژیم سالم به تو کمک می‌کند.", "🥗", "اسم"),
    V("vitamin", "ویتامین", "/ˈvɪtəmɪn/", "Oranges have vitamin C.", "پرتقال ویتامین ث دارد.", "🍊", "اسم"),
    V("water", "آب", "/ˈwɔːtər/", "Drink eight glasses of water.", "هشت لیوان آب بنوش.", "💧", "اسم"),
    V("active", "فعال", "/ˈæktɪv/", "Stay active every day.", "هر روز فعال بمان.", "🏃", "صفت"),
  ], phrases: [{ en: "You should sleep eight hours.", fa: "باید هشت ساعت بخوابی." }, { en: "Eat fresh fruit every day.", fa: "هر روز میوهٔ تازه بخور." }] },
  9: { vocab: [
    V("compass", "قطب‌نما", "/ˈkʌmpəs/", "The compass shows north.", "قطب‌نما شمال را نشان می‌دهد.", "🧭", "اسم"),
    V("voyage", "سفر دریایی", "/ˈvɔɪɪdʒ/", "The voyage took months.", "سفر دریایی ماه‌ها طول کشید.", "⛵", "اسم"),
    V("crew", "خدمه", "/kruː/", "The crew worked hard.", "خدمه سخت کار کردند.", "⚓", "اسم"),
    V("shore", "ساحل", "/ʃɔːr/", "They reached the shore.", "به ساحل رسیدند.", "🏝️", "اسم"),
  ], phrases: [{ en: "They sailed to a new island.", fa: "به جزیره‌ای تازه سفر دریایی کردند." }, { en: "The explorer was brave.", fa: "کاوشگر شجاع بود." }] },
  10: { vocab: [
    V("ingredient", "مادهٔ اولیه (غذا)", "/ɪnˈɡriːdiənt/", "Mix all the ingredients.", "همهٔ مواد را مخلوط کن.", "🧺", "اسم"),
    V("flavour", "طعم", "/ˈfleɪvər/", "This soup has a strong flavour.", "این سوپ طعم قوی دارد.", "👅", "اسم"),
    V("dish", "غذا / ظرف غذا", "/dɪʃ/", "This dish is from Italy.", "این غذا از ایتالیا است.", "🍝", "اسم"),
    V("traditional", "سنتی", "/trəˈdɪʃənəl/", "We ate traditional food.", "غذای سنتی خوردیم.", "🥘", "صفت"),
  ], phrases: [{ en: "Sushi comes from Japan.", fa: "سوشی از ژاپن می‌آید." }, { en: "This dish is spicy.", fa: "این غذا تند است." }] },
  11: { vocab: [
    V("band", "گروه موسیقی", "/bænd/", "The band played three songs.", "گروه سه آهنگ نواخت.", "🎸", "اسم"),
    V("lyrics", "متن آهنگ", "/ˈlɪrɪks/", "I know all the lyrics.", "همهٔ متن آهنگ را بلدم.", "📝", "اسم"),
    V("rhythm", "ریتم", "/ˈrɪðəm/", "Clap to the rhythm.", "با ریتم دست بزن.", "🥁", "اسم"),
    V("perform", "اجرا کردن", "/pərˈfɔːrm/", "They perform on Fridays.", "جمعه‌ها اجرا می‌کنند.", "🎤", "فعل"),
  ], phrases: [{ en: "The concert was amazing.", fa: "کنسرت شگفت‌انگیز بود." }, { en: "I practise guitar every day.", fa: "هر روز گیتار تمرین می‌کنم." }] },
  12: { vocab: [
    V("emergency", "اورژانس / وضعیت اضطراری", "/ɪˈmɜːrdʒənsi/", "Call 112 in an emergency.", "در وضعیت اضطراری با ۱۱۲ تماس بگیر.", "🚨", "اسم"),
    V("exit", "خروجی", "/ˈeksɪt/", "Find the nearest exit.", "نزدیک‌ترین خروجی را پیدا کن.", "🚪", "اسم"),
    V("alarm", "آژیر", "/əˈlɑːrm/", "The alarm rang loudly.", "آژیر بلند صدا کرد.", "🔔", "اسم"),
    V("shelter", "پناهگاه", "/ˈʃeltər/", "Go to the shelter.", "به پناهگاه برو.", "🏠", "اسم"),
  ], phrases: [{ en: "Stay calm in an earthquake.", fa: "در زلزله آرام بمان." }, { en: "Hide under the desk.", fa: "زیر میز پناه بگیر." }] },
  13: { vocab: [
    V("architect", "معمار", "/ˈɑːrkɪtekt/", "The architect designs houses.", "معمار خانه طراحی می‌کند.", "📐", "اسم"),
    V("lawyer", "وکیل", "/ˈlɔːjər/", "The lawyer helps people.", "وکیل به مردم کمک می‌کند.", "⚖️", "اسم"),
    V("chef", "سرآشپز", "/ʃef/", "The chef cooks great food.", "سرآشپز غذای عالی می‌پزد.", "👨‍🍳", "اسم"),
    V("interview", "مصاحبه", "/ˈɪntərvjuː/", "I have a job interview.", "مصاحبهٔ شغلی دارم.", "🤝", "اسم"),
  ], phrases: [{ en: "What do you want to be?", fa: "می‌خواهی چه کاره شوی؟" }, { en: "She works in an office.", fa: "او در دفتر کار می‌کند." }] },
  14: { vocab: [
    V("clue", "سرنخ", "/kluː/", "We found a clue.", "یک سرنخ پیدا کردیم.", "🔍", "اسم"),
    V("solve", "حل کردن", "/sɒlv/", "Let's solve the mystery.", "بیا راز را حل کنیم.", "🧩", "فعل"),
    V("detective", "کارآگاه", "/dɪˈtektɪv/", "The detective asks questions.", "کارآگاه سؤال می‌پرسد.", "🕵️", "اسم"),
    V("hidden", "پنهان", "/ˈhɪdən/", "The door is hidden.", "در پنهان است.", "🚪", "صفت"),
  ], phrases: [{ en: "Nobody knows the secret.", fa: "هیچ‌کس راز را نمی‌داند." }, { en: "Let's solve the mystery.", fa: "بیا راز را حل کنیم." }] },
  15: { vocab: [
    V("graduate", "فارغ‌التحصیل شدن", "/ˈɡrædʒueɪt/", "We graduate in June.", "در ژوئن فارغ‌التحصیل می‌شویم.", "🎓", "فعل"),
    V("proud", "مفتخر", "/praʊd/", "We are proud of you.", "به تو افتخار می‌کنیم.", "🌟", "صفت"),
    V("journey", "سفر (زندگی)", "/ˈdʒɜːrni/", "The journey continues.", "سفر ادامه دارد.", "🛤️", "اسم"),
    V("wish", "آرزو کردن", "/wɪʃ/", "We wish you luck.", "برایت آرزوی موفقیت داریم.", "🍀", "فعل"),
  ], phrases: [{ en: "We will miss you.", fa: "دلتنگت می‌شویم." }, { en: "Good luck in the future.", fa: "در آینده موفق باشی." }] },
};