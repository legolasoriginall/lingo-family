export type LinkCat =
  | "افزودن"
  | "تضاد"
  | "علت و نتیجه"
  | "ترتیب و زمان"
  | "مثال"
  | "تأکید"
  | "نظر"
  | "شرط"
  | "مقایسه"
  | "خلاصه";

export type LinkRegister = "محاوره" | "همه‌جا" | "نوشتاری";
import { LINKING_WORDS_EXTRA } from "./linking-words-extra";

export type LinkWord = {
  id: string;
  word: string;
  fa: string;
  cat: LinkCat;
  register: LinkRegister;
  exEn: string;
  exFa: string;
  tip?: string;
};

export const LINK_CATS: LinkCat[] = [
  "افزودن", "تضاد", "علت و نتیجه", "ترتیب و زمان", "مثال", "تأکید", "نظر", "شرط", "مقایسه", "خلاصه",
];

export const LINK_CAT_ICONS: Record<LinkCat, string> = {
  "افزودن": "➕",
  "تضاد": "⚖️",
  "علت و نتیجه": "🎯",
  "ترتیب و زمان": "⏱️",
  "مثال": "📌",
  "تأکید": "❗",
  "نظر": "💬",
  "شرط": "🔀",
  "مقایسه": "🔄",
  "خلاصه": "🏁",
};

const L = (
  id: string, word: string, fa: string, cat: LinkCat, register: LinkRegister,
  exEn: string, exFa: string, tip?: string,
): LinkWord => ({ id, word, fa, cat, register, exEn, exFa, ...(tip ? { tip } : {}) });

