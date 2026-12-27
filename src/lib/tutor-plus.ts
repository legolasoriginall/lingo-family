import { SEED_BOOKS } from "./family-data";
import { ALL_PACK_WORDS } from "./word-packs";
import { SITUATIONS } from "./situations";
import { ESSENTIAL_PHRASES } from "./essential-phrases";
import { MORE_PHRASES } from "./essential-phrases-more";
import { IDIOMS } from "./idioms";
import { TRANSLATE_SENTENCES } from "./practice-data";
import { IRREGULAR_VERBS } from "./irregular-verbs";
import { STATS, faNum } from "./stats";
import { recommendLesson, type TutorOpts, type TutorReplyFull } from "./tutor";

/**
 * توانایی‌های تکمیلی «استاد هوهو»:
 * ۱) «چطور بگم ...؟» — جست‌وجوی معنایی در همهٔ جمله‌های موجود (ترجمه، موقعیت‌ها، عبارت‌ها، اصطلاح‌ها)
 * ۲) «این جمله را تحلیل کن» — کالبدشکافی کلمه‌به‌کلمه + نشانه‌های گرامری + زمان حدسی
 * ۳) «من کجای مسیرم؟» — موقعیت یادگیرنده + قدم بعدی + سه کار مشخص
 * این ماژول در انتهای smartAnswer صدا زده می‌شود؛ پس هیچ intent قبلی را سایه نمی‌اندازد.
 */

/* ---------------- یکسان‌سازی و توکن‌سازی فارسی ---------------- */

