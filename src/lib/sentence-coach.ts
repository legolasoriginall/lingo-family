import { levenshtein } from "./advanced";

export type ErrorTag =
  | "ترتیب کلمات" | "زمان و فعل" | "حرف اضافه" | "حرف تعریف"
  | "امل" | "جمع" | "واژهٔ گمشده" | "واژهٔ اضافی";

export type Coaching = {
  score: number;
  tags: ErrorTag[];
  notes: string[];
  target: string;
  got: string;
  natural: string;
  passed: boolean;
  nextHint: string;
};

const NOTE: Record<ErrorTag, string> = {
  "ترتیب کلمات": "ترتیبِ برخی واژه‌ها با جملهٔ الگو فرق دارد؛ در انگلیسی جای فعل و قید و حرف اضافه ثابت‌تر است.",
  "زمان و فعل": "شکلِ فعل یا زمانِ جمله درست نیست؛ پیش از نوشتن مشخص کن منظور امروز، دیروز یا تجربه است.",
  "حرف اضافه": "حرف اضافه را با فعل یا اسمش قفل کن و یکجا حفظ کن (مثل depend on، interested in).",
  "حرف تعریف": "به a/an/the یا نبودِ آن دقت کن؛ «a/an» برای مفردِ شمارش‌پذیر و «the» برای منظورِ مشخص است.",
  "امل": "یک یا چند واژه نزدیک به شکل درست نوشته شده ولی املایش کامل نیست؛ حروف میانجی را چک کن.",
  "جمع": "پسوندِ جمع (-s/-es) را فراموش نکن، مخصوصاً بعد از عدد یا «many/some».",
  "واژهٔ گمشده": "یک یا چند واژهٔ کلیدیِ معنا در جمله‌ات نیامده است.",
  "واژهٔ اضافی": "واژه‌ای اضافه آمده که معنا یا ساختار را سنگین می‌کند.",
};

const STOP = new Set(["a", "an", "the", "i", "you", "he", "she", "it", "we", "they", "to", "of", "in", "on", "at", "for", "with", "and", "but", "is", "are", "am", "was", "were", "do", "does", "did"]);
const PREPS = ["in", "on", "at", "for", "to", "with", "of", "by", "from", "about", "into", "after", "before", "during"];
const IRREGULAR = new Set(["went", "had", "did", "saw", "took", "made", "got", "gave", "came", "wrote", "bought", "said", "ate", "drank", "felt", "found", "knew", "left", "met", "put", "ran", "sent", "sat", "spoke", "told", "thought", "understood", "wore", "won"]);
const IRREG_BASE: Record<string, string> = {
  go: "went", have: "had", do: "did", see: "saw", take: "took", make: "made", get: "got",
  give: "gave", come: "came", write: "wrote", buy: "bought", say: "said", eat: "ate",
  drink: "drank", feel: "felt", find: "found", know: "knew", leave: "left", meet: "met",
  run: "ran", send: "sent", sit: "sat", speak: "spoke", tell: "told", think: "thought",
  understand: "understood", wear: "wore", win: "won",
};