const LINKING_WORDS_BASE: LinkWord[] = [
  // ---- افزودن ----
  L("add-and", "and", "و", "افزودن", "همه‌جا", "I like tea and coffee.", "من چای و قهوه دوست دارم."),
  L("add-also", "also", "همچنین", "افزودن", "همه‌جا", "She also speaks French.", "او فرانسوی هم صحبت می‌کند.", "also قبل از فعل اصلی و بعد از am / is / are می‌آید."),
  L("add-too", "too", "هم (آخر جمله مثبت)", "افزودن", "محاوره", "I like pizza too.", "من هم پیتزا دوست دارم.", "too در پایان جملهٔ مثبت می‌آید و قبل از آن کاما می‌گذاریم."),
  L("add-aswell", "as well", "هم", "افزودن", "همه‌جا", "He plays football as well.", "او فوتبال هم بازی می‌کند."),
  L("add-besides", "besides", "علاوه بر این", "افزودن", "همه‌جا", "Besides English, she speaks Arabic.", "علاوه بر انگلیسی، عربی هم صحبت می‌کند.", "besides + اسم یا ing، یا آغاز جمله."),
  L("add-inaddition", "in addition", "علاوه بر این", "افزودن", "نوشتاری", "In addition, we need more time.", "علاوه بر این، به زمان بیشتری نیاز داریم.", "بعد از in addition کاما بگذار."),
  L("add-moreover", "moreover", "علاوه بر این (رسمی‌تر)", "افزودن", "نوشتاری", "Moreover, the plan is cheaper.", "علاوه بر این، این طرح ارزان‌تر است."),
  L("add-furthermore", "furthermore", "علاوه بر این", "افزودن", "نوشتاری", "Furthermore, it is easy to use.", "علاوه بر این، استفاده از آن آسان است."),
  L("add-whatsmore", "what's more", "از آن گذشته", "افزودن", "محاوره", "It's cheap. What's more, it's healthy.", "ارزان است. از آن گذشته، سالم هم هست."),
  L("add-notonly", "not only ... but also", "نه تنها ... بلکه", "افزودن", "نوشتاری", "She is not only smart but also kind.", "او نه تنها باهوش است بلکه مهربان هم هست."),

  // ---- تضاد ----
  L("con-but", "but", "اما", "تضاد", "همه‌جا", "I am tired, but I am happy.", "خسته‌ام، اما خوشحالم.", "but بین دو جملهٔ متضاد می‌آید و کاما قبلش می‌گذاریم."),
  L("con-however", "however", "اما / با این حال", "تضاد", "نوشتاری", "The movie was long. However, I enjoyed it.", "فیلم طولانی بود. با این حال از آن لذت بردم.", "however معمولاً آغاز جمله و با کاما می‌آید؛ اما مانند but دو جمله را مستقیم وصل نمی‌کند."),
  L("con-although", "although", "اگرچه", "تضاد", "همه‌جا", "Although it was raining, we went out.", "اگرچه باران می‌بارید، بیرون رفتیم.", "although + جملهٔ کامل (فاعل + فعل)."),
  L("con-though", "though", "اگرچه", "تضاد", "محاوره", "Though it was late, we kept working.", "اگرچه دیر بود، به کار ادامه دادیم.", "though در پایان جمله هم می‌آید: It was late. We kept working, though."),
  L("con-eventhough", "even though", "حتی با اینکه", "تضاد", "همه‌جا", "Even though he was tired, he helped us.", "حتی با اینکه خسته بود، به ما کمک کرد."),
  L("con-despite", "despite", "با وجود", "تضاد", "نوشتاری", "Despite the rain, we went out.", "با وجود باران، بیرون رفتیم.", "despite + اسم یا ing؛ نه جمله."),
  L("con-inspite", "in spite of", "با وجود", "تضاد", "همه‌جا", "In spite of the rain, we went out.", "با وجود باران، بیرون رفتیم.", "in spite of هم + اسم یا ing."),
  L("con-while", "while", "در حالی که", "تضاد", "همه‌جا", "While I like tea, I prefer coffee.", "در حالی که چای را دوست دارم، قهوه را ترجیح می‌دهم."),
  L("con-whereas", "whereas", "در حالی که (مقایسهٔ دو چیز)", "تضاد", "نوشتاری", "My brother likes math, whereas I like art.", "برادرم ریاضی را دوست دارد، در حالی که من هنر را."),
  L("con-otherhand", "on the other hand", "از طرف دیگر", "تضاد", "همه‌جا", "Online classes are easy. On the other hand, they need internet.", "کلاس‌های آنلاین آسان‌اند. از طرف دیگر، به اینترنت نیاز دارند."),
  L("con-nevertheless", "nevertheless", "با این حال", "تضاد", "نوشتاری", "It was hard. Nevertheless, we finished.", "سخت بود. با این حال تمامش کردیم."),
  L("con-yet", "yet", "اما / با این حال", "تضاد", "نوشتاری", "The plan is simple, yet effective.", "طرح ساده است، اما مؤثر."),
  L("con-still", "still", "با این حال", "تضاد", "همه‌جا", "It was late. Still, we stayed.", "دیر بود. با این حال ماندیم."),

  // ---- علت و نتیجه ----
  L("cau-because", "because", "چون", "علت و نتیجه", "همه‌جا", "I stayed home because I was sick.", "چون مریض بودم خانه ماندم.", "because + جملهٔ کامل."),
  L("cau-becauseof", "because of", "به خاطر", "علت و نتیجه", "همه‌جا", "I stayed home because of the rain.", "به خاطر باران خانه ماندم.", "because of + اسم یا ing."),
  L("cau-since", "since", "چون / از وقتی که", "علت و نتیجه", "همه‌جا", "Since you are here, let's start.", "چون اینجا هستی، بیا شروع کنیم."),
  L("cau-as", "as", "چون", "علت و نتیجه", "همه‌جا", "As it was late, we took a taxi.", "چون دیر بود، تاکسی گرفتیم."),
  L("cau-so", "so", "پس / بنابراین", "علت و نتیجه", "همه‌جا", "It was late, so we took a taxi.", "دیر بود، پس تاکسی گرفتیم."),
  L("cau-therefore", "therefore", "بنابراین", "علت و نتیجه", "نوشتاری", "The road was closed. Therefore, we took another way.", "جاده بسته بود. بنابراین راه دیگری رفتیم.", "بعد از therefore کاما می‌گذاریم."),
  L("cau-thus", "thus", "بنابراین", "علت و نتیجه", "نوشتاری", "The price fell; thus, sales increased.", "قیمت پایین آمد؛ بنابراین فروش زیاد شد."),
  L("cau-asaresult", "as a result", "در نتیجه", "علت و نتیجه", "همه‌جا", "He studied hard. As a result, he passed.", "سخت درس خواند. در نتیجه قبول شد."),
  L("cau-consequently", "consequently", "در نتیجه", "علت و نتیجه", "نوشتاری", "She missed the bus. Consequently, she was late.", "به اتوبوس نرسید. در نتیجه دیر رسید."),
  L("cau-dueto", "due to", "به دلیل", "علت و نتیجه", "نوشتاری", "The delay was due to the weather.", "تأخیر به دلیل هوا بود.", "due to + اسم."),
  L("cau-owingto", "owing to", "به دلیل", "علت و نتیجه", "نوشتاری", "Owing to the rain, the game stopped.", "به دلیل باران، بازی متوقف شد."),
  L("cau-thanksto", "thanks to", "به لطف", "علت و نتیجه", "همه‌جا", "Thanks to you, I passed.", "به لطف تو قبول شدم.", "thanks to معمولاً برای نتیجهٔ مثبت است."),

  // ---- ترتیب و زمان ----
  L("seq-first", "first of all", "اول از همه", "ترتیب و زمان", "همه‌جا", "First of all, let's make a plan.", "اول از همه، بیا برنامه بریزیم."),
  L("seq-firstly", "firstly", "اولاً", "ترتیب و زمان", "نوشتاری", "Firstly, the price is high.", "اولاً، قیمت بالاست."),
  L("seq-then", "then", "بعد", "ترتیب و زمان", "همه‌جا", "Cook the rice, then add salt.", "برنج را بپز، بعد نمک اضافه کن."),
  L("seq-next", "next", "بعدی", "ترتیب و زمان", "همه‌جا", "Next, we visited the museum.", "بعدی، از موزه دیدن کردیم."),
  L("seq-afterthat", "after that", "بعد از آن", "ترتیب و زمان", "همه‌جا", "After that, we went home.", "بعد از آن به خانه رفتیم."),
  L("seq-afterwards", "afterwards", "بعداً", "ترتیب و زمان", "همه‌جا", "We had lunch and afterwards we walked.", "ناهار خوردیم و بعداً قدم زدیم."),
  L("seq-finally", "finally", "در نهایت", "ترتیب و زمان", "همه‌جا", "Finally, we found the key.", "در نهایت کلید را پیدا کردیم."),
  L("seq-eventually", "eventually", "سرانجام (پس از تلاش و زمان)", "ترتیب و زمان", "همه‌جا", "Eventually, he said yes.", "سرانجام او بله گفت.", "eventually یعنی بعد از مدتی، نه «احتمالاً»."),
  L("seq-meanwhile", "meanwhile", "در این بین", "ترتیب و زمان", "نوشتاری", "I cooked dinner. Meanwhile, she set the table.", "شام پختم. در این بین او میز را چید."),
  L("seq-atlast", "at last", "بالاخره", "ترتیب و زمان", "همه‌جا", "At last, the bus arrived.", "بالاخره اتوبوس رسید."),

  // ---- مثال ----
  L("ex-forexample", "for example", "مثلاً", "مثال", "همه‌جا", "Some fruits, for example bananas, are sweet.", "بعضی میوه‌ها، مثلاً موز، شیرین‌اند."),
  L("ex-forinstance", "for instance", "مثلاً", "مثال", "همه‌جا", "Many countries, for instance Japan, use trains.", "کشورهای زیادی، مثلاً ژاپن، از قطار استفاده می‌کنند."),
  L("ex-suchas", "such as", "مثل", "مثال", "همه‌جا", "I like sports such as football and tennis.", "من ورزش‌هایی مثل فوتبال و تنیس را دوست دارم.", "such as + اسم یا چند اسم؛ در انگلیسی آمریکایی معمولاً بدون کاما."),
  L("ex-like", "like", "مثل", "مثال", "محاوره", "Cities like Tehran are busy.", "شهرهایی مثل تهران شلوغ‌اند."),
  L("ex-especially", "especially", "به‌ویژه", "مثال", "همه‌جا", "I love fruit, especially apples.", "میوه را دوست دارم، به‌ویژه سیب."),

  // ---- تأکید ----
  L("emp-infact", "in fact", "در واقع", "تأکید", "همه‌جا", "It looks easy. In fact, it is hard.", "آسان به نظر می‌رسد. در واقع سخت است."),
  L("emp-actually", "actually", "در واقع", "تأکید", "محاوره", "Actually, I don't like coffee.", "راستش، قهوه دوست ندارم."),
  L("emp-indeed", "indeed", "واقعاً", "تأکید", "نوشتاری", "It is indeed a good idea.", "واقعاً ایدهٔ خوبی است."),
  L("emp-ofcourse", "of course", "البته", "تأکید", "همه‌جا", "Of course, you can come.", "البته که می‌توانی بیایی."),
  L("emp-particularly", "particularly", "به‌طور خاص", "تأکید", "نوشتاری", "I am particularly interested in space.", "من به‌طور خاص به فضا علاقه دارم."),
  L("emp-aboveall", "above all", "مهم‌تر از همه", "تأکید", "همه‌جا", "Above all, be careful.", "مهم‌تر از همه، مراقب باش."),

  // ---- نظر ----
  L("opi-inmyopinion", "in my opinion", "به نظر من", "نظر", "همه‌جا", "In my opinion, reading is better than TV.", "به نظر من، کتاب خواندن از تلویزیون بهتر است."),
  L("opi-ithink", "I think", "فکر می‌کنم", "نظر", "محاوره", "I think this book is useful.", "فکر می‌کنم این کتاب مفید است."),
  L("opi-personally", "personally", "شخصاً", "نظر", "همه‌جا", "Personally, I prefer the blue one.", "شخصاً آبی را ترجیح می‌دهم."),
  L("opi-tobehonest", "to be honest", "راستش را بخواهی", "نظر", "محاوره", "To be honest, I didn't like the movie.", "راستش را بخواهی، فیلم را دوست نداشتم."),
  L("opi-afar", "as far as I know", "تا آنجا که می‌دانم", "نظر", "همه‌جا", "As far as I know, the shop is closed.", "تا آنجا که می‌دانم، مغازه بسته است."),
  L("opi-seems", "it seems to me", "به نظرم می‌رسد", "نظر", "نوشتاری", "It seems to me that we need more time.", "به نظرم می‌رسد به زمان بیشتری نیاز داریم."),

  // ---- شرط ----
  L("cnd-if", "if", "اگر", "شرط", "همه‌جا", "If it rains, we will stay home.", "اگر باران بیاید، خانه می‌مانیم."),
  L("cnd-unless", "unless", "مگر اینکه", "شرط", "همه‌جا", "You can't pass unless you study.", "قبول نمی‌شوی مگر اینکه درس بخوانی.", "unless = if ... not."),
  L("cnd-aslongas", "as long as", "تا زمانی که / به شرطی که", "شرط", "همه‌جا", "You can stay as long as you want.", "تا زمانی که بخواهی می‌توانی بمانی."),
  L("cnd-provided", "provided that", "به شرطی که", "شرط", "نوشتاری", "You can borrow it provided that you return it.", "می‌توانی قرض بگیری به شرطی که پس بدهی."),
  L("cnd-incase", "in case", "در صورتی که / محض احتیاط", "شرط", "همه‌جا", "Take an umbrella in case it rains.", "چتر بردار محض احتیاط که اگر باران آمد."),
  L("cnd-otherwise", "otherwise", "وگرنه", "شرط", "همه‌جا", "Hurry up, otherwise you'll be late.", "عجله کن، وگرنه دیرت می‌شود."),
  L("cnd-orelse", "or else", "وگرنه", "شرط", "محاوره", "Study hard, or else you'll fail.", "سخت بخوان، وگرنه رد می‌شوی."),

  // ---- مقایسه ----
  L("cmp-similarly", "similarly", "به همین ترتیب", "مقایسه", "نوشتاری", "Buses are cheap. Similarly, trains are affordable.", "اتوبوس‌ها ارزان‌اند. به همین ترتیب، قطارها هم مقرون‌به‌صرفه‌اند."),
  L("cmp-likewise", "likewise", "به همین ترتیب", "مقایسه", "نوشتاری", "She helped me. Likewise, I helped her.", "او به من کمک کرد. به همین ترتیب، من هم به او کمک کردم."),
  L("cmp-sameway", "in the same way", "به همین شکل", "مقایسه", "همه‌جا", "In the same way, we can solve this problem.", "به همین شکل، می‌توانیم این مشکل را حل کنیم."),
  L("cmp-compared", "compared with", "در مقایسه با", "مقایسه", "همه‌جا", "Compared with last year, prices are higher.", "در مقایسه با سال پیش، قیمت‌ها بالاترند."),
  L("cmp-than", "than", "از (در مقایسه)", "مقایسه", "همه‌جا", "She is taller than me.", "او از من بلندتر است."),
  L("cmp-asas", "as ... as", "به ... مثل", "مقایسه", "همه‌جا", "He runs as fast as a horse.", "او به تندی اسب می‌دود."),

  // ---- خلاصه ----
  L("sum-inconclusion", "in conclusion", "در پایان / در نتیجه", "خلاصه", "نوشتاری", "In conclusion, the plan works.", "در پایان، این طرح کار می‌کند."),
  L("sum-tosumup", "to sum up", "خلاصه", "خلاصه", "نوشتاری", "To sum up, we need more time.", "خلاصه، به زمان بیشتری نیاز داریم."),
  L("sum-inshort", "in short", "خلاصه", "خلاصه", "همه‌جا", "In short, it was a great trip.", "خلاصه، سفر فوق‌العاده‌ای بود."),
  L("sum-allinall", "all in all", "روی هم رفته", "خلاصه", "همه‌جا", "All in all, the day was fun.", "روی هم رفته، روز خوشی بود."),
  L("sum-overall", "overall", "در کل", "خلاصه", "همه‌جا", "Overall, the results are good.", "در کل، نتایج خوب است."),
  L("sum-onthewhole", "on the whole", "روی هم رفته", "خلاصه", "نوشتاری", "On the whole, I agree with you.", "روی هم رفته، با تو موافقم."),
];

