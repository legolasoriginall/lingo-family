import type { SeedVocab } from "./family-data";
import type { UnitExtra } from "./family-extra-starter";

const V = (en: string, fa: string, ph: string, exEn: string, exFa: string, emoji: string, pos: string): SeedVocab =>
  ({ en, fa, ph, exEn, exFa, emoji, pos });

/** +۴ واژه و +۲ عبارت برای هر درس سطح ۱. */
export const EXTRA_LEVEL1: Record<number, UnitExtra> = {
  1: { vocab: [
    V("eraser", "پاک‌کن", "/ɪˈreɪsər/", "I need an eraser.", "یک پاک‌کن لازم دارم.", "🧽", "اسم"),
    V("sharpener", "تراش", "/ˈʃɑːrpənər/", "The sharpener is on the desk.", "تراش روی میز است.", "✏️", "اسم"),
    V("notebook", "دفتر", "/ˈnoʊtbʊk/", "Open your notebook.", "دفترت را باز کن.", "📓", "اسم"),
    V("glue", "چسب", "/ɡluː/", "Pass the glue, please.", "چسب را بده لطفاً.", "🧴", "اسم"),
  ], phrases: [{ en: "Open your book.", fa: "کتابت را باز کن." }, { en: "Can I borrow a pen?", fa: "می‌توانم یک خودکار قرض بگیرم؟" }] },
  2: { vocab: [
    V("sofa", "مبل", "/ˈsoʊfə/", "The cat is on the sofa.", "گربه روی مبل است.", "🛋️", "اسم"),
    V("fridge", "یخچال", "/frɪdʒ/", "The milk is in the fridge.", "شیر در یخچال است.", "🧊", "اسم"),
    V("garden", "باغچه", "/ˈɡɑːrdən/", "We play in the garden.", "در باغچه بازی می‌کنیم.", "🌷", "اسم"),
    V("clock", "ساعت (دیواری)", "/klɒk/", "The clock is on the wall.", "ساعت روی دیوار است.", "🕐", "اسم"),
  ], phrases: [{ en: "Where is the cat?", fa: "گربه کجاست؟" }, { en: "It's in the kitchen.", fa: "در آشپزخانه است." }] },
  3: { vocab: [
    V("bread", "نان", "/bred/", "I eat bread for breakfast.", "برای صبحانه نان می‌خورم.", "🍞", "اسم"),
    V("cheese", "پنیر", "/tʃiːz/", "The cheese is yellow.", "پنیر زرد است.", "🧀", "اسم"),
    V("water", "آب", "/ˈwɔːtər/", "Can I have some water?", "می‌توانم کمی آب بخورم؟", "💧", "اسم"),
    V("chicken", "مرغ", "/ˈtʃɪkɪn/", "We have chicken for lunch.", "برای ناهار مرغ داریم.", "🍗", "اسم"),
  ], phrases: [{ en: "I'm hungry.", fa: "گرسنه‌ام." }, { en: "Can I have some water?", fa: "می‌توانم کمی آب بخورم؟" }] },
  4: { vocab: [
    V("foot", "پا", "/fʊt/", "My foot is small.", "پای من کوچک است.", "🦶", "اسم"),
    V("arm", "بازو", "/ɑːrm/", "Raise your arm.", "بازویت را بالا ببر.", "💪", "اسم"),
    V("face", "صورت", "/feɪs/", "She has a happy face.", "او صورت شادی دارد.", "😊", "اسم"),
    V("finger", "انگشت", "/ˈfɪŋɡər/", "I have ten fingers.", "من ده انگشت دارم.", "🖐️", "اسم"),
  ], phrases: [{ en: "I have two eyes.", fa: "من دو چشم دارم." }, { en: "Wash your hands!", fa: "دست‌هایت را بشو!" }] },
  5: { vocab: [
    V("pig", "خوک", "/pɪɡ/", "The pig is pink.", "خوک صورتی است.", "🐷", "اسم"),
    V("goat", "بز", "/ɡoʊt/", "The goat can climb.", "بز می‌تواند بالا برود.", "🐐", "اسم"),
    V("donkey", "الاغ", "/ˈdɒŋki/", "The donkey is strong.", "الاغ قوی است.", "🫏", "اسم"),
    V("farm", "مزرعه", "/fɑːrm/", "We visit the farm.", "از مزرعه بازدید می‌کنیم.", "🚜", "اسم"),
  ], phrases: [{ en: "The cow is big.", fa: "گاو بزرگ است." }, { en: "It can run.", fa: "می‌تواند بدود." }] },
  6: { vocab: [
    V("sea", "دریا", "/siː/", "The sea is blue.", "دریا آبی است.", "🌊", "اسم"),
    V("shell", "صدف", "/ʃel/", "I found a shell.", "یک صدف پیدا کردم.", "🐚", "اسم"),
    V("sunglasses", "عینک آفتابی", "/ˈsʌnɡlæsɪz/", "Put on your sunglasses.", "عینک آفتابی‌ات را بزن.", "🕶️", "اسم"),
    V("hot", "گرم", "/hɒt/", "It's hot today.", "امروز هوا گرم است.", "🥵", "صفت"),
  ], phrases: [{ en: "Let's go to the beach.", fa: "بیا به ساحل برویم." }, { en: "It's sunny today.", fa: "امروز آفتابی است." }] },
  7: { vocab: [
    V("age", "سن", "/eɪdʒ/", "What's your age?", "چند سالته؟", "🎂", "اسم"),
    V("cake", "کیک", "/keɪk/", "The cake is big.", "کیک بزرگ است.", "🍰", "اسم"),
    V("balloon", "بادکنک", "/bəˈluːn/", "Seven balloons!", "هفت بادکنک!", "🎈", "اسم"),
    V("eight", "هشت", "/eɪt/", "I am eight years old.", "من هشت سال دارم.", "8️⃣", "عدد"),
  ], phrases: [{ en: "How old are you?", fa: "چند سالته؟" }, { en: "I'm seven years old.", fa: "من هفت سال دارم." }] },
  8: { vocab: [
    V("flower", "گل", "/ˈflaʊər/", "The flower is red.", "گل قرمز است.", "🌸", "اسم"),
    V("tree", "درخت", "/triː/", "The tree is tall.", "درخت بلند است.", "🌳", "اسم"),
    V("butterfly", "پروانه", "/ˈbʌtərflaɪ/", "The butterfly is pretty.", "پروانه زیباست.", "🦋", "اسم"),
    V("bug", "حشره", "/bʌɡ/", "A bug is on the leaf.", "یک حشره روی برگ است.", "🐛", "اسم"),
  ], phrases: [{ en: "Look at the bee!", fa: "به زنبور نگاه کن!" }, { en: "The flower is beautiful.", fa: "گل زیباست." }] },
  9: { vocab: [
    V("ball", "توپ", "/bɔːl/", "Kick the ball.", "توپ را شوت کن.", "⚽", "اسم"),
    V("rope", "طناب", "/roʊp/", "We jump rope.", "طناب‌بازی می‌کنیم.", "🪢", "اسم"),
    V("jump", "پریدن", "/dʒʌmp/", "I can jump high.", "می‌توانم بلند بپرم.", "🦘", "فعل"),
    V("ride", "سوار شدن", "/raɪd/", "I ride my bike.", "دوچرخه‌ام را سوار می‌شوم.", "🚲", "فعل"),
  ], phrases: [{ en: "Let's play!", fa: "بیا بازی کنیم!" }, { en: "I can climb.", fa: "می‌توانم بالا بروم." }] },
  10: { vocab: [
    V("park", "پارک", "/pɑːrk/", "We picnic in the park.", "در پارک پیک‌نیک می‌کنیم.", "🏞️", "اسم"),
    V("food", "غذا", "/fuːd/", "The food is yummy.", "غذا خوشمزه است.", "🍱", "اسم"),
    V("drink", "نوشیدنی / نوشیدن", "/drɪŋk/", "I drink lemonade.", "لیموناد می‌نوشم.", "🥤", "فعل/اسم"),
    V("ant", "مورچه", "/ænt/", "An ant is on the blanket.", "یک مورچه روی پتو است.", "🐜", "اسم"),
  ], phrases: [{ en: "Let's have a picnic.", fa: "بیا پیک‌نیک کنیم." }, { en: "Pass the cookies, please.", fa: "کلوچه‌ها را بده لطفاً." }] },
  11: { vocab: [
    V("tidy", "مرتب", "/ˈtaɪdi/", "My room is tidy.", "اتاقم مرتب است.", "✨", "صفت"),
    V("floor", "کف اتاق", "/flɔːr/", "The toy is on the floor.", "اسباب‌بازی روی کف است.", "🧹", "اسم"),
    V("box", "جعبه", "/bɒks/", "Put it in the box.", "بگذارش در جعبه.", "📦", "اسم"),
    V("put away", "سر جایش گذاشتن", "/pʊt əˈweɪ/", "Put away your toys.", "اسباب‌بازی‌هایت را سر جایشان بگذار.", "🧺", "فعل عبارتی"),
  ], phrases: [{ en: "Clean your room!", fa: "اتاقت را تمیز کن!" }, { en: "Put the toys in the box.", fa: "اسباب‌بازی‌ها را در جعبه بگذار." }] },
  12: { vocab: [
    V("warm", "گرم (ملایم)", "/wɔːrm/", "Spring is warm.", "بهار گرم است.", "🌤️", "صفت"),
    V("cool", "خنک", "/kuːl/", "Autumn is cool.", "پاییز خنک است.", "🍂", "صفت"),
    V("rainy", "بارانی", "/ˈreɪni/", "It's rainy today.", "امروز بارانی است.", "🌧️", "صفت"),
    V("windy", "بادی", "/ˈwɪndi/", "It's windy outside.", "بیرون باد می‌آید.", "💨", "صفت"),
  ], phrases: [{ en: "I like spring.", fa: "بهار را دوست دارم." }, { en: "It's cold in winter.", fa: "زمستان سرد است." }] },
  13: { vocab: [
    V("funny", "بامزه", "/ˈfʌni/", "The monster is funny.", "هیولا بامزه است.", "😄", "صفت"),
    V("green", "سبز", "/ɡriːn/", "The monster is green.", "هیولا سبز است.", "🟢", "صفت"),
    V("big", "بزرگ", "/bɪɡ/", "It has big eyes.", "چشم‌های بزرگ دارد.", "🔍", "صفت"),
    V("friendly", "دوستانه", "/ˈfrendli/", "The monster is friendly.", "هیولا دوستانه است.", "🤗", "صفت"),
  ], phrases: [{ en: "It has three eyes!", fa: "سه چشم دارد!" }, { en: "The monster is funny.", fa: "هیولا بامزه است." }] },
  14: { vocab: [
    V("ice", "یخ", "/aɪs/", "The ice is cold.", "یخ سرد است.", "🧊", "اسم"),
    V("scarf", "شال‌گردن", "/skɑːrf/", "Wear your scarf.", "شال‌گردنت را ببند.", "🧣", "اسم"),
    V("boot", "چکمه", "/buːt/", "My boots are warm.", "چکمه‌هایم گرم است.", "🥾", "اسم"),
    V("snowball", "گلولهٔ برفی", "/ˈsnoʊbɔːl/", "We throw snowballs.", "گلولهٔ برفی پرت می‌کنیم.", "⛄", "اسم"),
  ], phrases: [{ en: "Let's make a snowman.", fa: "بیا آدم‌برفی بسازیم." }, { en: "It's freezing!", fa: "یخبندان است!" }] },
  15: { vocab: [
    V("hello", "سلام", "/həˈloʊ/", "Say hello to your friends.", "به دوستانت سلام کن.", "👋", "عبارت"),
    V("please", "لطفاً", "/pliːz/", "Sit down, please.", "لطفاً بنشین.", "🙏", "عبارت"),
    V("sorry", "ببخشید", "/ˈsɒri/", "Sorry, I'm late.", "ببخشید، دیر کردم.", "😔", "عبارت"),
    V("welcome", "خوش آمدی", "/ˈwelkəm/", "Welcome to our school!", "به مدرسهٔ ما خوش آمدی!", "🎉", "عبارت"),
  ], phrases: [{ en: "Thank you very much.", fa: "خیلی ممنون." }, { en: "You're welcome!", fa: "خواهش می‌کنم!" }] },
};