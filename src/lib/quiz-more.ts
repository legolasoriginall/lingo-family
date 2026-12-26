import type { TutorQuizQ } from "./tutor";
import { PHRASAL_VERBS, type PhrasalVerb } from "./phrasal-verbs";
import { CONFUSING_PAIRS } from "./confusing-words";
import { TENSE_QUIZ } from "./tenses12";
import { IRREGULAR_VERBS } from "./irregular-verbs";
import { MISTAKES } from "./mistakes";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const sample = <T,>(arr: T[], n: number): T[] => shuffle(arr).slice(0, n);

const Q = (qEn: string, qFa: string, options: string[], answer: number, explainFa: string, bookFa: string, unitFa: string): TutorQuizQ => ({
  qEn, qFa, options, answer, explainFa, bookFa, unitFa, level: 0, pos: 0,
});

/** آزمون معنی فعل‌های عبارتی (۴ گزینه‌ای). */
export function phrasalQuiz(n = 5): TutorQuizQ[] {
  return sample(PHRASAL_VERBS, n).map((p: PhrasalVerb) => {
    const wrong = sample(PHRASAL_VERBS.filter((x) => x.en !== p.en && x.fa !== p.fa), 3).map((x) => x.fa);
    const options = shuffle([p.fa, ...wrong]);
    return Q(
      `What does "${p.en}" mean?`,
      `«${p.en}» یعنی چه؟`,
      options,
      options.indexOf(p.fa),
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
    const pool = IRREGULAR_VERBS.filter((x) => x.b !== v.b && (askPast ? x.p : x.pp) !== target);
    const wrong = sample(pool, 3).map((x) => (askPast ? x.p : x.pp));
    const options = shuffle([target, ...wrong]);
    return Q(
      askPast ? `Past simple of "${v.b}"?` : `Past participle (V3) of "${v.b}"?`,
      askPast ? `شکل دوم (گذشتهٔ سادهٔ) «${v.b}» چیست؟` : `شکل سوم «${v.b}» چیست؟`,
      options,
      options.indexOf(target),
      `${v.b} – ${v.p} – ${v.pp} (${v.fa})`,
      "افعال بی‌قاعده 📕",
      v.pattern,
    );
  });
}

/** آزمون اشتباه‌های رایج: کدام جمله درست است؟ */
export function mistakesQuiz(n = 5): TutorQuizQ[] {
  return sample(MISTAKES, n).map((m) => {
    const wrong = sample(MISTAKES.filter((x) => x.right !== m.right && x.wrong !== m.wrong), 3).map((x) => x.wrong);
    const options = shuffle([m.right, ...wrong]);
    return Q(
      "Which sentence is correct?",
      "کدام جمله درست است؟",
      options,
      options.indexOf(m.right),
      `❌ ${m.wrong} → ✅ ${m.right} — ${m.fa}`,
      "اشتباه‌های رایج 🚫",
      m.cat,
    );
  });
}