const norm = (s: string) => s.toLowerCase().replace(/[^a-z' -]/g, " ").replace(/\s+/g, " ").trim();
const toks = (s: string) => norm(s).split(" ").filter(Boolean);

/** تصحیح تشخیصیِ جملهٔ انگلیسیِ ساخته‌شده توسط زبان‌آموز در برابر الگوی درست. */
export function coachSentence(gotRaw: string, target: string, formula?: string, tip?: string): Coaching {
  const got = toks(gotRaw);
  const want = toks(target);
  const wantSet = new Set(want);
  const gotSet = new Set(got);
  const hits = want.filter((w) => gotSet.has(w)).length;
  const precision = got.length ? hits / got.length : 0;
  const recall = want.length ? hits / want.length : 0;
  const f1 = precision + recall ? (2 * precision * recall) / (precision + recall) : 0;
  const charSim = 1 - levenshtein(norm(gotRaw), norm(target)) / Math.max(norm(gotRaw).length, norm(target).length, 1);
  const score = Math.round(Math.max(f1, charSim * 0.95) * 100);
  const passed = score >= 78;

  const tags: ErrorTag[] = [];
  const notes: string[] = [];
  const add = (tag: ErrorTag, extra?: string) => {
    if (!tags.includes(tag)) { tags.push(tag); notes.push(extra ? `${NOTE[tag]} ${extra}` : NOTE[tag]); }
  };

  const missing = want.filter((w) => !gotSet.has(w));
  const extra = got.filter((w) => !wantSet.has(w));

  // irregular past/base confusion — checked first so the note is specific
  let irregularNote: string | undefined;
  for (const [base, past] of Object.entries(IRREG_BASE)) {
    if (wantSet.has(past) && gotSet.has(base) && !gotSet.has(past)) {
      irregularNote = `فعل «${base}» در گذشته «${past}» می‌شود.`;
      break;
    }
    if (wantSet.has(base) && gotSet.has(past) && !gotSet.has(base)) {
      irregularNote = `اینجا شکل «${base}» لازم است، نه «${past}».`;
      break;
    }
  }

  if (missing.length > 0) {
    const contentMissing = missing.filter((w) => !STOP.has(w));
    if (contentMissing.length) add("واژهٔ گمشده", `واژه‌های «${contentMissing.slice(0, 3).join("، ")}» در جملهٔ الگو هست.`);
    if (missing.some((w) => ["a", "an", "the"].includes(w))) add("حرف تعریف");
    const missingPrep = missing.filter((w) => PREPS.includes(w));
    if (missingPrep.length) add("حرف اضافه", `اینجا «${missingPrep[0]}» لازم است.`);
    const missingPlural = missing.filter((w) => /[a-z]+s$/.test(w) && !["is", "was", "does", "has", "this", "hus"].includes(w));
    if (missingPlural.length) add("جمع", `شکل جمع «${missingPlural[0]}» را بیاور.`);
    const pastTarget = want.some((w) => /ed$/.test(w) || IRREGULAR.has(w));
    if (pastTarget && !irregularNote && !got.some((w) => /ed$/.test(w) || IRREGULAR.has(w))) add("زمان و فعل", "جمله درگذشته است، فعل راگذشته کن.");
  }
  if (extra.length > 0) {
    const contentExtra = extra.filter((w) => !STOP.has(w));
    if (contentExtra.length) add("واژهٔ اضافی", `«${contentExtra.slice(0, 2).join("، ")}» در الگو نیست.`);
    const extraPrep = extra.filter((w) => PREPS.includes(w));
    const wantPrep = want.filter((w) => PREPS.includes(w));
    if (extraPrep.length && wantPrep.length && extraPrep.some((w) => !wantPrep.includes(w))) add("حرف اضافه");
  }
  if (irregularNote) add("زمان و فعل", irregularNote);
  // spelling near-miss
  for (const g of extra.filter((w) => w.length > 2)) {
    const near = missing.find((w) => w.length > 2 && levenshtein(g, w) <= 2);
    if (near) { add("امل", `«${g}» نزدیک به «${near}» است.`); break; }
  }
  // word order of shared content words
  const shared = want.filter((w) => gotSet.has(w) && !STOP.has(w));
  const positions = shared.map((w) => ({ w, i: want.indexOf(w), j: got.indexOf(w) }));
  let inversions = 0;
  for (let a = 0; a < positions.length; a++) for (let b = a + 1; b < positions.length; b++) {
    if (positions[a].i > positions[b].i && positions[a].j < positions[b].j) inversions++;
  }
  if (positions.length >= 3 && inversions >= 2) add("ترتیب کلمات");

  if (!tags.length && !passed) add("واژهٔ گمشده", "یک بار جملهٔ درست را بلند بخوان و دوباره بنویس.");

  const natural = target;
  const nextHint = passed
    ? "✅ عالی! حالا همین جمله را با لحجهٔ 🇺🇸 و 🇬🇧 بلند بگو تا دهانت به آن عادت کند."
    : `💡 الگو: ${formula || target}\n${tip || "قبل از نوشتن، ترتیبِ فکر را درست بچین."}`;

  return { score, tags, notes, target, got: gotRaw.trim(), natural, passed, nextHint };
}