function faNorm(s: string): string {
  return s
    .replace(/[\u200c\u200e\u200f]/g, " ")
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/ة/g, "ه")
    .replace(/[أإآ]/g, "ا")
    .replace(/بلیت/g, "بلیط")
    .replace(/[\u064B-\u0652\u0670]/g, "")
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[^آ-یa-zA-Z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const STOP = new Set([
  "از", "به", "با", "که", "را", "رو", "در", "برای", "این", "آن", "یه", "یک", "و", "یا",
  "من", "تو", "او", "ما", "شما", "اون", "است", "هست", "بود", "شد", "میشه", "می", "خوام",
  "کن", "کنم", "کنی", "کنه", "کنید", "بگم", "بگو", "بگویم", "بگیم", "بگید", "چطور",
  "چجوری", "چگونه", "چطوری", "چی", "چیه", "چیست", "انگلیسی", "انگلیسیش", "انگلیسی‌اش",
  "ترجمه", "معنی", "یعنی", "لطفا", "لطفاً", "دارم", "داره", "میخوام", "می‌خوام", "خواهم",
  "می‌شه", "می‌شود", "بشه", "شود", "کرد", "کردن", "چکار", "چیکار", "حالا", "دیگه",
]);

function contentTokens(s: string): string[] {
  return faNorm(s).split(" ").filter((t) => t.length >= 2 && !STOP.has(t));
}

/* ---------------- پیکرهٔ جمله‌های دوزبانه ---------------- */

type Entry = { en: string; fa: string; href: string; label: string; toks: Set<string>; norm: string; enToks: Set<string> };

const EN_STOP = new Set(["a", "an", "the", "is", "am", "are", "was", "were", "be", "to", "of", "in", "on", "at", "and", "or", "but", "i", "you", "he", "she", "it", "we", "they", "this", "that", "there", "my", "your", "his", "her", "its", "our", "their", "do", "does", "did", "have", "has", "had", "will", "would", "can", "could", "should", "not"]);

let CORPUS: Entry[] | null = null;

function corpus(): Entry[] {
  if (CORPUS) return CORPUS;
  const list: Entry[] = [];
  const seen = new Set<string>();
  const add = (en: string, fa: string, href: string, label: string) => {
    const e = en.trim(), f = fa.trim();
    if (!e || !f) return;
    const key = e.toLowerCase().replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim();
    if (!key || seen.has(key)) return;
    seen.add(key);
    const enToks = new Set(e.toLowerCase().match(/[a-z]+/g)?.filter((w) => w.length > 1 && !EN_STOP.has(w)) ?? []);
    list.push({ en: e, fa: f, href, label, toks: new Set(contentTokens(f)), norm: faNorm(f), enToks });
  };
  TRANSLATE_SENTENCES.forEach((s) => add(s.en, s.fa, "/translate", "تمرین ترجمه"));
  SITUATIONS.forEach((s) => s.lines.forEach((l) => add(l.en, l.fa, "/situations", `موقعیت «${s.titleFa}»`)));
  ESSENTIAL_PHRASES.forEach((p) => add(p.en, p.fa, "/phrases", "جمله‌های کاربردی"));
  MORE_PHRASES.forEach((p) => add(p.en, p.fa, "/phrases", "جمله‌های کاربردی"));
  IDIOMS.forEach((i) => add(i.en, i.fa, "/idioms", "اصطلاح‌ها"));
  CORPUS = list;
  return list;
}

function scoreEntry(qToks: string[], qNorm: string, e: Entry): number {
  let total = 0, hit = 0;
  for (const t of qToks) {
    total += t.length;
    if (e.toks.has(t)) { hit += t.length; continue; }
    if (t.length >= 4) {
      let part = 0;
      for (const x of e.toks) {
        if (x.length >= 3 && (x.startsWith(t) || t.startsWith(x) || x.includes(t))) part = Math.max(part, 0.75);
      }
      hit += t.length * part;
    }
  }
  let s = total ? hit / total : 0;
  if (qNorm.length >= 4 && e.norm.includes(qNorm)) s += 0.3;
  return s;
}

/* ---------------- واژه‌نامهٔ دوطرفه (فارسی ← انگلیسی) ---------------- */

type WordEntry = { en: string; fa: string };

let WORDS: WordEntry[] | null = null;

function words(): WordEntry[] {
  if (WORDS) return WORDS;
  const map = new Map<string, WordEntry>();
  const add = (w: WordEntry) => {
    const k = w.en.toLowerCase();
    if (k && !map.has(k)) map.set(k, w);
  };
  SEED_BOOKS.forEach((b) => b.units.forEach((u) => u.vocab.forEach((v) => add({ en: v.en, fa: v.fa }))));
  ALL_PACK_WORDS.forEach((w) => add({ en: w.en, fa: w.fa }));
  WORDS = [...map.values()];
  return WORDS;
}

/* ---------------- ۱) «چطور بگم ...؟» ---------------- */

const HOW_TRIGGER =
  /(?:چطور|چجوری|چگونه|چطوری)\s*(?:بگم|بگویم|بنویسم|بگیم|بگید)|به\s*انگلیسی|انگلیسی(?:ش|اش|\s*ش)?\s*(?:چی(?:ه|ست|میشه|می‌شه))|how\s+(?:do|can|should|would)\s+(?:i|you|we)\s+say|(?:ترجمه|معنی)\s*(?:کن|کنید|کنم)/i;

function extractTarget(raw: string): string {
  let s = ` ${raw.replace(/[\u200c\u200e\u200f]/g, " ")} `;
  const strip: RegExp[] = [
    /(?:چطور|چجوری|چگونه|چطوری)\s*(?:بگم|بگویم|بنویسم|بگیم|بگید)/g,
    /(?:به|در)\s*انگلیسی/g,
    /انگلیسی(?:ش|اش)?/g,
    /\bhow\s+(?:do|can|should|would)\s+(?:i|you|we)\s+say\b/gi,
    /\bin\s+english\b/gi,
    /چی\s*(?:ه|ست|میشه|می‌شه)|چطوره?/g,
    /(?:ترجمه(?:ٔ|ه)?|معنی|یعنی)\s*(?:کن|کنید|کنم)?/g,
    /\b(?:please|لطفا|لطفاً)\b/g,
    /(?:^|\s)(?:که|را|رو)(?=\s|$)/g,
  ];
  for (const re of strip) s = s.replace(re, " ");
  return s.replace(/[؟?!.,،;:«»"']/g, " ").replace(/\s+/g, " ").trim().replace(/^(?:که|از|در)\s+/, "");
}

function phraseReply(raw: string): TutorReplyFull | null {
  if (!HOW_TRIGGER.test(raw)) return null;
  const target = extractTarget(raw);
  if (!target) return null;
  const hasFa = /[آ-ی]/.test(target);
  const qToks = hasFa ? contentTokens(target) : [];
  if (hasFa && !qToks.length) return null;
  const qNorm = hasFa ? faNorm(target) : "";

  const ranked = corpus()
    .map((e) => ({ e, s: scoreEntry(qToks, qNorm, e) }))
    .filter((x) => x.s >= 0.5)
    .sort((a, b) => b.s - a.s || a.e.en.length - b.e.en.length)
    .slice(0, 3);

  if (ranked.length) {
    const top = ranked[0].e;
    const lines = ranked.map((x, i) => `${faNum(i + 1)}) ${x.e.en}\n   ${x.e.fa}`).join("\n");
    return {
      text: `🗣️ برای «${target}» این جمله‌ها را پیدا کردم:\n${lines}\n\n💡 ${ranked.length > 1 ? "نزدیک‌ترین را انتخاب کن؛ " : ""}جمله را ۵ بار بلند تکرار کن تا در ذهنت قفل شود.`,
      speakEn: top.en,
      link: { href: top.href, label: `${top.label} 🔗` },
      chips: ["🔁 تمرین ترجمه", "📖 دیکشنری تصویری", "🗣️ «ممنون» به انگلیسی چی میشه؟"],
      ctx: null,
    };
  }

  // جهت دوم: «ترجمه کن / معنی <جملهٔ انگلیسی>» → جست‌وجو در جمله‌های انگلیسی
  const enAll = target.toLowerCase().match(/[a-z]+/g) ?? [];
  const enWords = enAll.filter((w) => w.length > 1 && !EN_STOP.has(w));
  if (enAll.length >= 2 && enWords.length >= 1 && /(?:ترجمه|معنی)\s*(?:کن|کنید|کنم)|how\s+(?:do|can|should)\s+(?:i|you)\s+say/i.test(raw)) {
    const enRanked = corpus()
      .map((e) => {
        let hit = 0;
        for (const w of enWords) if (e.enToks.has(w)) hit++;
        return { e, s: hit / enWords.length };
      })
      .filter((x) => x.s >= 0.5)
      .sort((a, b) => b.s - a.s || a.e.en.length - b.e.en.length)
      .slice(0, 3);
    if (enRanked.length) {
      const top = enRanked[0].e;
      return {
        text: `🌐 ترجمهٔ «${target}»:\n${enRanked.map((x, i) => `${faNum(i + 1)}) ${x.e.en}\n   ${x.e.fa}`).join("\n")}\n\n💡 نزدیک‌ترین جمله را بخوان و کلمه‌های تازه‌اش را در دیکشنری ببین.`,
        speakEn: top.en,
        link: { href: top.href, label: `${top.label} 🔗` },
        chips: ["🔁 تمرین ترجمه", "📖 دیکشنری تصویری", "🗣️ «ممنون» به انگلیسی چی میشه؟"],
        ctx: null,
      };
    }
  }

  // هیچ جملهٔ کاملی نبود: کلمه‌به‌کلمه از واژه‌نامه پیشنهاد بده
  const found: { fa: string; en: string }[] = [];
  for (const t of qToks) {
    let best: { en: string; fa: string; n: number } | null = null;
    for (const w of words()) {
      const wf = faNorm(w.fa);
      if (!wf) continue;
      if (wf === t || wf.split(" ").includes(t)) {
        if (!best || wf.length < best.n) best = { en: w.en, fa: w.fa, n: wf.length };
      }
    }
    if (best && !found.some((f) => f.en === best!.en)) found.push({ en: best.en, fa: best.fa });
  }

  if (found.length) {
    return {
      text: `🗣️ جملهٔ دقیق «${target}» را در مجموعه پیدا نکردم، اما این کلمه‌ها را دارم:\n${found.map((f) => `• ${f.fa} → ${f.en}`).join("\n")}\n\nبا همین کلمه‌ها جمله بساز؛ اگر جملهٔ کامل‌تری خواستی، در صفحهٔ تمرین ترجمه جست‌وجو کن.`,
      speakEn: found.map((f) => f.en).join(", "),
      link: { href: "/translate", label: "تمرین ترجمه 🔁" },
      chips: ["📖 دیکشنری تصویری", "🔁 تمرین ترجمه", "🗣️ «ممنون» به انگلیسی چی میشه؟"],
      ctx: null,
    };
  }

  return null;
}

/* ---------------- ۲) کالبدشکافی جمله ---------------- */

const BE_FORMS = new Set(["am", "is", "are", "was", "were", "be", "been", "being"]);
const AUX_FORMS = new Set(["do", "does", "did"]);
const MODAL_FORMS = new Set(["will", "would", "can", "could", "should", "must", "may", "might", "shall"]);
const WH_WORDS = new Set(["what", "who", "where", "when", "why", "how", "which", "whose", "whom"]);
const SUBJECTS = new Set(["i", "you", "he", "she", "it", "we", "they", "this", "that", "these", "those", "there"]);
const SPECIAL_MEANINGS: Record<string, string> = {
  is: "بودن (فعل to be)", am: "بودن (فعل to be)", are: "بودن (فعل to be)",
  was: "بود (گذشتهٔ to be)", were: "بودند (گذشتهٔ to be)", be: "بودن", been: "قسمت سوم be",
  has: "داشتن (سوم شخص)", have: "داشتن", had: "داشت (گذشته/قسمت سوم)",
  does: "انجام دادن (کمکی/سوم شخص)", do: "انجام دادن (کمکی)", did: "انجام داد (گذشته/کمکی)",
  done: "قسمت سوم do", not: "نه (منفی‌ساز)", "n't": "نه (منفی‌ساز)",
  a: "یک (حرف تعریف نامعین)", an: "یک (حرف تعریف نامعین)", the: "حرف تعریف معرفه",
  i: "من", you: "تو / شما", he: "او (مرد)", she: "او (زن)", it: "آن", we: "ما", they: "آن‌ها",
  my: "مال من", your: "مال تو", his: "مال او", her: "مال او / او را", its: "مال آن",
  our: "مال ما", their: "مال آن‌ها", this: "این", that: "آن", these: "این‌ها", those: "آن‌ها",
  in: "در", on: "روی", at: "در/به (نقطهٔ دقیق)", to: "به / به سوی", for: "برای",
  with: "با", from: "از", of: "از / مالِ", and: "و", but: "اما", or: "یا",
  very: "خیلی", really: "واقعاً", please: "لطفاً", yes: "بله", no: "نه",
};

const CONTRACTIONS: Record<string, string> = {
  "don't": "do + not (منفی حال ساده)", "doesn't": "does + not (منفی حال ساده)", "didn't": "did + not (منفی گذشته)",
  "isn't": "is + not", "aren't": "are + not", "wasn't": "was + not", "weren't": "were + not",
  "can't": "can + not (نمی‌تواند)", "couldn't": "could + not", "won't": "will + not", "wouldn't": "would + not",
  "shouldn't": "should + not", "haven't": "have + not", "hasn't": "has + not", "hadn't": "had + not",
  "i'm": "I am", "i've": "I have", "i'll": "I will", "i'd": "I would / I had",
  "you're": "you are", "you've": "you have", "you'll": "you will", "he's": "he is / he has",
  "she's": "she is / she has", "it's": "it is / it has", "we're": "we are", "they're": "they are",
  "that's": "that is", "there's": "there is", "let's": "let us",
};

function meaningOf(tok: string): string | null {
  if (SPECIAL_MEANINGS[tok]) return SPECIAL_MEANINGS[tok];
  if (CONTRACTIONS[tok]) return CONTRACTIONS[tok];
  const irrBase = IRREGULAR_VERBS.find((v) => v.b === tok);
  if (irrBase) return irrBase.fa;
  const ws = words();
  const exact = ws.find((w) => w.en.toLowerCase() === tok);
  if (exact) return exact.fa;
  const irr = IRREGULAR_VERBS.find((v) => v.p.split("/").includes(tok) || v.pp === tok);
  if (irr) return `${tok === irr.pp ? "قسمت سوم" : "گذشته"}ٔ ${irr.b} = ${irr.fa}`;
  const bases = [
    tok.replace(/ies$/, "y"), tok.replace(/es$/, ""), tok.replace(/s$/, ""),
    tok.replace(/ed$/, ""), tok.replace(/ed$/, "e"), tok.replace(/ing$/, ""),
    tok.replace(/ing$/, "e"), tok.replace(/ing$/, "e").replace(/(.)\1$/, "$1"),
  ];
  for (const b of bases) {
    if (b.length < 2 || b === tok) continue;
    const hit = ws.find((w) => w.en.toLowerCase() === b);
    if (hit) return `${hit.fa} (شکل تغییریافتهٔ ${b})`;
  }
  return null;
}

function guessTense(t: string[]): string {
  const has = (x: string) => t.includes(x);
  const ing = t.some((w) => /ing$/.test(w) && w.length > 4);
  const ed = t.some((w) => /ed$/.test(w) && w.length > 3);
  const v3 = t.some((w) => IRREGULAR_VERBS.some((v) => v.pp === w));
  if (has("will") || has("'ll")) return "آیندهٔ ساده (will + فعل ساده)";
  if (has("would")) return "شرطی / آینده در گذشته (would + فعل ساده)";
  if (has("had") && (v3 || ed)) return "گذشتهٔ کامل (had + قسمت سوم)";
  if ((has("have") || has("has")) && (v3 || ed)) return "حال کامل (have/has + قسمت سوم)";
  if ((has("was") || has("were")) && ing) return "گذشتهٔ استمراری (was/were + ing)";
  if ((has("am") || has("is") || has("are")) && ing) return "حال استمراری (am/is/are + ing)";
  if (has("did")) return "گذشتهٔ ساده با did (سوال یا منفی)";
  if (has("was") || has("were")) return "گذشتهٔ ساده (فعل to be)";
  if (has("am") || has("is") || has("are")) return "حال ساده (فعل to be)";
  if (has("do") || has("does")) return "حال ساده با do/does (سوال یا منفی)";
  if (ed) return "گذشتهٔ ساده (فعل + ed)";
  if (t.some((w) => /s$/.test(w) && w.length > 3 && w !== "is" && w !== "was")) return "حال ساده (سوم شخص مفرد با s)";
  return "حال ساده یا امر";
}

function sentenceType(raw: string, t: string[]): string {
  const isQ = raw.trim().endsWith("?");
  const neg = t.some((w) => w === "not" || w.endsWith("n't"));
  if (isQ) return WH_WORDS.has(t[0] ?? "") ? "سوال با کلمهٔ پرسشی (Wh-question)" : "سوال بله/خیر";
  if (neg) return "جملهٔ منفی";
  const imperatives = ["open", "close", "sit", "stand", "go", "come", "take", "give", "put", "listen", "read", "write", "turn", "stop", "wait", "look", "help", "call", "tell", "show", "bring"];
  if (t[0] && !SUBJECTS.has(t[0]) && imperatives.includes(t[0])) return "امر (Imperative)";
  return "جملهٔ خبری";
}

function extractEnglish(raw: string): string {
  const matches = raw.match(/[A-Za-z][A-Za-z'’-]*(?:[ \t,;:]+[A-Za-z][A-Za-z'’-]*)*[.!?]?/g);
  if (!matches) return "";
  return matches.map((s) => s.trim()).sort((a, b) => b.split(/\s+/).length - a.split(/\s+/).length)[0] ?? "";
}

const LAB_TRIGGER =
  /(?:تحلیل|کالبدشکافی|آنالیز)(?:\s*کن)?|(?:این|یه)\s*جمله\s*(?:را|رو)?\s*(?:تحلیل|بررسی)|ساختار\s*(?:این\s*)?جمله|جمله\s*رو\s*بررسی|(?:بررسی|بازبینی)\s*(?:این\s*)?(?:جمله|متن)/i;

function sentenceLab(raw: string): TutorReplyFull | null {
  if (!LAB_TRIGGER.test(raw)) return null;
  const sentence = extractEnglish(raw);
  if (!sentence || sentence.split(/\s+/).length < 2) return null;
  const t = (sentence.toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g) ?? []);
  if (!t.length) return null;

  const lines: string[] = [];
  const unknown: string[] = [];
  for (const w of t) {
    const m = meaningOf(w);
    if (m) lines.push(`• ${w} → ${m}`);
    else unknown.push(w);
  }

  const notes: string[] = [];
  if (t.some((w) => BE_FORMS.has(w))) notes.push("فعل to be (am/is/are/was/were) → برای توصیف، هویت، سن و مکان.");
  if (t.some((w) => AUX_FORMS.has(w))) notes.push("فعل کمکی do/does/did → برای سوال، منفی یا تأکید؛ بعد از آن فعل ساده می‌آید.");
  if (t.some((w) => MODAL_FORMS.has(w))) notes.push("فعل وجهی (will/can/should/must...) → بعد از آن فعل ساده می‌آید، نه to.");
  if (t.some((w) => /ing$/.test(w) && w.length > 4)) notes.push("شکل ing → حال استمراری (بعد از am/is/are) یا اسم/صفت.");
  if (t.some((w) => /ed$/.test(w) && w.length > 3)) notes.push("شکل ed → گذشتهٔ ساده یا قسمت سوم فعل.");
  if (t.some((w) => w.endsWith("n't") || w === "not")) notes.push("نشانهٔ منفی‌سازی: not / n't.");
  if (WH_WORDS.has(t[0] ?? "")) notes.push(`کلمهٔ پرسشی ${t[0]} در ابتدای جمله → سوال Wh؛ بعد از آن فعل کمکی + فاعل + فعل اصلی.`);

  const type = sentenceType(sentence, t);
  const tense = guessTense(t);
  const wordCount = sentence.split(/\s+/).filter(Boolean).length;

  return {
    text: `🔬 کالبدشکافی جمله:
«${sentence}»
📏 ${faNum(wordCount)} کلمه • نوع: ${type} • زمان حدسی: ${tense}

🧩 کلمه‌به‌کلمه:
${lines.join("\n") || "—"}${unknown.length ? `\n❓ ناشناس: ${unknown.join("، ")}` : ""}
${notes.length ? `\n🔎 نشانه‌های گرامری:\n${notes.map((n) => `• ${n}`).join("\n")}` : ""}

💡 حالا همین جمله را با فاعل خودت بازنویسی کن (مثلاً I / My friend) و بلند بگو.`,
    speakEn: sentence,
    link: { href: "/sentence-builders", label: "الگوهای جمله‌سازی 🏗️" },
    chips: ["🏗️ ساختار جمله", "🕰️ ۱۲ زمان", "از من آزمون بگیر 📝"],
    ctx: null,
  };
}

