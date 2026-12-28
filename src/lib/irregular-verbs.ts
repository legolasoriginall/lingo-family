export type IrregularPattern = "AAA" | "ABB" | "ABC" | "ABA";
import { IRREGULAR_VERBS_MORE } from "./irregular-verbs-more";

export type IrregularVerb = {
  b: string;
  p: string;
  pp: string;
  fa: string;
  pattern: IrregularPattern;
};

const patternOf = (b: string, p: string, pp: string): IrregularPattern =>
  b === p && p === pp ? "AAA" : p === pp ? "ABB" : b === pp ? "ABA" : "ABC";

const V = (b: string, p: string, pp: string, fa: string): IrregularVerb => ({ b, p, pp, fa, pattern: patternOf(b, p, pp) });

/** ۱۲۲ فعل بی‌قاعدهٔ پرکاربرد با سه شکل و دستهٔ الگو (AAA/ABB/ABC/ABA). */
const IRREGULAR_VERBS_BASE: IrregularVerb[] = [
  V("be", "was/were", "been", "بودن"),
  V("have", "had", "had", "داشتن"),
  V("do", "did", "done", "انجام دادن"),
  V("go", "went", "gone", "رفتن"),
  V("get", "got", "got", "گرفتن"),
  V("make", "made", "made", "ساختن"),
  V("say", "said", "said", "گفتن"),
  V("come", "came", "come", "آمدن"),
  V("see", "saw", "seen", "دیدن"),
  V("take", "took", "taken", "بردن"),
  V("eat", "ate", "eaten", "خوردن"),
  V("drink", "drank", "drunk", "نوشیدن"),
  V("write", "wrote", "written", "نوشتن"),
  V("read", "read", "read", "خواندن"),
  V("speak", "spoke", "spoken", "صحبت کردن"),
  V("run", "ran", "run", "دویدن"),
  V("swim", "swam", "swum", "شنا کردن"),
  V("sing", "sang", "sung", "آواز خواندن"),
  V("fly", "flew", "flown", "پرواز کردن"),
  V("drive", "drove", "driven", "رانندگی کردن"),
  V("buy", "bought", "bought", "خریدن"),
  V("bring", "brought", "brought", "آوردن"),
  V("think", "thought", "thought", "فکر کردن"),
  V("teach", "taught", "taught", "یاد دادن"),
  V("catch", "caught", "caught", "گرفتن"),
  V("feel", "felt", "felt", "احساس کردن"),
  V("sleep", "slept", "slept", "خوابیدن"),
  V("keep", "kept", "kept", "نگه داشتن"),
  V("leave", "left", "left", "ترک کردن"),
  V("meet", "met", "met", "ملاقات کردن"),
  V("pay", "paid", "paid", "پرداخت کردن"),
  V("put", "put", "put", "گذاشتن"),
  V("cut", "cut", "cut", "بریدن"),
  V("sit", "sat", "sat", "نشستن"),
  V("stand", "stood", "stood", "ایستادن"),
  V("win", "won", "won", "بردن"),
  V("lose", "lost", "lost", "باختن"),
  V("break", "broke", "broken", "شکستن"),
  V("choose", "chose", "chosen", "انتخاب کردن"),
  V("forget", "forgot", "forgotten", "فراموش کردن"),
  V("beat", "beat", "beaten", "زدن، شکست دادن"),
  V("become", "became", "become", "شدن"),
  V("begin", "began", "begun", "شروع کردن"),
  V("bend", "bent", "bent", "خم شدن"),
  V("bet", "bet", "bet", "شرط بستن"),
  V("bite", "bit", "bitten", "گاز گرفتن"),
  V("blow", "blew", "blown", "فوت کردن"),
  V("build", "built", "built", "ساختن"),
  V("burn", "burnt", "burnt", "سوختن"),
  V("burst", "burst", "burst", "ترکیدن"),
  V("cost", "cost", "cost", "هزینه داشتن"),
  V("creep", "crept", "crept", "خزیدن"),
  V("deal", "dealt", "dealt", "معامله کردن"),
  V("dig", "dug", "dug", "کندن"),
  V("draw", "drew", "drawn", "نقاشی کردن"),
  V("dream", "dreamt", "dreamt", "خواب دیدن"),
  V("fall", "fell", "fallen", "افتادن"),
  V("feed", "fed", "fed", "غذا دادن"),
  V("fight", "fought", "fought", "جنگیدن"),
  V("find", "found", "found", "پیدا کردن"),
  V("fit", "fit", "fit", "اندازه بودن"),
  V("forbid", "forbade", "forbidden", "منع کردن"),
  V("forgive", "forgave", "forgiven", "بخشیدن"),
  V("freeze", "froze", "frozen", "یخ زدن"),
  V("grow", "grew", "grown", "رشد کردن"),
  V("hang", "hung", "hung", "آویزان شدن"),
  V("hear", "heard", "heard", "شنیدن"),
  V("hide", "hid", "hidden", "پنهان کردن"),
  V("hit", "hit", "hit", "زدن"),
  V("hold", "held", "held", "نگه داشتن"),
  V("hurt", "hurt", "hurt", "آسیب زدن"),
  V("kneel", "knelt", "knelt", "زانو زدن"),
  V("know", "knew", "known", "دانستن"),
  V("lay", "laid", "laid", "گذاشتن، دراز کشیدن"),
  V("lead", "led", "led", "رهبری کردن"),
  V("learn", "learned", "learned", "یاد گرفتن"),
  V("lend", "lent", "lent", "قرض دادن"),
  V("let", "let", "let", "اجازه دادن"),
  V("lie", "lay", "lain", "دراز کشیدن"),
  V("light", "lit", "lit", "روشن کردن"),
  V("mean", "meant", "meant", "معنی داشتن"),
  V("mistake", "mistook", "mistaken", "اشتباه گرفتن"),
  V("quit", "quit", "quit", "ترک کردن"),
  V("ride", "rode", "ridden", "سوار شدن"),
  V("ring", "rang", "rung", "زنگ زدن"),
  V("rise", "rose", "risen", "بلند شدن"),
  V("seek", "sought", "sought", "جست‌وجو کردن"),
  V("sell", "sold", "sold", "فروختن"),
  V("send", "sent", "sent", "فرستادن"),
  V("set", "set", "set", "قرار دادن"),
  V("shake", "shook", "shaken", "تکان دادن"),
  V("shine", "shone", "shone", "درخشیدن"),
  V("shoot", "shot", "shot", "شلیک کردن"),
  V("show", "showed", "shown", "نشان دادن"),
  V("shut", "shut", "shut", "بستن"),
  V("sink", "sank", "sunk", "غرق شدن"),
  V("slide", "slid", "slid", "سر خوردن"),
  V("smell", "smelt", "smelt", "بوییدن"),
  V("speed", "sped", "sped", "سرعت گرفتن"),
  V("spell", "spelt", "spelt", "هجی کردن"),
  V("spend", "spent", "spent", "خرج کردن"),
  V("spill", "spilt", "spilt", "ریختن"),
  V("split", "split", "split", "شکافتن"),
  V("spread", "spread", "spread", "پخش شدن"),
  V("steal", "stole", "stolen", "دزدیدن"),
  V("stick", "stuck", "stuck", "چسبیدن"),
  V("sting", "stung", "stung", "نیش زدن"),
  V("strike", "struck", "struck", "ضربه زدن"),
  V("swear", "swore", "sworn", "قسم خوردن"),
  V("sweep", "swept", "swept", "جارو کردن"),
  V("swing", "swung", "swung", "تاب خوردن"),
  V("tear", "tore", "torn", "پاره کردن"),
  V("tell", "told", "told", "گفتن"),
  V("throw", "threw", "thrown", "پرتاب کردن"),
  V("understand", "understood", "understood", "فهمیدن"),
  V("upset", "upset", "upset", "ناراحت کردن"),
  V("wake", "woke", "woken", "بیدار شدن"),
  V("wear", "wore", "worn", "پوشیدن"),
  V("weep", "wept", "wept", "گریه کردن"),
  V("arise", "arose", "arisen", "پیش آمدن"),
  V("broadcast", "broadcast", "broadcast", "پخش کردن"),
  V("flee", "fled", "fled", "فرار کردن"),
]

