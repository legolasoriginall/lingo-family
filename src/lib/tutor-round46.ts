import { IRREGULAR_VERBS } from "./irregular-verbs";
import { TENSES12 } from "./tenses12";
import { COLLOCATIONS } from "./collocations";
import { PREPOSITIONS } from "./prepositions";
import { MISTAKES } from "./mistakes";
import type { TutorReply, TutorQuizQ } from "./tutor";

function shuffle<T>(a: T[]): T[] { const x = [...a]; for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; }

/** یک آزمون ۵ سؤالی ترکیبی (واژه + گرامر + تلفظ + املا + هم‌نشینی) — تمرین ۵ دقیقه‌ای روزانه. */
function buildMixedQuiz(): TutorQuizQ[] {
  const out: TutorQuizQ[] = [];
  // ۱) فعل بی‌قاعده
  const v = shuffle(IRREGULAR_VERBS.filter((x) => x.pattern !== "AAA"))[0];
  if (v) {
    const correct = v.p;
    const opts = shuffle([correct, v.pp, v.b, shuffle(IRREGULAR_VERBS)[0]?.p ?? "go"]);
    out.push({ qEn: `${v.b} → ___ (past)`, qFa: `گذشتهٔ سادهٔ فعل «${v.b}» (${v.fa}) چیست؟`, options: opts, answer: opts.indexOf(correct), explainFa: `✅ ${v.b} → ${v.p} → ${v.pp}`, bookFa: "تمرین ۵ دقیقه‌ای ⏱️", unitFa: "فعل بی‌قاعده", level: 0, pos: 0 });
  }
  // ۲) زمان
  const t = shuffle(TENSES12)[0];
  if (t) {
    const opts = shuffle([t.fa, ...shuffle(TENSES12).slice(0, 3).map((x) => x.fa)]);
    out.push({ qEn: t.formula.pos, qFa: `فرمول «${t.formula.pos}» به کدام زمان تعلق دارد؟`, options: opts, answer: opts.indexOf(t.fa), explainFa: `✅ ${t.fa} (${t.en})`, bookFa: "تمرین ۵ دقیقه‌ای ⏱️", unitFa: "زمان", level: 0, pos: 0 });
  }
  // ۳) حرف اضافه
  const p = shuffle(PREPOSITIONS)[0];
  if (p) {
    const wrong = shuffle(PREPOSITIONS.filter((x) => x.cat === p.cat && x.head !== p.head)).slice(0, 3).map((x) => x.head);
    const opts = shuffle([p.head, ...wrong]);
    out.push({ qEn: p.exEn.replace(p.head, "___"), qFa: `جای خالی: «${p.exFa}» — ${p.head} یا چیز دیگر؟`, options: opts, answer: opts.indexOf(p.head), explainFa: `✅ ${p.head} = ${p.fa}`, bookFa: "تمرین ۵ دقیقه‌ای ⏱️", unitFa: "حرف اضافه", level: 0, pos: 0 });
  }
  // ۴) هم‌نشینی
  const c = shuffle(COLLOCATIONS)[0];
  if (c) {
    const wrong = shuffle(COLLOCATIONS.filter((x) => x.verb === c.verb && x.en !== c.en)).slice(0, 3).map((x) => x.en);
    const opts = shuffle([c.en, ...wrong]);
    out.push({ qEn: `${c.verb} + ___ = ${c.fa}`, qFa: `هم‌نشینی درست با «${c.verb}» که معنی «${c.fa}» دهد کدام است؟`, options: opts, answer: opts.indexOf(c.en), explainFa: `✅ ${c.en} — ${c.exEn}`, bookFa: "تمرین ۵ دقیقه‌ای ⏱️", unitFa: "هم‌نشینی", level: 0, pos: 0 });
  }
  // ۵) اشتباه رایج
  const m = shuffle(MISTAKES)[0];
  if (m) {
    const opts = shuffle([m.right, m.wrong, shuffle(MISTAKES)[0]?.right ?? m.right, shuffle(MISTAKES)[1]?.right ?? m.right]);
    out.push({ qEn: `Which is correct?`, qFa: `کدام جمله درست است؟ (${m.fa})`, options: opts, answer: opts.indexOf(m.right), explainFa: `✅ ${m.right}\n❌ ${m.wrong}\n💡 ${m.tip}`, bookFa: "تمرین ۵ دقیقه‌ای ⏱️", unitFa: "اشتباه رایج", level: 0, pos: 0 });
  }
  return out;
}

export function tutorRound46(raw: string): TutorReply | null {
  const q = raw.replace(/\u200c/g, " ").trim();
  if (!q) return null;
  if (!/تمرین (?:۵|5) دقیقه|چالش (?:روزانه|روز)|daily challenge|تمرین سریع|تمرین ترکیبی|پنج دقیقه/i.test(q)) return null;
  const quiz = buildMixedQuiz();
  if (quiz.length < 4) return null;
  return {
    text: "⏱️ تمرین ۵ دقیقه‌ای روزانه\nپنج سؤال ترکیبی (فعل بی‌قاعده، زمان، حرف اضافه، هم‌نشینی، اشتباه رایج). با دکمه یا کلید ۱ تا ۴ جواب بده!",
    startQuiz: quiz,
    link: { href: "/quiz", label: "آزمون‌های بیشتر 📝" },
    chips: ["از من آزمون بگیر 📝", "💡 یه نکته بگو", "🧭 من کجای مسیرم؟"],
  };
}
