export type SpellingKind = "قاعده" | "املای دشوار" | "هم‌آوا" | "انگلیسی / آمریکایی";

export type SpellingItem = {
  id: string;
  kind: SpellingKind;
  cat: string;
  head: string;
  fa: string;
  right: string;
  wrong: string;
  rule: string;
  exEn: string;
  exFa: string;
  tip?: string;
};

const S = (
  kind: SpellingKind,
  cat: string,
  head: string,
  fa: string,
  right: string,
  wrong: string,
  rule: string,
  exEn: string,
  exFa: string,
  tip?: string,
): SpellingItem => ({
  id: `sp-${head.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}-${right.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`,
  kind, cat, head, fa, right, wrong, rule, exEn, exFa, tip,
});

export const SPELLING_KINDS: SpellingKind[] = ["قاعده", "املای دشوار", "هم‌آوا", "انگلیسی / آمریکایی"];

export const SPELLING_ITEMS: SpellingItem[] = [
  // ───────── قاعده: جمع ─────────
  S("قاعده", "جمع اسم‌ها", "plural +s", "جمع معمولی", "books", "bookes", "بیشتر اسم‌ها فقط «s» می‌گیرند؛ «e» اضافه نمی‌شود.", "I read three books every month.", "هر ماه سه کتاب می‌خوانم."),
  S("قاعده", "جمع اسم‌ها", "plural +es", "جمع با es", "boxes", "boxs", "اسم‌هایی که به s, sh, ch, x, z ختم می‌شوند «es» می‌گیرند.", "There are two boxes on the desk.", "روی میز دو جعبه است."),
  S("قاعده", "جمع اسم‌ها", "y → ies", "جمعِ ی پایانی", "cities", "citys", "اگر پیش از y یک هم‌خوان است: y → ies؛ اگر پیش از آن واکه است، فقط s: boys.", "We visited five cities.", "از پنج شهر دیدن کردیم."),
  S("قاعده", "جمع اسم‌ها", "f / fe → ves", "جمعِ برخی ف/فه", "leaves", "leafs", "برخی اسم‌ها f/fe به ves تبدیل می‌شوند: leaf→leaves, wife→wives؛ ولی roof→roofs استثناست.", "The leaves are green in spring.", "برگ‌ها در بهار سبزند.", "همهٔ fها تغییر نمی‌کنند: roof → roofs، chief → chiefs."),
  S("قاعده", "جمع اسم‌ها", "collective plural", "جمع بی‌قاعده", "children", "childs", "برخی اسم‌ها جمع بی‌قاعده دارند: child→children, man→men, foot→feet, mouse→mice.", "The children are playing outside.", "بچه‌ها بیرون بازی می‌کنند."),
  // ───────── قاعده: گذشته ─────────
  S("قاعده", "زمان گذشته", "ed بعد از e", "افزودن فقط d", "lived", "liveed", "اگر فعل به e ختم شود، فقط «d» اضافه می‌شود.", "She lived in Shiraz.", "او در شیراز زندگی می‌کرد."),
  S("قاعده", "زمان گذشته", "y → ied", "گرداندن y به ied", "studied", "studyed", "پس از هم‌خوان، y به ied تبدیل می‌شود: study→studied؛ پس از واکه فقط ed: play→played.", "I studied English last night.", "دیشب انگلیسی خواندم."),
  S("قاعده", "زمان گذشته", "doubling + ed", "دوبرابر کردن هم‌خوان", "stopped", "stoped", "فعل تک‌هجایی با واکهٔ کوتاه و یک هم‌خوان آخر، هم‌خوان آخرش دوبرابر می‌شود: stop→stopped.", "The bus stopped suddenly.", "اتوبوس ناگهان ایستاد."),
  S("قاعده", "زمان گذشته", "c + ed", "پیش از ed حفظ k", "picnicked", "picniced", "اگر فعل به c ختم شود، پیش از ed حرف k اضافه می‌شود: picnic→picnicked, traffic→trafficked.", "We picnicked in the park.", "در پارک پیک‌نیک کردیم."),
  // ───────── قاعده: ing ─────────
  S("قاعده", "مصدر استمراری", "drop e + ing", "حذف e پیش از ing", "writing", "writeing", "eٔ آخر فعل پیش از ing حذف می‌شود: write→writing, make→making؛ ولی see→seeing می‌ماند.", "She is writing an email.", "او دارد ایمیل می‌نویسد."),
  S("قاعده", "مصدر استمراری", "doubling + ing", "دوبرابر کردن هم‌خوان", "running", "runing", "در فعل تک‌هجایی با واکهٔ کوتاه، آخرین هم‌خوان دوبرابر می‌شود: run→running, sit→sitting.", "He is running in the park.", "او در پارک می‌دود."),
  S("قاعده", "مصدر استمراری", "ie → y + ing", "تبدیل ie به y", "lying", "lieing", "پیش از ing، ie به y تبدیل می‌شود: lie→lying, die→dying, tie→tying.", "The cat is lying on the sofa.", "گربه روی مبل دراز کشیده است."),
  S("قاعده", "مصدر استمراری", "travel + ling", "دوبرابر کردن l در بریتانیایی", "travelling", "traveling", "در انگلیسی بریتانیایی پس از واکهٔ تکیه‌دار، l دوبرابر می‌شود: travelling؛ در آمریکایی traveling.", "We are travelling to Isfahan.", "به اصفهان سفر می‌کنیم."),
  // ───────── قاعده: ie / ei ─────────
  S("قاعده", "ترتیب حروف", "i before e", "قاعدهٔ ie / ei", "believe", "beleive", "«i پیش از e» مگر پس از c: believe, piece؛ ولی receive, ceiling.", "I believe you.", "باورم می‌شود."),
  S("قاعده", "ترتیب حروف", "after c: ei", "ei پس از c", "receive", "recieve", "پس از c معمولاً ei می‌آید: receive, deceive, ceiling, conceive.", "Did you receive my message?", "پیامم را دریافت کردی؟"),
  S("قاعده", "ترتیب حروف", "ie exceptions", "استثناهای معروف", "weird", "wierd", "واژه‌های weird, foreign, leisure, neither, seize,protein استثنای قاعده‌اند.", "That was a weird dream.", "آن خواب عجیبی بود."),
  // ───────── قاعده: حروف بی‌صدا ─────────
  S("قاعده", "حروف بی‌صدا", "silent k", "k خوانده نشده", "know", "now", "در kn آغازین، k نوشته می‌شود ولی تلفظ نمی‌شود: know, knife, knock, knee.", "I know the answer.", "جواب را می‌دانم.", "مراقب باش: know /noʊ/ با now /naʊ/ فرق دارد."),
  S("قاعده", "حروف بی‌صدا", "silent w", "w خوانده نشده", "write", "rite", "در wr آغازین، w بی‌صدا است: write, wrong, wrist, wrap.", "Please write your name.", "لطفاً نامت را بنویس."),
  S("قاعده", "حروف بی‌صدا", "silent b", "b خوانده نشده", "climb", "clim", "در mb آخر واژه، b بی‌صدا است: climb, comb, lamb, thumb, bomb.", "We climbed the hill.", "از تپه بالا رفتیم."),
  S("قاعده", "حروف بی‌صدا", "silent gh", "gh خوانده نشده", "night", "nigt", "در ترکیبهایigh معمولاً gh نوشته می‌شود ولی خوانده نمی‌شود: night, light, high, right.", "It was a quiet night.", "شب آرامی بود."),
  S("قاعده", "حروف بی‌صدا", "silent g", "g خوانده نشده", "sign", "sine", "در gn آغازین یا پیش از n، g بی‌صدا است: sign, design, foreign, campaign.", "Read the sign on the door.", "تابلو روی در را بخوان."),
  S("قاعده", "حروف بی‌صدا", "silent l", "l خوانده نشده", "walk", "wok", "در lk، l تلفظ نمی‌شود: walk, talk, chalk, calm, half.", "Let's walk to school.", "پیاده به مدرسه برویم."),
  S("قاعده", "حروف بی‌صدا", "silent h", "h خوانده نشده", "hour", "our", "در hour, honest, honour, heir حرف h بی‌صداست و «an» پیش از آن می‌آید.", "I waited for an hour.", "یک ساعت صبر کردم."),
  // ───────── قاعده: پسوندها ─────────
  S("قاعده", "پسوندها", "-able / -ible", "پسوند « able/ible»", "comfortable", "comfterble", "«able» پرکاربردتر است: comfortable, readable, possible, terrible.", "This chair is comfortable.", "این صندلی راحت است."),
  S("قاعده", "پسوندها", "-ance / -ence", "پسوند اسم", "difference", "diffrence", "پس از هم‌خوان معمولاً ance (importance) و پس از واکهٔ بلند یا c/g معمولاً ence (difference, patience) می‌آید.", "There is a big difference.", "تفاوت بزرگی هست."),
  S("قاعده", "پسوندها", "-ly با e", "تشکیل قید", "truly", "truely", "اگر صفت به le ختم شود e حذف و y اضافه می‌شود: simple→simply؛ ولی gentle→gently و true→truly.", "I truly enjoy teaching.", "واقعاً از تدریس لذت می‌برم."),
  S("قاعده", "پسوندها", "-ally", "قیدِ «ically»", "basic → basically", "basicly", "پسوند ic تبدیل به ically می‌شود: basic→basically, automatic→automatically.", "Basically, we have two options.", "اساساً دو گزینه داریم."),
  S("قاعده", "پسوندها", "-ize / -ise", "فعل‌سازی", "organize", "organise", "آمریکایی organize / realize و بریتانیایی organise / realise هر دو درست‌اند؛ در یک نوشته یکدست باش.", "Let's organize the files.", "پرونده‌ها را مرتب کنیم."),
  // ───────── قاعده: نشانه‌های نگارش ─────────
  S("قاعده", "نشانه‌های نگارش", "apostrophe + s", "ملکیت", "the student's book", "the students book", "برای ملکیت «'s» لازم است: the student's book؛ جمع معمولی «students» بدون آپوستروف است.", "This is the teacher's desk.", "این میز معلم است."),
  S("قاعده", "نشانه‌های نگارش", "plural possessive", "ملکیتِ جمع", "the students' books", "the student's books", "اگر جمع به s ختم شود، فقط آپوستروف آخر می‌گذاریم: the students' books.", "The students' bags are here.", "کیف‌های شاگردان اینجاست."),
  S("قاعده", "نشانه‌های نگارش", "its / it's", "its یا it's", "It's raining", "Its raining", "its = ملکی «مال آن»؛ it's = it is یا it has.", "It's cold and its door is open.", "هوا سرد است و درِ آن باز است."),
  S("قاعده", "نشانه‌های نگارش", "hyphen", "خط تیرهٔ ترکیبی", "well-known", "well known", "صفت ترکیبی پیش از اسم با خط تیره نوشته می‌شود: a well-known writer.", "She is a well-known author.", "او نویسندهٔ سرشناسی است."),
  S("قاعده", "نشانه‌های نگارش", "capital I", "حرف بزرگ من", "I am", "i am", "ضمیر «من» در انگلیسی همیشه بزرگ نوشته می‌شود؛ نام‌ها، روزها و ماه‌ها هم بزرگ‌اند.", "I am ready to start.", "آمادهٔ شروع هستم."),

  // ───────── املای دشوار ─────────
  S("املای دشوار", "واژه‌های پرخطا", "becuase", "چون", "because", "becuase", "یک «a» پس از u داریم: be-cause.", "I stayed home because it rained.", "به خاطر باران خانه ماندم."),
  S("املای دشوار", "واژه‌های پرخطا", "seperate", "جدا کردن", "separate", "seperate", "دو «e» پشت هم در میانهٔ واژه: sep-a-rate.", "Keep the two lists separate.", "دو فهرست را جدا نگه دار."),
  S("املای دشوار", "واژه‌های پرخطا", "definately", "حتماً", "definitely", "definately", "بخش «finite» را به خاطر بسپار: definite → definitely.", "I will definitely call you.", "حتماً زنگ می‌زنم."),
  S("املای دشوار", "واژه‌های پرخطا", "calender", "تقویم", "calendar", "calender", "پایان آن «ar» است، نه «er».", "Check the calendar for Monday.", "تقویم را برای دوشنبه چک کن."),
  S("املای دشوار", "واژه‌های پرخطا", "Wendsday", "چهارشنبه", "Wednesday", "Wendsday", "با وجود تلفظ /ˈwenzdeɪ/، وسط آن «d» نوشته می‌شود.", "We meet on Wednesday.", "چهارشنبه دیدار داریم."),
  S("املای دشوار", "واژه‌های پرخطا", "Febuary", "فوریه", "February", "Febuary", "دومین «r» را فراموش نکن: Fe-bru-a-ry.", "My birthday is in February.", "تولدم در فوریه است."),
  S("املای دشوار", "واژه‌های پرخطا", "libary", "کتابخانه", "library", "libary", "دو «r» در میانه دارد: li-brar-y.", "I borrow books from the library.", "از کتابخانه کتاب امانت می‌گیرم."),
  S("املای دشوار", "واژه‌های پرخطا", "neccessary", "ضروری", "necessary", "neccessary", "یک c و دو s: ne-ces-sa-ry.", "It is necessary to practise daily.", "تمرین روزانه ضروری است."),
  S("املای دشوار", "واژه‌های پرخطا", "acommodation", "اقامت", "accommodation", "acommodation", "دو c و دو m: ac-com-mo-da-tion.", "We booked accommodation online.", "اقامتگاه را آنلاین رزرو کردیم."),
  S("املای دشوار", "واژه‌های پرخطا", "embarass", "خجالت دادن", "embarrass", "embarass", "دو r و دو s: em-bar-rass.", "Don't embarrass him in public.", "او را در جمع خجالت نده."),
  S("املای دشوار", "واژه‌های پرخطا", "occassion", "مناسبت", "occasion", "occassion", "دو c و یک s: oc-ca-sion.", "That was a special occasion.", "آن یک مناسبت ویژه بود."),
  S("املای دشوار", "واژه‌های پرخطا", "apparantly", "ظاهراً", "apparently", "apparantly", "پس از app، «e» و «a» می‌آید: ap-pa-rent-ly.", "Apparently, he left early.", "ظاهراً زود رفت."),
  S("املای دشوار", "واژه‌های پرخطا", "enviroment", "محیط", "environment", "enviroment", "بین n و m حرف o هست: en-vi-ron-ment.", "Protect the environment.", "از محیط زیست محافظت کن."),
  S("املای دشوار", "واژه‌های پرخطا", "goverment", "دولت", "government", "goverment", "پس از govern یک n اضافه می‌شود: govern-ment.", "The government announced a plan.", "دولت برنامه‌ای را اعلام کرد."),
  S("املای دشوار", "واژه‌های پرخطا", "resturant", "رستوران", "restaurant", "resturant", "بخش «au» را به خاطر بسپار: rest-au-rant.", "We ate at a small restaurant.", "در رستوران کوچکی غذا خوردیم."),
  S("املای دشوار", "واژه‌های پرخطا", "comfterble", "راحت", "comfortable", "comfterble", "در میانه «fort» و در پایان «able» است: com-fort-able.", "Make yourself comfortable.", "راحت باشی."),
  S("املای دشوار", "واژه‌های پرخطا", "begining", "آغاز", "beginning", "begining", "هم‌خوان آخر فعل تک‌هجاییِ stressed دوبرابر می‌شود: begin→beginning.", "That is the beginning of the story.", "آن آغاز داستان است."),
  S("املای دشوار", "واژه‌های پرخطا", "writen", "نوشته‌شده", "written", "writen", "هم‌خوان t دوبرابر می‌شود: write→wrote→written.", "She has written three books.", "او سه کتاب نوشته است."),
  S("املای دشوار", "واژه‌های پرخطا", "beautiful", "زیبا", "beautiful", "beatiful", "پس از «beau» یک t و «iful» می‌آید: beau-ti-ful.", "What a beautiful garden!", "چه باغ زیبایی!"),
  S("املای دشوار", "واژه‌های پرخطا", "freind", "دوست", "friend", "freind", "قاعدهٔ ie را به خاطر بسپار: fri-end.", "He is my best friend.", "او بهترین دوستم است."),
  S("املای دشوار", "واژه‌های پرخطا", "famaly", "خانواده", "family", "famaly", "با «i» و «ly» نوشته می‌شود: fam-i-ly.", "I love my family.", "خانواده‌ام را دوست دارم."),
  S("املای دشوار", "واژه‌های پرخطا", "doesnt", "نمی‌کند (منفی)", "doesn't", "doesnt", "آپوستروف جای حرف حذف‌شدهٔ «o» را می‌گیرد: does not → doesn't.", "He doesn't drink coffee.", "او قهوه نمی‌نوشد."),
  S("املای دشوار", "واژه‌های پرخطا", "didnt", "نکرد (منفی)", "didn't", "didnt", "did not → didn't؛ آپوستروف را فراموش نکن.", "I didn't see him yesterday.", "دیروز او را ندیدم."),
  S("املای دشوار", "واژه‌های پرخطا", "cant", "نمی‌تواند", "can't", "cant", "can not → can't؛ بدون آپوستروف «cant» یک واژهٔ دیگر است.", "I can't come tomorrow.", "فردا نمی‌توانم بیایم."),
  S("املای دشوار", "واژه‌های پرخطا", "wont", "نخواهد", "won't", "wont", "will not → won't (یک o میانده است).", "It won't rain today.", "امروز باران نخواهد بارید."),
  S("املای دشوار", "واژه‌های پرخطا", "thier", "مال ایشان", "their", "thier", "قاعدهٔ i قبل از e: th-eir.", "Their car is blue.", "ماشین آن‌ها آبی است."),
  S("املای دشوار", "واژه‌های پرخطا", "alot", "بسیار", "a lot", "alot", "دو واژهٔ جدا نوشته می‌شود: a lot of people.", "A lot of students passed.", "بسیاری از شاگردان قبول شدند.", "«Alot» در نوشتار رسمی غلط است."),
  S("املای دشوار", "واژه‌های پرخطا", "allways", "همیشه", "always", "allways", "یک l و دو a: al-ways.", "I always check my spelling.", "همیشه املایم را چک می‌کنم."),
  S("املای دشوار", "واژه‌های پرخطا", "tommorow", "فردا", "tomorrow", "tommorow", "یک m و دو r: to-mor-row.", "See you tomorrow!", "فردا می‌بینمت!"),
  S("املای دشوار", "واژه‌های پرخطا", "untill", "تا", "until", "untill", "یک l در پایان: un-til.", "Wait until I finish.", "تا تمام کنم صبر کن."),
  S("املای دشوار", "واژه‌های پرخطا", "wich", "که", "which", "wich", "برای سؤال و موصول با «wh» آغاز می‌شود: which, what, when, where.", "Which book do you want?", "کدام کتاب را می‌خواهی؟"),
  S("املای دشوار", "واژه‌های پرخطا", "becuase of", "به خاطر", "because of", "becuase of", "همان املای because، با حرف اضافهٔ of.", "We stayed inside because of the rain.", "به خاطر باران داخل ماندیم."),
  S("املای دشوار", "واژه‌های پرخطا", "sucessful", "موفق", "successful", "sucessful", "دو c و دو s: suc-cess-ful.", "She is a successful doctor.", "او پزشک موفقی است."),
  S("املای دشوار", "واژه‌های پرخطا", "adress", "نشانی", "address", "adress", "دو d و دو s: ad-dress.", "Write your address here.", "نشانیت را اینجا بنویس."),
  S("املای دشوار", "واژه‌های پرخطا", "agreement", "توافق", "agreement", "agrement", "پس از agree حرف e می‌ماند: agree-ment.", "We reached an agreement.", "به توافقی رسیدیم."),

  // ───────── هم‌آوا ─────────
  S("هم‌آوا", "سه‌تایی", "to / too / two", "به / هم / دو", "too", "to", "to = حرف اضافه، too = «هم‌چنین/بیش از حد»، two = عدد ۲.", "I want two cups too.", "من هم دو فنجان می‌خواهم.", "جملهٔ «too» را بلند بخوان تا تفاوتش با to حس شود."),
  S("هم‌آوا", "دوتایی", "for / four", "برای / چهار", "four", "for", "for حرف اضافه است، four عدد ۴ است.", "I bought four books for you.", "برای تو چهار کتاب خریدم."),
  S("هم‌آوا", "سه‌تایی", "by / buy / bye", "توسط/کنار / خریدن / خداحافظ", "buy", "by", "by = با/کنار، buy = خریدن، bye = خداحافظی.", "Buy milk by the shop, bye!", " کنار مغازه شیر بخر، خداحافظ!"),
  S("هم‌آوا", "دوتایی", "know / no", "دانستن / خیر", "know", "no", "در know حرف k بی‌صداست؛no یعنی «نه».", "I know there is no milk.", "می‌دانم شیری نیست."),
  S("هم‌آوا", "دوتایی", "see / sea", "دیدن / دریا", "sea", "see", "sea = دریا، see = دیدن.", "I can see the sea from here.", "از اینجا دریا را می‌بینم."),
  S("هم‌آوا", "دوتایی", "one / won", "یک / برنده شد", "won", "one", "won گذشتهٔ win است؛ one عدد ۱ است.", "He won one prize.", "او یک جایزه برد."),
  S("هم‌آوا", "دوتایی", "hear / here", "شنیدن / اینجا", "here", "hear", "here = اینجا، hear = شنیدن.", "I can hear music here.", "اینجا موسیقی می‌شنوم."),
  S("هم‌آوا", "دوتایی", "wear / where", "پوشیدن / کجا", "where", "wear", "where برای مکان می‌پرسد، wear به معنی پوشیدن است.", "Where did you wear that coat?", "آن کت را کجا پوشیدی؟"),
  S("هم‌آوا", "دوتایی", "write / right", "نوشتن / درست/راست", "right", "write", "write با w بی‌صدا آغاز می‌شود؛ right = درست یا سمت راست.", "Write the right answer.", "جواب درست را بنویس."),
  S("هم‌آوا", "دوتایی", "sun / son", "خورشید / پسر", "son", "sun", "son = پسر، sun = خورشید.", "My son plays under the sun.", "پسرم زیر آفتاب بازی می‌کند."),
  S("هم‌آوا", "دوتایی", "meet / meat", "دیدار کردن / گوشت", "meat", "meet", "meet = ملاقات کردن، meat = گوشت خوراکی.", "Let's meet and buy some meat.", "بیا همدیگر را ببینیم و کمی گوشت بخریم."),
  S("هم‌آوا", "دوتایی", "peace / piece", "صلح / تکه", "piece", "peace", "piece = تکه، peace = صلح و آرامش.", "Take a piece of bread in peace.", "یک تکه نان آرام بگیر."),
  S("هم‌آوا", "دوتایی", "flower / flour", "گل / آرد", "flour", "flower", "flour آرد است و در میانه «o» ندارد.", "Put flour in a bowl with a flower.", "آرد را در کاسه‌ای بگذار با یک گل."),
  S("هم‌آوا", "دوتایی", "brake / break", "ترمز / شکستن", "brake", "break", "brake = ترمز، break = شکستن/وقفه.", "The brake failed on the broken road.", "ترمز از کار افتاد در جادهٔ خراب."),
  S("هم‌آوا", "دوتایی", "steal / steel", "دزدیدن / فولاد", "steel", "steal", "steal فعل «دزدیدن» است، steel فلز فولاد است.", "They didn't steal the steel gate.", "درِ فولادی را ندزدیدند."),
  S("هم‌آوا", "دوتایی", "wait / weight", "صبر کردن / وزن", "weight", "wait", "weight وزن است و «gh» بی‌صدا دارد.", "Wait while I check the weight.", "صبر کن تا وزن را چک کنم."),
  S("هم‌آوا", "دوتایی", "hour / our", "ساعت / مال ما", "hour", "our", "hour با h بی‌صدا «ساعت» است، our «مال ما».", "Our lesson starts in an hour.", "درس ما یک ساعت دیگر شروع می‌شود."),
  S("هم‌آوا", "دوتایی", "plain / plane", "ساده / هواپیما", "plane", "plain", "plane = هواپیما یا سطح، plain = ساده یا دشت.", "The plain white plane landed.", "هواپیمای سادهٔ سفید فرود آمد."),
  S("هم‌آوا", "سه‌تایی", "rain / rein / reign", "باران / افسار / سلطنت", "rein", "rain", "rain باران، rein افسار اسب، reign دورهٔ سلطنت.", "The rain fell during the king's reign.", "در دورهٔ سلطنت پادشاه باران بارید."),
  S("هم‌آوا", "دوتایی", "aloud / allowed", "بلند / مجاز", "allowed", "aloud", "aloud = با صدای بلند، allowed = مجاز.", "You are allowed to read aloud.", "اجازه داری بلند بخوانی."),
  S("هم‌آوا", "دوتایی", "board / bored", "تابلو/نیمکت / خسته", "bored", "board", "board تابلو یا نشیمن است، bored یعنی حوصله‌سررفته.", "I was bored looking at the board.", "با نگاه به تابلو خسته شدم."),
  S("هم‌آوا", "دوتایی", "weak / week", "ضعیف / هفته", "week", "weak", "weak ضعیف است، week هفته.", "I felt weak all week.", "تمام هفته احساس ضعف می‌کردم."),
  S("هم‌آوا", "دوتایی", "night / knight", "شب / شوالیه", "knight", "night", "knight با k بی‌صدا «شوالیه» است.", "The knight rode at night.", "شوالیه شب‌هنگام اسب سواری کرد."),

  // ───────── انگلیسی / بریتانیایی ─────────
  S("انگلیسی / آمریکایی", "رنگ و املا", "colour / color", "رنگ", "colour", "color", "بریتانیایی colour و آمریکایی color؛ هر دو درست‌اند.", "My favourite colour is blue.", "رنگ مورد علاقه‌ام آبی است.", "در یک متن، یک سبک را ثابت نگه دار."),
  S("انگلیسی / آمریکایی", "رنگ و املا", "grey / gray", "خاکستری", "grey", "gray", "بریتانیایی grey و آمریکایی gray.", "The sky is grey today.", "امروز آسمان خاکستری است."),
  S("انگلیسی / آمریکایی", "پسوند فعل", "organise / organize", "سازماندهی", "organise", "organize", "بریتانیایی -ise و آمریکایی -ize.", "We organise our notes weekly.", "یادداشت‌هایمان را هفتگی مرتب می‌کنیم."),
  S("انگلیسی / آمریکایی", "پسوند فعل", "realise / realize", "دریافتن", "realise", "realize", "بریتانیایی realise و آمریکایی realize.", "I realised my mistake.", "اشتباهم را متوجه شدم."),
  S("انگلیسی / آمریکایی", "مرکز", "centre / center", "مرکز", "centre", "center", "بریتانیایی centre و آمریکایی center.", "Let's meet at the centre.", "در مرکز دیدار کنیم."),
  S("انگلیسی / آمریکایی", "برنامه", "programme / program", "برنامه", "programme", "program", "بریتانیایی programme و آمریکایی program؛ در رایانه همیشه program.", "The TV programme was useful.", "برنامهٔ تلویزیونی مفید بود."),
  S("انگلیسی / آمریکایی", "سفر", "travelling / traveling", "سفر کردن", "travelling", "traveling", "بریتانیایی دو l و آمریکایی یک l.", "Travelling teaches patience.", "سفر صبوری می‌آموزد."),
  S("انگلیسی / آمریکایی", "دفاع", "defence / defense", "دفاع", "defence", "defense", "بریتانیایی defence و آمریکایی defense؛ نام کلمهٔ «دفاع» یکسان است.", "Good pronunciation is a defence.", "تلفظ خوب، یک پشتوانه است."),
  S("انگلیسی / آمریکایی", "تحلیل", "analyse / analyze", "تحلیل کردن", "analyse", "analyze", "بریتانیایی -yse و آمریکایی -yze.", "Analyse the sentence structure.", "ساختار جمله را تحلیل کن."),
  S("انگلیسی / آمریکایی", "محبوب", "favourite / favorite", "مورد علاقه", "favourite", "favorite", "بریتانیایی favourite و آمریکایی favorite.", "Reading is my favourite hobby.", "خواندن سرگرمی مورد علاقهٔ من است."),
  S("انگلیسی / آمریکایی", "رفتار", "behaviour / behavior", "رفتار", "behaviour", "behavior", "بریتانیایی behaviour و آمریکایی behavior.", "His behaviour was very polite.", "رفتار او خیلی مودبانه بود."),
  S("انگلیسی / آمریکایی", "فهرست", "catalogue / catalog", "فهرست", "catalogue", "catalog", "بریتانیایی catalogue و آمریکایی catalog.", "Browse the library catalogue.", "فهرست کتابخانه را مرور کن."),
];

export const SPELLING_CATS: string[] = Array.from(new Set(SPELLING_ITEMS.map((s) => s.cat)));

export function searchSpelling(q: string, kind = "همه"): SpellingItem[] {
  const low = q.trim().toLowerCase();
  return SPELLING_ITEMS.filter((s) => {
    if (kind !== "همه" && s.kind !== kind) return false;
    if (!low) return true;
    return [s.head, s.right, s.wrong, s.fa, s.rule, s.exEn].some((x) => x.toLowerCase().includes(low));
  });
}

/** جست‌وجوی املای یک واژهٔ مشخص (مثلاً «because» یا «seperate»). */
export function findSpelling(q: string): SpellingItem | undefined {
  const low = q.toLowerCase();
  const words: string[] = low.match(/[a-z']+/g) ?? [];
  const exact = SPELLING_ITEMS.find((s) =>
    [s.right, s.wrong, s.head].some((k) => words.includes(k.toLowerCase()) || k.toLowerCase() === low.trim()),
  );
  if (exact) return exact;
  return SPELLING_ITEMS.find((s) =>
    [s.head, s.right].some((k) => low.includes(k.toLowerCase()) && k.length >= 4),
  );
}