export const IRREGULAR_VERBS: IrregularVerb[] = [...IRREGULAR_VERBS_BASE, ...IRREGULAR_VERBS_MORE];;

export const IRREGULAR_PATTERNS = ["همه", "AAA", "ABB", "ABC", "ABA"] as const;

export const PATTERN_LABELS: Record<string, string> = {
  AAA: "هر سه شکل یکی (put–put–put)",
  ABB: "شکل دوم و سوم یکی (buy–bought–bought)",
  ABC: "هر سه شکل متفاوت (go–went–gone)",
  ABA: "شکل اول و سوم یکی (come–came–come)",
};

export function searchIrregular(q: string): IrregularVerb[] {
  const s = q.trim().toLowerCase();
  if (!s) return IRREGULAR_VERBS;
  return IRREGULAR_VERBS.filter((v) => v.b.includes(s) || v.p.includes(s) || v.pp.includes(s) || v.fa.includes(q.trim()));
}

/** پیدا کردن فعل بی‌قاعده از روی شکل اول، دوم یا سوم: «گذشته go» یا «went». */
export function findIrregular(q: string): IrregularVerb | undefined {
  const words = q.toLowerCase().match(/[a-z]+/g) ?? [];
  for (const w of words) {
    const hit = IRREGULAR_VERBS.find((v) => v.b === w || v.p === w || v.pp === w || v.p.split("/").includes(w));
    if (hit) return hit;
  }
  const fa = q.replace(/[a-z]/gi, "").trim();
  if (fa) {
    const hit = IRREGULAR_VERBS.find((v) => v.fa.includes(fa));
    if (hit) return hit;
  }
  return undefined;
}
