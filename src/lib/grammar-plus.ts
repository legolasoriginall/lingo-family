import { GRAMMAR_CARDS_MORE } from "./grammar-cards-more";
import { GRAMMAR_CARDS_ADVANCED } from "./grammar-cards-advanced";
import { GRAMMAR_CARDS_BRIDGE } from "./grammar-cards-bridge";
import { GRAMMAR_CARDS_ROUND12 } from "./grammar-cards-round12";

export type GrammarCard = {
  id: string;
  titleFa: string;
  titleEn: string;
  formula: string;
  explain: string;
  examples: { en: string; fa: string }[];
  mistake: string;
  level: string;
  pattern: RegExp;
};

/** برگه‌های گرامری تکمیلی که در ۹۰ درس کتاب‌ها کامل پوشش داده نشده‌اند. */
const GRAMMAR_CARDS_BASE: GrammarCard[] = [
  {
    id: "articles",
    titleFa: "حرف تعریف a / an / the",
    titleEn: "Articles",
    formula: "a + consonant sound | an + vowel sound | the = چیز مشخص",
    explain: "a/an برای یک چیز نامشخص و بار اول است؛ the برای چیزی که هم طرف می‌داند و هم ما (بار دوم یا یکتا). قبل از صداهای a, e, i, o و «u کوتاه» از an استفاده کن: an apple, an hour.",
    examples: [
      { en: "I have a cat. The cat is black.", fa: "یک گربه دارم. آن گربه سیاه است." },
      { en: "She is an engineer.", fa: "او مهندس است." },
      { en: "The sun is hot.", fa: "خورشید داغ است." },
    ],
    mistake: "❌ I am student → ✅ I am a student (قبل از شغل a/an لازم است).",
    level: "A1",
    pattern: /حرف تعریف|a\/an|\ba an the\b|فرق a و an|کاربرد a|کاربرد the|کی a بذارم|کی the/i,
  },
  {
    id: "plural",
    titleFa: "جمع اسم‌ها",
    titleEn: "Plurals",
    formula: "اسم + s / es / ies (و جمع‌های بی‌قاعده)",
    explain: "معمولاً s اضافه می‌شود؛ بعد از s, sh, ch, x, o «es» می‌آید (bus → buses) و y بعد از صامت به «ies» تبدیل می‌شود (city → cities). چند جمع بی‌قاعده را حفظ کن: man → men, child → children, foot → feet.",
    examples: [
      { en: "Two apples and three boxes.", fa: "دو سیب و سه جعبه." },
      { en: "The children are happy.", fa: "بچه‌ها خوشحال‌اند." },
      { en: "I have two sisters.", fa: "من دو خواهر دارم." },
    ],
    mistake: "❌ two childs → ✅ two children",
    level: "A1",
    pattern: /جمع اسم|جمع بستن|جمع کلمات|plural|s جمع|جمع مکسر/i,
  },
  {
    id: "pronouns",
    titleFa: "ضمیرها (I / my / me / mine)",
    titleEn: "Personal & Possessive Pronouns",
    formula: "I → my → me → mine | he → his → him → his",
    explain: "ضمیر فاعلی (I, you, he…) قبل از فعل می‌آید؛ ضمیر مفعولی (me, him, her…) بعد از فعل یا حرف اضافه. مالکیت با my/your/his… و مالکیت مطلق با mine/yours/his… ساخته می‌شود.",
    examples: [
      { en: "This is my book. It is mine.", fa: "این کتاب من است. مال من است." },
      { en: "She called me yesterday.", fa: "او دیروز به من زنگ زد." },
      { en: "Give him the pen.", fa: "خودکار را به او بده." },
    ],
    mistake: "❌ Me am a student → ✅ I am a student",
    level: "A1",
    pattern: /ضمیر|ضمایر|my mine|possessive|فرق i و me|فرق my و mine/i,
  },
  {
    id: "much-many",
    titleFa: "much / many / a lot of",
    titleEn: "Quantifiers",
    formula: "many + countable | much + uncountable | a lot of + both",
    explain: "many برای اسم‌های قابل شمارش (books) و much برای غیرقابل شمارش (water, time) است. در جمله‌های مثبت معمولاً a lot of طبیعی‌تر است: a lot of books / a lot of water. در سوال و منفی much/many رایج‌اند.",
    examples: [
      { en: "How many books do you have?", fa: "چند کتاب داری؟" },
      { en: "How much water do you drink?", fa: "چقدر آب می‌نوشی؟" },
      { en: "I have a lot of friends.", fa: "دوستان زیادی دارم." },
    ],
    mistake: "❌ How much books… → ✅ How many books…",
    level: "A2",
    pattern: /much|many|a lot of|قابل شمارش|غیرقابل شمارش|چقدر.*اسم/i,
  },
  {
    id: "present-perfect-continuous",
    titleFa: "حال کامل استمراری",
    titleEn: "Present Perfect Continuous",
    formula: "have/has + been + verb-ing",
    explain: "کاری که از گذشته شروع شده و تا همین حالا ادامه دارد یا تازه تمام شده و اثرش مانده. با for و since زیاد می‌آید: I have been working here for two years.",
    examples: [
      { en: "I have been studying English for three years.", fa: "سه سال است انگلیسی می‌خوانم." },
      { en: "She has been waiting since 9 a.m.", fa: "او از ساعت ۹ منتظر است." },
      { en: "It has been raining all day.", fa: "تمام روز باران می‌بارد." },
    ],
    mistake: "❌ I am living here since 2 years → ✅ I have been living here for 2 years",
    level: "B1",
    pattern: /حال کامل استمراری|present perfect continuous|have been.*ing|has been.*ing/i,
  },
  {
    id: "past-perfect",
    titleFa: "گذشته کامل",
    titleEn: "Past Perfect",
    formula: "had + past participle (V3)",
    explain: "برای کاری که قبل از یک کار دیگر در گذشته تمام شده بود. مثل «گذشتهٔ قبل از گذشته»: وقتی به مهمانی رسیدیم، او رفته بود.",
    examples: [
      { en: "When I arrived, the bus had left.", fa: "وقتی رسیدم، اتوبوس رفته بود." },
      { en: "She had finished her homework before dinner.", fa: "او قبل از شام مشقش را تمام کرده بود." },
      { en: "I had never seen snow before that trip.", fa: "قبل از آن سفر هرگز برف ندیده بودم." },
    ],
    mistake: "❌ When I arrived, the bus left → ✅ the bus had left (اول رفته بود، بعد من رسیدم)",
    level: "B1",
    pattern: /گذشته کامل|past perfect|had \+|had been/i,
  },
  {
    id: "future-perfect",
    titleFa: "آینده کامل",
    titleEn: "Future Perfect",
    formula: "will have + past participle (V3)",
    explain: "کاری که تا یک زمان مشخص در آینده تمام شده است. با by استفاده می‌شود: by tomorrow, by 2030.",
    examples: [
      { en: "By 5 p.m., I will have finished my work.", fa: "تا ساعت ۵ کارم را تمام کرده‌ام." },
      { en: "She will have left before you arrive.", fa: "او قبل از رسیدن تو رفته است." },
      { en: "By next year, we will have moved to a new house.", fa: "تا سال بعد به خانهٔ جدید اسباب‌کشی کرده‌ایم." },
    ],
    mistake: "❌ By tomorrow I finish → ✅ By tomorrow I will have finished",
    level: "B2",
    pattern: /آینده کامل|future perfect|will have/i,
  },
  {
    id: "reported-speech",
    titleFa: "نقل قول (گزارش حرف دیگران)",
    titleEn: "Reported Speech",
    formula: "He said (that) + جمله با یک زمان عقب‌تر",
    explain: "وقتی حرف کسی را نقل می‌کنی، زمان فعل یک پله به عقب می‌رود: am/is → was، will → would، can → could، present simple → past simple. ضمیرها هم عوض می‌شوند: I → he/she.",
    examples: [
      { en: "He said that he was tired.", fa: "او گفت که خسته است." },
      { en: "She said she would call me.", fa: "او گفت به من زنگ می‌زند." },
      { en: "They told me they had finished.", fa: "آن‌ها به من گفتند تمام کرده‌اند." },
    ],
    mistake: "❌ He said he is tired → ✅ He said he was tired",
    level: "B1",
    pattern: /نقل قول|reported speech|گزارش حرف|he said|she said|تقریر/i,
  },
  {
    id: "relative-clauses",
    titleFa: "جمله‌های موصولی (who / which / that)",
    titleEn: "Relative Clauses",
    formula: "اسم + who/which/that + جملهٔ توضیحی",
    explain: "who برای انسان، which برای اشیا و that برای هر دو. این جمله‌ها اسم را توصیف می‌کنند: The man who lives next door is a doctor.",
    examples: [
      { en: "The girl who is wearing a red hat is my sister.", fa: "دختری که کلاه قرمز پوشیده خواهرم است." },
      { en: "This is the book which I told you about.", fa: "این همان کتابی است که درباره‌اش به تو گفتم." },
      { en: "I have a friend who speaks five languages.", fa: "دوستی دارم که پنج زبان حرف می‌زند." },
    ],
    mistake: "❌ The man which lives here → ✅ The man who lives here",
    level: "B1",
    pattern: /موصولی|relative clause|who which|جمله.*توضیحی|که.*جمله/i,
  },
  {
    id: "gerund-infinitive",
    titleFa: "مصدر و ing (to go / going)",
    titleEn: "Gerund & Infinitive",
    formula: "like/enjoy/finish + ing | want/decide/hope + to + verb",
    explain: "بعضی فعل‌ها بعدشان ing می‌گیرند (enjoy, finish, mind, keep) و بعضی to + فعل (want, decide, hope, plan, need). چند فعل هر دو را می‌پذیرند با معنی متفاوت (stop to smoke / stop smoking).",
    examples: [
      { en: "I enjoy playing football.", fa: "از فوتبال بازی کردن لذت می‌برم." },
      { en: "She wants to learn English.", fa: "او می‌خواهد انگلیسی یاد بگیرد." },
      { en: "He finished writing the letter.", fa: "او نامه نوشتن را تمام کرد." },
    ],
    mistake: "❌ I enjoy to play → ✅ I enjoy playing",
    level: "A2",
    pattern: /gerund|مصدر|فعل.*ing|to \+ فعل|like.*ing|enjoy.*ing/i,
  },
  {
    id: "modals",
    titleFa: "افعال modal (can / may / must / should / would)",
    titleEn: "Modal Verbs",
    formula: "subject + modal + base verb (بدون to و s)",
    explain: "بعد از افعال modal فعل ساده می‌آید و s سوم شخص نمی‌گیرد. can توانایی، must اجبار قوی، should توصیه، may/might احتمال و would ادب یا شرطی است.",
    examples: [
      { en: "You must wear a seatbelt.", fa: "باید کمربند ببندی." },
      { en: "It might rain tomorrow.", fa: "شاید فردا باران بیاید." },
      { en: "Would you like some tea?", fa: "چای میل دارید؟" },
    ],
    mistake: "❌ She can sings → ✅ She can sing",
    level: "A2",
    pattern: /modal|افعال کمکی|may|might|would|could|must.*should|فرق can.*could/i,
  },
  {
    id: "used-to",
    titleFa: "used to (عادت گذشته)",
    titleEn: "Used To",
    formula: "used to + base verb",
    explain: "برای عادت‌ها یا وضعیت‌هایی که در گذشته داشتیم و الان نداریم: I used to play football. سوال و منفی‌اش با did است: Did you use to…? / I didn't use to…",
    examples: [
      { en: "I used to live in Shiraz.", fa: "قبلاً در شیراز زندگی می‌کردم." },
      { en: "She used to have long hair.", fa: "او قبلاً موهای بلند داشت." },
      { en: "Did you use to play the piano?", fa: "قبلاً پیانو می‌نواختی؟" },
    ],
    mistake: "❌ I used to playing → ✅ I used to play",
    level: "B1",
    pattern: /used to|عادات گذشته|قبلاً.*می‌کردم/i,
  },
  {
    id: "question-tags",
    titleFa: "سوال کوتاه (question tags)",
    titleEn: "Question Tags",
    formula: "جملهٔ مثبت + منفی؟ | جملهٔ منفی + مثبت؟",
    explain: "برای گرفتن تأیید، آخر جمله یک سوال کوتاه می‌آید. اگر جمله مثبت است، tag منفی می‌شود و برعکس: You are a student, aren't you? / She doesn't like coffee, does she?",
    examples: [
      { en: "You are a teacher, aren't you?", fa: "تو معلمی، مگه نه؟" },
      { en: "He can swim, can't he?", fa: "او می‌تواند شنا کند، نه؟" },
      { en: "They didn't come, did they?", fa: "آن‌ها نیامدند، مگه آمدند؟" },
    ],
    mistake: "❌ You are a student, are you? → ✅ aren't you?",
    level: "B1",
    pattern: /question tag|tag question|سوال کوتاه|مگه نه|آخر جمله.*نه/i,
  },
  {
    id: "wish",
    titleFa: "wish (آرزو و پشیمانی)",
    titleEn: "Wish",
    formula: "wish + past simple | wish + past perfect",
    explain: "برای آرزوی وضعیت متفاوت در حال از گذشتهٔ ساده استفاده می‌شود (I wish I had a car) و برای پشیمانی از گذشته از گذشتهٔ کامل (I wish I had studied).",
    examples: [
      { en: "I wish I knew the answer.", fa: "ای کاش جواب را می‌دانستم." },
      { en: "I wish I had studied harder.", fa: "ای کاش بیشتر درس خوانده بودم." },
      { en: "She wishes she could travel more.", fa: "او آرزو دارد بیشتر سفر کند." },
    ],
    mistake: "❌ I wish I know → ✅ I wish I knew",
    level: "B2",
    pattern: /wish|آرزو|ای کاش|پشیمان/i,
  },
  {
    id: "prepositions-time",
    titleFa: "حروف اضافهٔ زمان (in / on / at)",
    titleEn: "Prepositions of Time",
    formula: "in + ماه/سال/فصل | on + روز/تاریخ | at + ساعت",
    explain: "in برای بازه‌های بزرگ (in May, in 2025, in summer)، on برای روزها (on Monday, on my birthday) و at برای ساعت و نقطهٔ دقیق (at 7, at noon, at night).",
    examples: [
      { en: "My birthday is in May.", fa: "تولدم در ماه مه است." },
      { en: "We have English on Monday.", fa: "دوشنبه انگلیسی داریم." },
      { en: "I get up at 7 o'clock.", fa: "ساعت ۷ بیدار می‌شوم." },
    ],
    mistake: "❌ in Monday → ✅ on Monday",
    level: "A1",
    pattern: /حرف اضافه.*(زمان|in on at)|in on at|in.*on.*at/i,
  },
  {
    id: "will-going-to",
    titleFa: "will یا going to؟",
    titleEn: "Will vs Going To",
    formula: "will = تصمیم لحظه‌ای/پیش‌بینی | going to = قصد قبلی/شاهد قطعی",
    explain: "وقتی همین حالا تصمیم می‌گیری از will استفاده کن (I'll help you)؛ وقتی از قبل تصمیم گرفته‌ای یا نشانه‌ای در صحنه می‌بینی از going to (I'm going to visit my aunt / Look at those clouds, it's going to rain).",
    examples: [
      { en: "The phone is ringing. I'll answer it.", fa: "تلفن زنگ می‌زند. جواب می‌دهم." },
      { en: "We are going to travel next week.", fa: "هفتهٔ بعد قصد سفر داریم." },
      { en: "She will probably be late.", fa: "احتمالاً او دیر می‌آید." },
    ],
    mistake: "❌ I will visit my aunt tomorrow (وقتی از قبل برنامه‌ریزی کرده‌ای) → ✅ I'm going to visit…",
    level: "A2",
    pattern: /will.*going to|going to.*will|فرق will|will یا going/i,
  },
];

/** همهٔ برگه‌های گرامری: ۱۶ برگهٔ اصلی + ۳۴ برگهٔ تکمیلی + ۱۶ برگهٔ پیشرفتهٔ C1/C2. */
export const GRAMMAR_CARDS: GrammarCard[] = [...GRAMMAR_CARDS_BASE, ...GRAMMAR_CARDS_MORE, ...GRAMMAR_CARDS_ADVANCED, ...GRAMMAR_CARDS_BRIDGE, ...GRAMMAR_CARDS_ROUND12];

/** پیدا کردن برگهٔ گرامری مناسب برای سوال کاربر (فقط وقتی دربارهٔ معنی/ترجمهٔ یک کلمه نیست). */
export function findGrammarCard(raw: string): GrammarCard | null {
  const q = raw.trim();
  if (!q) return null;
  if (/یعنی|معنی|ترجمه|املا|هجی/.test(q)) return null;
  return GRAMMAR_CARDS.find((c) => c.pattern.test(q)) ?? null;
}
