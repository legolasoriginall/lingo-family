/**
 * تصحیح‌گر عمیق نوشتهٔ انگلیسی (قاعده‌محور، بدون سرور).
 *
 * ورودی: هر متن انگلیسی (جمله، پاراگراف، انشا)
 * خروجی: فهرست اشکال‌ها با «غلط → درست + توضیح فارسی»، متن اصلاح‌شده، امتیاز و آمار سبک.
 *
 * اصل کار: هر قاعده اول متن را اصلاح می‌کند و اگر واقعاً چیزی عوض شد، یک مورد ثبت می‌شود.
 * قواعد محافظه‌کارانه‌اند: جایی که احتمال درست بودن ساختار وجود دارد (مثل «If I were you»،
 * «It is like…» یا «I didn't say no») دست نمی‌زنند.
 */

export type LintCat = "گرامر" | "واژه و حرف اضافه" | "امل" | "نقطه‌گذاری" | "سبک";

export type LintIssue = {
  cat: LintCat;
  wrong: string;
  right?: string;
  note: string;
};

export type LintStats = {
  words: number;
  sentences: number;
  avg: number;
  unique: number;
  connectors: string[];
  longSentences: number;
  persian: number;
};

export type LintResult = {
  issues: LintIssue[];
  corrected: string;
  score: number;
  stats: LintStats;
};

/* ------------------------------------------------------------------ */
/* کمک‌تابع‌ها                                                          */
/* ------------------------------------------------------------------ */

function keepCase(src: string, dst: string): string {
  if (!src || !dst) return dst;
  if (src.length > 1 && src === src.toUpperCase() && src !== src.toLowerCase()) return dst.toUpperCase();
  if (src[0] === src[0].toUpperCase()) return dst[0].toUpperCase() + dst.slice(1);
  return dst;
}

