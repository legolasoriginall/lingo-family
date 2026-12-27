export type WordPair = { a: string; aFa: string; b: string; bFa: string };

export type MinimalPair = {
  id: string;
  a: string;
  b: string;
  title: string;
  fa: string;
  mouth: string;
  l1Tip: string;
  pairs: WordPair[];
  sentence: string;
  sentenceFa: string;
};

const P = (
  id: string, a: string, b: string, title: string, fa: string,
  mouth: string, l1Tip: string, pairs: WordPair[], sentence: string, sentenceFa: string,
): MinimalPair => ({ id, a, b, title, fa, mouth, l1Tip, pairs, sentence, sentenceFa });

/** حداقل جفت‌هایی که فارسی‌زبانان بیشتر از همه اشتباه می‌گیرند. */
export const MINIMAL_PAIRS: MinimalPair[] = [
  P("p-b", "/p/", "/b/", "پ بی‌صدا در برابر ب زنگ‌دار", "پ و ب",
    "برای /p/ لب‌ها را محکم ببند و با هوای قوی باز کن (کاغذ جلوی دهان تکان می‌خورد)؛ /b/ همان است ولی طناب صوتی می‌لرزد.",
    "در فارسی «ب» زنگ‌دار است و «پ» بی‌صدا؛ مشکل بیشتر در آخر واژه است که فارسی‌زبان «ب» را «پ» می‌کند (cab → cap).",
    [
      { a: "pin", aFa: "سنجاق", b: "bin", bFa: "سطل زباله" },
      { a: "cap", aFa: "کلاه", b: "cab", bFa: "تاکسی" },
      { a: "pig", aFa: "خوک", b: "big", bFa: "بزرگ" },
    ],
    "The big pig is under the cap.", "خوک بزرگ زیر کلاه است."),
  P("v-w", "/v/", "/w/", "و دندان‌لبی در برابر و گرد", "v و w",
    "برای /v/ دندان‌های بالا روی لب پایین قرار می‌گیرند؛ /w/ لب‌ها گرد می‌شوند و دندان‌ها لمس نمی‌شوند.",
    "فارسی فقط یک «و» دارد؛ بنابراین very جای werry و west جای vest شنیده می‌شود. هر بار دندان را روی لب بگذار.",
    [
      { a: "vest", aFa: "جلیقه", b: "west", bFa: "غرب" },
      { a: "vine", aFa: "تاک", b: "wine", bFa: "شراب" },
      { a: "veal", aFa: "گوشت گوساله", b: "wheel", bFa: "چرخ" },
    ],
    "The west wind moved the wheel.", "باد غرب چرخ را حرکت داد."),
  P("th-s", "/θ/", "/s/", "ث زبان‌بین‌دندان در برابر س", "th بی‌صدا و s",
    "نوک زبان را کمی بیرون از دندان‌های بالا بگذار و هوا بده؛ برای /s/ زبان پشت دندان‌ها می‌ماند.",
    "فارسی «ث» را مثل «س» تلفظ می‌کند؛ بنابراین three مثل free و mouth مثل mouse می‌شود.",
    [
      { a: "thing", aFa: "چیز", b: "sing", bFa: "آواز خواندن" },
      { a: "mouth", aFa: "دهان", b: "mouse", bFa: "موش" },
      { a: "path", aFa: "مسیر", b: "pass", bFa: "عبور کردن" },
    ],
    "I sing a thing about the mouse's mouth.", "دربارهٔ دهان موش چیزی می‌خوانم."),
  P("dh-d", "/ð/", "/d/", "ذ زبان‌بین‌دندان در برابر د", "ذ و د",
    "همان جای /θ/ ولی با لرزش طناب صوتی؛ انگشت را روی گلو بگذار تا لرزش را حس کنی.",
    "در فارسی «ذ» نرم است ولی در انگلیسی زبان حتماً بین دندان‌ها می‌آید: this نباید «dis» شود.",
    [
      { a: "they", aFa: "آن‌ها", b: "day", bFa: "روز" },
      { a: "then", aFa: "آنگاه", b: "den", bFa: "لانهٔ حیوان" },
      { a: "breathe", aFa: "نفس کشیدن", b: "breed", bFa: "پرورش دادن" },
    ],
    "They rest during the day.", "آن‌ها در طول روز استراحت می‌کنند."),
  P("dh-z", "/ð/", "/z/", "ذ در برابر ز", "ذ و ز",
    "هر دو زنگ‌داراند؛ فقط جای زبان فرق می‌کند: /ð/ نوک زبان بین دندان، /z/ پشت دندان.",
    "واژه‌های breathe و clothes را با «ز» فارسی نگویی؛ آخر واژه زبان را کمی بیرون ببر.",
    [
      { a: "breathe", aFa: "نفس کشیدن", b: "breeze", bFa: "نسیم" },
      { a: "seethe", aFa: "جوش خوردن از خشم", b: "seize", bFa: "گرفتن" },
      { a: "teethe", aFa: "دندان درآوردن", b: "tease", bFa: " اذیت کردن" },
    ],
    "Breathe in the cool breeze.", "در نسیم خنک نفس بکش."),
  P("ae-e", "/æ/", "/e/", "آ باز در برابر اِ", "æ و e",
    "برای /æ/ دهان را کاملاً باز و گوشه‌های لب را بکش؛ /e/ دهان نیمه‌باز است.",
    "فارسی «آ» یک صداست؛ به همین دلیل bad مثل bed و man_like men شنیده می‌شود.",
    [
      { a: "bad", aFa: "بد", b: "bed", bFa: "تخت" },
      { a: "man", aFa: "مرد", b: "men", bFa: "مردان" },
      { a: "pan", aFa: "تابه", b: "pen", bFa: "خودکار" },
    ],
    "The bad man sat on the bed.", "مرد بد روی تخت نشست."),
  P("i-ii", "/ɪ/", "/iː/", "ای کوتاه در برابر ای بلند", "ɪ و iː",
    "برای /ɪ/ عضلات دهان شل و صدا کوتاه است؛ /iː/ لب‌ها کشیده و صدا بلندتر.",
    "فارسی طول مصوت معنی را عوض نمی‌کند، ولی انگلیسی ship و sheep کاملاً متفاوت‌اند.",
    [
      { a: "ship", aFa: "کشتی", b: "sheep", bFa: "گوسفند" },
      { a: "sit", aFa: "نشستن", b: "seat", bFa: "صندلی" },
      { a: "live", aFa: "زندگی کردن", b: "leave", bFa: "ترک کردن" },
    ],
    "The sheep sat on the seat near the ship.", "گوسفند روی صندلی کنار کشتی نشست."),
  P("r-l", "/r/", "/l/", "ر در برابر ل", "r و l",
    "برای /r/ نوک زبان بالا می‌رود ولی به سقف دهان نمی‌خورد و لب‌ها گرد می‌شوند؛ /l/ نوک زبان به پشت دندان بالا می‌چسبد.",
    "در فارسی «ر» زبان را می‌زند؛ این ضربه در انگلیسی رایج‌ترین دلیل اشتباه right / light است.",
    [
      { a: "right", aFa: "درست / راست", b: "light", bFa: "نور / سبک" },
      { a: "grass", aFa: "علف", b: "glass", bFa: "لیوان/shیشه" },
      { a: "correct", aFa: "درست", b: "collect", bFa: "جمع‌آوری کردن" },
    ],
    "The light grass is on the right.", "علف روشن در سمت راست است."),
  P("sh-s", "/ʃ/", "/s/", "ش در برابر س", "ش و س",
    "برای /ʃ/ لب‌ها کمی جلو و گرد می‌شوند و زبان پهن است؛ /s/ لب‌ها گوشه‌دار و صدا نازک است.",
    "برخی لهجه‌های فارسی «ش» را نرم‌تر می‌گویند؛ در انگلیسی ship با sip فرق معنی می‌دهد.",
    [
      { a: "she", aFa: "او (زن)", b: "see", bFa: "دیدن" },
      { a: "ship", aFa: "کشتی", b: "sip", bFa: "جرعه زدن" },
      { a: "shell", aFa: "پوسته", b: "sell", bFa: "فروختن" },
    ],
    "She can see the ship and sip tea.", "او کشتی را می‌بیند و چای می‌نوشد."),
  P("ch-sh", "/tʃ/", "/ʃ/", "چ در برابر ش", "چ و ش",
    "/tʃ/ با یک انفجار کوتاه «ت» آغاز می‌شود؛ /ʃ/ بدون انفجار، فقط هوای پیوسته است.",
    "پیش از «sh» فارسی‌زبانان often «چ» را «ش» می‌گویند: cheap با sheep اشتباه می‌شود.",
    [
      { a: "cheap", aFa: "ارزان", b: "sheep", bFa: "گوسفند" },
      { a: "chair", aFa: "صندلی", b: "share", bFa: "سهمیم شدن" },
      { a: "watch", aFa: "تماشا کردن", b: "wash", bFa: "شستن" },
    ],
    "Wash the cheap chair before you watch.", "پیش از تماشا، صندلی ارزان را بشوی."),
  P("j-ch", "/dʒ/", "/tʃ/", "ج زنگ‌دار در برابر چ بی‌صدا", "ج و چ",
    "هر دو با همان جای /tʃ/ ساخته می‌شوند؛ فقط در /dʒ/ طناب صوتی می‌لرزد.",
    "در آخر واژه، فارسی‌زبان «ج» را بی‌صدا می‌کند (badge → batch)؛ دست را روی گلو بگذار.",
    [
      { a: "jeep", aFa: "جیپ", b: "cheap", bFa: "ارزان" },
      { a: "job", aFa: "کار", b: "chop", bFa: "خرد کردن" },
      { a: "badge", aFa: "نشان", b: "batch", bFa: "دسته" },
    ],
    "The cheap jeep had a badge.", "جیپ ارزان یک نشان داشت."),
  P("h-zero", "/h/", "/∅/", "ه آغازین در برابر حذف آن", "h و صدای خالی",
    "یک دم ملایم از گلو بده، انگار شیشه را بخار می‌کنی؛ سپس واکه را شروع کن.",
    "فارسی «ه» آخر یا میان کلمه است؛ در انگلیسی حذف h آغازین معنی را عوض می‌کند: hat / at.",
    [
      { a: "hat", aFa: "کلاه", b: "at", bFa: "در / نزد" },
      { a: "heat", aFa: "گرما", b: "eat", bFa: "خوردن" },
      { a: "hill", aFa: "تپه", b: "ill", bFa: "بیمار" },
    ],
    "Heat the hat on the hill.", "کلاه را روی تپه گرم کن."),
  P("g-k", "/g/", "/k/", "گ زنگ‌دار در برابر ک بی‌صدا", "گ و ک",
    "جای زبان یکسان است (پشت زبان به کام نرم)؛ فقط لرزش طناب صوتی فرق دارد.",
    "در آخر واژه فارسی‌زبان «گ» را «ک» می‌کند (bag → back)؛ واژه را بلند بکش تا لرزش حس شود.",
    [
      { a: "goat", aFa: "بز", b: "coat", bFa: "کت" },
      { a: "bag", aFa: "کیف", b: "back", bFa: "پشت" },
      { a: "gum", aFa: "آدامس", b: "come", bFa: "آمدن" },
    ],
    "The goat's coat is in the bag.", "کت بز در کیف است."),
  P("t-d", "/t/", "/d/", "ت بی‌صدا در برابر د زنگ‌دار", "ت و د",
    "نوک زبان به پشت دندان بالا می‌خورد؛ /d/ با لرزش گلو، /t/ با هوای کوتاه.",
    "پیش از واکه، فارسی «د» را نرم می‌گوید ولی انگلیسی «ت» را واضح می‌دهد: seat / seed.",
    [
      { a: "town", aFa: "شهرک", b: "down", bFa: "پایین" },
      { a: "seat", aFa: "صندلی", b: "seed", bFa: "دانه" },
      { a: "ten", aFa: "ده", b: "den", bFa: "لانه" },
    ],
    "Go down to the town and take a seat.", "به شهرک پایین برو و بنشین."),
  P("f-p", "/f/", "/p/", "ف در برابر پ", "ف و پ",
    "/f/ دندان بالا روی لب پایین و هوای پیوسته؛ /p/ لب‌ها بسته و یک ترکیدن کوتاه.",
    "در برخی کلمات، فارسی‌زبان «ف» را «پ» می‌نویسد یا می‌گوید (phan → pan).",
    [
      { a: "fan", aFa: "بادبزن", b: "pan", bFa: "ماهی‌تابه" },
      { a: "fat", aFa: "چرب", b: "pat", bFa: "زدنِ ملایم" },
      { a: "cuff", aFa: "سرآستین", b: "cup", bFa: "فنجان" },
    ],
    "The fan is next to the pan.", "بادبزن کنار ماهی‌تابه است."),
  P("m-n", "/m/", "/n/", "م در برابر ن", "م و ن",
    "/m/ لب‌ها بسته و صدا از بینی؛ /n/ نوک زبان به کام بالا و لب‌ها باز.",
    "پیش از b و p، «n» تبدیل به «m» می‌شود ولی نوشته می‌شود ن: impossible، income.",
    [
      { a: "mine", aFa: "مال من", b: "nine", bFa: "نه" },
      { a: "map", aFa: "نقشه", b: "nap", bFa: "چرت کوتاه" },
      { a: "sum", aFa: "جمع", b: "sun", bFa: "خورشید" },
    ],
    "Nine maps are mine.", "نه نقشه مال من است."),
  P("n-ng", "/n/", "/ŋ/", "ن در برابر نِ پشت‌زبان", "n و ng",
    "برای /ŋ/ پشت زبان به کام نرم می‌چسبد و دهان باز می‌ماند؛ /n/ نوک زبان بالاست.",
    "فارسی «نگ» را معمولاً دو صدا (n+g) می‌گوید؛ در sing تنها یک صدای /ŋ/ داریم.",
    [
      { a: "sin", aFa: "گناه", b: "sing", bFa: "آواز خواندن" },
      { a: "win", aFa: "بردن", b: "wing", bFa: "بال" },
      { a: "ban", aFa: "ممنوع کردن", b: "bang", bFa: "کوبیدن" },
    ],
    "I won the wing while I sing.", "همان‌طور که آواز می‌خوانم، بال را برنده شدم."),
  P("uu-u", "/uː/", "/ʊ/", "او بلند در برابر او کوتاه", "uː و ʊ",
    "هر دو لب‌ها گرد است؛ /uː/ کشیده و تنگ، /ʊ/ کوتاه و شل.",
    "فارسی طول مصوت را جدی نمی‌گیرد؛ food با foot و full با fool فرق دارد.",
    [
      { a: "food", aFa: "غذا", b: "foot", bFa: "پا" },
      { a: "fool", aFa: "احمق", b: "full", bFa: "پر" },
      { a: "pool", aFa: "استخر", b: "pull", bFa: "کشیدن" },
    ],
    "Pull the full pool of food near my foot.", "استخر پر غذا را نزدیک پایم بکش."),
  P("aw-o", "/ɔː/", "/oʊ/", "اُ بلند در برابر اُو", "ɔː و oʊ",
    "/ɔː/ دهان باز و گرد، صدای یکنواخت؛ /oʊ/ از «اُ» به «و» حرکت می‌کند.",
    "در فارسی «او» یک مصوت است؛ بنابراین bought و boat، caught و coat یکسان شنیده می‌شوند.",
    [
      { a: "bought", aFa: "خرید", b: "boat", bFa: "قایق" },
      { a: "caught", aFa: "گرفت", b: "coat", bFa: "کت" },
      { a: "saw", aFa: "دید", b: "so", bFa: "پس / بنابراین" },
    ],
    "I bought a boat and caught a coat.", "یک قایق خریدم و یک کت گرفتم."),
  P("ei-e", "/eɪ/", "/e/", "ای دوناخوان در برابر اِ", "eɪ و e",
    "/eɪ/ از «اِ» به «ای» glide می‌کند و دهان بازتر می‌شود؛ /e/ ثابت و کوتاه است.",
    "فارسی «ی» را بدون حرکت می‌گوید؛ late با let و pain با pen اشتباه می‌شود.",
    [
      { a: "late", aFa: "دیر", b: "let", bFa: "اجازه دادن" },
      { a: "pain", aFa: "درد", b: "pen", bFa: "خودکار" },
      { a: "taste", aFa: "چشیدن", b: "test", bFa: "آزمون" },
    ],
    "Don't let me taste the late test.", "نگذار طعم آزمون دیر را بچشم."),
  P("ai-ei", "/aɪ/", "/eɪ/", "آی در برابرای", "aɪ و eɪ",
    "/aɪ/ از «آ» شروع می‌شود و دهان کاملاً باز است؛ /eɪ/ از «اِ» شروع می‌شود.",
    "برای فارسی‌زبان هر دو نزدیک «ای»اند؛ time/tame و mine/main را جدا تمرین کن.",
    [
      { a: "time", aFa: "زمان", b: "tame", bFa: "رام" },
      { a: "mine", aFa: "مال من", b: "main", bFa: "اصلی" },
      { a: "bike", aFa: "دوچرخه", b: "bake", bFa: "پختن" },
    ],
    "My main bike is mine at this time.", "دوچرخهٔ اصلی من در این زمان مال من است."),
  P("s-z", "/s/", "/z/", "س بی‌صدا در برابر ز زنگ‌دار", "s و z",
    "جای زبان یکسان است؛ انگشت روی گلو بگذار و لرزش /z/ را حس کن.",
    "در آخر واژه فارسی‌زبان «ز» را «س» می‌کند: prize مثل price، advise مثل advice.",
    [
      { a: "price", aFa: "قیمت", b: "prize", bFa: "جایزه" },
      { a: "advice", aFa: "مشورت (اسم)", b: "advise", bFa: "مشورت دادن (فعل)" },
      { a: "loose", aFa: "شل", b: "lose", bFa: "باختن" },
    ],
    "The prize has a high price.", "جایزه قیمت بالایی دارد."),
  P("th-f", "/θ/", "/f/", "ث در برابر ف", "θ و f",
    "برای /θ/ زبان میان دندان است؛ /f/ دندان بالا روی لب پایین و زبان درون دهان.",
    "وقتی زبان بیرون نیاید، three شبیه free و thought شبیه fought می‌شود.",
    [
      { a: "three", aFa: "سه", b: "free", bFa: "آزاد / رایگان" },
      { a: "thought", aFa: "فکر", b: "fought", bFa: "جنگید" },
      { a: "thank", aFa: "تشکر", b: "frank", bFa: "صریح" },
    ],
    "Three free thoughts for a frank friend.", "سه اندیشهٔ آزاد برای دوستی صریح."),
];

