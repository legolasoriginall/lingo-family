import { CONNECTED_ITEMS_MORE } from "./connected-speech-more";
import type { TutorQuizQ } from "./tutor";

export type ConnectedCat = "اتصال و وصل" | "حذف و کوتاه‌سازی" | "همگونی" | "شکل ضعیف" | "تکیه و ریتم" | "آهنگ و تنظیم صدا";

export type ConnectedItem = {
  id: string;
  cat: ConnectedCat;
  title: string;
  titleFa: string;
  fa: string;
  ipa: string;
  example: string;
  exampleFa: string;
  tip: string;
  usNote: string;
  ukNote: string;
  level: "A2" | "B1" | "B2" | "C1";
};

export const CONNECTED_CATS: ConnectedCat[] = [
  "اتصال و وصل", "حذف و کوتاه‌سازی", "همگونی", "شکل ضعیف", "تکیه و ریتم", "آهنگ و تنظیم صدا",
];

const SAME = "در هر دو لهجه یکسان است";

/** قواعد گفتار پیوسته (Connected Speech) و آهنگ صدا: چرا بومی‌ها آنچه نوشته می‌شود را نمی‌گویند. */
const CONNECTED_ITEMS_BASE: ConnectedItem[] = [
  // ── اتصال و وصل ───────────────────────────────────────────────────────────
  { id: "l01", cat: "اتصال و وصل", title: "Consonant + Vowel Linking", titleFa: "وصل صامت به مصوت", fa: "آخرین حرف بی‌صدا به اولین حرف صدادار واژهٔ بعد وصل می‌شود، انگار یک واژه است.", ipa: "pick it up → /pɪ.kɪ.tʌp/", example: "Pick it up, please.", exampleFa: "لطفاً آن را بردار.", tip: "به‌جای سه مکث، یک رشتهٔ پیوسته بگو: «پی‌کی‌تاپ»، نه «پیک … ایت … آپ».", usNote: SAME, ukNote: SAME, level: "A2" },
  { id: "l02", cat: "اتصال و وصل", title: "Intrusive /r/", titleFa: "r میانجی", fa: "وقتی واژهٔ پیشین به مصوت ختم شود و بعدی هم با مصوت شروع شود، در لهجهٔ non-rhotic صدای /r/ اضافه می‌شود.", ipa: "idea of → /aɪˈdɪə.rəv/", example: "What's your idea of fun?", exampleFa: "نظرت دربارهٔ سرگرمی چیست؟", tip: "در «idea of» و «China is»، شنوندهٔ بریتانیایی صدای r می‌شنود هرچند در نوشتار نیست.", usNote: "در آمریکایی چون r آخر idea خوانده می‌شود، نیازی به r میانجی نیست.", ukNote: "بسیار رایج است و گفتار بریتانیایی را طبیعی می‌کند.", level: "B2" },
  { id: "l03", cat: "اتصال و وصل", title: "Intrusive /w/", titleFa: "w میانجی", fa: "پس از مصوت گرد /ʊ/ یا /oʊ/ پیش از مصوت، صدای /w/ به‌طور طبیعی ایجاد می‌شود.", ipa: "go on → /ɡoʊ.wɑːn/", example: "Come on, go on!", exampleFa: "بیا، ادامه بده!", tip: "لب‌ها را گرد نگه دار تا w خودبه‌خود شکل بگیرد؛ تکلف ندارد.", usNote: SAME, ukNote: SAME, level: "B2" },
  { id: "l04", cat: "اتصال و وصل", title: "Intrusive /j/", titleFa: "y میانجی", fa: "پس از مصوت بلند /iː/ یا /aɪ/ پیش از مصوت، صدای نرم /j/ شنیدنی است.", ipa: "see it → /siː.jɪt/", example: "Can you see it clearly?", exampleFa: "می‌توانی آن را واضح ببینی؟", tip: "«see it» شبیه «سی‑ییت» تلفظ می‌شود، نه دو واژهٔ جدا.", usNote: SAME, ukNote: SAME, level: "B2" },
  { id: "l05", cat: "اتصال و وصل", title: "Linking /r/ (Rhotic)", titleFa: "خواندن r آخر واژه", fa: "در لهجهٔ آمریکایی، r پایان واژه پیوسته خوانده می‌شود و به مصوت بعد متصل است.", ipa: "far away → /fɑːr.əˈweɪ/", example: "The park is far away.", exampleFa: "پارک خیلی دور است.", tip: "زبان را بدون لمس سقف دهان کمی جمع کن تا r نرم آمریکایی ساخته شود.", usNote: "قاعدهٔ اصلی در آمریکا است.", ukNote: "تنها وقتی r در نوشتار هست و واژهٔ بعد با مصوت شروع شود خوانده می‌شود (far away).", level: "A2" },

  // ── حذف و کوتاه‌سازی ──────────────────────────────────────────────────────
  { id: "d01", cat: "حذف و کوتاه‌سازی", title: "Elision of /t/ and /d/", titleFa: "حذف t و d میان صامت‌ها", fa: "وقتی /t/ یا /d/ بین دو صامت قرار گیرد، معمولاً حذف می‌شود.", ipa: "next day → /neks.deɪ/, friend zone → /frend zoʊn/", example: "I'll see you next day.", exampleFa: "فردا می‌بینمت.", tip: "«next day» را «نکست‌دی» نگو؛ «نکس‌دی» طبیعی است.", usNote: SAME, ukNote: SAME, level: "B1" },
  { id: "d02", cat: "حذف و کوتاه‌سازی", title: "Elision of /h/ in weak pronouns", titleFa: "حذف h در ضمیرهای ضعیف", fa: "در ضمیرهای he, she, her, him, have, has در=jمله، صدای /h/ اغلب می‌افتد.", ipa: "tell him → /tel.ɪm/, she's here → /ʃiːz hɪə/", example: "Did he tell her about it?", exampleFa: "آیا به او درباره‌اش گفت؟", tip: "«did he» → «دیدی» و «tell her» → «تلِر» شنیده می‌شود.", usNote: SAME, ukNote: SAME, level: "B1" },
  { id: "d03", cat: "حذف و کوتاه‌سازی", title: "Contractions", titleFa: "انقباض‌ها", fa: "فعل‌های کمکی در گفتار به شکل کوتاه درمی‌آیند: I'm, don't, won't, there's, let's.", ipa: "I will → /aɪl/, do not → /doʊnt/", example: "I don't think it's going to rain.", exampleFa: "فکر نمی‌کنم باران ببارد.", tip: "اگر هر واژه را جدا ادا کنی، گفتارت کتابی به گوش می‌رسد؛ انقباض، زبان را زنده می‌کند.", usNote: SAME, ukNote: SAME, level: "A2" },
  { id: "d04", cat: "حذف و کوتاه‌سازی", title: "Gonna / wanna / gotta", titleFa: "going to → gonna", fa: "در گفتار دوستانه، «going to» به /ˈɡʌnə/ و «want to» به /ˈwɑːnə/ کوتاه می‌شود.", ipa: "I'm going to go → /aɪm ˈɡʌnə ɡoʊ/", example: "I wanna grab a coffee.", exampleFa: "می‌خوام یه قهوه بگیرم.", tip: "فقط در گفتار غیررسمی و پیام دوستانه؛ در ایمیل رسمی همان «going to» را بنویس.", usNote: "بسیار رایج در آمریکایی محاوره‌ای.", ukNote: "رایج است، ولی «gonna» در بریتانیا کمی غیررسمی‌تر به نظر می‌رسد.", level: "B1" },
  { id: "d05", cat: "حذف و کوتاه‌سازی", title: "Lost /v/ in «of»", titleFa: "کوتاه شدن of", fa: "در ترکیب‌های پرتکرار «lots of / kind of / out of»، حرف f نرم شده یا می‌افتد.", ipa: "lots of → /lɑːts ə/, kind of → /kaɪnd ə/", example: "It's kind of cold today.", exampleFa: "امروز یه کم سرد است.", tip: "«kind of» را «کایند اُ» بگو، نه «کایند آو».", usNote: SAME, ukNote: SAME, level: "B1" },
  { id: "d06", cat: "حذف و کوتاه‌سازی", title: "Haplology in «probably»", titleFa: "حذف هجاهای تکراری", fa: "وقتی دو هجای مشابه پشت سر هم بیایند، یکی حذف می‌شود: probably → /ˈprɑːbəbli/ → /ˈprɑːbli/.", ipa: "probably → /ˈprɑːbli/, February → /ˈfebjuəri/", example: "He'll probably be late.", exampleFa: "احتمالاً دیر می‌رسد.", tip: "این حذف در گفتار سریع طبیعی است، ولی هنگام تلفظ آهسته تمام هجاها را بگو.", usNote: SAME, ukNote: SAME, level: "B2" },
  { id: "d07", cat: "حذف و کوتاه‌سازی", title: "Reduction of «and»", titleFa: "کوتاه شدن and", fa: "«and» در فهرست‌ها به صدای /ən/ یا حتی /n/ کوتاه می‌شود.", ipa: "bread and butter → /bred ən ˈbʌtər/", example: "Bread and butter, please.", exampleFa: "نان و کره لطفاً.", tip: "برای ریتم طبیعی، «and» را کوتاه و بدون تأکید بگو.", usNote: SAME, ukNote: SAME, level: "A2" },

  // ── همگونی ────────────────────────────────────────────────────────────────
  { id: "a01", cat: "همگونی", title: "Assimilation: /t/ + /j/ → /tʃ/", titleFa: "همگونی t+j به ch", fa: "در «don't you» و «want you»، /t/ و /j/ به صدای /tʃ/ (چ) بدل می‌شوند.", ipa: "don't you → /doʊntʃuː/", example: "Don't you think so?", exampleFa: "تو هم این فکر را نمی‌کنی؟", tip: "«دونت یو» را «دونچو» بگو؛ ناگهان شبیه بومی‌ها می‌شود.", usNote: SAME, ukNote: SAME, level: "B1" },
  { id: "a02", cat: "همگونی", title: "Assimilation: /d/ + /j/ → /dʒ/", titleFa: "همگونی d+j به j", fa: "در «did you» و «would you»، /d/ و /j/ صدای /dʒ/ (ج) می‌سازند.", ipa: "did you → /dɪdʒuː/, would you → /wʊdʒuː/", example: "Would you like some tea?", exampleFa: "چای میل دارید؟", tip: "«وود یو» → «ووجو»؛ این یکی از پر شنیدنی‌ترین همگونی‌هاست.", usNote: SAME, ukNote: SAME, level: "B1" },
  { id: "a03", cat: "همگونی", title: "Assimilation: /s/ + /j/ → /ʃ/", titleFa: "همگونی s+j به sh", fa: "در «yes you» و «this year»، /s/ به /ʃ/ نرم می‌شود.", ipa: "this year → /ðɪʃ jɪər/", example: "This year has been busy.", exampleFa: "امسال پرمشغله بوده است.", tip: "لب‌ها را کمی جلو ببر تا صدای «ش» شنیده شود.", usNote: SAME, ukNote: SAME, level: "B2" },
  { id: "a04", cat: "همگونی", title: "Assimilation: /z/ + /j/ → /ʒ/", titleFa: "همگونی z+j به zh", fa: "در «these years» و «was your…»، /z/ به /ʒ/ تبدیل می‌شود.", ipa: "these years → /ðiːʒ jɪərz/", example: "Were these your keys?", exampleFa: "این‌ها کلیدهای تو بودند؟", tip: "همان صدای «ژ» در «vision»، فقط در مرز دو واژه.", usNote: SAME, ukNote: SAME, level: "B2" },
  { id: "a05", cat: "همگونی", title: "Alveolar to Dental before /θ, ð/", titleFa: "جای زبان پیش از th", fa: "پیش از صداهای /θ/ و /ð/، حروف t, d, n, l زبان را به دندان‌ها نزدیک می‌کنند.", ipa: "in the → /ɪn ðə/ (dental n)", example: "Put the book in the bag.", exampleFa: "کتاب را داخل کیف بگذار.", tip: "لازم نیست حرف را عوض کنی؛ فقط جای زبان کمی جلوتر می‌رود.", usNote: SAME, ukNote: SAME, level: "C1" },
  { id: "a06", cat: "همگونی", title: "Flapping of /t, d/ (American)", titleFa: "نرم شدن t و d در america", fa: "میان دو مصوت و بعد از مصوت تاکیدنشده، /t/ و /d/ به صدای نرم /ɾ/ تبدیل می‌شوند.", ipa: "butter → /ˈbʌɾər/, city → /ˈsɪɾi/", example: "Butter in the city is pricey.", exampleFa: "کره در شهر گران است.", tip: "زبان را خیلی سریع به سقف دهان بزن و برگردان؛ نه t سخت، نه d کامل.", usNote: "یکی از بارزترین نشانه‌های لهجهٔ آمریکایی.", ukNote: "در انگلستان t معمولاً واضح /t/ می‌ماند.", level: "B2" },

  // ── شکل ضعیف ──────────────────────────────────────────────────────────────
  { id: "w01", cat: "شکل ضعیف", title: "Weak form of «to»", titleFa: "شکل ضعیف to", fa: "وقتی «to» پیش از فعل می‌آید، مصوت آن به /ə/ کوتاه می‌شود: /tə/.", ipa: "want to go → /ˈwɑːnə tə ɡoʊ/", example: "I want to go home.", exampleFa: "می‌خوام برم خونه.", tip: "«to» هرگز نباید در جملهٔ پرسرعت کشیده شود مگر آنکه روی آن تأکید کنی.", usNote: SAME, ukNote: SAME, level: "A2" },
  { id: "w02", cat: "شکل ضعیف", title: "Weak form of «for»", titleFa: "شکل ضعیف for", fa: "«for» معمولاً /fər/ (آمریکایی) یا /fə/ (بریتانیایی) است، نه /fɔːr/ بلند.", ipa: "wait for me → /weɪt fər miː/", example: "Wait for me at the door.", exampleFa: "کنار در منتظر من باش.", tip: "فقط وقتی تنها یا تاکیدشده باشد /fɔːr/ می‌شود.", usNote: "/fər/", ukNote: "/fə/", level: "A2" },
  { id: "w03", cat: "شکل ضعیف", title: "Weak form of «of»", titleFa: "شکل ضعیف of", fa: "«of» تقریباً همیشه /əv/ است و گاهی تنها /ə/.", ipa: "a cup of tea → /ə kʌp əv tiː/", example: "A cup of tea, please.", exampleFa: "یک فنجان چای لطفاً.", tip: "بزرگ‌ترین اشتباه فارسی‌زبانان، خواندن «آو» به‌جای «اُو» است.", usNote: SAME, ukNote: SAME, level: "A2" },
  { id: "w04", cat: "شکل ضعیف", title: "Weak form of «can»", titleFa: "شکل ضعیف can", fa: "«can» پیش از فعل /kən/ است؛ تنها وقتی معنای «توانستن» یا پاسخ کوتاه باشد /kæn/ می‌شود.", ipa: "I can swim → /aɪ kən swɪm/", example: "I can swim, but not very fast.", exampleFa: "می‌توانم شنا کنم، ولی خیلی سریع نه.", tip: "«Yes, I can» → /kæn/؛ «I can swim» → /kən/.", usNote: SAME, ukNote: SAME, level: "A2" },
  { id: "w05", cat: "شکل ضعیف", title: "Weak form of «have / has / had»", titleFa: "شکل ضعیف have/", fa: "فعل کمکی have در «I have been» به /əv/ و has به /əz/ کوتاه می‌شود.", ipa: "I have been → /aɪ əv bɪn/", example: "I have been working all day.", exampleFa: "تمام روز مشغول کار بوده‌ام.", tip: "وقتی «have» فعل اصلی باشد (I have a car) به شکل معمول می‌ماند.", usNote: "/əv/", ukNote: "/əv/", level: "B1" },
  { id: "w06", cat: "شکل ضعیف", title: "Weak form of «are / was / were»", titleFa: "شکل ضعیف فعل‌های be", fa: "«are» → /ər/، «was» → /wəz/، «were» → /wər/ در میان جمله.", ipa: "They are here → /ðeɪ ər hɪər/", example: "We were at home last night.", exampleFa: "دیشب خانه بودیم.", tip: "تأکید فقط روی کلمهٔ معنادار جمله است، نه روی فعل کمکی.", usNote: SAME, ukNote: SAME, level: "A2" },
  { id: "w07", cat: "شکل ضعیف", title: "Weak form of «the»", titleFa: "شکل ضعیف the", fa: "پیش از مصوت /ði/ و پیش از صامت /ðə/ خوانده می‌شود.", ipa: "the apple /ði ˈæpl/, the book /ðə bʊk/", example: "The apple is on the table.", exampleFa: "سیب روی میز است.", tip: "«the» هرگز /ðeɪ/ خوانده نمی‌شود!", usNote: SAME, ukNote: SAME, level: "A2" },
  { id: "w08", cat: "شکل ضعیف", title: "Weak form of «that» (conjunction)", titleFa: "شکل ضعیف that", fa: "وقتی «that» حرف ربط است، به /ðət/ کوتاه می‌شود؛ وقتی به چیزی reference می‌دهد (اشاره‌گر است) /ðæt/.", ipa: "I know that he's here → /aɪ noʊ ðət hɪz hɪr/", example: "I think that she's right.", exampleFa: "فکر می‌کنم او درست می‌گوید.", tip: "حذف «that» در گفتار هم رایج است: «I think she's right».", usNote: SAME, ukNote: SAME, level: "B2" },
  { id: "w09", cat: "شکل ضعیف", title: "Weak form of «and / but / or»", titleFa: "شکل ضعیف ربط‌ها", fa: "«and» → /ən/، «but» → /bət/، «or» → /ər/ وقتی پیونددهنده باشند.", ipa: "tea or coffee → /tiː ər ˈkɔːfi/", example: "Do you want tea or coffee?", exampleFa: "چای می‌خواهی یا قهوه؟", tip: "اگر روی «or» تأکید کنی، معنای انتخاب جدی‌تر می‌شود.", usNote: SAME, ukNote: SAME, level: "A2" },

  // ── تکیه و ریتم ───────────────────────────────────────────────────────────
  { id: "r01", cat: "تکیه و ریتم", title: "Stress-timed rhythm", titleFa: "ریتم تکیه‌محور", fa: "انگلیسی برخلاف فارسی، ریتمش بر اساس فاصلهٔ بین هجاهای تاکیدی است و هجاهای بی‌تأکید فشرده می‌شوند.", ipa: "I WANT to GO to the MOvies.", example: "I want to go to the movies.", exampleFa: "می‌خوام برم سینما.", tip: "بین واژه‌های تاکیدی، کلمات ضعیف را سریع رد شو تا ریتم ساخته شود.", usNote: SAME, ukNote: SAME, level: "B1" },
  { id: "r02", cat: "تکیه و ریتم", title: "Content vs function words", titleFa: "واژهٔ معنادار در برابر نقشی", fa: "اسم، فعل اصلی، صفت و قید تاکید می‌گیرند؛ حروف اضافه، ضمیر و کمکی معمولاً ضعیفند.", ipa: "SHE BOUGHT a BOOK for ME.", example: "She bought a book for me.", exampleFa: "او برای من یک کتاب خرید.", tip: "همین قانون است که «for» و «a» را نرم و کوتاه می‌کند.", usNote: SAME, ukNote: SAME, level: "A2" },
  { id: "r03", cat: "تکیه و ریتم", title: "Contrastive stress", titleFa: "تأکید مقایسه‌ای", fa: "با جابه‌جا کردن تکیه، معنای جمله عوض می‌شود بدون آنکه کلمات تغییر کنند.", ipa: "'I didn't steal the money. / I didn't STEAL the money.", example: "I didn't say he took the book.", exampleFa: "من نگفتم او کتاب را برداشت (دیگری گفت).", tip: "تأکید بر «say» یعنی من آن را نگفتم؛ بر «he» یعنی شخص دیگری بود.", usNote: SAME, ukNote: SAME, level: "B2" },
  { id: "r04", cat: "تکیه و ریتم", title: "Noun + Noun compound stress", titleFa: "تأکید در ترکیب‌های اسمی", fa: "در «POST office» و «TEA cup»، معمولاً جزء اول تاکید می‌گیرد.", ipa: "'post office, 'coffee shop", example: "Meet me outside the post office.", exampleFa: "جلوی پست‌خانه منتظر من باش.", tip: "اما در «a black BIRD» (پرندهٔ سیاه) صفت و اسم هر دو می‌توانند تاکید بگیرند.", usNote: SAME, ukNote: SAME, level: "B2" },
  { id: "r05", cat: "تکیه و ریتم", title: "Sentence-final stress", titleFa: "تأکید بر واژهٔ آخر", fa: "در جملهٔ خبری خنثی، آخرین واژهٔ معنادار معمولاً بلندتر و کشیده‌تر می‌شود.", ipa: "I bought a new PHONE.", example: "I bought a new phone.", exampleFa: "یک گوشی جدید خریدم.", tip: "اگر واژهٔ آخر را کوتاه و بی‌تأکید بگذاری، جمله ناتمام به گوش می‌رسد.", usNote: SAME, ukNote: SAME, level: "A2" },
  { id: "r06", cat: "تکیه و ریتم", title: "Schwa /ə/ — the most common vowel", titleFa: "مصوت شوا", fa: "هجاهای بی‌تأکید اغلب به /ə/ نرم تبدیل می‌شوند: about, support, banana.", ipa: "banana → /bəˈnænə/", example: "It's about a banana and a camera.", exampleFa: "دربارهٔ یک موز و یک دوربین است.", tip: "schwa را سریع و تنگ نگو؛ دهان کاملاً آزاد است، زبان هیچ کاری نمی‌کند.", usNote: SAME, ukNote: SAME, level: "B1" },
  { id: "r07", cat: "تکیه و ریتم", title: "Word stress shifts in families", titleFa: "جابه‌جایی تکیه در خانوادهٔ واژه", fa: "با افزودن پسوند، جای تکیه عوض می‌شود: PHOtograph → phoTOGraphy → photographic.", ipa: "'photograph / pho'tography / ,photo'graphic", example: "I study photography and take photographs.", exampleFa: "عکاسی می‌خوانم و عکس می‌گیرم.", tip: "همراه واژهٔ جدید، حتماً جای تکیه‌اش را هم یاد بگیر.", usNote: SAME, ukNote: SAME, level: "B2" },

  // ── آهنگ و تنظیم صدا ──────────────────────────────────────────────────────
  { id: "i01", cat: "آهنگ و تنظیم صدا", title: "Falling intonation", titleFa: "آهنگ پایین‌رونده", fa: "در جملهٔ خبری و سؤال با کلمهٔ پرسشی (Wh-)، صدا در انتها پایین می‌آید.", ipa: "Where do you LIVE ↘", example: "Where do you live?", exampleFa: "کجا زندگی می‌کنی؟", tip: "پایین آوردن صدا یعنی «حرفم تمام شد و مطمئنم».", usNote: SAME, ukNote: SAME, level: "A2" },
  { id: "i02", cat: "آهنگ و تنظیم صدا", title: "Rising intonation", titleFa: "آهنگ بالارونده", fa: "در سؤال بله/خیر، صدا در واژهٔ آخر بالا می‌رود.", ipa: "Do you LIVE here ↗", example: "Do you live here?", exampleFa: "اینجا زندگی می‌کنی؟", tip: "همان جمله با آهنگ پایین‌رونده، می‌تواند تأکید یا تعجب باشد.", usNote: SAME, ukNote: SAME, level: "A2" },
  { id: "i03", cat: "آهنگ و تنظیم صدا", title: "Fall-rise intonation", titleFa: "آهنگ پایین-بالا", fa: "ترکیب پایین سپس بالا، نرمی، تردید یا «نه کاملاً» را می‌رساند.", ipa: "I don't MIND ↘↗ (= ولی ترجیح می‌دهم…)", example: "Well, I don't mind coffee.", exampleFa: "خب، قهوه برام فرقی نمی‌کند (اما…).", tip: "این آهنگ در مکالمهٔ بریتانیایی خیلی رایج و نشانهٔ مؤدبیت است.", usNote: "رایج است ولی کمتر از بریتانیا.", ukNote: "یکی از امضاهای گفتار بریتانیایی است.", level: "C1" },
  { id: "i04", cat: "آهنگ و تنظیم صدا", title: "Rising-falling for choice", titleFa: "آهنگ بالا-پایین در سؤالِ انتخابی", fa: "در «Tea ↗ or coffee ↘»، گزینهٔ اول بالا و آخرین گزینه پایین می‌رود.", ipa: "TEA ↗ or COFFEE ↘", example: "Would you like tea or coffee?", exampleFa: "چای می‌خواهید یا قهوه؟", tip: "اگر هر دو گزینه بالا برود، انگار دو سؤال جدا پرسیدی.", usNote: SAME, ukNote: SAME, level: "B1" },
  { id: "i05", cat: "آهنگ و تنظیم صدا", title: "Tag question intonation", titleFa: "آهنگ سؤال دنباله‌دار", fa: "«…, aren't you ↘» تأیید می‌خواهد؛ «…, aren't you ↗» واقعاً مطمئن نیست.", ipa: "You're coming ↘, aren't you ↘ / ↗", example: "You're coming to the party, aren't you?", exampleFa: "به مهمانی می‌آیی، مگر نه؟", tip: "همان جمله با دو آهنگ، دو منظور کاملاً مختلف دارد.", usNote: SAME, ukNote: SAME, level: "B2" },
  { id: "i06", cat: "آهنگ و تنظیم صدا", title: "Politeness through intonation", titleFa: "مؤدبیت با آهنگ صدا", fa: "آهنگ ملایم و پایین‌روندهٔ نرم در «Could you…?» دستور را به درخواست تبدیل می‌کند.", ipa: "Could you OPEN the window ↘↗", example: "Could you open the window, please?", exampleFa: "می‌توانید پنجره را باز کنید، لطفاً؟", tip: "همان جمله با آهنگ تند و بالا، می‌تواند بی‌حوصله به گوش برسد.", usNote: SAME, ukNote: SAME, level: "B1" },
  { id: "i07", cat: "آهنگ و تنظیم صدا", title: "List intonation", titleFa: "آهنگ فهرست", fa: "در فهرست، همهٔ موارد بالا می‌روند و فقط آخرین مورد پایین می‌آید.", ipa: "bread ↗, milk ↗, and EGGS ↘", example: "I need bread, milk, and eggs.", exampleFa: "به نان، شیر و تخم‌مرغ نیاز دارم.", tip: "این قانون در گفتار و ارائه، جمله را خیلی منظم می‌کند.", usNote: SAME, ukNote: SAME, level: "B1" },
  { id: "i08", cat: "آهنگ و تنظیم صدا", title: "Echo / surprise intonation", titleFa: "آهنگ تکرارِ تعجبی", fa: "وقتی چیزی را با تعجب تکرار می‌کنی، اوج صدا روی واژهٔ تکرارشده می‌آید.", ipa: "YOU met the mayor?!", example: "You met the mayor?! That's amazing!", exampleFa: "تو با شهردار ملاقات کردی؟! عالی است!", tip: "تأکید بر YOU یعنی «تو؟!»، تأکید بر mayor یعنی «شهردار؟!»", usNote: SAME, ukNote: SAME, level: "B2" },
];

export const CONNECTED_ITEMS: ConnectedItem[] = [...CONNECTED_ITEMS_BASE, ...CONNECTED_ITEMS_MORE];

const shuffle = <T,>(arr: T[]): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

/** آزمون شناخت قواعد گفتار پیوسته. */
export function connectedQuiz(n = 5): TutorQuizQ[] {
  return shuffle(CONNECTED_ITEMS).slice(0, n).map((it) => {
    const wrong = shuffle(Array.from(new Set(CONNECTED_ITEMS.filter((x) => x.id !== it.id).map((x) => x.titleFa)))).slice(0, 3);
    const options = shuffle(Array.from(new Set([it.titleFa, ...wrong])));
    return {
      qEn: `Connected speech: ${it.example}`,
      qFa: `در جملهٔ «${it.example}» کدام پدیدهٔ گفتار پیوسته رخ می‌دهد؟`,
      options,
      answer: options.indexOf(it.titleFa),
      explainFa: `${it.title} (${it.titleFa})\n🔊 ${it.ipa}\n💡 ${it.tip}`,
      bookFa: "گفتار پیوسته 🎙️", unitFa: it.cat, level: 0, pos: 0,
    };
  });
}