/* ---------------- ۳) «من کجای مسیرم؟» ---------------- */

const WHERE_TRIGGER =
  /(?:کجای|کجا(?:م| هستم)|چقدر (?:راه|مانده|پیش)|چی(?:کار| کار) کنم|چه کاری کنم|از کجا (?:شروع|آغاز)|قدم بعدی|بعد از این|حالا چی(?:کار)?|باید چی(?:کار)? کنم|چطور شروع کنم)/;

function whereAmI(raw: string, opts: TutorOpts): TutorReplyFull | null {
  if (!WHERE_TRIGGER.test(raw)) return null;
  const done = Object.keys(opts.done ?? {}).length;
  const pct = STATS.lessons ? Math.round((done / STATS.lessons) * 100) : 0;
  const pick = recommendLesson(opts.done ?? {}, opts.cefr);
  const level = opts.cefr || "هنوز تعیین نشده";
  const steps = [
    `۱) همین حالا درس «${pick.titleFa}» از «${pick.bookFa}» را باز کن و ۱۰ دقیقه تدریس قدم‌به‌قدم را ببین.`,
    done < 5
      ? "۲) پنج واژهٔ درس را با فلش‌کارت حفظ کن و هر کدام را سه بار بلند بگو."
      : "۲) واژه‌های درس امروز را با فلش‌کارت مرور کن و جمله‌ای با هر کدام بساز.",
    "۳) آخر شب پنج سوال از همان درس بده تا در حافظه‌ات قفل شود.",
  ];
  return {
    text: `🧭 موقعیت تو در مسیر:
🎯 سطح: ${level} • ✅ ${faNum(done)} درس از ${faNum(STATS.lessons)} (${faNum(pct)}٪)
📚 قدم بعدی: «${pick.titleFa}» — ${pick.bookFa}${pick.review ? " (مرور)" : ""}
${steps.join("\n")}${!opts.cefr && done === 0 ? "\n\n💡 اگر سطحت را نمی‌دانی، اول ۳ دقیقه تعیین سطح بده تا مسیر دقیقاً از ایستگاه خودت شروع شود." : ""}`,
    link: { href: `/learn/${pick.level * 100 + pick.pos}`, label: `رفتن به درس «${pick.titleFa}» 📖` },
    chips: ["🎯 تعیین سطح", "📅 برنامه امروز", "از من آزمون بگیر 📝"],
    ctx: null,
  };
}

/* ---------------- نقطهٔ ورود ---------------- */

export function tutorPlus(raw: string, opts: TutorOpts = {}): TutorReplyFull | null {
  return phraseReply(raw) ?? sentenceLab(raw) ?? whereAmI(raw, opts);
}
