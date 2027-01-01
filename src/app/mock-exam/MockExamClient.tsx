"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { EXAM_LEVELS, EXAM_PASS_SCORE, EXAM_QUESTION_COUNT, buildExam, examSkillFa, examVerdict, type ExamLevel, type ExamQ, type ExamSkill } from "@/lib/mock-exams";
import type { SeedBook } from "@/lib/family-types";
import { addXP } from "@/lib/client";
import { useClientValue, useStoredValue, writeStored } from "@/lib/browser";
import { faNum } from "@/lib/stats";
import { adaptiveQuestionCount, difficultyLabel, getAdaptiveLevel, recordAdaptiveScore, type Difficulty } from "@/lib/adaptive";

const LEVEL_STYLE: Record<ExamLevel, string> = {
  A1: "from-emerald-400 to-teal-600",
  A2: "from-sky-400 to-blue-600",
  B1: "from-violet-400 to-purple-600",
  B2: "from-amber-400 to-orange-600",
  C1: "from-rose-400 to-pink-600",
  C2: "from-slate-700 to-indigo-900",
};

const SKILLS: ExamSkill[] = ["vocab", "grammar", "reading"];

export default function MockExamClient({ books }: { books: SeedBook[] }) {
  const [level, setLevel] = useState<ExamLevel | null>(null);
  const [questions, setQuestions] = useState<ExamQ[]>([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [done, setDone] = useState(false);

  const bestRaw = useStoredValue("lf_mock_best");
  const best = useMemo<Record<string, number>>(() => {
    try { return JSON.parse(bestRaw || "{}"); } catch { return {}; }
  }, [bestRaw]);
  const adaptive = useClientValue<Difficulty>(() => getAdaptiveLevel(), "normal");
  const examCount = adaptiveQuestionCount(EXAM_QUESTION_COUNT, adaptive);

  const start = (lv: ExamLevel) => {
    setLevel(lv);
    setQuestions(buildExam(lv, books, examCount, adaptive));
    setIndex(0);
    setAnswers({});
    setDone(false);
  };

  const current = questions[index];
  const answered = answers[index] !== undefined;

  const finish = () => {
    const correct = questions.filter((q, i) => answers[i] === q.answer).length;
    const pct = questions.length ? Math.round((correct / questions.length) * 100) : 0;
    if (level) {
      const prev = Number(best[level] || 0);
      if (pct > prev) writeStored("lf_mock_best", JSON.stringify({ ...best, [level]: pct }));
    }
    recordAdaptiveScore(correct, questions.length);
    addXP(5, "mock-exam");
    setDone(true);
  };

  const next = () => {
    if (index >= questions.length - 1) finish();
    else setIndex((i) => i + 1);
  };

  const backToLevels = () => {
    setLevel(null);
    setQuestions([]);
    setDone(false);
    setAnswers({});
  };

  /* ---------------- انتخاب سطح ---------------- */
  if (!level) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-black text-center">🧪 آزمون‌های سطح‌بندی‌شده</h1>
        <p className="text-center text-slate-500 text-sm mt-1">
          برای هر سطح CEFR یک آزمون {faNum(examCount)} سؤالی؛ نمرهٔ بالای {faNum(EXAM_PASS_SCORE)}٪ یعنی آمادهٔ سطح بعد. سؤال‌ها از درس‌ها، واژه‌ها و متن‌های همین اپ ساخته می‌شوند.
        </p>
        <div className="mt-3 flex justify-center">
          <span data-testid="adaptive-level" className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-[11px] font-black">
            🎚️ سطح فعلی: {difficultyLabel(adaptive)} • {faNum(examCount)} سوال
          </span>
        </div>

        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {EXAM_LEVELS.map((lv) => {
            const score = Number(best[lv.id] || 0);
            return (
              <button
                key={lv.id}
                onClick={() => start(lv.id)}
                className="text-right bg-white rounded-3xl border shadow p-5 card-hover"
              >
                <div className={`w-16 h-16 rounded-2xl grid place-items-center text-2xl font-black text-white shadow-lg bg-gradient-to-br ${LEVEL_STYLE[lv.id]}`}>
                  {lv.id}
                </div>
                <div className="mt-3 font-black text-lg">{lv.titleFa}</div>
                <div className="text-[12px] text-slate-500 mt-1 leading-6">{lv.descFa}</div>
                <div className="mt-3 flex items-center justify-between text-[11px] font-black">
                  <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-600">{faNum(examCount)} سؤال</span>
                  {score > 0 ? (
                    <span className={`px-2 py-1 rounded-full ${score >= 80 ? "bg-emerald-50 text-emerald-700" : score >= EXAM_PASS_SCORE ? "bg-amber-50 text-amber-700" : "bg-rose-50 text-rose-600"}`}>
                      بهترین نمره: {faNum(score)}٪
                    </span>
                  ) : (
                    <span className="px-2 py-1 rounded-full bg-indigo-50 text-indigo-600">شروع کن ➜</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-6 rounded-3xl bg-indigo-50 border border-indigo-100 p-5 text-[13px] leading-7">
          <div className="font-black mb-1">📌 نکته‌های آزمون</div>
          <ul className="list-disc pr-5 space-y-1">
            <li>بدون زمان‌سنج و بدون کمک‌گرفتن جواب بده تا نمرهٔ واقعی‌ات را ببینی.</li>
            <li>هر سطح شامل واژگان، گرامر و درک مطلب است؛ در پایان می‌بینی کدام مهارت ضعیف‌تر بوده.</li>
            <li>نمرهٔ هر سطح در همین مرورگر ذخیره می‌شود و می‌توانی بعداً بهترش کنی.</li>
          </ul>
        </div>

        <div className="mt-6 text-center flex gap-2 justify-center flex-wrap">
          <Link href="/placement" className="px-6 py-3 rounded-2xl bg-white border font-black">🎯 تعیین سطح سریع</Link>
          <Link href="/journey" className="px-6 py-3 rounded-2xl bg-white border font-black">🧭 مسیر A1 تا C2</Link>
          <Link href="/review" className="px-6 py-3 rounded-2xl bg-white border font-black">📝 آزمون جامع</Link>
        </div>
      </div>
    );
  }

  /* ---------------- نتیجه ---------------- */
  if (done) {
    const correct = questions.filter((q, i) => answers[i] === q.answer).length;
    const pct = questions.length ? Math.round((correct / questions.length) * 100) : 0;
    const verdict = examVerdict(pct);
    const wrong = questions.map((q, i) => ({ q, i, picked: answers[i] })).filter((x) => x.picked !== x.q.answer);
    const toneClass = verdict.tone === "good" ? "bg-emerald-50 border-emerald-200 text-emerald-800" : verdict.tone === "ok" ? "bg-amber-50 border-amber-200 text-amber-800" : "bg-rose-50 border-rose-200 text-rose-700";

    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-white rounded-3xl border shadow p-6 text-center">
          <div className="text-[11px] font-black text-slate-400">نتیجهٔ آزمون {level}</div>
          <div className={`mt-3 mx-auto w-28 h-28 rounded-full grid place-items-center text-3xl font-black text-white ${pct >= 80 ? "bg-emerald-500" : pct >= EXAM_PASS_SCORE ? "bg-amber-500" : "bg-rose-500"}`}>
            {faNum(pct)}٪
          </div>
          <div className="mt-3 font-black text-xl">{verdict.titleFa}</div>
          <div className="text-[13px] text-slate-600 mt-1 leading-7">{verdict.noteFa}</div>
          <div className="mt-2 text-[12px] text-slate-500">
            {faNum(correct)} پاسخ درست از {faNum(questions.length)} سؤال
          </div>
        </div>

        <div className="mt-4 bg-white rounded-3xl border shadow p-5">
          <div className="font-black mb-3">📊 مهارت‌ها</div>
          <div className="space-y-3">
            {SKILLS.map((sk) => {
              const qs = questions.map((q, i) => ({ q, i })).filter((x) => x.q.skill === sk);
              if (!qs.length) return null;
              const right = qs.filter((x) => answers[x.i] === x.q.answer).length;
              const p = Math.round((right / qs.length) * 100);
              return (
                <div key={sk}>
                  <div className="flex items-center justify-between text-[12px] font-black mb-1">
                    <span>{examSkillFa(sk)}</span>
                    <span className="text-slate-500">{faNum(right)} از {faNum(qs.length)} • {faNum(p)}٪</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                    <div className={`h-full rounded-full ${p >= 80 ? "bg-emerald-500" : p >= 60 ? "bg-amber-500" : "bg-rose-500"}`} style={{ width: `${p}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {wrong.length > 0 && (
          <div className="mt-4 bg-white rounded-3xl border shadow p-5">
            <div className="font-black mb-3">🔎 مرور اشتباه‌ها ({faNum(wrong.length)})</div>
            <div className="space-y-3">
              {wrong.map(({ q, i, picked }) => (
                <div key={q.id} className="rounded-2xl border border-slate-100 bg-slate-50/60 p-3">
                  <div className="text-[10px] font-black text-slate-400">{faNum(i + 1)} • {examSkillFa(q.skill)} • {q.source}</div>
                  <div className="font-black text-[13.5px] mt-1">{q.qFa}</div>
                  <div className="font-en text-[12px] text-slate-500" dir="ltr" style={{ textAlign: "left" }}>{q.qEn}</div>
                  <div className="mt-2 text-[12px] space-y-1">
                    {picked !== undefined && picked >= 0 && (
                      <div className="text-rose-600">❌ پاسخ تو: <span className="font-en" dir="ltr">{q.options[picked]}</span></div>
                    )}
                    <div className="text-emerald-700">✅ پاسخ درست: <span className="font-en" dir="ltr">{q.options[q.answer]}</span></div>
                    <div className="text-slate-600 leading-6">💡 {q.explainFa}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-4 flex gap-2 flex-wrap justify-center">
          <button onClick={() => start(level)} className="px-6 py-3 rounded-2xl btn-magic text-white font-black">دوبارهٔ همین سطح ↻</button>
          <button onClick={backToLevels} className="px-6 py-3 rounded-2xl bg-white border font-black">سطح دیگر 🧪</button>
          <Link href="/tutor" className="px-6 py-3 rounded-2xl bg-white border font-black">تحلیل با معلم 🦉</Link>
          <Link href="/tips" className="px-6 py-3 rounded-2xl bg-white border font-black">نکته‌های مطالعه 💡</Link>
        </div>
      </div>
    );
  }

  /* ---------------- در حال آزمون ---------------- */
  if (!current) return null;
  const progress = Math.round(((index + (answered ? 1 : 0)) / questions.length) * 100);

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="font-black text-lg">🧪 آزمون {level}</div>
        <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-black">🎚️ {difficultyLabel(adaptive)}</span>
        <button onClick={backToLevels} className="text-[11px] font-black text-slate-500 bg-white border px-3 py-1.5 rounded-xl">انصراف</button>
      </div>

      <div className="mt-3 flex items-center gap-3">
        <div className="flex-1 h-2.5 rounded-full bg-slate-100 overflow-hidden">
          <div className="h-full rounded-full bg-gradient-to-l from-indigo-500 to-fuchsia-500 transition-all" style={{ width: `${progress}%` }} />
        </div>
        <div className="text-[11px] font-black text-slate-500 whitespace-nowrap">{faNum(index + 1)} از {faNum(questions.length)}</div>
      </div>

      <div className="mt-4 bg-white rounded-3xl border shadow p-5">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600">{examSkillFa(current.skill)}</span>
          <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">{current.source}</span>
        </div>
        <div className="mt-3 font-black text-[16px] leading-8">{current.qFa}</div>
        <div className="font-en text-[13px] text-slate-500 mt-1" dir="ltr" style={{ textAlign: "left" }}>{current.qEn}</div>

        <div className="mt-4 grid gap-2">
          {current.options.map((opt, j) => {
            const picked = answers[index] === j;
            return (
              <button
                key={j}
                onClick={() => setAnswers((a) => ({ ...a, [index]: j }))}
                className={`text-right px-4 py-3 rounded-2xl border font-black text-[13px] transition ${picked ? "bg-indigo-50 border-indigo-400 text-indigo-800" : "bg-white border-slate-200 hover:border-indigo-300"}`}
              >
                <span className="inline-block w-6 h-6 rounded-lg bg-slate-100 text-slate-500 text-[11px] text-center leading-6 ml-1">{faNum(j + 1)}</span>
                <span className="font-en" dir="ltr">{opt}</span>
              </button>
            );
          })}
        </div>

        <button
          onClick={next}
          disabled={!answered}
          className={`mt-4 w-full py-3 rounded-2xl font-black ${answered ? "btn-magic text-white" : "bg-slate-100 text-slate-400"}`}
        >
          {index >= questions.length - 1 ? "پایان آزمون و دیدن نتیجه 🏁" : "سؤال بعدی ➜"}
        </button>
      </div>

      <div className="mt-4 text-center text-[11px] text-slate-400">
        سؤال‌ها از درس‌ها، واژه‌ها و متن‌های خواندنی همین اپ انتخاب می‌شوند • بدون محدودیت زمان
      </div>
    </div>
  );
}
