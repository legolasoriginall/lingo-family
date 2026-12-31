import type { TutorQuizQ } from "./tutor";
import { PHRASAL_VERBS, type PhrasalVerb } from "./phrasal-verbs";
import { CONFUSING_PAIRS } from "./confusing-words";
import { TENSE_QUIZ } from "./tenses12";
import { IRREGULAR_VERBS } from "./irregular-verbs";
import { MISTAKES } from "./mistakes";
import { COLLOCATIONS } from "./collocations";
import { PREPOSITIONS } from "./prepositions";
import { LINKING_WORDS } from "./linking-words";
import { VERB_PATTERNS, PATTERN_KINDS } from "./verb-patterns";
import { SENTENCE_BUILDERS } from "./sentence-builders";
import { WORD_FORMS } from "./word-formation";
import { SPELLING_ITEMS } from "./spelling";
import { MINIMAL_PAIRS } from "./minimal-pairs";
import { WRITING_TEMPLATES } from "./writing-templates";
import { READING_PASSAGES, type ReadingLevel } from "./reading-passages";
import { usUkQuiz } from "./us-vs-uk";
import { academicQuiz } from "./academic-words";
import { connectedQuiz } from "./connected-speech";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const sample = <T,>(arr: T[], n: number): T[] => shuffle(arr).slice(0, n);

const uniq = (items: string[]): string[] => {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const s of items) {
    const k = s.trim();
    if (!k || seen.has(k)) continue;
    seen.add(k);
    out.push(s);
  }
  return out;
};

/** Build 4 unique options with the correct answer placed at a random index. */
function makeOptions(correct: string, wrongPool: string[], n = 4): { options: string[]; answer: number } {
  const wrong = sample(uniq(wrongPool).filter((w) => w !== correct), Math.max(0, n - 1));
  const options = shuffle([correct, ...wrong]);
  const answer = options.indexOf(correct);
  return { options, answer: answer >= 0 ? answer : 0 };
}

const Q = (qEn: string, qFa: string, options: string[], answer: number, explainFa: string, bookFa: string, unitFa: string): TutorQuizQ => ({
  qEn, qFa, options, answer, explainFa, bookFa, unitFa, level: 0, pos: 0,
});

/** آزمون معنی فعل‌های عبارتی (۴ گزینه‌ای). */
export function phrasalQuiz(n = 5): TutorQuizQ[] {
  const faPool = Array.from(new Set(PHRASAL_VERBS.map((x) => x.fa)));
  return sample(PHRASAL_VERBS, n).map((p: PhrasalVerb) => {
    const { options, answer } = makeOptions(p.fa, faPool.filter((fa) => fa !== p.fa));
    return Q(
      `What does "${p.en}" mean?`,
      `«${p.en}» یعنی چه؟`,
      options,
      answer,
      `${p.en} = ${p.fa} (${p.meaning}) — مثال: ${p.exEn}`,
      "فعل‌های عبارتی 🧩",
      p.level,
    );
  });
}

