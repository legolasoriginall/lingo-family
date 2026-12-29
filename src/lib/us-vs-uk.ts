import { US_UK_ITEMS_MORE } from "./us-vs-uk-more";
import { US_UK_ITEMS_MORE2 } from "./us-vs-uk-more2";
import type { TutorQuizQ } from "./tutor";

export type UsUkCat = "واژگان" | "املا" | "گرامر" | "تلفظ" | "عبارت و اصطلاح" | "فرهنگ و نوشتار";

export type UsUkItem = {
  id: string;
  cat: UsUkCat;
  us: string;
  uk: string;
  fa: string;
  note: string;
  exUs: string;
  exUk: string;
  level: "A1" | "A2" | "B1" | "B2" | "C1";
};

export const US_UK_CATS: UsUkCat[] = ["واژگان", "املا", "گرامر", "تلفظ", "عبارت و اصطلاح", "فرهنگ و نوشتار"];

/** تفاوت‌های واقعی آمریکایی 🇺🇸 و بریتانیایی 🇬🇧 در واژه، املا، گرامر، صدا و فرهنگ. */
const US_UK_ITEMS_BASE: UsUkItem[] = [
  // ── واژگان ────────────────────────────────────────────────────────────────
  { id: "v01", cat: "واژگان", us: "elevator", uk: "lift", fa: "آسانسور", note: "هر دو رایج‌اند؛ در ساختمان‌های بریتانیایی «lift» می‌گویند.", exUs: "Take the elevator to the fifth floor.", exUk: "Take the lift to the fifth floor.", level: "A1" },
  { id: "v02", cat: "واژگان", us: "apartment", uk: "flat", fa: "آپارتمان", note: "«flat» در آمریکا بیشتر به معنای مسطح/پنچر است.", exUs: "We live in a small apartment downtown.", exUk: "We live in a small flat in town.", level: "A1" },
  { id: "v03", cat: "واژگان", us: "cookie", uk: "biscuit", fa: "بیسکویت/کلوچه", note: "در انگلستان «cookie» معمولاً برای شیرینی نرم به سبک آمریکایی به کار می‌رود.", exUs: "Would you like a chocolate chip cookie?", exUk: "Would you like a chocolate biscuit?", level: "A1" },
  { id: "v04", cat: "واژگان", us: "candy", uk: "sweet / sweets", fa: "آب‌نبات و شیرینی", note: "«sweet» در آمریکا صفت است (شیرین) نه نام شیرینی.", exUs: "The kids bought some candy.", exUk: "The kids bought some sweets.", level: "A1" },
  { id: "v05", cat: "واژگان", us: "French fries / fries", uk: "chips", fa: "سیب‌زمینی سرخ‌کرده", note: "«chips» در آمریکا یعنی چیپس نازک بسته‌بندی‌شده!", exUs: "I'll have a burger and fries.", exUk: "I'll have a burger and chips.", level: "A1" },
  { id: "v06", cat: "واژگان", us: "potato chips", uk: "crisps", fa: "چیپس", note: "مراقب باشید «chips» در دو لحجه معنای متفاوتی دارد.", exUs: "Pass me the potato chips, please.", exUk: "Pass me the crisps, please.", level: "A1" },
  { id: "v07", cat: "واژگان", us: "soda / pop", uk: "fizzy drink / soft drink", fa: "نوشابهٔ گازدار", note: "«pop» در شمال انگلستان و «soda» در آمریکا رایج است.", exUs: "Can I have a soda with my lunch?", exUk: "Can I have a fizzy drink with my lunch?", level: "A1" },
  { id: "v08", cat: "واژگان", us: "gas / gasoline", uk: "petrol", fa: "بنزین", note: "«gas» در بریتانیا بیشتر به معنای گاز شهری است.", exUs: "I need to buy gas before the trip.", exUk: "I need to buy petrol before the trip.", level: "A1" },
  { id: "v09", cat: "واژگان", us: "sneakers", uk: "trainers", fa: "کفش ورزشی", note: "«trainer» در آمریکا به معنای مربی است.", exUs: "She bought new sneakers for running.", exUk: "She bought new trainers for running.", level: "A1" },
  { id: "v10", cat: "واژگان", us: "pants", uk: "trousers", fa: "شلوار", note: "«pants» در انگلستان معنای «زیرپوش» دارد و می‌تواند شرم‌آور باشد!", exUs: "These pants are too long.", exUk: "These trousers are too long.", level: "A1" },
  { id: "v11", cat: "واژگان", us: "vest", uk: "waistcoat", fa: "جلیقه", note: "«vest» در بریتانیا زیرپوش بدون آستین است.", exUs: "He wore a vest over his shirt.", exUk: "He wore a waistcoat over his shirt.", level: "B1" },
  { id: "v12", cat: "واژگان", us: "undershirt", uk: "vest", fa: "زیرپوش", note: "جفت دقیقِ «vest» در آمریکا «undershirt» است.", exUs: "I wear a cotton undershirt in summer.", exUk: "I wear a cotton vest in summer.", level: "A2" },
  { id: "v13", cat: "واژگان", us: "restroom", uk: "toilet / loo", fa: "دستشویی", note: "«restroom» در بریتانیا تقریباً ناشناخته است؛ «loo» دوستانه و غیررسمی است.", exUs: "Where is the restroom, please?", exUk: "Where is the toilet, please?", level: "A1" },
  { id: "v14", cat: "واژگان", us: "sidewalk", uk: "pavement", fa: "پیاده‌رو", note: "«pavement» در آمریکا به معنای روسازی جاده است.", exUs: "Walk on the sidewalk, not the street.", exUk: "Walk on the pavement, not the road.", level: "A2" },
  { id: "v15", cat: "واژگان", us: "crosswalk", uk: "zebra crossing", fa: "گذرگاه عابر پیاده", note: "نام بریتانیایی از خطوط سفید راه‌راه آمده است.", exUs: "Use the crosswalk to cross the avenue.", exUk: "Use the zebra crossing to cross the road.", level: "A2" },
  { id: "v16", cat: "واژگان", us: "subway", uk: "underground / the Tube", fa: "مترو", note: "«subway» در لندن معنای Passage زیرزمینی عابران دارد.", exUs: "I take the subway to work.", exUk: "I take the underground to work.", level: "A2" },
  { id: "v17", cat: "واژگان", us: "truck", uk: "lorry", fa: "کامیون", note: "«truck» در انگلستان گاهی برای واگن باری ریلی هم گفته می‌شود.", exUs: "A truck delivered the furniture.", exUk: "A lorry delivered the furniture.", level: "A2" },
  { id: "v18", cat: "واژگان", us: "trunk", uk: "boot", fa: "صندوق عقب ماشین", note: "«boot» در آمریکا چکمه است.", exUs: "Put the bags in the trunk.", exUk: "Put the bags in the boot.", level: "A2" },
  { id: "v19", cat: "واژگان", us: "hood", uk: "bonnet", fa: "کاپوت ماشین", note: "«hood» در بریتانیا هودی/کلاه پارچه‌ای است.", exUs: "Pop the hood, please.", exUk: "Pop the bonnet, please.", level: "B1" },
  { id: "v20", cat: "واژگان", us: "windshield", uk: "windscreen", fa: "شیشهٔ جلوی ماشین", note: "هر دو ترکیبی از wind + shield/screen هستند.", exUs: "The windshield was covered in frost.", exUk: "The windscreen was covered in frost.", level: "B1" },
  { id: "v21", cat: "واژگان", us: "tire", uk: "tyre", fa: "لاستیک ماشین", note: "تفاوت املا در کنار تفاوت تلفظ /ˈtaɪər/ در هر دو.", exUs: "Check the tire pressure.", exUk: "Check the tyre pressure.", level: "A2" },
  { id: "v22", cat: "واژگان", us: "flashlight", uk: "torch", fa: "چراغ‌قوه", note: "«torch» در آمریکا به معنای مشعل آتشین است.", exUs: "Bring a flashlight for the camping trip.", exUk: "Bring a torch for the camping trip.", level: "A2" },
  { id: "v23", cat: "واژگان", us: "diaper", uk: "nappy", fa: "پوشک", note: "هر دو مخصوص کودک‌اند و در تبلیغات دیده می‌شوند.", exUs: "Change the baby's diaper.", exUk: "Change the baby's nappy.", level: "A2" },
  { id: "v24", cat: "واژگان", us: "stroller", uk: "pram / pushchair", fa: "کالسکهٔ بچه", note: "«pram» سنتی‌تر و «pushchair» امروزی‌تر است.", exUs: "She pushed the stroller through the park.", exUk: "She pushed the pram through the park.", level: "A2" },
  { id: "v25", cat: "واژگان", us: "crib", uk: "cot", fa: "تختخواب نوزاد", note: "«cot» در آمریکا تختخواب تاشو مخصوص مهمان است.", exUs: "The baby slept in the crib.", exUk: "The baby slept in the cot.", level: "A2" },
  { id: "v26", cat: "واژگان", us: "pacifier", uk: "dummy", fa: "پستانک", note: "«dummy» در آمریکا معنای «احمق/آدم ساده‌لوح» هم دارد.", exUs: "The baby dropped the pacifier.", exUk: "The baby dropped the dummy.", level: "A2" },
  { id: "v27", cat: "واژگان", us: "vacation", uk: "holiday", fa: "تعطیلات", note: "در بریتانیا «vacation» بیشتر تعطیلات دانشگاهی است.", exUs: "We're going to the beach on vacation.", exUk: "We're going to the beach on holiday.", level: "A1" },
  { id: "v28", cat: "واژگان", us: "fall", uk: "autumn", fa: "پاییز", note: "«fall» در انگلستان نام فصل نیست، بلکه نام قدیمی «autumn» در آمریکاست.", exUs: "The leaves change colour in fall.", exUk: "The leaves change colour in autumn.", level: "A1" },
  { id: "v29", cat: "واژگان", us: "cell phone / mobile phone", uk: "mobile (phone)", fa: "تلفن همراه", note: "«cell» در آمریکا کوتاه‌شدهٔ cellular است.", exUs: "I left my cell phone at home.", exUk: "I left my mobile at home.", level: "A1" },
  { id: "v30", cat: "واژگان", us: "math", uk: "maths", fa: "ریاضی", note: "هر دو از mathematics گرفته شده‌اند؛ انتهای -s در بریتانیا می‌ماند.", exUs: "I have a math test tomorrow.", exUk: "I have a maths test tomorrow.", level: "A1" },
  { id: "v31", cat: "واژگان", us: "eraser", uk: "rubber", fa: "پاک‌کن", note: "«rubber» در آمریکا معنای دیگری (کاندوم) دارد، پس در مکالمهٔ آمریکایی از eraser استفاده کن.", exUs: "Can I borrow your eraser?", exUk: "Can I borrow your rubber?", level: "A1" },
  { id: "v32", cat: "واژگان", us: "trash / garbage", uk: "rubbish / bin", fa: "زباله / سطل زباله", note: "«trash can» آمریکایی، «rubbish bin» بریتانیایی است.", exUs: "Take out the trash, please.", exUk: "Take out the rubbish, please.", level: "A2" },
  { id: "v33", cat: "واژگان", us: "zip code", uk: "postcode", fa: "کد پستی", note: "برای پست و فرم‌های آنلاین تفاوت مهمی است.", exUs: "Enter your zip code at checkout.", exUk: "Enter your postcode at checkout.", level: "A2" },
  { id: "v34", cat: "واژگان", us: "eggplant", uk: "aubergine", fa: "بادمجان", note: "«aubergine» از زبان فرانسه وارد انگلیسی بریتانیایی شده است.", exUs: "I'll grill an eggplant for dinner.", exUk: "I'll grill an aubergine for dinner.", level: "B1" },
  { id: "v35", cat: "واژگان", us: "zucchini", uk: "courgette", fa: "کدو سبز", note: "«zucchini» از ایتالیایی و «courgette» از فرانسوی است.", exUs: "Add some sliced zucchini to the salad.", exUk: "Add some sliced courgette to the salad.", level: "B1" },
  { id: "v36", cat: "واژگان", us: "cilantro", uk: "coriander", fa: "گشنیز (برگ)", note: "در آمریکا «coriander» معمولاً به دانهٔ ادویه گفته می‌شود.", exUs: "Sprinkle cilantro on the tacos.", exUk: "Sprinkle coriander on the curry.", level: "B2" },
  { id: "v37", cat: "واژگان", us: "bell pepper", uk: "pepper", fa: "فلفل دلمه‌ای", note: "«pepper» در آمریکا به‌تنهایی یعنی فلفل سیاه ادویه‌ای.", exUs: "Slice one red bell pepper.", exUk: "Slice one red pepper.", level: "A2" },
  { id: "v38", cat: "واژگان", us: "corn", uk: "maize / sweetcorn", fa: "ذرت", note: "«corn» در انگلستان به غلات به‌طور کلی هم گفته می‌شود.", exUs: "We had corn on the cob.", exUk: "We had sweetcorn with the meal.", level: "A2" },
  { id: "v39", cat: "واژگان", us: "railroad", uk: "railway", fa: "راه‌آهن", note: "«railroad» در آمریکا برای خطوط و «railway» در بریتانیا رایج است.", exUs: "The railroad crosses the valley.", exUk: "The railway crosses the valley.", level: "B1" },
  { id: "v40", cat: "واژگان", us: "realize / organize", uk: "realise / organise", fa: "درک کردن / سازمان‌دهی کرد", note: "پسوند -ize در آمریکا و -ise در بریتانیا رایج‌تر است (هر دو درست‌اند).", exUs: "I need to organize my notes.", exUk: "I need to organise my notes.", level: "A2" },

  // ── املا ──────────────────────────────────────────────────────────────────
  { id: "s01", cat: "املا", us: "color", uk: "colour", fa: "رنگ", note: "قاعدهٔ کلی: حفظ u در بریتانیایی بعد از oor/our.", exUs: "What color is your bag?", exUk: "What colour is your bag?", level: "A1" },
  { id: "s02", cat: "املا", us: "favorite", uk: "favourite", fa: "مورد علاقه", note: "همین قاعدهٔ -or / -our.", exUs: "Blue is my favorite color.", exUk: "Blue is my favourite colour.", level: "A1" },
  { id: "s03", cat: "املا", us: "center", uk: "centre", fa: "مرکز", note: "قاعدهٔ -er / -re در بریتانیایی.", exUs: "Meet me at the shopping center.", exUk: "Meet me at the shopping centre.", level: "A1" },
  { id: "s04", cat: "املا", us: "theater", uk: "theatre", fa: "تئاتر", note: "«theatre» بریتانیایی، «theater» آمریکایی است.", exUs: "We went to the theater last night.", exUk: "We went to the theatre last night.", level: "A2" },
  { id: "s05", cat: "املا", us: "defense", uk: "defence", fa: "دفاع", note: "«defense» آمریکایی با s، «defence» بریتانیایی با c.", exUs: "The team worked on defense.", exUk: "The team worked on defence.", level: "B1" },
  { id: "s06", cat: "املا", us: "license (noun & verb)", uk: "licence (noun) / license (verb)", fa: "مجوز / مجوز دادن", note: "در بریتانیا میان اسم licence و فعل license فرق گذاشته می‌شود.", exUs: "He renewed his driver's license.", exUk: "He renewed his driving licence.", level: "B2" },
  { id: "s07", cat: "املا", us: "gray", uk: "grey", fa: "خاکستری", note: "تنها تفاوت ترتیب حروف e و a است.", exUs: "The sky turned gray.", exUk: "The sky turned grey.", level: "A1" },
  { id: "s08", cat: "املا", us: "traveling", uk: "travelling", fa: "سفر کردن (اسم/صفت)", note: "در بریتانیا هنگام افزودن -ing، آخرین حرف بی‌صدا دو برابر می‌شود.", exUs: "Traveling by train is relaxing.", exUk: "Travelling by train is relaxing.", level: "A2" },
  { id: "s09", cat: "املا", us: "canceled", uk: "cancelled", fa: "لغو‌شده", note: "قاعدهٔ دو برابر کردن l پیش از پسوند در بریتانیا.", exUs: "The flight was canceled.", exUk: "The flight was cancelled.", level: "A2" },
  { id: "s10", cat: "املا", us: "jewelry", uk: "jewellery", fa: "جواهرات", note: "هم ریشه و هم املای بریتانیایی متفاوت است.", exUs: "She wears simple jewelry.", exUk: "She wears simple jewellery.", level: "B1" },
  { id: "s11", cat: "املا", us: "program", uk: "programme", fa: "برنامه (تلویزیونی/رویداد)", note: "اما برنامهٔ کامپیوتر در هر دو «program» است.", exUs: "Did you watch the program?", exUk: "Did you watch the programme?", level: "A2" },
  { id: "s12", cat: "املا", us: "catalog", uk: "catalogue", fa: "فهرست/کاتالوگ", note: "پسوند -ue در بریتانیایی حفظ می‌شود.", exUs: "Browse the online catalog.", exUk: "Browse the online catalogue.", level: "B1" },
  { id: "s13", cat: "املا", us: "dialog", uk: "dialogue", fa: "گفتگو/دیالوگ", note: "در نرم‌افزارهای آمریکایی هم گاهی dialog دیده می‌شود.", exUs: "The dialog was funny.", exUk: "The dialogue was funny.", level: "B1" },
  { id: "s14", cat: "املا", us: "analyze", uk: "analyse", fa: "تحلیل کرد", note: "قاعدهٔ -yze (آمریکایی) در برابر -yse (بریتانیایی).", exUs: "Let's analyze the results.", exUk: "Let's analyse the results.", level: "B2" },
  { id: "s15", cat: "املا", us: "cozy", uk: "cosy", fa: "دنج و راحت", note: "تلفظ یکسان /ˈkoʊzi/ است، فقط نوشتار فرق دارد.", exUs: "The café feels cozy.", exUk: "The café feels cosy.", level: "A2" },
  { id: "s16", cat: "املا", us: "organization", uk: "organisation", fa: "سازمان", note: "هم -ize/-ise و هم -ization/-isation تغییر می‌کنند.", exUs: "She works for a nonprofit organization.", exUk: "She works for a charity organisation.", level: "B2" },

  // ── گرامر ─────────────────────────────────────────────────────────────────
  { id: "g01", cat: "گرامر", us: "Do you have a pen?", uk: "Have you got a pen?", fa: "قلم داری؟", note: "«have got» در گفتار بریتانیایی برای مالکیت خیلی رایج‌تر است.", exUs: "Do you have a minute?", exUk: "Have you got a minute?", level: "A1" },
  { id: "g02", cat: "گرامر", us: "on the weekend", uk: "at the weekend", fa: "در آخر هفته", note: "یکی از تفاوت‌های ثابت حرف اضافه در دو لحجه.", exUs: "What are you doing on the weekend?", exUk: "What are you doing at the weekend?", level: "A1" },
  { id: "g03", cat: "گرامر", us: "in the hospital", uk: "in hospital", fa: "در بیمارستان (بستری)", note: "در بریتانیا وقتی منظور بستری شدن است، «the» حذف می‌شود.", exUs: "Her father is in the hospital.", exUk: "Her father is in hospital.", level: "A2" },
  { id: "g04", cat: "گرامر", us: "Monday through Friday", uk: "Monday to Friday", fa: "از دوشنبه تا جمعه", note: "«through» آمریکایی و «to» بریتانیایی است.", exUs: "The office is open Monday through Friday.", exUk: "The office is open Monday to Friday.", level: "A2" },
  { id: "g05", cat: "گرامر", us: "Write me an email.", uk: "Write to me / Write me an email.", fa: "برای من ایمیل بنویس", note: "در بریتانیا «write to someone» استانداردتر است.", exUs: "Write me when you arrive.", exUk: "Write to me when you arrive.", level: "A2" },
  { id: "g06", cat: "گرامر", us: "different than", uk: "different from", fa: "متفاوت از", note: "«different from» در هر دو لحجه رسمی‌تر و ایمن‌تر است.", exUs: "This version is different than the old one.", exUk: "This version is different from the old one.", level: "B1" },
  { id: "g07", cat: "گرامر", us: "a quarter after three", uk: "a quarter past three", fa: "ساعت و ربع", note: "«past» بریتانیایی و «after» آمریکایی است.", exUs: "Let's meet at a quarter after three.", exUk: "Let's meet at a quarter past three.", level: "A1" },
  { id: "g08", cat: "گرامر", us: "take a shower", uk: "have a shower", fa: "دوش گرفتن", note: "هر دو درست‌اند، ولی «have a shower» در بریتانیا طبیعی‌تر است.", exUs: "I take a shower before breakfast.", exUk: "I have a shower before breakfast.", level: "A1" },
  { id: "g09", cat: "گرامر", us: "I guess so.", uk: "I suppose so.", fa: "فکر می‌کنم همین‌طور است", note: "«suppose» در بریتانیا لحن ملایم‌تر و رایج‌تر است.", exUs: "— Is it going to rain? — I guess so.", exUk: "— Is it going to rain? — I suppose so.", level: "B1" },
  { id: "g10", cat: "گرامر", us: "shall (mostly I/we in formal speech)", uk: "Shall we…? / I shall…", fa: "پیشنهاد/آیندهٔ رسمی", note: "«Shall we start?» در بریتانیا خیلی رایج‌تر از آمریکاست.", exUs: "Let's start the meeting.", exUk: "Shall we start the meeting?", level: "B1" },
  { id: "g11", cat: "گرامر", us: "on the team", uk: "in the team", fa: "عضو تیم", note: "«play on the team» آمریکایی، «play in the team» بریتانیایی است.", exUs: "She plays on the school team.", exUk: "She plays in the school team.", level: "B1" },
  { id: "g12", cat: "گرامر", us: "It's been a long day.", uk: "It's been a long day.", fa: "روز طولانی‌ای بود", note: "تفاوت در تلفظ «been» است: /bɪn/ آمریکایی در برابر /biːn/ بریتانیایی.", exUs: "It's been a long day.", exUk: "It's been a long day.", level: "A2" },

  // ── تلفظ ──────────────────────────────────────────────────────────────────
  { id: "p01", cat: "تلفظ", us: "car /kɑːr/ (rhotic r)", uk: "car /kɑː/ (non-rhotic)", fa: "حرف r آخر واژه", note: "آمریکایی‌ها r پایان واژه را می‌گویند؛ بریتانیایی‌های جنوب انگلستان معمولاً نه.", exUs: "The car is parked near the far gate.", exUk: "The car is parked near the far gate.", level: "A2" },
  { id: "p02", cat: "تلفظ", us: "water /ˈwɔːtər/ (flap t → wader)", uk: "water /ˈwɔːtə/ (clear t)", fa: "صدای t میان دو مصوت", note: "در آمریکا t میان مصوت‌ها به صدای نرم d نزدیک می‌شود.", exUs: "I drank a glass of water.", exUk: "I drank a glass of water.", level: "A2" },
  { id: "p03", cat: "تلفظ", us: "bath /bæθ/", uk: "bath /bɑːθ/", fa: "حمام / وان", note: "مصوت a در «bath, dance, glass, chance» در جنوب انگلستان بلند است.", exUs: "I had a quick bath.", exUk: "I had a quick bath.", level: "A2" },
  { id: "p04", cat: "تلفظ", us: "dance /dæns/", uk: "dance /dɑːns/", fa: "رقصیدن", note: "همان قاعدهٔ «bath vowel» در واژه‌های r-less.", exUs: "Would you like to dance?", exUk: "Would you like to dance?", level: "A2" },
  { id: "p05", cat: "تلفظ", us: "lot /lɑːt/", uk: "lot /lɒt/", fa: "بسیار/دسته", note: "«hot, lot, box, clock» در بریتانیا با مصوت کوتاه گرد /ɒ/ گفته می‌شوند.", exUs: "That's a lot of work.", exUk: "That's a lot of work.", level: "A2" },
  { id: "p06", cat: "تلفظ", us: "herb /ɜːrb/ (h bi‌صدا)", uk: "herb /hɜːb/ (h خوانده می‌شود)", fa: "گیاه دارویی", note: "در بریتانیا حرف h در herb خوانده می‌شود.", exUs: "Add fresh herb to the sauce.", exUk: "Add fresh herb to the sauce.", level: "B1" },
  { id: "p07", cat: "تلفظ", us: "schedule /ˈskedʒuːl/", uk: "schedule /ˈʃedjuːl/", fa: "برنامه/زمان‌بندی", note: "هر دو واژه را انگلیسی‌زبانان بدون توضیح می‌فهمند، ولی تلفظشان فرق می‌کند.", exUs: "Check the schedule for Monday.", exUk: "Check the schedule for Monday.", level: "B1" },
  { id: "p08", cat: "تلفظ", us: "tomato /təˈmeɪtoʊ/", uk: "tomato /təˈmɑːtəʊ/", fa: "گوجه‌فرنگی", note: "تأکید و کیفیت مصوت آخر متفاوت است.", exUs: "I'd like a tomato sandwich.", exUk: "I'd like a tomato sandwich.", level: "A2" },
  { id: "p09", cat: "تلفظ", us: "either /ˈiːðər/", uk: "either /ˈaɪðə/", fa: "هر یک/همچنین (منفی)", note: "هر دو در هر لحجه شنیدنی است، ولی این تلفظ غالب است.", exUs: "I don't like either option.", exUk: "I don't like either option.", level: "B1" },
  { id: "p10", cat: "تلفظ", us: "new /nuː/", uk: "new /njuː/", fa: "جدید", note: "حرف y حذف‌شدهٔ بریتانیایی /njuː/ است، مخصوصاً در جنوب انگلستان.", exUs: "That's a new idea.", exUk: "That's a new idea.", level: "A1" },
  { id: "p11", cat: "تلفظ", us: "route /ruːt/", uk: "route /raʊt/", fa: "مسیر", note: "در نقشه و مسیریابی این تفاوت شنیدنی است.", exUs: "Take the scenic route home.", exUk: "Take the scenic route home.", level: "B1" },
  { id: "p12", cat: "تلفظ", us: "can't /kænt/", uk: "can't /kɑːnt/", fa: "نمی‌توانم", note: "در بسیاری از لهجه‌های آمریکایی «can't» و «cant» یکسان تلفظ می‌شوند.", exUs: "I can't come tonight.", exUk: "I can't come tonight.", level: "A1" },
  { id: "p13", cat: "تلفظ", us: "been /bɪn/", uk: "been /biːn/", fa: "بوده‌ام (اسم مفعولی be)", note: "یک واژهٔ کوچک که تفاوت لحجه را فوراً لو می‌دهد.", exUs: "I've been busy all week.", exUk: "I've been busy all week.", level: "A2" },
  { id: "p14", cat: "تلفظ", us: "first /fɜːrst/", uk: "first /fɜːst/", fa: "اول", note: "r در آمریکا شنیده می‌شود و در بریتانیای جنوبی به مصوت بلند تبدیل می‌شود.", exUs: "She finished first.", exUk: "She finished first.", level: "A1" },

  // ── عبارت و اصطلاح ────────────────────────────────────────────────────────
  { id: "e01", cat: "عبارت و اصطلاح", us: "a tempest in a teapot", uk: "a storm in a teacup", fa: "جنجال بر سر چیزی کوچک", note: "معنی یکسان، تصویر متفاوت.", exUs: "The argument was a tempest in a teapot.", exUk: "The argument was a storm in a teacup.", level: "C1" },
  { id: "e02", cat: "عبارت و اصطلاح", us: "Let's table it. (= به تعویق بیندازیم)", uk: "Let's table it. (= روی میز بگذاریم/بحث کنیم)", fa: "مطرح/به تعویق انداختن — دامِ ترجمه", note: "یکی از خطرناک‌ترین «false friends» بین دو لحجه!", exUs: "Let's table this discussion until next week.", exUk: "Let's table this proposal at the meeting.", level: "C1" },
  { id: "e03", cat: "عبارت و اصطلاح", us: "hang in there", uk: "keep going / stick with it", fa: "ادامه بده، تسلیم نشو", note: "«hang in there» آمریکایی محاوره‌ای است.", exUs: "Hang in there — the exam is almost over.", exUk: "Keep going — the exam is almost over.", level: "B1" },
  { id: "e04", cat: "عبارت و اصطلاح", us: "touch base (with someone)", uk: "get in touch (with someone)", fa: "با کسی ارتباط برقرار کردن", note: "«touch base» از بیسبال آمده و در ایمیل‌های کاری آمریکایی فراوان است.", exUs: "Let's touch base on Friday.", exUk: "Let's get in touch on Friday.", level: "B2" },
  { id: "e05", cat: "عبارت و اصطلاح", us: "a million miles away", uk: "miles away", fa: "بسیار دور", note: "هر دو برای فاصلهٔ مکانی و ذهنی به کار می‌روند.", exUs: "That goal feels a million miles away.", exUk: "That goal feels miles away.", level: "B2" },
  { id: "e06", cat: "عبارت و اصطلاح", us: "it's not rocket science", uk: "it's not rocket science", fa: "کار پیچیده‌ای نیست", note: "تلفظ «rocket» و ریتم جمله در دو لحجه کمی فرق دارد؛ معنی یکسان است.", exUs: "Come on, it's not rocket science.", exUk: "Come on, it's not rocket science.", level: "B2" },
  { id: "e07", cat: "عبارت و اصطلاح", us: "have a ball", uk: "have a great time", fa: "عالی وقت گذراندن", note: "«have a ball» در آمریکا محاوره‌ای و شاد است.", exUs: "We had a ball at the party!", exUk: "We had a great time at the party!", level: "B1" },
  { id: "e08", cat: "عبارت و اصطلاح", us: "beat around the bush", uk: "beat about the bush", fa: "پیرامون مطلب گشتن/روی حرف نزدن", note: "تنها تفاوت حرف اضافهٔ around/about است.", exUs: "Stop beating around the bush and tell me.", exUk: "Stop beating about the bush and tell me.", level: "C1" },
  { id: "e09", cat: "عبارت و اصطلاح", us: "a piece of cake", uk: "a piece of cake", fa: "کار بسیار آسان", note: "مثل اغلب اصطلاحات، معنی یکسان است؛ تلفظ cake /keɪk/ در آمریکایی کشیده‌تر است.", exUs: "That quiz was a piece of cake.", exUk: "That quiz was a piece of cake.", level: "B1" },
  { id: "e10", cat: "عبارت و اصطلاح", us: "get a kick out of something", uk: "get a kick out of something", fa: "از چیزی لذت بردن", note: "رایج در هر دو لحجه، نمونه‌ای از اشتراک‌های فراوان.", exUs: "I get a kick out of teaching kids.", exUk: "I get a kick out of teaching kids.", level: "B2" },

  // ── فرهنگ و نوشتار ────────────────────────────────────────────────────────
  { id: "c01", cat: "فرهنگ و نوشتار", us: "03/04 = March 4", uk: "03/04 = 3 April", fa: "ترتیب تاریخ", note: "برای جلوگیری از اشتباه، نام ماه را بنویس: March 4 / 3 April.", exUs: "The meeting is on 03/04 (March 4).", exUk: "The meeting is on 03/04 (3 April).", level: "A2" },
  { id: "c02", cat: "فرهنگ و نوشتار", us: "the first floor = ground level", uk: "the ground floor / first floor", fa: "طبقهٔ همکف و طبقهٔ اول", note: "در بریتانیا «first floor» یک طبقه بالای همکف است؛ در هتل‌ها به تابلوهای طبقات دقت کن!", exUs: "The lobby is on the first floor.", exUk: "The lobby is on the ground floor.", level: "A2" },
  { id: "c03", cat: "فرهنگ و نوشتار", us: "$1.50 / phone number", uk: "£1.50 / telephone number", fa: "واحد پول و واژهٔ رسمی", note: "در فرم‌های بریتانیایی «telephone number» رسمی‌تر است.", exUs: "Leave your phone number, please.", exUk: "Leave your telephone number, please.", level: "A1" },
  { id: "c04", cat: "فرهنگ و نوشتار", us: "24-hour clock mostly in schedules", uk: "24-hour clock widely in timetables", fa: "ساعت ۲۴ ساعته", note: "در بریتانیا «quarter to nine» و «half past eight» در گفتار رایج‌تر است.", exUs: "The train leaves at 8:45 p.m.", exUk: "The train leaves at quarter to nine.", level: "A2" },
  { id: "c05", cat: "فرهنگ و نوشتار", us: "mom / mommy", uk: "mum / mummy", fa: "مادر", note: "«mum» نشانهٔ فوری بریتانیایی است؛ «mom» آمریکایی است.", exUs: "Mom is making dinner.", exUk: "Mum is making dinner.", level: "A1" },
  { id: "c06", cat: "فرهنگ و نوشتار", us: "dad / daddy", uk: "dad / daddy", fa: "پدر", note: "«dad» در هر دو لحجه یکسان است؛ تفاوت اصلی در لحن و آهنگ جمله است.", exUs: "Dad will pick us up.", exUk: "Dad will pick us up.", level: "A1" },
  { id: "c07", cat: "فرهنگ و نوشتار", us: "grocery store / supermarket", uk: "supermarket", fa: "سوپرمارکت", note: "«grocery store» در آمریکا برای مغازهٔ کوچک‌تر هم گفته می‌شود.", exUs: "I'll stop at the grocery store.", exUk: "I'll stop at the supermarket.", level: "A1" },
  { id: "c08", cat: "فرهنگ و نوشتار", us: "couch / sofa", uk: "sofa / settee", fa: "مبل راحتی", note: "«couch» در بریتانیا کمتر رایج است و «settee» کمی قدیمی‌تر است.", exUs: "He fell asleep on the couch.", exUk: "He fell asleep on the sofa.", level: "A1" },
];

