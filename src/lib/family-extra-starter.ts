import type { SeedVocab } from "./family-data";

export type UnitExtra = { vocab: SeedVocab[]; phrases: { en: string; fa: string }[] };

const V = (en: string, fa: string, ph: string, exEn: string, exFa: string, emoji: string, pos: string): SeedVocab =>
  ({ en, fa, ph, exEn, exFa, emoji, pos });

/** +۴ واژه و +۲ عبارت برای هر درس استارتر (مکمل ۸ واژهٔ اصلی). */
export const EXTRA_STARTER: Record<number, UnitExtra> = {
  1: { vocab: [
    V("hi", "سلام (دوستانه)", "/haɪ/", "Hi, Tim!", "سلام تیم!", "👋", "عبارت"),
    V("name", "اسم", "/neɪm/", "My name is Sara.", "اسم من ساراست.", "🏷️", "اسم"),
    V("yes", "بله", "/jes/", "Yes, I am.", "بله، هستم.", "✅", "عبارت"),
    V("no", "نه", "/noʊ/", "No, thank you.", "نه، ممنون.", "❌", "عبارت"),
  ], phrases: [{ en: "How are you?", fa: "حالت چطور است؟" }, { en: "I'm fine, thanks!", fa: "خوبم، ممنون!" }] },
  2: { vocab: [
    V("aunt", "عمه / خاله", "/ænt/", "My aunt is kind.", "خاله‌ام مهربان است.", "👩", "اسم"),
    V("uncle", "عمو / دایی", "/ˈʌŋkəl/", "My uncle is tall.", "عمویم بلند است.", "👨", "اسم"),
    V("cousin", "پسرعمو / دخترخاله…", "/ˈkʌzən/", "My cousin is seven.", "پسرعمویم هفت سال دارد.", "🧒", "اسم"),
    V("love", "دوست داشتن", "/lʌv/", "I love my family.", "خانواده‌ام را دوست دارم.", "❤️", "فعل"),
  ], phrases: [{ en: "This is my mom.", fa: "این مامان من است." }, { en: "I love my family.", fa: "خانواده‌ام را دوست دارم." }] },
  3: { vocab: [
    V("black", "سیاه", "/blæk/", "The cat is black.", "گربه سیاه است.", "⚫", "صفت"),
    V("white", "سفید", "/waɪt/", "The cloud is white.", "ابر سفید است.", "⚪", "صفت"),
    V("brown", "قهوه‌ای", "/braʊn/", "The dog is brown.", "سگ قهوه‌ای است.", "🟤", "صفت"),
    V("color", "رنگ", "/ˈkʌlər/", "What color is it?", "چه رنگی است؟", "🎨", "اسم"),
  ], phrases: [{ en: "What color is it?", fa: "چه رنگی است؟" }, { en: "It's red.", fa: "قرمز است." }] },
  4: { vocab: [
    V("seven", "هفت", "/ˈsevən/", "I am seven.", "من هفت سال دارم.", "7️⃣", "عدد"),
    V("eight", "هشت", "/eɪt/", "Eight balloons!", "هشت بادکنک!", "8️⃣", "عدد"),
    V("nine", "نه", "/naɪn/", "Nine stars.", "نه ستاره.", "9️⃣", "عدد"),
    V("ten", "ده", "/ten/", "Count to ten.", "تا ده بشمار.", "🔟", "عدد"),
  ], phrases: [{ en: "How old are you?", fa: "چند سالته؟" }, { en: "I'm five.", fa: "من پنج سالمه." }] },
  5: { vocab: [
    V("boat", "قایق", "/boʊt/", "The boat is blue.", "قایق آبی است.", "⛵", "اسم"),
    V("plane", "هواپیما", "/pleɪn/", "My plane is red.", "هواپیمای من قرمز است.", "✈️", "اسم"),
    V("blocks", "مکعب‌های بازی", "/blɒks/", "I build with blocks.", "با مکعب‌ها می‌سازم.", "🧱", "اسم"),
    V("robot", "ربات", "/ˈroʊbɒt/", "The robot can walk.", "ربات می‌تواند راه برود.", "🤖", "اسم"),
  ], phrases: [{ en: "It's my toy.", fa: "این اسباب‌بازی من است." }, { en: "Let's play!", fa: "بیا بازی کنیم!" }] },
  6: { vocab: [
    V("tiger", "ببر", "/ˈtaɪɡər/", "The tiger is big.", "ببر بزرگ است.", "🐯", "اسم"),
    V("bear", "خرس", "/beər/", "The bear is brown.", "خرس قهوه‌ای است.", "🐻", "اسم"),
    V("zebra", "گورخر", "/ˈzebrə/", "The zebra has stripes.", "گورخر راه‌راه است.", "🦓", "اسم"),
    V("frog", "قورباغه", "/frɒɡ/", "The frog can jump.", "قورباغه می‌تواند بپرد.", "🐸", "اسم"),
  ], phrases: [{ en: "It's a lion.", fa: "این یک شیر است." }, { en: "I like animals.", fa: "حیوانات را دوست دارم." }] },
  7: { vocab: [
    V("rectangle", "مستطیل", "/ˈrektæŋɡəl/", "The door is a rectangle.", "در یک مستطیل است.", "▭", "اسم"),
    V("oval", "بیضی", "/ˈoʊvəl/", "The egg is oval.", "تخم‌مرغ بیضی است.", "🥚", "اسم"),
    V("line", "خط", "/laɪn/", "Draw a line.", "یک خط بکش.", "📏", "اسم"),
    V("draw", "کشیدن (نقاشی)", "/drɔː/", "I draw a star.", "یک ستاره می‌کشم.", "✏️", "فعل"),
  ], phrases: [{ en: "It's a circle.", fa: "این یک دایره است." }, { en: "Draw a star!", fa: "یک ستاره بکش!" }] },
  8: { vocab: [
    V("cat", "گربه", "/kæt/", "My cat is small.", "گربه‌ام کوچک است.", "🐱", "اسم"),
    V("dog", "سگ", "/dɒɡ/", "The dog can run.", "سگ می‌تواند بدود.", "🐶", "اسم"),
    V("feed", "غذا دادن", "/fiːd/", "I feed my rabbit.", "به خرگوشم غذا می‌دهم.", "🥕", "فعل"),
    V("run", "دویدن", "/rʌn/", "My dog can run fast.", "سگم تند می‌دود.", "🏃", "فعل"),
  ], phrases: [{ en: "I have a pet.", fa: "من یک حیوان خانگی دارم." }, { en: "It can jump.", fa: "می‌تواند بپرد." }] },
  9: { vocab: [
    V("eyes", "چشم‌ها", "/aɪz/", "I have two eyes.", "من دو چشم دارم.", "👀", "اسم"),
    V("feet", "پاها", "/fiːt/", "Stamp your feet!", "پاهایت را بکوب!", "🦶", "اسم"),
    V("arms", "بازوها", "/ɑːrmz/", "Raise your arms.", "بازوهایت را بالا ببر.", "💪", "اسم"),
    V("face", "صورت", "/feɪs/", "Wash your face.", "صورتت را بشو.", "😊", "اسم"),
  ], phrases: [{ en: "Touch your nose!", fa: "دماغت را لمس کن!" }, { en: "Clap your hands!", fa: "دست بزن!" }] },
  10: { vocab: [
    V("pear", "گلابی", "/peər/", "The pear is sweet.", "گلابی شیرین است.", "🍐", "اسم"),
    V("peach", "هلو", "/piːtʃ/", "I like peaches.", "هلو دوست دارم.", "🍑", "اسم"),
    V("plum", "آلو", "/plʌm/", "The plum is purple.", "آلو بنفش است.", "🟣", "اسم"),
    V("eat", "خوردن", "/iːt/", "I eat an apple.", "یک سیب می‌خورم.", "🍽️", "فعل"),
  ], phrases: [{ en: "I like apples.", fa: "سیب دوست دارم." }, { en: "It's yummy!", fa: "خوشمزه است!" }] },
  11: { vocab: [
    V("shoes", "کفش‌ها", "/ʃuːz/", "My shoes are new.", "کفش‌هایم نو است.", "👟", "اسم"),
    V("hat", "کلاه", "/hæt/", "Put on your hat.", "کلاهت را سرت کن.", "🧢", "اسم"),
    V("skirt", "دامن", "/skɜːrt/", "The skirt is pink.", "دامن صورتی است.", "👗", "اسم"),
    V("put on", "پوشیدن", "/pʊt ɒn/", "Put on your coat.", "کاپشنت را بپوش.", "🧥", "فعل عبارتی"),
  ], phrases: [{ en: "Put on your coat.", fa: "کاپشنت را بپوش." }, { en: "I like my dress.", fa: "پیراهنم را دوست دارم." }] },
  12: { vocab: [
    V("bed", "تخت", "/bed/", "The bed is soft.", "تخت نرم است.", "🛏️", "اسم"),
    V("room", "اتاق", "/ruːm/", "This is my room.", "این اتاق من است.", "🚪", "اسم"),
    V("table", "میز", "/ˈteɪbəl/", "The book is on the table.", "کتاب روی میز است.", "🪑", "اسم"),
    V("chair", "صندلی", "/tʃeər/", "Sit on the chair.", "روی صندلی بنشین.", "💺", "اسم"),
  ], phrases: [{ en: "This is my home.", fa: "این خانهٔ من است." }, { en: "Come in!", fa: "بیا تو!" }] },
  13: { vocab: [
    V("new", "نو", "/njuː/", "My bag is new.", "کیفم نو است.", "✨", "صفت"),
    V("old", "کهنه / قدیمی", "/oʊld/", "The shoe is old.", "کفش کهنه است.", "👞", "صفت"),
    V("open", "باز", "/ˈoʊpən/", "The door is open.", "در باز است.", "🔓", "صفت"),
    V("closed", "بسته", "/kloʊzd/", "The box is closed.", "جعبه بسته است.", "📦", "صفت"),
  ], phrases: [{ en: "The tea is hot.", fa: "چای داغ است." }, { en: "Open the door!", fa: "در را باز کن!" }] },
  14: { vocab: [
    V("snow", "برف", "/snoʊ/", "The snow is white.", "برف سفید است.", "❄️", "اسم"),
    V("storm", "طوفان", "/stɔːrm/", "The storm is loud.", "طوفان پر سر و صداست.", "⛈️", "اسم"),
    V("wet", "خیس", "/wet/", "My shoes are wet.", "کفش‌هایم خیس است.", "💧", "صفت"),
    V("dry", "خشک", "/draɪ/", "The towel is dry.", "حوله خشک است.", "🌞", "صفت"),
  ], phrases: [{ en: "It's raining.", fa: "دارد باران می‌بارد." }, { en: "Take your umbrella.", fa: "چترت را ببر." }] },
  15: { vocab: [
    V("gift", "هدیه", "/ɡɪft/", "The gift is for you.", "هدیه برای توست.", "🎁", "اسم"),
    V("balloon", "بادکنک", "/bəˈluːn/", "The balloon is red.", "بادکنک قرمز است.", "🎈", "اسم"),
    V("clap", "دست زدن", "/klæp/", "Clap your hands!", "دست بزن!", "👏", "فعل"),
    V("fun", "خوش‌گذرانی", "/fʌn/", "We have fun!", "خوش می‌گذرانیم!", "🎉", "اسم"),
  ], phrases: [{ en: "Happy birthday!", fa: "تولدت مبارک!" }, { en: "Let's dance!", fa: "بیا برقصیم!" }] },
};