const prevWord = (pre: string): string => {
  const m = pre.match(/([A-Za-z']+)\s*$/);
  return m ? m[1].toLowerCase() : "";
};

/** کلمه‌هایی که اگر قبل از فاعل بیایند، فعلِ بعدی ساده می‌ماند (do/does/did، وجهی‌ها، سببی‌ها، التزامی). */
const SKIP_BEFORE = new Set([
  "do", "does", "did", "will", "would", "can", "could", "should", "must", "may", "might", "shall",
  "to", "let", "lets", "don't", "doesn't", "didn't", "won't", "can't", "couldn't", "shouldn't",
  "wouldn't", "mustn't", "cannot", "if", "when", "unless", "until", "before", "after", "whether",
  "make", "makes", "made", "saw", "see", "sees", "watch", "watches", "watched", "hear", "hears",
  "heard", "feel", "feels", "felt", "help", "helps", "helped", "have", "has", "had", "get", "gets",
  "got", "suggest", "suggests", "suggested", "recommend", "recommends", "insist", "insists",
  "demand", "demands", "request", "requests", "wish", "wishes", "as", "than",
]);

const atSentenceStart = (pre: string): boolean => /(?:^|[.!?]\s*|\n\s*)$/.test(pre);

/** افعالی که بعد از «that» فعل التزامی (بدون s) می‌گیرند: I suggest that he go. */
const MANDATIVE = new Set([
  "suggest", "suggests", "suggested", "recommend", "recommends", "recommended", "insist", "insists",
  "insisted", "demand", "demands", "demanded", "request", "requests", "requested", "propose",
  "proposes", "proposed", "order", "orders", "ordered", "ask", "asks", "asked", "require",
  "requires", "required", "urge", "urges", "urged", "advise", "advises", "advised", "prefer",
  "prefers", "preferred",
]);

function skipVerb(pre: string): boolean {
  const words = pre.trim().split(/\s+/).slice(-2).map((w) => w.toLowerCase().replace(/[^a-z']/g, ""));
  if (!words.length) return false;
  const last = words[words.length - 1];
  if (SKIP_BEFORE.has(last)) return true;
  if (last === "that" && words.length >= 2 && MANDATIVE.has(words[0])) return true;
  return false;
}

/* ------------------------------------------------------------------ */
/* واژه‌نامه‌های کمکی                                                   */
/* ------------------------------------------------------------------ */

const THIRD: Record<string, string> = {
  go: "goes", like: "likes", want: "wants", play: "plays", eat: "eats", live: "lives", study: "studies",
  watch: "watches", do: "does", have: "has", work: "works", speak: "speaks", read: "reads", write: "writes",
  come: "comes", take: "takes", make: "makes", get: "gets", give: "gives", know: "knows", think: "thinks",
  see: "sees", need: "needs", help: "helps", love: "loves", call: "calls", say: "says", tell: "tells",
  run: "runs", swim: "swims", walk: "walks", talk: "talks", look: "looks", use: "uses", open: "opens",
  close: "closes", start: "starts", finish: "finishes", try: "tries", buy: "buys", bring: "brings",
  drink: "drinks", sleep: "sleeps", teach: "teaches", learn: "learns", wear: "wears", sit: "sits",
  stand: "stands", drive: "drives", cook: "cooks", wash: "washes", carry: "carries", cry: "cries",
  fly: "flies", catch: "catches", push: "pushes", relax: "relaxes", feel: "feels",
  sing: "sings", dance: "dances", jump: "jumps", climb: "climbs", draw: "draws", paint: "paints",
  listen: "listens", wait: "waits", clean: "cleans", ride: "rides", build: "builds", sell: "sells",
  spend: "spends", send: "sends", pay: "pays", meet: "meets", leave: "leaves", win: "wins",
  lose: "loses", find: "finds", forget: "forgets", choose: "chooses", grow: "grows", throw: "throws",
  begin: "begins", break: "breaks", steal: "steals", wake: "wakes", visit: "visits", travel: "travels",
  enjoy: "enjoys", prefer: "prefers", remember: "remembers", understand: "understands", mean: "means",
  become: "becomes", happen: "happens", change: "changes", move: "moves", stay: "stays", turn: "turns",
  stop: "stops",
};
const BASE_OF: Record<string, string> = Object.fromEntries(Object.entries(THIRD).map(([b, t]) => [t, b]));

const V2: Record<string, string> = {
  went: "go", ate: "eat", saw: "see", came: "come", took: "take", made: "make", had: "have", got: "get",
  gave: "give", knew: "know", said: "say", told: "tell", thought: "think", bought: "buy", brought: "bring",
  found: "find", left: "leave", met: "meet", ran: "run", sat: "sit", spoke: "speak", wrote: "write",
  drank: "drink", slept: "sleep", did: "do", drove: "drive", woke: "wake",
};
const V3: Record<string, string> = {
  went: "gone", ate: "eaten", saw: "seen", came: "come", took: "taken", gave: "given", knew: "known",
  spoke: "spoken", wrote: "written", drank: "drunk", did: "done", drove: "driven", woke: "woken",
  ran: "run", began: "begun", sang: "sung", swam: "swum", threw: "thrown", flew: "flown", grew: "grown",
  broke: "broken", chose: "chosen", froze: "frozen", stole: "stolen", wore: "worn",
};

const ING: Record<string, string> = {
  be: "being", go: "going", come: "coming", eat: "eating", see: "seeing", take: "taking", make: "making", do: "doing",
  have: "having", get: "getting", give: "giving", know: "knowing", think: "thinking", want: "wanting",
  like: "liking", live: "living", work: "working", study: "studying", play: "playing", watch: "watching",
  read: "reading", write: "writing", speak: "speaking", tell: "telling", say: "saying", buy: "buying",
  bring: "bringing", run: "running", walk: "walking", swim: "swimming", sleep: "sleeping", wake: "waking",
  sit: "sitting", stand: "standing", look: "looking", wait: "waiting", listen: "listening", cook: "cooking",
  clean: "cleaning", wash: "washing", drive: "driving", help: "helping", cry: "crying", try: "trying",
  fly: "flying", carry: "carrying",
};

const PAST: Record<string, string> = {
  go: "went", come: "came", eat: "ate", see: "saw", take: "took", make: "made", do: "did", have: "had",
  get: "got", give: "gave", know: "knew", think: "thought", want: "wanted", live: "lived",
  write: "wrote", speak: "spoke", tell: "told", say: "said", buy: "bought", bring: "brought",
  swim: "swam", sleep: "slept", wake: "woke", sit: "sat", stand: "stood", look: "looked",
  wait: "waited", listen: "listened", wash: "washed", drive: "drove", cry: "cried", try: "tried",
  fly: "flew", carry: "carried",
};

/** فعل‌هایی که «am/is/are + شکل ساده» قطعاً غلط است (شکل ساده‌شان اسم هم نیست). */
/** گذشتهٔ افعال بی‌قاعده‌ای که در قواعد بالا لازم می‌شوند. */
const PAST_EXTRA: Record<string, string> = {
  run: "ran", meet: "met", leave: "left", win: "won", lose: "lost", find: "found", forget: "forgot",
  choose: "chose", grow: "grew", throw: "threw", begin: "began", break: "broke", steal: "stole",
  spend: "spent", send: "sent", pay: "paid", feel: "felt", drink: "drank", sing: "sang",
  teach: "taught", learn: "learned", wear: "wore", sell: "sold", build: "built",
  understand: "understood", become: "became", read: "read", put: "put", cut: "cut", let: "let",
  set: "set", hit: "hit", cost: "cost", hurt: "hurt", shut: "shut", quit: "quit",
};

/** فعل‌هایی که هنگام افزودن -ed/-ing صامت آخرشان دو برابر می‌شود. */
const DOUBLE = new Set([
  "stop", "plan", "shop", "drop", "prefer", "travel", "hug", "beg", "chat", "jog", "skip", "rob",
]);

/** شکل گذشتهٔ ساده (بی‌قاعده یا قاعده‌ای). */
function pastOf(v: string): string {
  const b = v.toLowerCase();
  const irr = PAST[b] ?? PAST_EXTRA[b];
  if (irr) return keepCase(v, irr);
  if (/e$/.test(b)) return v + "d";
  if (/[^aeiou]y$/.test(b)) return v.slice(0, -1) + "ied";
  if (DOUBLE.has(b)) return v + v.slice(-1) + "ed";
  return v + "ed";
}

/** شکل ing (بی‌قاعده یا قاعده‌ای). */
function ingOf(v: string): string {
  const b = v.toLowerCase();
  if (ING[b]) return keepCase(v, ING[b]);
  if (/ie$/.test(b)) return v.slice(0, -2) + "ying";
  if (/e$/.test(b) && !/ee$/.test(b)) return v.slice(0, -1) + "ing";
  if (DOUBLE.has(b)) return v + v.slice(-1) + "ing";
  return v + "ing";
}

/** صفت‌های مقایسه‌ای که «more» نمی‌گیرند. */
const COMPARATIVES = new Set([
  "taller", "bigger", "smaller", "faster", "slower", "older", "younger", "cheaper", "easier",
  "happier", "longer", "shorter", "stronger", "weaker", "hotter", "colder", "nicer", "larger",
  "higher", "lower", "cleaner", "darker", "lighter", "harder", "softer", "louder", "quieter",
  "safer", "quicker", "closer", "busier", "earlier", "later", "better", "worse", "further",
  "farther", "greater", "fewer", "richer", "poorer", "warmer", "cooler", "drier", "wetter",
  "heavier", "thinner", "fatter", "slimmer", "prettier", "uglier", "healthier", "luckier",
  "noisier", "simpler", "friendlier", "kinder", "politer", "smarter", "cleverer", "deeper",
  "wider", "narrower", "brighter", "duller", "sweeter", "sourer", "tastier", "funnier",
  "calmer", "braver", "fairer", "rarer", "truer", "wiser", "elder",
]);

const BE_BASE_VERBS = [
  "go", "come", "eat", "see", "take", "make", "do", "have", "get", "give", "know", "think", "want",
  "live", "write", "speak", "tell", "say", "buy", "bring", "run", "swim", "wake", "sit", "stand",
  "drive", "clean", "wash",
];

const MISSPELL: Record<string, string> = {
  recieve: "receive", definately: "definitely", tommorow: "tomorrow", beutiful: "beautiful",
  freind: "friend", freinds: "friends", writting: "writing", runing: "running", happyness: "happiness",
  alot: "a lot", becuase: "because", beacuse: "because", thier: "their", wich: "which", teh: "the",
  adress: "address", untill: "until", wierd: "weird", begining: "beginning", studing: "studying",
  comming: "coming", geting: "getting", makeing: "making", takeing: "taking", liveing: "living",
  useing: "using", writeing: "writing", danceing: "dancing", haveing: "having", realy: "really",
  finaly: "finally", usualy: "usually", basicaly: "basically", generaly: "generally", probaly: "probably",
  intresting: "interesting", goverment: "government", enviroment: "environment",
  developement: "development", acheive: "achieve", belive: "believe", peopel: "people",
  childs: "children", childrens: "children", womens: "women", mens: "men", sheeps: "sheep",
  homeworks: "homework", moneys: "money", advices: "advice", informations: "information",
  furnitures: "furniture", knowledges: "knowledge", equipments: "equipment", luggages: "luggage",
  softwares: "software", feedbacks: "feedback", trainnings: "training", studens: "students",
  tacher: "teacher", scool: "school", famly: "family", lonly: "lonely", succesful: "successful",
  beautifull: "beautiful", carefull: "careful", usefull: "useful", helpfull: "helpful",
};

const CONTRACTION: Record<string, string> = {
  dont: "don't", cant: "can't", wont: "won't", im: "I'm", ive: "I've", doesnt: "doesn't", isnt: "isn't",
  arent: "aren't", wasnt: "wasn't", werent: "weren't", didnt: "didn't", couldnt: "couldn't",
  shouldnt: "shouldn't", wouldnt: "wouldn't", havent: "haven't", hasnt: "hasn't", hadnt: "hadn't",
  youre: "you're", theyre: "they're", weve: "we've", youve: "you've", thats: "that's",
  theres: "there's", whats: "what's", wheres: "where's", whos: "who's", heres: "here's",
};

const PROPER: Record<string, string> = {
  english: "English", persian: "Persian", iranian: "Iranian", america: "America", american: "American",
  britain: "Britain", british: "British", london: "London", paris: "Paris", tehran: "Tehran", iran: "Iran",
  monday: "Monday", tuesday: "Tuesday", wednesday: "Wednesday", thursday: "Thursday", friday: "Friday",
  saturday: "Saturday", sunday: "Sunday", january: "January", february: "February", april: "April",
  june: "June", july: "July", september: "September", october: "October", november: "November",
  december: "December",
};

const AN_EXCEPTIONS = new Set([
  "hour", "hours", "honest", "honestly", "honesty", "honor", "honour", "honorable", "honourable",
  "heir", "heirs", "herb", "herbs",
]);
const A_EXCEPTIONS = new Set([
  "university", "universities", "user", "users", "useful", "unit", "units", "unique", "uniform",
  "union", "usual", "usually", "european", "europeans", "one", "once", "ukulele", "utility",
  "utensil", "utensils", "euro", "euros", "unanimous", "unilateral", "ubiquitous", "used", "using",
  "eulogy", "euphemism", "eucalyptus", "eu", "uk", "us", "usa", "url", "ufo", "un", "unicef",
]);

const UNCOUNTABLE = [
  "bread", "news", "information", "advice", "furniture", "homework", "luggage", "equipment",
  "money", "music", "rice", "water", "milk", "butter", "cheese", "salt", "sugar", "traffic",
  "weather", "progress", "research",
];

/** واژه‌هایی که بعد از اسم غیرقابل شمارش می‌آیند ولی صفت/اسمِ بعدی نمی‌سازند. */
const NOT_MODIFIER = new Set([
  "for", "in", "on", "at", "to", "of", "with", "from", "about", "and", "or", "but", "because",
  "is", "are", "was", "were", "am", "be", "been", "that", "this", "it", "they", "we", "you",
  "he", "she", "i", "my", "your", "his", "her", "our", "their", "the", "a", "an", "some", "any",
  "not", "very", "too", "so", "then", "when", "if", "as", "by", "into", "over", "under", "after",
  "before", "than", "there", "here", "please", "today", "now", "tomorrow", "yesterday", "always",
  "never", "often", "sometimes", "usually", "also", "just", "only", "can", "will", "would",
  "should", "could", "do", "does", "did", "have", "has", "had", "go", "come", "see", "eat",
  "drink", "buy", "get", "give", "take", "make", "need", "want", "like", "love", "look", "wait",
  "listen", "speak", "talk", "read", "write", "play", "work", "live", "study", "is", "was",
]);

/** اسم‌هایی که به s ختم می‌شوند ولی جمع نیستند (برای قاعدهٔ there are). */
const PLURAL_SKIP = new Set([
  "news", "maths", "physics", "economics", "politics", "ethics", "athletics", "gymnastics",
  "means", "series", "species", "jeans", "glasses", "clothes", "trousers", "scissors",
]);

const JOBS = [
  "teacher", "doctor", "engineer", "student", "nurse", "driver", "farmer", "lawyer", "manager",
  "chef", "pilot", "artist", "writer", "singer", "worker", "employee", "accountant", "dentist",
  "programmer", "designer", "soldier", "scientist", "journalist", "actor", "actress", "waiter",
  "waitress", "mechanic", "architect", "photographer", "translator", "professor", "pharmacist",
  "tailor", "baker", "barber", "hairdresser", "clerk", "banker", "economist", "surgeon",
  "athlete", "coach", "firefighter", "veterinarian", "businessman",
];
const JOB_SKIP = new Set([
  "not", "never", "also", "still", "always", "really", "very", "so", "too", "only", "just", "now",
  "here", "there", "and", "but", "or", "because", "if", "when", "who", "which", "that", "this",
  "these", "those", "he", "she", "it", "they", "we", "you", "i", "my", "your", "his", "her", "our",
  "their", "a", "an", "the", "no", "any", "some", "one", "two", "good", "great", "very", "new",
  "old", "young", "best", "kind", "nice", "hard", "smart", "famous", "professional", "real",
]);

const CONNECTORS = [
  "and", "but", "because", "so", "however", "although", "though", "therefore", "moreover",
  "also", "first", "firstly", "second", "finally", "then", "when", "while", "if", "or",
  "actually", "besides", "instead", "otherwise", "meanwhile", "whereas", "furthermore",
  "in addition", "for example", "for instance", "on the other hand", "as a result", "that's why",
  "in conclusion", "in my opinion", "such as", "even though", "as soon as", "after that",
];

const STOPWORDS = new Set([
  "the", "a", "an", "and", "or", "but", "is", "am", "are", "was", "were", "be", "been", "being",
  "to", "of", "in", "on", "at", "for", "with", "from", "by", "as", "it", "its", "this", "that",
  "these", "those", "i", "you", "he", "she", "we", "they", "my", "your", "his", "her", "our",
  "their", "me", "him", "us", "them", "do", "does", "did", "have", "has", "had", "will", "would",
  "can", "could", "should", "not", "so", "if", "then", "there", "here", "very", "too", "also",
  "just", "about", "into", "than", "when", "what", "which", "who", "how", "why", "where", "all",
  "some", "any", "no", "one", "more", "most", "much", "many", "such", "own", "same", "only",
]);

/* ------------------------------------------------------------------ */
/* موتور اعمال قاعده                                                    */
/* ------------------------------------------------------------------ */

type Ctx = { text: string; issues: LintIssue[] };

type Rule = {
  cat: LintCat;
  note: string;
  re: RegExp;
  to: string | ((m: string, g: string[], pre: string, post: string) => string | null);
  check?: (g: string[], pre: string, post: string) => boolean;
  /** برچسب نمایشی برای قاعده‌هایی که متن تطبیق‌یافته‌شان فقط فاصله است. */
  label?: { wrong: string; right: string };
};

function addIssue(ctx: Ctx, issue: LintIssue) {
  if (!ctx.issues.some((i) => i.wrong === issue.wrong && i.right === issue.right && i.note === issue.note)) {
    ctx.issues.push(issue);
  }
}

function applyRule(ctx: Ctx, rule: Rule) {
  const flags = rule.re.flags.includes("g") ? rule.re.flags : rule.re.flags + "g";
  const re = new RegExp(rule.re.source, flags);
  const src = ctx.text;
  let out = "";
  let last = 0;
  let first: { w: string; r: string } | null = null;
  let m: RegExpExecArray | null;
  let guard = 0;
  while ((m = re.exec(src)) && guard++ < 2000) {
    if (!m[0].length) { re.lastIndex++; continue; }
    const groups = m.slice(1).map((x) => x ?? "");
    const pre = src.slice(0, m.index);
    const post = src.slice(m.index + m[0].length);
    if (rule.check && !rule.check(groups, pre, post)) continue;
    let rep: string | null;
    if (typeof rule.to === "function") {
      rep = rule.to(m[0], groups, pre, post);
    } else {
      rep = m[0].replace(new RegExp(rule.re.source, rule.re.flags.replace("g", "")), rule.to);
    }
    if (rep == null || rep === m[0]) continue;
    out += src.slice(last, m.index) + rep;
    last = m.index + m[0].length;
    if (!first) first = { w: m[0], r: rep };
  }
  if (!first) return;
  out += src.slice(last);
  ctx.text = out;
  addIssue(ctx, {
    cat: rule.cat,
    wrong: rule.label ? rule.label.wrong : first.w.trim(),
    right: rule.label ? rule.label.right : first.r.trim(),
    note: rule.note,
  });
}

/* ------------------------------------------------------------------ */
/* قاعده‌ها                                                            */
/* ------------------------------------------------------------------ */

const RULES: Rule[] = [];

/* ---------- گذشته با قید زمان (اول از همه تا قواعد شخص سوم خرابش نکنند) ---------- */

RULES.push({
  cat: "گرامر", note: "با yesterday / last … فعل باید گذشته باشد: Yesterday I went…",
  re: /\b(yesterday|last\s+(?:night|week|month|year|summer|winter|spring|autumn|fall))\s*,?\s*(I|you|we|they|he|she|it)\s+(go|come|eat|see|take|make|do|have|get|give|know|think|want|live|write|speak|tell|say|buy|bring|run|swim|wake|sit|stand|drive|clean|wash|play|watch|study|work|meet|leave|win|lose|find|forget|choose|grow|throw|begin|break|steal|spend|send|pay|feel|sleep|drink|sing|dance|walk|talk|look|need|help|call|love|open|close|start|finish|try|travel|enjoy|prefer|remember|understand|become|happen|change|move|stay|turn|stop|teach|learn|wear|sell|build)\b/gi,
  to: (m, g) => `${g[0]} ${g[1]} ${pastOf(g[2])}`,
});


/* ---------- نقطه‌گذاری ---------- */

RULES.push({
  cat: "نقطه‌گذاری", note: "نشانه‌های فارسی (، ؟ ؛) در متن انگلیسی به شکل انگلیسی نوشته می‌شوند.",
  re: /([\u060C\u061B\u061F])/g,
  to: (m) => (m === "،" ? "," : m === "؛" ? ";" : "?"),
});

RULES.push({
  cat: "نقطه‌گذاری", note: "قبل از نقطه و ویرگول فاصله نمی‌گذاریم.",
  re: /(\w+)\s+([,.!?;:])/g,
  to: "$1$2",
});

RULES.push({
  cat: "نقطه‌گذاری", note: "بعد از ویرگول، نقطه‌ویرگول و دو نقطه یک فاصله لازم است.",
  re: /([,;:])([A-Za-z])/g,
  to: "$1 $2",
});

RULES.push({
  cat: "نقطه‌گذاری", note: "بعد از نقطه/علامت سوال/تعجب و قبل از جملهٔ بعدی فاصله بگذار.",
  re: /([.!?])([A-Z])/g,
  to: "$1 $2",
});

RULES.push({
  cat: "نقطه‌گذاری", note: "فاصلهٔ اضافه را حذف کن (بین کلمه‌ها فقط یک فاصله).",
  re: / {2,}/g,
  to: " ",
  label: { wrong: "دو فاصله", right: "یک فاصله" },
});

RULES.push({
  cat: "نقطه‌گذاری", note: "«i» تنها همیشه بزرگ نوشته می‌شود: I",
  re: /\bi\b(?!\.)/g,
  to: (m, _g, pre) => (/[A-Za-z]/.test(pre.slice(-1)) ? null : "I"),
});

RULES.push({
  cat: "نقطه‌گذاری", note: "کلمه‌ای دو بار پشت سر هم تکرار شده؛ یکی را حذف کن.",
  re: /\b([A-Za-z]{2,})\s+\1\b/gi,
  to: "$1",
  check: (g) => !["had", "that", "no", "is"].includes(g[0].toLowerCase()),
});

/* ---------- املا ---------- */

RULES.push({
  cat: "امل", note: "مخفف‌ها آپاستروف می‌گیرند: don't / can't / I'm",
  re: /\b(dont|cant|wont|im|ive|doesnt|isnt|arent|wasnt|werent|didnt|couldnt|shouldnt|wouldnt|havent|hasnt|hadnt|youre|theyre|weve|youve|thats|theres|whats|wheres|whos|heres)\b/gi,
  to: (m) => {
    const rep = CONTRACTION[m.toLowerCase()];
    return rep ? keepCase(m, rep) : null;
  },
});

RULES.push({
  cat: "امل", note: "املای درست این واژه را به خاطر بسپار.",
  re: new RegExp(`\\b(${Object.keys(MISSPELL).join("|")})\\b`, "gi"),
  to: (m) => keepCase(m, MISSPELL[m.toLowerCase()] ?? m),
});

/* ---------- حرف بزرگ اسم‌های خاص ---------- */

RULES.push({
  cat: "نقطه‌گذاری", note: "نام روزها، ماه‌ها، زبان‌ها، کشورها و شهرها با حرف بزرگ شروع می‌شود.",
  re: new RegExp(`\\b(${Object.keys(PROPER).join("|")})\\b`, "g"),
  to: (m) => PROPER[m.toLowerCase()] ?? m,
});

/* ---------- a / an ---------- */

RULES.push({
  cat: "گرامر", note: "قبل از صدای مصوت an و قبل از صدای صامت a می‌آید (an apple / a car / an hour / a university).",
  re: /\b(a|an)\s+([A-Za-z][A-Za-z'-]*)\b/g,
  to: (m, g) => {
    const art = g[0].toLowerCase();
    const word = g[1];
    const low = word.toLowerCase();
    if (/^[A-Z]{2,}/.test(word)) return null; // سرواژه‌ها: a URL
    if (A_EXCEPTIONS.has(low) || AN_EXCEPTIONS.has(low)) {
      const want = AN_EXCEPTIONS.has(low) ? "an" : "a";
      return want === art ? null : `${keepCase(g[0], want)} ${word}`;
    }
    const want = /^[aeiou]/.test(low) ? "an" : "a";
    if (want === art) return null;
    return `${keepCase(g[0], want)} ${word}`;
  },
});

/* ---------- اسم غیرقابل شمارش با a ---------- */

RULES.push({
  cat: "واژه و حرف اضافه", note: "اسم غیرقابل شمارش با a/an نمی‌آید؛ با some یا «a piece of» بیاورش.",
  re: new RegExp(`\\b(a|an)\\s+((?:good|bad|new|useful|important|great|nice|big|small)\\s+)?(${UNCOUNTABLE.join("|")})\\b`, "gi"),
  to: (m, g, _pre, post) => {
    const next = (post.match(/^\s+([A-Za-z']+)/) ?? [])[1];
    if (next && !NOT_MODIFIER.has(next.toLowerCase())) return null; // a cheese sandwich
    return `some ${g[1] ?? ""}${g[2]}`;
  },
});

/* ---------- افعال بی‌قاعده و زمان ---------- */

RULES.push({
  cat: "گرامر", note: "بعد از didn't / doesn't / don't فعل به شکل ساده برمی‌گردد: didn't go",
  re: /\b(don't|doesn't|didn't)\s+([a-z]+)\b/gi,
  to: (m, g) => {
    const base = V2[g[1].toLowerCase()];
    return base ? `${g[0]} ${keepCase(g[1], base)}` : null;
  },
});

RULES.push({
  cat: "گرامر", note: "بعد از don't / doesn't / didn't فعل ساده می‌آید، نه سوم‌شخص: doesn't have / didn't go",
  re: new RegExp(`\\b(don't|doesn't|didn't)\\s+(${Object.keys(BASE_OF).join("|")})\\b`, "gi"),
  to: (m, g) => `${g[0]} ${keepCase(g[1], BASE_OF[g[1].toLowerCase()] ?? g[1])}`,
});

RULES.push({
  cat: "گرامر", note: "بعد از have / has / had شکل سوم فعل (V3) می‌آید: have gone",
  re: /\b(have|has|had)\s+([a-z]+)\b/gi,
  to: (m, g) => {
    const v3 = V3[g[1].toLowerCase()];
    return v3 ? `${g[0]} ${keepCase(g[1], v3)}` : null;
  },
});

RULES.push({
  cat: "گرامر", note: "بعد از افعال وجهی (can, must, should, will…) فعل ساده و بدون to می‌آید.",
  re: /\b(can|could|will|would|should|must|may|might|shall)\s+to\s+([a-z]+)\b/gi,
  to: "$1 $2",
});

RULES.push({
  cat: "گرامر", note: "بعد از افعال وجهی (can, must, should, will…) فعل ساده می‌آید، نه سوم‌شخص با s.",
  re: new RegExp(`\\b(can|could|will|would|should|must|may|might|shall)\\s+(${Object.keys(BASE_OF).join("|")})\\b`, "gi"),
  to: (m, g) => `${g[0]} ${keepCase(g[1], BASE_OF[g[1].toLowerCase()] ?? g[1])}`,
});

/* ---------- سوم‌شخص مفرد ---------- */

RULES.push({
  cat: "گرامر", note: "با he / she / it فعل سوم‌شخص مفرد «s» می‌گیرد: he goes / she likes",
  re: new RegExp(`\\b(he|she|it)\\s+(${Object.keys(THIRD).join("|")})\\b`, "gi"),
  to: (m, g, pre) => {
    if (skipVerb(pre)) return null;
    return `${g[0]} ${keepCase(g[1], THIRD[g[1].toLowerCase()] ?? g[1])}`;
  },
});

RULES.push({
  cat: "گرامر", note: "با I / you / we / they فعل بدون s می‌آید: they go",
  re: new RegExp(`\\b(I|you|we|they)\\s+(${Object.keys(BASE_OF).join("|")})\\b`, "gi"),
  to: (m, g) => `${g[0]} ${keepCase(g[1], BASE_OF[g[1].toLowerCase()] ?? g[1])}`,
});

RULES.push({
  cat: "گرامر", note: "سوم‌شخص مفرد: he doesn't (نه he don't)",
  re: /\b(he|she|it)\s+don't\b/gi,
  to: "$1 doesn't",
});

/* ---------- to be ---------- */

RULES.push({ cat: "گرامر", note: "فعل to be با فاعل هماهنگ است: I am / you are / he is / they are", re: /\b(you|we|they)\s+is\b/gi, to: "$1 are" });
RULES.push({ cat: "گرامر", note: "فعل to be با فاعل هماهنگ است: he / she / it → is", re: /\b(he|she|it)\s+are\b/gi, to: "$1 is" });
RULES.push({ cat: "گرامر", note: "I با am می‌آید: I am", re: /\bI\s+is\b/g, to: "I am" });
RULES.push({ cat: "گرامر", note: "you / we / they با were می‌آیند: they were", re: /\b(you|we|they)\s+was\b/gi, to: "$1 were" });

RULES.push({
  cat: "گرامر", note: "در جملهٔ مجهول (is … by) فعل شکل سوم می‌گیرد: is written by / was made by",
  re: /\b(am|is|are|was|were)\s+(write|make|do|give|take|see|eat|build|speak|tell|send|show|teach|keep|find|buy|bring|sell|use|clean|wash|drive|call|ask|pay|cut|put|read|break|choose|hold|know|love|need|want|plant|grow)\s+by\b/gi,
  to: (m, g) => {
    const pp: Record<string, string> = {
      write: "written", make: "made", do: "done", give: "given", take: "taken", see: "seen",
      eat: "eaten", build: "built", speak: "spoken", tell: "told", send: "sent", show: "shown",
      teach: "taught", keep: "kept", find: "found", buy: "bought", bring: "brought", sell: "sold",
      use: "used", clean: "cleaned", wash: "washed", drive: "driven", call: "called", ask: "asked",
      pay: "paid", cut: "cut", put: "put", read: "read", break: "broken", choose: "chosen",
      hold: "held", know: "known", love: "loved", need: "needed", want: "wanted", plant: "planted",
      grow: "grown",
    };
    const word = pp[g[1].toLowerCase()];
    return word ? `${g[0]} ${keepCase(g[1], word)} by` : null;
  },
});

RULES.push({
  cat: "گرامر", note: "بعد از am / is / are فعل باید ing بگیرد (حال استمراری): I am going",
  re: new RegExp(`\\b(am|is|are)\\s+(${BE_BASE_VERBS.join("|")})\\b`, "gi"),
  to: (m, g) => {
    const ing = ING[g[1].toLowerCase()];
    return ing ? `${g[0]} ${keepCase(g[1], ing)}` : null;
  },
});

RULES.push({
  cat: "گرامر", note: "«I was go» غلط است؛ گذشتهٔ ساده فقط یک فعل دارد: I went",
  re: new RegExp(`\\b(was|were)\\s+(${Object.keys(PAST).join("|")})\\b`, "gi"),
  to: (m, g) => {
    const past = PAST[g[1].toLowerCase()];
    return past ? keepCase(g[1], past) : null;
  },
});

RULES.push({ cat: "گرامر", note: "«I am agree» غلط است؛ agree خودش فعل است: I agree", re: /\bI\s+am\s+agree\b/g, to: "I agree" });
RULES.push({ cat: "گرامر", note: "agree فعل است و به is/are نیاز ندارد: we agree", re: /\b(he|she|it|we|they|you)\s+(is|are)\s+agree\b/gi, to: "$1 agree" });

RULES.push({
  cat: "گرامر", note: "افعال حالتی (know, want, need, understand…) ing نمی‌گیرند: I know him",
  re: /\b(I|you|we|they|he|she|it)\s+(am|is|are)\s+(not\s+)?(knowing|wanting|needing|believing|understanding|remembering|meaning|hating)\b/gi,
  to: (m, g) => {
    const fixed: Record<string, string> = {
      knowing: "know", wanting: "want", needing: "need", believing: "believe",
      understanding: "understand", remembering: "remember", meaning: "mean", hating: "hate",
    };
    const base = fixed[g[3].toLowerCase()];
    if (!base) return null;
    const subj = g[0].toLowerCase();
    const isThird = subj === "he" || subj === "she" || subj === "it";
    return `${g[0]} ${g[2] ? "not " : ""}${keepCase(base, isThird ? (THIRD[base] ?? base + "s") : base)}`;
  },
});

/* ---------- there is / are ---------- */

RULES.push({
  cat: "گرامر", note: "با اسم جمع there are می‌آید: There are two cats",
  re: /\bthere\s+is\s+(two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|many|several|some|a\s+lot\s+of|\d+)\s+([a-z]+s)\b/gi,
  to: (m, g) => `${keepCase(m.split(" ")[0], "there")} are ${g[0]} ${g[1]}`,
  check: (g) => !PLURAL_SKIP.has(g[1].toLowerCase()),
});
RULES.push({
  cat: "گرامر", note: "با یک چیز مفرد there is می‌آید: There is a book",
  re: /\bthere\s+are\s+(a|one)\s+([a-z]+)\b/gi,
  to: (m, g) => `${keepCase(m.split(" ")[0], "there")} is ${g[0]} ${g[1]}`,
});

/* ---------- حرف تعریف قبل از شغل ---------- */

RULES.push({
  cat: "گرامر", note: "قبل از شغل a/an لازم است: He is a teacher / She is an engineer",
  re: new RegExp(`\\b(am|is|are|was|were)\\s+((?:[a-z]+\\s+)?(?:${JOBS.join("|")}))\\b`, "gi"),
  to: (m, g) => {
    const parts = g[1].split(" ");
    if (parts.some((p) => JOB_SKIP.has(p.toLowerCase()))) return null;
    const head = parts[parts.length - 1].toLowerCase();
    if (!JOBS.includes(head)) return null;
    if (parts.length === 1) {
      const art = /^[aeiou]/.test(head) ? "an" : "a";
      return `${g[0]} ${art} ${g[1]}`;
    }
    if (parts.length === 2) {
      const art = /^[aeiou]/.test(parts[0].toLowerCase()) ? "an" : "a";
      return `${g[0]} ${art} ${g[1]}`;
    }
    return null;
  },
});

/* ---------- حرف اضافه‌ها ---------- */

const PREP_RULES: { re: RegExp; to: Rule["to"]; note: string }[] = [
  { re: /\bmarried\s+with\b/gi, to: "married to", note: "ازدواج با to می‌آید: married to Sara" },
  { re: /\bdepend(s|ed|ing)?\s+of\b/gi, to: "depend$1 on", note: "depend همیشه با on می‌آید: depend on" },
  { re: /\binterested\s+(for|on|at)\b/gi, to: "interested in", note: "interested با in می‌آید: interested in music" },
  { re: /\bgood\s+in\b/gi, to: "good at", note: "good at = خوب در چیزی: good at math" },
  { re: /\bafraid\s+from\b/gi, to: "afraid of", note: "afraid با of می‌آید: afraid of dogs" },
  { re: /\bangry\s+from\b/gi, to: "angry with", note: "angry with کسی: angry with you" },
  { re: /\btired\s+from\b/gi, to: "tired of", note: "tired of = خسته از: tired of waiting" },
  { re: /\bwait(s|ed|ing)?\s+(you|him|her|them|us|me|the\s+bus|the\s+taxi|a\s+bus)\b/gi, to: "wait$1 for $2", note: "wait همیشه با for می‌آید: wait for you" },
  { re: /\blisten(s|ed|ing)?\s+(?!to\b)(music|the\s+\w+|me|him|her|them|us|you|a\s+song)\b/gi, to: "listen$1 to $2", note: "listen با to می‌آید: listen to music" },
  { re: /\bdiscuss(ed|es|ing)?\s+about\b/gi, to: "discuss$1", note: "discuss مفعول مستقیم می‌گیرد: discuss it" },
  { re: /\barrive(d|s)?\s+to\s+(the\s+\w+)\b/gi, to: "arrive$1 at $2", note: "arrive at + مکان، arrive in + شهر/کشور" },
  { re: /\barrive(d|s)?\s+to\s+([A-Z][a-z]+)\b/g, to: "arrive$1 in $2", note: "arrive in + شهر/کشور: arrive in Tehran" },
  { re: /\bin\s+(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/gi, to: "on $1", note: "با روزهای هفته on می‌آید: on Monday" },
  { re: /\bat\s+the\s+(morning|afternoon|evening)\b/gi, to: "in the $1", note: "in the morning / in the afternoon / in the evening" },
  { re: /\bat\s+the\s+night\b/gi, to: "at night", note: "at night بدون the" },
  { re: /\bby\s+foot\b/gi, to: "on foot", note: "پیاده = on foot" },
  { re: /\bborn\s+at\s+(\d{4})\b/gi, to: "born in $1", note: "با سال in می‌آید: born in 1990" },
  { re: /\bprefer\s+([a-z]+)\s+than\b/gi, to: "prefer $1 to", note: "prefer با to می‌آید: prefer tea to coffee" },
  { re: /\bdifferent\s+than\b/gi, to: "different from", note: "different با from می‌آید: different from mine" },
  { re: /\bthe\s+same\s+(like|than)\b/gi, to: "the same as", note: "the same با as می‌آید: the same as mine" },
  { re: /\bas\s+([a-z]+)\s+than\b/gi, to: "as $1 as", note: "مقایسهٔ تساوی: as tall as" },
  {
    re: /\b(better|worse|bigger|smaller|older|younger|taller|shorter|faster|slower|higher|lower|cheaper|longer|hotter|colder|happier|busier|harder|easier|stronger|weaker|richer|nicer|cleaner|safer|closer|earlier|later)\s+that\s+(me|you|him|her|us|them)\b/gi,
    to: "$1 than $2",
    note: "در مقایسه than می‌آید نه that: older than me",
  },
  { re: /\bhow\s+do\s+you\s+call\b/gi, to: "what do you call", note: "برای پرسیدن نام چیزی: What do you call this?" },
];

for (const r of PREP_RULES) RULES.push({ cat: "واژه و حرف اضافه", note: r.note, re: r.re, to: r.to });

/* ---------- ساختار جمله ---------- */

RULES.push({
  cat: "گرامر", note: "سن با am/is/are گفته می‌شود: I am 10 years old",
  re: /\b(I|you|we|they|he|she)\s+have\s+(\d+)\s+years?\s+old\b/gi,
  to: (m, g) => {
    const s = g[0].toLowerCase();
    const be = s === "i" ? "am" : s === "he" || s === "she" ? "is" : "are";
    return `${g[0]} ${be} ${g[1]} years old`;
  },
});

RULES.push({
  cat: "گرامر", note: "بعد از want / plan / decide / try فعل با to می‌آید: I want to go",
  re: /\b(want|wants|wanted|hope|hopes|hoped|plan|plans|planned|decide|decides|decided|try|tries|tried)\s+(?!to\b)(go|come|eat|see|buy|make|do|study|play|learn|work|live|read|write|watch|sleep|travel|visit|start|finish|meet|find|get|give|take|tell|say|ask|use|open|close)\b/gi,
  to: "$1 to $2",
});

RULES.push({
  cat: "گرامر", note: "بعد از enjoy فعل ing می‌گیرد: I enjoy reading",
  re: /\b(enjoy|enjoys|enjoyed)\s+to\s+([a-z]+)\b/gi,
  to: (m, g) => {
    const ing = ING[g[1].toLowerCase()];
    return ing ? `${g[0]} ${keepCase(g[1], ing)}` : null;
  },
});

RULES.push({
  cat: "گرامر", note: "بعد از if / when / before / after / until فعل حال ساده می‌آید نه will.",
  re: /\b(if|when|before|after|until|unless|once|as\s+soon\s+as)\s+(I|you|we|they|he|she|it)\s+will\b/gi,
  to: "$1 $2",
});

RULES.push({ cat: "گرامر", note: "تولد در گذشته است: I was born", re: /\bI\s+am\s+born\b/g, to: "I was born" });
RULES.push({ cat: "گرامر", note: "تولد در گذشته است: he/she was born", re: /\b(he|she|it)\s+is\s+born\b/gi, to: "$1 was born" });
RULES.push({ cat: "گرامر", note: "تولد در گذشته است: they/we/you were born", re: /\b(we|they|you)\s+are\s+born\b/gi, to: "$1 were born" });

RULES.push({
  cat: "گرامر", note: "«It is rain» غلط است؛ باران می‌بارد = It is raining",
  re: /\b(it)\s+is\s+(rain|snow)\b/gi,
  to: (m, g) => `${g[0]} is ${g[1]}ing`,
});

RULES.push({
  cat: "واژه و حرف اضافه", note: "سرماخوردگی = a cold (با a)",
  re: /\b(I|he|she|we|they|you)\s+have\s+cold\b/gi,
  to: (m, g) => {
    const s = g[0].toLowerCase();
    return `${g[0]} ${s === "he" || s === "she" ? "has" : "have"} a cold`;
  },
});

RULES.push({ cat: "واژه و حرف اضافه", note: "موی سر غیرقابل شمارش است: My hair is long", re: /\bmy\s+hairs\s+(is|are)\b/gi, to: "my hair is" });

RULES.push({
  cat: "واژه و حرف اضافه", note: "چراغ را روشن/خاموش کردن = turn on / turn off",
  re: /\b(open|close)\s+the\s+(light|lights|tv|fan|computer|air\s+conditioner|radio)\b/gi,
  to: (m, g) => `${g[0].toLowerCase() === "open" ? "turn on" : "turn off"} the ${g[1]}`,
});

RULES.push({
  cat: "گرامر", note: "بعد از «very» فعل نمی‌آید؛ برای فعل از really استفاده کن: I really like it",
  re: /\b(I|you|we|they|he|she)\s+very\s+(like|love|want|need|enjoy|hate|prefer)\b/gi,
  to: "$1 really $2",
});

RULES.push({
  cat: "گرامر", note: "«I am very like» غلط است؛ برای فعل از really استفاده کن: I really like it",
  re: /\b(I|you|we|they)\s+(am|are)\s+very\s+(like|love|want|need|enjoy|hate|prefer)\b/gi,
  to: (m, g) => `${g[0]} really ${g[2]}`,
});

RULES.push({
  cat: "گرامر", note: "«I very much like» غلط است؛ بگو I really like یا I like it very much",
  re: /\b(I|you|we|they|he|she)\s+very\s+much\s+(like|love|want|need|enjoy|hate|prefer)\b/gi,
  to: "$1 really $2",
});

RULES.push({
  cat: "گرامر", note: "very قبل از صفت می‌آید، نه very much: I am very tired",
  re: /\b(am|is|are|was|were)\s+very\s+much\s+([a-z]+)\b/gi,
  to: "$1 very $2",
});

RULES.push({
  cat: "واژه و حرف اضافه", note: "home قید است و to نمی‌خواهد: go home / went home",
  re: /\b(go|goes|going|went|come|comes|coming|came|get|gets|getting|got|walk|walks|walking|walked|drive|drives|driving|drove|run|runs|running|ran|fly|flies|flying|flew|return|returns|returned|travel|travels|traveled|traveling)\s+to\s+home\b/gi,
  to: "$1 home",
});

RULES.push({
  cat: "گرامر", note: "بعد از want نمی‌آید «that you»: I want you to come",
  re: /\bI\s+want\s+that\s+(you|he|she|they|we)\b/gi,
  to: (m, g) => `I want ${g[0]} to`,
});

/* ---------- منفی دوگانه ---------- */

RULES.push({
  cat: "گرامر", note: "انگلیسی منفی دوگانه ندارد: بعد از منفی از anything / anybody / anywhere استفاده کن.",
  re: /\b(don't|doesn't|didn't|can't|couldn't|won't|wouldn't|isn't|aren't|wasn't|weren't|haven't|hasn't|hadn't)\s+([a-z']+)\s+(nothing|nobody|nowhere)\b/gi,
  to: (m, g) => `${g[0]} ${g[1]} ${{ nothing: "anything", nobody: "anybody", nowhere: "anywhere" }[g[2].toLowerCase()]}`,
});
RULES.push({
  cat: "گرامر", note: "انگلیسی منفی دوگانه ندارد: I didn't have any money",
  re: /\b(don't|doesn't|didn't|can't|couldn't|won't|wouldn't|isn't|aren't|wasn't|weren't)\s+([a-z]+)\s+no\s+([a-z]+)\b/gi,
  to: "$1 $2 any $3",
  check: (g) => g[2].toLowerCase() !== "one",
});

/* ---------- since / for ---------- */

RULES.push({
  cat: "گرامر", note: "از دو سال پیش تا حالا = I have been here for two years (حال کامل + for)",
  re: /\bI\s+am\s+(here|there)\s+since\s+(two|three|four|five|six|seven|eight|nine|ten|many|a\s+few|\d+)\s+(years?|months?|weeks?|days?|hours?|minutes?)\b/gi,
  to: (m, g) => `I have been ${g[0]} for ${g[1]} ${g[2]}`,
});
RULES.push({
  cat: "گرامر", note: "برای مدت با for و برای نقطهٔ شروع با since می‌آید: for two years",
  re: /\bsince\s+(two|three|four|five|six|seven|eight|nine|ten|many|a\s+few|\d+)\s+(years?|months?|weeks?|days?|hours?|minutes?)\b/gi,
  to: "for $1 $2",
});

RULES.push({
  cat: "گرامر", note: "با since (از زمانی در گذشته تا حالا) حال کامل استمراری می‌آید: I have been living here since 2010.",
  re: /\b(I|he|she|it|we|you|they)\s+(am|is|are)\s+([a-z]+ing)\b([^.!?]{0,80}?)\bsince\b/gi,
  to: (m, g) => {
    const aux = /^(he|she|it)$/i.test(g[0]) ? "has" : "have";
    return `${g[0]} ${aux} been ${g[2]}${g[3].replace(/\s+$/, "")} since`;
  },
  check: (g) => {
    const subj = g[0].toLowerCase();
    const expected = subj === "he" || subj === "she" || subj === "it" ? "is" : subj === "i" ? "am" : "are";
    return g[1].toLowerCase() === expected;
  },
});

/* ---------- گذشته با قید زمان ---------- */

RULES.push({
  cat: "گرامر", note: "با yesterday / last … فعل باید گذشته باشد: Yesterday I was…",
  re: /\b(yesterday|last\s+(?:night|week|month|year|summer|winter|spring|autumn|fall))\s*,?\s*(I|you|we|they|he|she|it)\s+(am|is|are)\b/gi,
  to: (m, g) => {
    const subj = g[1].toLowerCase();
    const be = subj === "i" || subj === "he" || subj === "she" || subj === "it" ? "was" : "were";
    return `${g[0]} ${g[1]} ${be}`;
  },
});

/* ---------- سوال‌ها ---------- */

RULES.push({
  cat: "گرامر", note: "در سوال، فعل کمکی/فعل to be قبل از فاعل می‌آید: Where are you going?",
  re: /\b(where|what|when|why|how)\s+(you|we|they|he|she|it)\s+(are|were|is|was)\b/gi,
  to: (m, g, pre, post) => {
    if (!atSentenceStart(pre)) return null;
    if (/^\s+(is|are|was|were|that|who|which)\b/i.test(post)) return null;
    return `${keepCase(g[0], g[0].toLowerCase())} ${g[2]} ${g[1]}`;
  },
});

RULES.push({
  cat: "گرامر", note: "در سوال حال ساده do/does لازم است: What do you want? / Where does he live?",
  re: /\b(where|what|when|why|how)\s+(you|we|they|I|he|she|it)\s+(want|like|live|go|do|play|eat|study|work|come|know|need|have|think|say|see|take|make|get|speak|watch|read|write)\b/gi,
  to: (m, g, pre, post) => {
    if (!atSentenceStart(pre)) return null;
    if (/^\s+(is|are|was|were|to|that|who|which)\b/i.test(post)) return null;
    const subj = g[1].toLowerCase();
    const aux = subj === "he" || subj === "she" || subj === "it" ? "does" : "do";
    return `${keepCase(g[0], g[0].toLowerCase())} ${aux} ${g[1]} ${g[2]}`;
  },
});

/* ---------- look forward to + ing / مقایسهٔ دوگانه ---------- */

RULES.push({
  cat: "گرامر", note: "بعد از «look forward to» فعل به شکل ing می‌آید: I look forward to seeing you.",
  re: /\b(look(?:ing|s)?\s+forward\s+to)\s+(see|meet|hear|get|go|visit|work|start|travel|learn|read|have|do|make|receive|talk|speak|spend|try|come|be|study|live|eat|play|take|watch|find|buy|use|stay|finish|move|become)\b/gi,
  to: (m, g) => `${g[0]} ${ingOf(g[1])}`,
});

RULES.push({
  cat: "گرامر", note: "صفت مقایسه‌ای دو بخش نمی‌خواهد: taller (نه more taller)؛ فقط صفت‌های بلند more می‌گیرند: more beautiful.",
  re: /\bmore\s+([a-z]+er)\b/gi,
  to: (m, g) => keepCase(g[0], g[0]),
  check: (g) => COMPARATIVES.has(g[0].toLowerCase()),
});

/* ---------- قواعد تکمیلی دور چهارم (محافظه‌کارانه و پرکاربرد) ---------- */

RULES.push({
  cat: "گرامر", note: "با although / even though / though نباید «but» هم آورد؛ یکی از دو پیونددهنده کافی است.",
  re: /\b(although|even though|though)\s+([^.!?]*?),\s*but\b/gi,
  to: (m, g) => `${g[0]} ${g[1].trim()},`,
});

RULES.push({
  cat: "واژه و حرف اضافه", note: "درست «despite» است (یا «in spite of»)； «despite of» غلط است.",
  re: /\bdespite\s+of\b/gi,
  to: (m) => /^Despite/i.test(m) ? "Despite" : "despite",
});

RULES.push({
  cat: "گرامر", note: "بعد از make / let + فاعل، فعل ساده می‌آید بدون to: make me smile / let him go.",
  re: /\b(make|made|let)\s+(me|you|him|her|us|them|it)\s+to\s+([a-z]+)\b/gi,
  to: (m, g) => `${g[0]} ${g[1]} ${g[2]}`,
});

RULES.push({
  cat: "گرامر", note: "بعد از افعالی چون avoid / enjoy / mind / finish / suggest / consider فعل به شکل ing می‌آید، نه to + فعل.",
  re: /\b(avoid|mind|enjoy|finish|practise|practice|suggest|consider|keep|miss|risk|deny)\s+to\s+([a-z]+)\b/gi,
  to: (m, g) => `${g[0]} ${ingOf(g[1])}`,
});

RULES.push({
  cat: "واژه و حرف اضافه", note: "بعد از worth فعل ing می‌آید: worth reading / worth visiting.",
  re: /\bworth\s+to\s+([a-z]+)\b/gi,
  to: (m, g) => `worth ${ingOf(g[0])}`,
});

RULES.push({
  cat: "گرامر", note: "در ساختار «should have / would have» از have استفاده می‌شود، نه of: should have gone.",
  re: /\b(would|could|should|must|might)\s+of\s+([a-z]+)\b/gi,
  to: (m, g) => `${g[0]} have ${g[1]}`,
});

RULES.push({
  cat: "گرامر", note: "بعد از don't / doesn't / didn't فعل «have» به شکل ساده می‌ماند: didn't have / doesn't have.",
  re: /\b(don['’]t|doesn['’]t|didn['’]t)\s+(has|had|having)\b/gi,
  to: (m, g) => `${g[0]} have`,
});

RULES.push({
  cat: "واژه و حرف اضافه", note: "عبارت درست «in my opinion» است (نه «on my opinion»).",
  re: /\bon\s+(my|his|her|our|their)\s+opinion\b/gi,
  to: (m, g) => `${/^On\b/.test(m) ? "In" : "in"} ${g[0]} opinion`,
});

RULES.push({
  cat: "سبک", note: "برای بیان نظر از «In my opinion» یا «I think» استفاده کن؛ «According to me» طبیعی نیست.",
  re: /\baccording\s+to\s+me\b/gi,
  to: (m) => /^According/i.test(m) ? "In my opinion" : "in my opinion",
});

RULES.push({
  cat: "گرامر", note: "سن را با فعل to be می‌گویند، نه have: I am 20 years old / She is 20 years old.",
  re: /\b(I|you|we|they|he|she)\s+(have|has)\s+(\d{1,2}|twenty|thirty|forty|fifty|sixty|seventy|eighteen|nineteen)\s+years?\s+old\b/gi,
  to: (m, g) => {
    const s = g[0].toLowerCase();
    const be = s === "i" ? "am" : (s === "he" || s === "she") ? "is" : "are";
    return `${g[0]} ${be} ${g[2]} years old`;
  },
});

RULES.push({
  cat: "گرامر", note: "بعد از hardly / scarcely / barely از when استفاده می‌شود، نه than: Hardly had I arrived when…",
  re: /\b(hardly|scarcely|barely)\s+([^.!?]*?),?\s+than\b/gi,
  to: (m, g) => `${g[0]} ${g[1].trim()} when`,
});

RULES.push({
  cat: "گرامر", note: "بعد از no sooner از than استفاده می‌شود، نه when: No sooner had I left than…",
  re: /\bno sooner\s+([^.!?]*?),?\s+when\b/gi,
  to: (m, g) => `${/^No\b/i.test(m) ? "No" : "no"} sooner ${g[0].trim()} than`,
});

/* ---------- قواعد تکمیلی دور پنجم (محافظه‌کارانه و پرکاربرد) ---------- */

RULES.push({
  cat: "واژه و حرف اضافه", note: "فعل «discuss» حرف اضافه نمی‌خواهد: discuss the plan (نه discuss about the plan).",
  re: /\b(discuss(?:ed|es|ing)?)\s+about\b/gi,
  to: (m, g) => g[0],
});

RULES.push({
  cat: "واژه و حرف اضافه", note: "برای رسیدن به یک مکان از «arrive at» (یا arrive in برای شهر/کشور) استفاده می‌شود، نه «arrive to».",
  re: /\b(arrive(?:d|s)?)\s+to\s+(the|a|an|my|his|her|our|their|this|that)\b/gi,
  to: (m, g) => `${g[0]} at ${g[1]}`,
});

RULES.push({
  cat: "واژه و حرف اضافه", note: "وقتی توضیحی را مستقیم به کسی می‌دهی، «to» لازم است: explain it to me / describe it to him.",
  re: /\b(explain|explained|explains|describe|described|describes)\s+(me|him|her|us|them|you)\b/gi,
  to: (m, g) => `${g[0]} to ${g[1]}`,
});

RULES.push({
  cat: "واژه و حرف اضافه", note: "درست «married to» است (نه «married with»): She is married to a doctor.",
  re: /\bmarried\s+with\b/gi,
  to: (m) => /^Married/i.test(m) ? "Married to" : "married to",
});

RULES.push({
  cat: "واژه و حرف اضافه", note: "«Progress» غیرقابل شمارش است و a/an نمی‌گیرد: make progress (نه make a progress).",
  re: /\bmake(?:s|ing)?\s+(?:a|an)\s+progress\b/gi,
  to: (m) => m.replace(/\s+(?:a|an)\s+progress\b/i, " progress"),
});

RULES.push({
  cat: "گرامر", note: "بعد از فعل‌های وجهی (can / could / must / should …) «able to» تکراری است: I can swim (نه I can able to swim).",
  re: /\b(can|could|must|should|may|might|would)\s+able\s+to\b/gi,
  to: (m, g) => g[0],
});

RULES.push({
  cat: "گرامر", note: "بعد از فعل‌های وجهی (must / should / can / could / may / might / would) فعل ساده می‌آید، بدون «to».",
  re: /\b(must|should|can|could|may|might|would)\s+to\s+([a-z]+)\b/gi,
  to: (m, g) => `${g[0]} ${g[1]}`,
});

RULES.push({
  cat: "گرامر", note: "صفت مقایسه‌ای/عالی دو بخش نمی‌خواهد: better / worse / best / worst (نه more better یا most best).",
  re: /\b(more|most)\s+(better|worse|best|worst)\b/gi,
  to: (m, g) => g[1],
});

RULES.push({
  cat: "واژه و حرف اضافه", note: "بعد از prefer از «to» برای مقایسه استفاده می‌شود: I prefer tea to coffee (نه prefer tea than coffee).",
  re: /\b(prefer(?:s|red|ring)?)\s+([^.!?;]{2,60}?)\s+than\s+([^.!?;]{2,60})/gi,
  to: (m, g) => `${g[0]} ${g[1].trim()} to ${g[2].trim()}`,
});

RULES.push({
  cat: "گرامر", note: "«Because of» فقط پیش از اسم می‌آید؛ پیش از جملهٔ کامل «because» لازم است: because I was tired.",
  re: /\bbecause of\s+(I|you|he|she|it|we|they|there)\s+(am|is|are|was|were|have|has|had|do|does|did|will|would|can|could)\b/gi,
  to: (m, g) => `because ${g[0]} ${g[1]}`,
});

RULES.push({
  cat: "واژه و حرف اضافه", note: "برای گوش دادن به چیزی «listen to» لازم است: listen to music / listen to me.",
  re: /\b(listen(?:ed|s|ing)?)\s+(?!(?:to|for|at|in|out)\b)(music|radio|podcasts?|songs?|me|him|her|us|them|you|the\s+teacher|the\s+speaker|english)\b/gi,
  to: (m, g) => `${g[0]} to ${g[1]}`,
});

RULES.push({
  cat: "واژه و حرف اضافه", note: "«Wait» وقتی منتظر کسی/چیزی هستی «for» می‌خواهد: wait for me / wait for the bus.",
  re: /\b(wait(?:ed|s|ing)?)\s+(me|him|her|us|them|you|the\s+bus|the\s+train|the\s+result|my\s+friend)\b/gi,
  to: (m, g) => `${g[0]} for ${g[1]}`,
});

/* ------------------------------------------------------------------ */
/* سبک و ساختار (بدون اصلاح خودکار)                                     */
/* ------------------------------------------------------------------ */

function styleIssues(text: string, issues: LintIssue[]) {
  const words = text.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  if (!wordCount) return;

  const sentences = text.split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter(Boolean);
  for (const s of sentences) {
    const n = s.split(/\s+/).filter(Boolean).length;
    if (n > 32) {
      issues.push({
        cat: "سبک",
        wrong: s.slice(0, 48) + (s.length > 48 ? "…" : ""),
        note: `این جمله ${n} واژه دارد. جمله‌های بلندتر از ۳۰ واژه را به دو جملهٔ کوتاه‌تر بشکن تا خواندنش راحت‌تر شود.`,
      });
      break;
    }
  }

  const freq = new Map<string, number>();
  for (const w of words) {
    const k = w.toLowerCase().replace(/[^a-z']/g, "");
    if (k.length < 3 || STOPWORDS.has(k)) continue;
    freq.set(k, (freq.get(k) ?? 0) + 1);
  }
  const top = [...freq.entries()].sort((a, b) => b[1] - a[1])[0];
  if (top && top[1] >= 5 && wordCount >= 25) {
    issues.push({
      cat: "سبک",
      wrong: top[0],
      note: `واژهٔ «${top[0]}» ${top[1]} بار تکرار شده. برای تنوع، مترادف یا ضمیر به کار ببر (مثلاً it / this / a synonym).`,
    });
  }

  const low = text.toLowerCase();
  const used = CONNECTORS.filter((c) => new RegExp(`\\b${c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(low));
  if (wordCount >= 45 && used.length < 2) {
    issues.push({
      cat: "سبک",
      wrong: "—",
      note: "متن بلند است ولی پیونددهندهٔ کمی دارد. با however / because / for example / on the other hand / as a result ایده‌ها را به هم وصل کن.",
    });
  }
}

/* ------------------------------------------------------------------ */
/* تابع اصلی                                                           */
/* ------------------------------------------------------------------ */

export const LINT_RULES = RULES.length;

export function lintWriting(raw: string): LintResult {
  const original = (raw ?? "").replace(/\r\n/g, "\n").trim();
  if (!original) {
    return {
      issues: [],
      corrected: "",
      score: 0,
      stats: { words: 0, sentences: 0, avg: 0, unique: 0, connectors: [], longSentences: 0, persian: 0 },
    };
  }

  const ctx: Ctx = { text: original, issues: [] };

  // ۱) حروف فارسی داخل متن انگلیسی
  const persianMatches = original.match(/[\u0600-\u06FF]+/g) ?? [];
  if (persianMatches.length) {
    addIssue(ctx, {
      cat: "سبک",
      wrong: persianMatches.slice(0, 3).join("، "),
      note: "در متن انگلیسی حروف فارسی آمده؛ جمله را کامل انگلیسی بنویس (یا ترجمه‌اش را کنارش بگذار).",
    });
  }

  // ۲) قواعد
  for (const rule of RULES) applyRule(ctx, rule);

  // ۳) حرف بزرگ در ابتدای جمله‌ها
  {
    const before = ctx.text;
    const m = before.match(/(^|[.!?]\s+)([a-z])/);
    if (m) {
      ctx.text = before.replace(/(^|[.!?]\s+)([a-z])/g, (x, p1: string, p2: string) => p1 + p2.toUpperCase());
      addIssue(ctx, {
        cat: "نقطه‌گذاری",
        wrong: m[2],
        right: m[2].toUpperCase(),
        note: "هر جمله با حرف بزرگ شروع می‌شود.",
      });
    }
  }

  // ۴) نقطهٔ پایان
  if (/[A-Za-z0-9]$/.test(ctx.text)) {
    const lastWord = ctx.text.match(/([A-Za-z0-9]+)$/)?.[1] ?? ctx.text.slice(-1);
    addIssue(ctx, {
      cat: "نقطه‌گذاری",
      wrong: lastWord,
      right: lastWord + ".",
      note: "جمله با نقطه (یا ؟ / !) تمام می‌شود.",
    });
    ctx.text += ".";
  }

  // ۵) سبک
  styleIssues(ctx.text, ctx.issues);

  // ۶) آمار
  const words = ctx.text.split(/\s+/).filter(Boolean);
  const sentences = ctx.text.split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter(Boolean);
  const uniq = new Set(words.map((w) => w.toLowerCase().replace(/[^a-z']/g, "")).filter(Boolean));
  const low = ctx.text.toLowerCase();
  const connectors = CONNECTORS.filter((c) => new RegExp(`\\b${c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(low));
  const longSentences = sentences.filter((s) => s.split(/\s+/).filter(Boolean).length > 30).length;

  const stats: LintStats = {
    words: words.length,
    sentences: sentences.length,
    avg: sentences.length ? Math.round((words.length / sentences.length) * 10) / 10 : 0,
    unique: uniq.size,
    connectors,
    longSentences,
    persian: persianMatches.length,
  };

  // ۷) امتیاز
  const fixable = ctx.issues.filter((i) => i.cat !== "سبک").length;
  const style = ctx.issues.length - fixable;
  const penalty = Math.min(64, fixable * 7 + style * 4);
  const shortPenalty = words.length < 12 ? 12 : 0;
  const bonus = connectors.length >= 2 && words.length >= 35 ? 5 : 0;
  const score = Math.max(0, Math.min(100, 100 - penalty - shortPenalty + bonus));

  return { issues: ctx.issues, corrected: ctx.text, score, stats };
}
