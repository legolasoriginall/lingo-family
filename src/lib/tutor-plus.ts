import { SEED_BOOKS } from "./family-data";
import { ALL_PACK_WORDS } from "./word-packs";
import { SITUATIONS } from "./situations";
import { ESSENTIAL_PHRASES } from "./essential-phrases";
import { MORE_PHRASES } from "./essential-phrases-more";
import { MORE2_PHRASES } from "./essential-phrases-more2";
import { IDIOMS } from "./idioms";
import { TRANSLATE_SENTENCES } from "./practice-data";
import { IRREGULAR_VERBS } from "./irregular-verbs";
import { STATS, faNum } from "./stats";
import { CORE_WORDS } from "./core-words";
import { ALL_TIPS } from "./study-tips-all";
import { EXAM_LEVELS } from "./mock-exams";
import { lintWriting } from "./writing-lint";
import { WORD_PACKS } from "./word-packs";
import { recommendLesson, type TutorOpts, type TutorReplyFull } from "./tutor";
import { tutorMastery } from "./tutor-mastery";
import { tutorRound5 } from "./tutor-round5";
import { tutorRound11 } from "./tutor-round11";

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
  MORE2_PHRASES.forEach((p) => add(p.en, p.fa, "/phrases", "جمله‌های کاربردی"));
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
    const link = { href: top.href, label: `${top.label} 🔗` };
    return {
      text: `🗣️ برای «${target}» این جمله‌ها را پیدا کردم:\n${lines}\n\n💡 ${ranked.length > 1 ? "نزدیک‌ترین را انتخاب کن؛ " : ""}جمله را ۵ بار بلند تکرار کن تا در ذهنت قفل شود.`,
      speakEn: top.en,
      link,
      chips: ["مثال بده 📚", "🗣️ جمله بساز", "🔁 تمرین ترجمه"],
      ctx: {
        kind: "topic",
        label: `${target} به انگلیسی`,
        summary: `🗣️ برای «${target}»:\n${lines}`,
        examples: ranked.map((x) => x.e.en),
        tip: "نزدیک‌ترین جمله را ۵ بار بلند تکرار کن تا در ذهنت قفل شود.",
        speakEn: top.en,
        link,
      },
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

  const summary = `🔬 «${sentence}»\n📏 ${faNum(wordCount)} کلمه • نوع: ${type} • زمان حدسی: ${tense}\n\n🧩 کلمه‌به‌کلمه:\n${lines.join("\n") || "—"}${unknown.length ? `\n❓ ناشناس: ${unknown.join("، ")}` : ""}${notes.length ? `\n\n🔎 نشانه‌های گرامری:\n${notes.map((n) => `• ${n}`).join("\n")}` : ""}`;
  const link = { href: "/sentence-builders", label: "الگوهای جمله‌سازی 🏗️" };
  return {
    text: `${summary}\n\n💡 حالا همین جمله را با فاعل خودت بازنویسی کن (مثلاً I / My friend) و بلند بگو.`,
    speakEn: sentence,
    link,
    chips: ["مثال بده 📚", "🗣️ جمله بساز", "🏗️ ساختار جمله"],
    ctx: {
      kind: "topic",
      label: `ساختار ${sentence}`,
      summary,
      examples: [sentence],
      tip: "همان الگو را با فاعل خودت (I / My friend) بازنویسی کن.",
      speakEn: sentence,
      link,
    },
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


/* ---------------- ۴) تصحیح نوشته ---------------- */

const FIX_TRIGGER =
  /(?:تصحیح|ویرایش|غلط.?یابی|غلط.?گیری)\s*(?:کن|کنید|کنم)?|چک\s*(?:کن|کنید)|متنم\s*را|نوشته.?ام\s*را|متن زیر|grammar check|check (?:my|this) (?:text|writing|english)/i;

function extractFixText(raw: string): string {
  const colon = raw.search(/[:：]/);
  let s = colon >= 0 ? raw.slice(colon + 1) : raw;
  if (colon < 0) {
    s = s
      .replace(/(?:لطفا|لطفاً)?\s*(?:تصحیح|ویرایش|غلط.?یابی|غلط.?گیری)\s*(?:کن|کنید|کنم)?/g, " ")
      .replace(/چک\s*(?:کن|کنید)/g, " ")
      .replace(/(?:این|یه)\s*(?:متن|نوشته|پاراگراف)\s*(?:را|رو)?/g, " ")
      .replace(/متنم\s*را|نوشته.?ام\s*را/g, " ")
      .replace(/متن زیر|grammar check|check (?:my|this) (?:text|writing|english)/gi, " ");
  }
  return s.replace(/[«»"]/g, " ").replace(/^(?:که|را|رو)\s+/, "").trim();
}

function textFix(raw: string): TutorReplyFull | null {
  if (!FIX_TRIGGER.test(raw)) return null;
  const text = extractFixText(raw);
  const latinWords = text.match(/[A-Za-z][A-Za-z'-]*/g) ?? [];
  if (latinWords.length < 3) {
    return {
      text: "🪄 آماده‌ام نوشته‌ات را تصحیح کنم! متن انگلیسی را بعد از دونقطه بنویس؛ مثلاً:\n«این متن را تصحیح کن: I am agree with you and I have 20 years old.»\nیا در صفحهٔ تصحیح‌گر، متن بلندت را پیست کن تا امتیاز، همهٔ نکته‌ها و نسخهٔ اصلاح‌شده را ببینی.",
      link: { href: "/writing-check", label: "تصحیح‌گر هوشمند نوشته 🪄" },
      chips: ["✍️ تمرین نوشتن", "🚫 اشتباه‌های رایج", "🧠 مرجع گرامر"],
      ctx: null,
    };
  }
  const r = lintWriting(text);
  const top = r.issues.slice(0, 4);
  const lines = top.map((i, n) => `${faNum(n + 1)}) ${i.right ? `❌ ${i.wrong} → ✅ ${i.right}` : `⚠️ ${i.wrong}`}\n   ${i.note}`);
  const more = r.issues.length > top.length ? `\n… و ${faNum(r.issues.length - top.length)} نکتهٔ دیگر در صفحهٔ تصحیح‌گر.` : "";
  const corrected = r.corrected.length > 320 ? r.corrected.slice(0, 320) + "…" : r.corrected;
  const head = r.issues.length
    ? `🪄 نوشته‌ات را بررسی کردم: امتیاز ${faNum(r.score)} از ۱۰۰ • ${faNum(r.issues.length)} نکته`
    : `🪄 نوشته‌ات را بررسی کردم: امتیاز ${faNum(r.score)} از ۱۰۰ • غلط واضحی پیدا نکردم! آفرین ✨`;
  return {
    text: `${head}\n\n${lines.join("\n")}${more}\n\n✅ نسخهٔ اصلاح‌شده:\n${corrected}\n\n💡 برای دیدن همهٔ نکته‌ها، کپی و شنیدن نسخهٔ درست، صفحهٔ تصحیح‌گر را باز کن.`,
    speakEn: r.corrected.slice(0, 400),
    link: { href: "/writing-check", label: "تصحیح‌گر هوشمند نوشته 🪄" },
    chips: ["✍️ تمرین نوشتن", "🚫 اشتباه‌های رایج", "🔁 تمرین ترجمه"],
    ctx: null,
  };
}

/* ---------------- ۵) مرور امروز ---------------- */

const SKILL_FA: Record<string, string> = {
  vocab: "واژگان و فعل‌های عبارتی",
  grammar: "گرامر و ساختار جمله",
  spelling: "املای دشوار",
  pronunciation: "تلفظ و جفت صداها",
  listening: "شنیداری و هم‌نشینی",
  reading: "درک مطلب",
  writing: "نوشتار و الگوها",
  usUk: "تفاوت آمریکایی/بریتانیایی",
  academic: "واژگان آکادمیک",
  connected: "گفتار پیوسته و آهنگ",
};
const SKILL_LINK: Record<string, string> = {
  vocab: "/phrasal-verbs", grammar: "/sentence-builders", spelling: "/spelling",
  pronunciation: "/minimal-pairs", listening: "/listening", reading: "/reading",
  writing: "/writing-templates", usUk: "/us-vs-uk", academic: "/academic-words", connected: "/connected-speech",
};

const REVIEW_TRIGGER =
  /(?:مرور|فلش.?کارت|کارت.?ها|لایتنر).{0,20}(?:امروز|سررسید|چی|کنم)|چی(?: رو| را)? مرور کنم|برنامهٔ? مرور|مرور هوشمند|due cards?/i;

function reviewToday(raw: string): TutorReplyFull | null {
  if (!REVIEW_TRIGGER.test(raw)) return null;

  let bookDue = 0, packDue = 0, bookTotal = 0, packTotal = 0, box0 = 0, tracked = 0;
  try {
    const l = JSON.parse(localStorage.getItem("lf_leitner") || "{}") as Record<string, { box?: number; next?: number }>;
    tracked = Object.keys(l).length;
    const now = Date.now();
    SEED_BOOKS.forEach((b) => b.units.forEach((u) => u.vocab.forEach((v) => {
      bookTotal++;
      const e = l[`${b.slug}:${v.en}`];
      if (!e || now >= (e.next ?? 0)) bookDue++;
      if (e && e.box === 0) box0++;
    })));
    WORD_PACKS.forEach((p) => p.words.forEach((v) => {
      packTotal++;
      const e = l[`pack:${p.id}:${v.en}`];
      if (!e || now >= (e.next ?? 0)) packDue++;
      if (e && e.box === 0) box0++;
    }));
  } catch { /* در سرور localStorage نیست */ }

  let weak: { key: string; pct: number; total: number } | null = null;
  try {
    const p = JSON.parse(localStorage.getItem("lf_learner_profile") || "{}") as { skills?: Record<string, { total?: number; correct?: number }> };
    for (const [k, v] of Object.entries(p.skills ?? {})) {
      const total = v.total ?? 0;
      if (total < 3) continue;
      const pct = Math.round(((v.correct ?? 0) / total) * 100);
      if (!weak || pct < weak.pct) weak = { key: k, pct, total };
    }
  } catch { /* ignore */ }

  const total = bookTotal + packTotal;
  const lines: string[] = [
    `📅 برنامهٔ مرور امروز (۱۰ دقیقه):`,
    `🃏 کارت‌های آمادهٔ مرور: ${faNum(bookDue)} از کتاب‌ها + ${faNum(packDue)} از بسته‌های موضوعی (از مجموع ${faNum(total)} کارت)`,
    tracked === 0
      ? `✨ هنوز هیچ کارتی مرور نکرده‌ای؛ امروز با ۱۰ کارت اول شروع کن تا موتور لایتنر راه بیفتد.`
      : `📦 ${faNum(box0)} کارت در جعبهٔ ۰ = یادت رفته؛ آن‌ها را اول مرور کن.`,
  ];
  if (weak) {
    const name = SKILL_FA[weak.key] ?? weak.key;
    lines.push(`🎯 ضعیف‌ترین مهارت ثبت‌شده: ${name} (${faNum(weak.pct)}٪ در ${faNum(weak.total)} سؤال)`);
    lines.push(`\nقدم‌ها:`);
    lines.push(`۱) ۳ دقیقه فلش‌کارت: دکمهٔ «فقط سررسیده‌ها» را بزن؛ هر کارت درست = یک جعبه بالاتر.`);
    lines.push(`۲) ۴ دقیقه: ۵ سؤال از «${name}» بزن تا همان ضعف کوچک‌تر شود.`);
    lines.push(`۳) ۳ دقیقه: یک دیکته یا ترجمهٔ کوتاه + یک نکتهٔ تازه.`);
  } else {
    lines.push(`🎯 هنوز آزمونی ثبت نشده تا ضعیف‌ترین مهارتت را بشناسم.`);
    lines.push(`\nقدم‌ها:`);
    lines.push(`۱) ۳ دقیقه فلش‌کارت: دکمهٔ «فقط سررسیده‌ها» را بزن.`);
    lines.push(`۲) ۴ دقیقه: «آزمون تطبیقی» ۵ سؤالی بده تا پروفایلت ساخته شود.`);
    lines.push(`۳) ۳ دقیقه: یک دیکتهٔ کوتاه از صفحهٔ دیکته.`);
  }

  return {
    text: lines.join("\n"),
    link: { href: "/flashcards", label: "شروع مرور کارت‌ها 🃏" },
    chips: ["آزمون تطبیقی 🎯", "📅 برنامه امروز", "💡 یه نکته بگو"],
    ctx: null,
  };
}


/* ---------------- ۶) برنامهٔ از صفر تا صد / معرفی تمرین‌های تازه ---------------- */

const ZERO_TRIGGER =
  /(?:از صفر|صفر تا صد|صفرتاصد|چطور (?:انگلیسی|زبان) یاد بگیرم|چگونه (?:انگلیسی|زبان) یاد بگیرم|روش (?:یادگیری|آموزش) انگلیسی|برنامهٔ? (?:یادگیری|مطالعه|آموزش))/;

function zeroToHero(raw: string, opts: TutorOpts): TutorReplyFull | null {
  if (/آزمون آزمایشی|آزمون سطح.?بندی|mock exam/i.test(raw)) {
    const level = opts.cefr ?? "A1";
    const known = EXAM_LEVELS.some((e) => e.id === level) ? level : "A1";
    return {
      text: `📋 آزمون آزمایشی ۲۰ سوالی (واژگان، گرامر، درک مطلب) در شش سطح A1–C2 آمده است.\n🎯 با سطح ثبت‌شدهٔ تو (${known}) شروع کن؛ نمرهٔ بالای ۶۰٪ یعنی آمادهٔ گام بعدی هستی.\n💡 پیشنهاد: هر دو هفته یک بار امتحان بده تا پیشرفتت را ببینی.`,
      link: { href: "/mock-exam", label: "شروع آزمون آزمایشی 📋" },
      chips: ["🎯 تعیین سطح", "🧭 من کجای مسیرم؟", "📅 مرور امروز"],
      ctx: null,
    };
  }
  if (/(?:تمرین|آموزش) صحبت|تشخیص گفتار|بلند بگم|تلفظم را بسنج/i.test(raw)) {
    return {
      text: `🎤 در صفحهٔ صحبت، ${faNum(STATS.speakingSentences)} جمله از کتاب‌ها و واژه‌نامه آماده است:\n۱) جمله را گوش بده و بلند تکرار کن.\n۲) میکروفون را روشن کن و همان جمله را بگو.\n۳) کلمه‌به‌کلمه می‌بینی کجا درست، کجا اشتباه یا جاافتاده است.\n💡 اگر میکروفون در دسترس نباشد، همان جمله‌ها را در صفحهٔ دیکته تمرین کن.`,
      link: { href: "/speaking", label: "رفتن به تمرین صحبت 🎤" },
      chips: ["🎧 دیکته", "🔊 تلفظ", "📅 مرور امروز"],
      ctx: null,
    };
  }
  if (!ZERO_TRIGGER.test(raw)) return null;

  let knownWords = 0;
  try {
    const arr = JSON.parse(localStorage.getItem("lf_core_known") || "[]");
    if (Array.isArray(arr)) knownWords = arr.length;
  } catch { /* سرور */ }
  const done = Object.keys(opts.done ?? {}).length;
  const day = Math.floor(Date.now() / 86400000);
  const tip = ALL_TIPS.length ? ALL_TIPS[day % ALL_TIPS.length] : null;

  const lines = [
    `🚀 نقشهٔ «از صفر تا صد» مخصوص تو:`,
    `📊 وضعیت فعلی: ${faNum(knownWords)} از ${faNum(CORE_WORDS.length)} واژهٔ طلایی بلدی • ${faNum(done)} از ${faNum(STATS.lessons)} درس خوانده‌ای• سطح: ${opts.cefr || "تعیین‌نشده"}`,
    ``,
    `🟢 ایستگاه ۱ (هفتهٔ ۱–۲) • الفبا، صداها و ۱۰۰ واژهٔ پایه`,
    `• روزانه ۱۰ واژه از باند ۱ «واژه‌های طلایی» + فونیکس و تلفظ.`,
    `• هدف: بتوانی خودت را معرفی کنی، بپرسی و جواب ساده بدهی.`,
    ``,
    `🔵 ایستگاه ۲ (هفتهٔ ۳–۸) • زندگی روزمره و جمله‌سازی`,
    `• باند ۲ و ۳ واژه‌ها + درس‌های A1/A2 + دیکته و ترجمه.`,
    `• هدف: برنامهٔ روز، خرید، رستوران و مکالمهٔ کوتاه بدون ترجمهٔ ذهنی.`,
    ``,
    `🟣 ایستگاه ۳ (ماه ۳–۶) • گرامر، شنیدن و صحبت`,
    `• ۱۲ زمان، الگوی جمله، درک مطلب شنیداری و تمرین صحبت با میکروفون.`,
    `• هدف: روایت گذشته، توضیح نظر و شرکت در جلسهٔ ساده.`,
    ``,
    `🟠 ایستگاه ۴ (ماه ۷ به بعد) • روانی و حرفه‌ای شدن`,
    `• آزمون آزمایشی CEFR تا C2، باند ۴ واژه‌های قدرت، تصحیح‌گر نوشته و متن‌های B2–C2.`,
    `• هدف: نوشتن ایمیل، بحث دربارهٔ موضوعات روز و آمادگی آزمون.`,
    ``,
    `⏱️ فرمول روزانهٔ ۱۵ دقیقه: ۵ واژهٔ تازه + ۵ دقیقه گوش دادن + ۱ جملهٔ نوشته‌شده + تیک مأموریت روزانه.`,
  ];
  if (tip) lines.push(`\n💡 نکتهٔ امروز (${tip.cat}): ${tip.t} — ${tip.d}`);

  return {
    text: lines.join("\n"),
    link: { href: "/core-words", label: "شروع با واژه‌های طلایی 💎" },
    chips: ["🎯 تعیین سطح", "🗓️ مأموریت روزانه", "📋 آزمون آزمایشی"],
    ctx: null,
  };
}

/* ---------------- نقطهٔ ورود ---------------- */

export function tutorPlus(raw: string, opts: TutorOpts = {}): TutorReplyFull | null {
  return tutorRound11(raw, opts)
    ?? tutorRound5(raw, opts)
    ?? tutorMastery(raw, opts)
    ?? phraseReply(raw)
    ?? textFix(raw)
    ?? reviewToday(raw)
    ?? sentenceLab(raw)
    ?? zeroToHero(raw, opts)
    ?? whereAmI(raw, opts);
}

