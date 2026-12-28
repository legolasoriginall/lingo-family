import type { IrregularVerb, IrregularPattern } from "./irregular-verbs";

const patternOf = (b: string, p: string, pp: string): IrregularPattern =>
  b === p && p === pp ? "AAA" : p === pp ? "ABB" : b === pp ? "ABA" : "ABC";

const V = (b: string, p: string, pp: string, fa: string): IrregularVerb => ({ b, p, pp, fa, pattern: patternOf(b, p, pp) });

/** ۳۰ فعل بی‌قاعدهٔ تازه — مکمل ۱۲۲ فعل فعلی (جمعاً ۱۵۲). */
export const IRREGULAR_VERBS_MORE: IrregularVerb[] = [
  V("awake", "awoke", "awoken", "بیدار شدن"),
  V("bear", "bore", "borne", "تحمل کردن / به دنیا آوردن"),
  V("bind", "bound", "bound", "بستن"),
  V("bleed", "bled", "bled", "خونریزی کردن"),
  V("breed", "bred", "bred", "پرورش دادن"),
  V("cling", "clung", "clung", "چسبیدن"),
  V("grind", "ground", "ground", "آسیاب کردن"),
  V("lean", "leant", "leant", "خم شدن / تکیه دادن"),
  V("leap", "leapt", "leapt", "پریدن"),
  V("shrink", "shrank", "shrunk", "آب رفتن"),
  V("spit", "spat", "spat", "تف کردن"),
  V("spring", "sprang", "sprung", "جهیدن"),
  V("strive", "strove", "striven", "تلاش کردن"),
  V("swell", "swelled", "swollen", "ورم کردن"),
  V("tread", "trod", "trodden", "پا گذاشتن"),
  V("weave", "wove", "woven", "بافتن"),
  V("wind", "wound", "wound", "پیچیدن"),
  V("withdraw", "withdrew", "withdrawn", "عقب کشیدن / برداشت کردن"),
  V("withhold", "withheld", "withheld", "بازداشتن"),
  V("withstand", "withstood", "withstood", "تحمل کردن"),
  V("wring", "wrung", "wrung", "چلاندن"),
  V("overtake", "overtook", "overtaken", "سبقت گرفتن"),
  V("overcome", "overcame", "overcome", "غلبه کردن"),
  V("undergo", "underwent", "undergone", "متحمل شدن"),
  V("uphold", "upheld", "upheld", "حمایت کردن"),
  V("mislead", "misled", "misled", "گمراه کردن"),
  V("prove", "proved", "proven", "اثبات کردن"),
  V("sew", "sewed", "sewn", "دوختن"),
  V("stink", "stank", "stunk", "بو دادن"),
  V("shed", "shed", "shed", "ریختن (اشک / خون)"),
];