export const US_UK_ITEMS: UsUkItem[] = [...US_UK_ITEMS_BASE, ...US_UK_ITEMS_MORE, ...US_UK_ITEMS_MORE2];

const shuffle = <T,>(arr: T[]): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

/** آزمون ۴ گزینه‌ای: کدام شکل آمریکایی/بریتانیاییِ واژهٔ مورد نظر کدام است؟ */
export function usUkQuiz(n = 5): TutorQuizQ[] {
  const pool = shuffle(US_UK_ITEMS.filter((x) => x.cat !== "تلفظ" && x.cat !== "گرامر" && x.us !== x.uk)).slice(0, n);
  return pool.map((it) => {
    const askUs = Math.random() < 0.5;
    const target = askUs ? it.us : it.uk;
    const source = askUs ? it.uk : it.us;
    const distractors = shuffle(US_UK_ITEMS
      .filter((x) => x.id !== it.id && x.cat === it.cat && x.us !== x.uk)
      .map((x) => (askUs ? x.us : x.uk))
      .filter((w) => w !== target)).slice(0, 3);
    const options = shuffle([target, ...distractors]);
    return {
      qEn: `US / UK: "${source.split(" (")[0]}" → ${askUs ? "American 🇺🇸" : "British 🇬🇧"}?`,
      qFa: `معادل ${askUs ? "آمریکایی 🇺🇸" : "بریتانیایی 🇬🇧"}ِ «${source.split(" (")[0]}» (${it.fa}) کدام است؟`,
      options: options.map((o) => o.split(" (")[0]),
      answer: options.indexOf(target),
      explainFa: `🇺🇸 ${it.us} • 🇬🇧 ${it.uk}\n💡 ${it.note}\n${askUs ? it.exUs : it.exUk}`,
      bookFa: "تفاوت US / UK 🇺🇸🇬🇧", unitFa: it.cat, level: 0, pos: 0,
    };
  });
}