export const LINKING_WORDS: LinkWord[] = [...LINKING_WORDS_BASE, ...LINKING_WORDS_EXTRA];

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function searchLinking(q: string, cat: string = "همه"): LinkWord[] {
  const s = q.trim().toLowerCase();
  return LINKING_WORDS.filter((l) => {
    if (cat !== "همه" && l.cat !== cat) return false;
    if (!s) return true;
    return `${l.word} ${l.fa} ${l.cat} ${l.exEn} ${l.exFa} ${l.tip ?? ""}`.toLowerCase().includes(s);
  });
}

/** All linking words mentioned in a query (longest first). */
export function findLinkingWords(q: string): LinkWord[] {
  const low = q.toLowerCase();
  const persian = /[\u0600-\u06FF]/.test(q);
  const meta = /meaning|difference|usage|example|how to use/i.test(q);
  const compare = /\bvs\b|فرق|تفاوت/.test(low);
  const bare = low.replace(/[?.!,،؛]/g, " ").replace(/\s+/g, " ").trim();
  const hits: LinkWord[] = [];
  for (const l of [...LINKING_WORDS].sort((a, b) => b.word.length - a.word.length)) {
    const w = l.word.toLowerCase();
    const found = new RegExp(`(^|[^a-z])${escapeRe(w)}([^a-z]|$)`).test(low);
    if (!found) continue;
    const isBare = bare === w;
    if (!persian && !meta && !isBare && !compare) continue;
    hits.push(l);
  }
  return hits;
}

export function findLinkingWord(q: string): LinkWord | undefined {
  return findLinkingWords(q)[0];
}