export const PAIR_CATS: string[] = ["هم‌خوان‌ها", "مصوت‌ها"];

export function pairCat(p: MinimalPair): string {
  return /\/[aeiouæɪʊɔəʌɑɜ]/i.test(p.a) ? "مصوت‌ها" : "هم‌خوان‌ها";
}

export function searchPairs(q: string, cat = "همه"): MinimalPair[] {
  const low = q.trim().toLowerCase();
  return MINIMAL_PAIRS.filter((p) => {
    if (cat !== "همه" && pairCat(p) !== cat) return false;
    if (!low) return true;
    return [p.a, p.b, p.title, p.fa, p.l1Tip, ...p.pairs.flatMap((w) => [w.a, w.b, w.aFa, w.bFa])]
      .some((x) => x.toLowerCase().includes(low));
  });
}

/** یافتن جفت صدای مربوط به پرسش کاربر (مثلاً «فرق v و w»). */
export function findMinimalPair(q: string): MinimalPair | undefined {
  const low = q.toLowerCase();
  const ipaHit = (s: string) => {
    const key = s.replace(/\//g, "").toLowerCase();
    if (!key || key === "∅" || key.length > 5) return false;
    return new RegExp(`(^|[^a-z])${key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z]|$)`, "i").test(low);
  };
  const direct = MINIMAL_PAIRS.find((p) => low.includes(p.id) || (ipaHit(p.a) && ipaHit(p.b)));
  if (direct) return direct;
  const byWord = MINIMAL_PAIRS.find((p) =>
    p.pairs.some((w) => new RegExp(`(^|[^a-z])${w.a}([^a-z]|$)`, "i").test(low)),
  );
  if (byWord) return byWord;
  if (/تلفظ|صدای|چطوری|چگونه/i.test(q)) {
    const alias: Record<string, string> = { th: "th", dh: "dh", sh: "sh", ch: "ch", ng: "n-ng", ae: "ae", ii: "i-ii", uu: "uu", aw: "aw", ei: "ei", ai: "ai" };
    for (const [tok, id] of Object.entries(alias)) {
      if (new RegExp(`(^|[^a-z])${tok}([^a-z]|$)`, "i").test(low)) {
        const hit = MINIMAL_PAIRS.find((p) => p.id === id || p.id.startsWith(id + "-"));
        if (hit) return hit;
      }
    }
    return MINIMAL_PAIRS.find((p) => [p.a, p.b].some((ipa) => ipaHit(ipa)));
  }
  return undefined;
}