/** آزمون کلمات گیج‌کننده: جای خالی را با کلمهٔ درست پر کن. */
export function confusingQuiz(n = 5): TutorQuizQ[] {
  return sample(CONFUSING_PAIRS, n).map((p) => {
    const pickA = Math.random() < 0.5;
    const target = pickA ? p.a : p.b;
    const other = pickA ? p.b : p.a;
    const blanked = target.exEn.replace(new RegExp(`\\b${target.w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i"), "___");
    const options = shuffle([p.a.w, p.b.w]);
    const sentence = blanked.includes("___") ? blanked : `${p.a.w} or ${p.b.w}: ___`;
    return Q(
      sentence,
      "کدام کلمه در جای خالی درست است؟",
      options,
      options.indexOf(target.w),
      `${p.a.w} = ${p.a.fa} • ${p.b.w} = ${p.b.fa} — ${p.tip}`,
      "کلمات گیج‌کننده 🔀",
      p.level,
    );
  });
}

/** آزمون ۱۲ زمان: شکل درست فعل را انتخاب کن. */
export function tenseQuiz(n = 5): TutorQuizQ[] {
  return sample(TENSE_QUIZ, n).map((t) =>
    Q(t.q, "زمان درست را انتخاب کن:", t.options, t.answer, t.explain, "۱۲ زمان 🕰️", "زمان‌ها"),
  );
}

/** آزمون افعال بی‌قاعده: شکل دوم یا سوم را انتخاب کن. */
export function irregularQuiz(n = 5): TutorQuizQ[] {
  return sample(IRREGULAR_VERBS, n).map((v) => {
    const askPast = Math.random() < 0.5;
    const target = askPast ? v.p : v.pp;
    const wrongPool = IRREGULAR_VERBS.filter((x) => x.b !== v.b && (askPast ? x.p : x.pp) !== target).map((x) => (askPast ? x.p : x.pp));
    const { options, answer } = makeOptions(target, wrongPool);
    return Q(
      askPast ? `Past simple of "${v.b}"?` : `Past participle (V3) of "${v.b}"?`,
      askPast ? `شکل دوم (گذشتهٔ سادهٔ) «${v.b}» چیست؟` : `شکل سوم «${v.b}» چیست؟`,
      options,
      answer,
      `${v.b} – ${v.p} – ${v.pp} (${v.fa})`,
      "افعال بی‌قاعده 📕",
      v.pattern,
    );
  });
}

/** آزمون اشتباه‌های رایج: کدام جمله درست است؟ */
export function mistakesQuiz(n = 5): TutorQuizQ[] {
  return sample(MISTAKES, n).map((m) => {
    const wrongPool = MISTAKES.filter((x) => x.right !== m.right && x.wrong !== m.wrong).map((x) => x.wrong);
    const { options, answer } = makeOptions(m.right, wrongPool);
    return Q(
      "Which sentence is correct?",
      "کدام جمله درست است؟",
      options,
      answer,
      `❌ ${m.wrong} → ✅ ${m.right} — ${m.fa}`,
      "اشتباه‌های رایج 🚫",
      m.cat,
    );
  });
}

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** آزمون هم‌نشینی: کدام ترکیب برای این معنی درست است؟ */
export function collocationQuiz(n = 5): TutorQuizQ[] {
  return sample(COLLOCATIONS, n).map((c) => {
    const wrongPool = COLLOCATIONS.filter((x) => x.verb !== c.verb && x.fa !== c.fa).map((x) => x.en);
    const { options, answer } = makeOptions(c.en, wrongPool);
    return Q(
      "Which collocation has this meaning?",
      `کدام ترکیب برای «${c.fa}» درست است؟`,
      options,
      answer,
      `${c.en} = ${c.fa} — ${c.exEn}`,
      "هم‌نشینی‌ها 🧱",
      c.verb,
    );
  });
}

/** آزمون حرف اضافه: کدام جمله درست است؟ */
export function prepositionQuiz(n = 5): TutorQuizQ[] {
  const pool = PREPOSITIONS.filter((p) => p.wrong && p.cat !== "زمان" && p.cat !== "مکان");
  const allWrong = PREPOSITIONS.filter((p) => p.wrong).map((p) => p.wrong as string);
  return sample(pool, n).map((p) => {
    const { options, answer } = makeOptions(p.exEn, allWrong.filter((w) => w !== p.wrong && w !== p.exEn));
    return Q(
      "Which sentence is correct?",
      "کدام جمله درست است؟",
      options,
      answer,
      `✅ ${p.exEn}\n❌ ${p.wrong}\n${p.tip ?? ""}`,
      "حرف اضافه 📍",
      p.cat,
    );
  });
}

/** آزمون کلمات ربط: جای خالی را با پیوند درست پر کن. */
export function linkingQuiz(n = 5): TutorQuizQ[] {
  const pool = LINKING_WORDS.map((l) => ({
    l,
    cloze: l.exEn.replace(new RegExp(`(^|[^a-z])${escapeRe(l.word)}([^a-z]|$)`, "i"), "$1___$2"),
  })).filter((x) => x.cloze.includes("___"));
  return sample(pool, n).map(({ l, cloze }) => {
    const wrongPool = LINKING_WORDS.filter((x) => x.cat !== l.cat && x.word !== l.word).map((x) => x.word);
    const { options, answer } = makeOptions(l.word, wrongPool);
    return Q(
      cloze,
      "کدام کلمهٔ ربط در جای خالی درست است؟",
      options,
      answer,
      `${l.word} = ${l.fa} — ${l.exEn} (${l.exFa})`,
      "کلمات ربط 🔗",
      l.cat,
    );
  });
}

/** آزمون الگوی فعل: کدام جمله درست است؟ */
export function verbPatternQuiz(n = 5): TutorQuizQ[] {
  const pool = VERB_PATTERNS.filter((v) => v.wrongEn);
  const wrongPool = pool.map((v) => v.wrongEn as string);
  return sample(pool, n).map((v) => {
    const { options, answer } = makeOptions(v.exEn, wrongPool.filter((w) => w !== v.wrongEn && w !== v.exEn));
    return Q(
      "Which sentence is correct?",
      `کدام جمله با «${v.verb}» درست است؟`,
      options,
      answer,
      `✅ ${v.exEn}\n❌ ${v.wrongEn}\n${v.note ?? v.form}`,
      "الگوی فعل 🧩",
      PATTERN_KINDS.find((k) => k.kind === v.kind)?.label ?? "",
    );
  });
}

/** آزمون ساختار جمله: کدام جمله از نظر ترتیب کلمات و گرامر درست است؟ */
export function sentenceQuiz(n = 5): TutorQuizQ[] {
  const pool = SENTENCE_BUILDERS.filter((b) => b.wrongEn);
  const wrongPool = pool.map((b) => b.wrongEn as string);
  return sample(pool, n).map((b) => {
    const { options, answer } = makeOptions(b.exEn, wrongPool.filter((w) => w !== b.wrongEn && w !== b.exEn));
    return Q(
      "Which sentence is correct?",
      `کدام جمله با الگوی «${b.fa}» درست است؟`,
      options,
      answer,
      `✅ ${b.exEn}\n❌ ${b.wrongEn}\nفرمول: ${b.formula}\n💡 ${b.tip}`,
      "ساختار جمله 🏗️",
      b.level,
    );
  });
}

/** آزمون ساخت واژه: معنی پیشوند/پسوند/ریشه در واژهٔ مشتق‌شده. */
export function wordFormQuiz(n = 5): TutorQuizQ[] {
  const used = new Set<string>();
  const faPool = Array.from(new Set(WORD_FORMS.map((x) => x.fa)));
  return sample(WORD_FORMS, n).map((w) => {
    const distractorPool = faPool.filter((fa) => fa !== w.fa && !used.has(fa));
    const { options, answer } = makeOptions(w.fa, distractorPool);
    used.add(w.fa);
    return Q(
      `What does "${w.en}" mean in "${w.derived}"?`,
      `«${w.en}» (${w.kind}) در واژهٔ «${w.derived}» چه معنی می‌دهد؟`,
      options,
      answer,
      `${w.base} + ${w.en} → ${w.derived} = ${w.derivedFa}\n${w.exEn}\n${w.exFa}${w.note ? `\n💡 ${w.note}` : ""}`,
      "ساخت واژه 🧬",
      w.kind,
    );
  });
}

/** آزمون املا: کدام شکل نوشتاری درست است؟ */
export function spellingQuiz(n = 5): TutorQuizQ[] {
  const pool = SPELLING_ITEMS.filter((s) => !/\s/.test(s.right) && !/\s/.test(s.wrong) && s.right !== s.wrong);
  const wrongPool = Array.from(new Set(pool.map((s) => s.wrong)));
  return sample(pool, n).map((s) => {
    const { options, answer } = makeOptions(s.right, wrongPool.filter((w) => w !== s.wrong && w !== s.right));
    return Q(
      `Which spelling is correct? (${s.fa})`,
      `املای درست «${s.fa}» کدام است؟`,
      options,
      answer,
      `✅ ${s.right}  ❌ ${s.wrong}\n${s.rule}\n${s.exEn} — ${s.exFa}`,
      "املای دشوار 🔤",
      s.kind,
    );
  });
}

/** آزمون حداقل جفت: کدام واژه با این تلفظ جفت می‌شود؟ */
export function minimalPairQuiz(n = 5): TutorQuizQ[] {
  const units = MINIMAL_PAIRS.flatMap((p) => p.pairs.map((w) => ({ p, ...w })));
  const used = new Set<string>();
  const picked: typeof units = [];
  for (const u of shuffle(units)) {
    if (used.has(u.a) || used.has(u.b)) continue;
    used.add(u.a); used.add(u.b);
    picked.push(u);
    if (picked.length >= n) break;
  }
  return picked.map((u) => {
    const side = Math.random() < 0.5 ? "a" : "b";
    const word = side === "a" ? u.a : u.b;
    const fa = side === "a" ? u.aFa : u.bFa;
    const partner = u.a === word ? u.b : u.a;
    const partnerFa = u.a === word ? u.bFa : u.aFa;
    // گزینه‌ها فقط واژه‌های واقعی با معنی خودشان هستند؛ جفت تلفظیِ همان واژه هرگز گزینه نیست
    // چون معنی متفاوتی دارد و سؤال «کدام واژه به معنی X است» را بی‌جواب می‌کند.
    const pool = units
      .filter((x) => x.a !== word && x.b !== word && x.a !== partner && x.b !== partner && x.aFa !== fa && x.bFa !== fa)
      .map((x) => (Math.random() < 0.5 ? x.a : x.b));
    const { options, answer } = makeOptions(word, pool);
    return Q(
      `Which word means "${fa}"?`,
      `کدام واژه به معنی «${fa}» است؟`,
      options,
      answer,
      `✅ ${word} = ${fa}\n👂 جفت تلفظی‌اش ${partner} (${partnerFa}) است — این دو فقط در ${u.p.a} / ${u.p.b} فرق دارند.\n⚠️ ${u.p.l1Tip}`,
      "تلفظ مقایسه‌ای 🎧",
      u.p.a + " / " + u.p.b,
    );
  });
}

/** آزمون عبارت‌های نوشتاری: کدام عبارت در قالب جای می‌گیرد؟ */
export function writingTemplateQuiz(n = 5): TutorQuizQ[] {
  const all = WRITING_TEMPLATES.flatMap((t) => t.phrases.map((phrase) => ({ t, phrase })));
  const used = new Set<string>();
  const picked: typeof all = [];
  for (const x of shuffle(all)) {
    if (used.has(x.phrase)) continue;
    used.add(x.phrase);
    picked.push(x);
    if (picked.length >= n) break;
  }
  return picked.map(({ t, phrase }) => {
    const inTemplate = t.template.includes(phrase);
    const cloze = inTemplate ? t.template.replace(phrase, "___") : "";
    const wrongPool = Array.from(new Set(WRITING_TEMPLATES.flatMap((x) => x.phrases)))
      .filter((p) => p !== phrase && !t.template.includes(p));
    const { options, answer } = makeOptions(phrase, wrongPool);
    return Q(
      inTemplate
        ? `Complete the sentence: ${cloze.split("\n").find((l) => l.includes("___")) ?? cloze}`
        : `Choose a useful phrase for: ${t.title}`,
      inTemplate
        ? `در قالب «${t.fa}» کدام عبارت در جای خالی درست است؟`
        : `کدام عبارت برای «${t.fa}» (${t.level}) مناسب است؟`,
      options,
      answer,
      `✅ ${phrase}\n${t.title}: ${t.when}\n💡 ${t.checklist[0]}`,
      "الگوی نوشتاری ✉️",
      t.cat,
    );
  });
}

/** آزمون درک مطلب از متن‌های درجه‌بندی‌شده. */
export function readingQuiz(n = 5, level?: ReadingLevel): TutorQuizQ[] {
  const pool = READING_PASSAGES.filter((p) => !level || p.level === level)
    .flatMap((p) => p.questions.map((q) => ({ p, q })));
  return sample(pool.length ? pool : READING_PASSAGES.flatMap((p) => p.questions.map((q) => ({ p, q }))), n)
    .map(({ p, q }) => Q(
      q.qEn, q.qFa, q.options, q.answer,
      `${q.explainFa}\n📖 از متن «${p.titleFa}» (${p.level})`,
      "درک مطلب 📖", `${p.level} • ${p.titleFa}`,
    ));
}

/** آزمون ترکیبی تطبیقی: یکی از ۲۰ دستهٔ موجود. */
export function mixedQuiz(n = 5): TutorQuizQ[] {
  const gens = [phrasalQuiz, confusingQuiz, tenseQuiz, irregularQuiz, mistakesQuiz, collocationQuiz,
    prepositionQuiz, linkingQuiz, verbPatternQuiz, sentenceQuiz, wordFormQuiz, spellingQuiz,
    minimalPairQuiz, writingTemplateQuiz, readingQuiz, usUkQuiz, academicQuiz, connectedQuiz];
  return sample(gens, Math.min(n, gens.length)).flatMap((g) => {
    if (g !== confusingQuiz) return g(1);
    const q = confusingQuiz(5)[0];
    const extras = sample(uniq(CONFUSING_PAIRS
      .filter((p) => !q.options.includes(p.a.w) && !q.options.includes(p.b.w))
      .flatMap((p) => [p.a.w, p.b.w])
      .filter((w) => !q.options.includes(w))), 2);
    const options = shuffle(uniq([...q.options, ...extras]));
    const answer = options.indexOf(q.options[q.answer]);
    return [{ ...q, options, answer: answer >= 0 ? answer : 0 }];
  });
}
