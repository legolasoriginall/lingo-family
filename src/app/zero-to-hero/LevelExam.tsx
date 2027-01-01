"use client";
import { useEffect, useMemo, useState } from "react";
import { HERO_LESSONS, HERO_LEVELS, type HeroLevel, type HeroQuiz } from "@/lib/hero-course";
import { faNum } from "@/lib/fa-num";

const EXAM_ASKED_KEY = "lf-hero-exam-asked-v1";
// TypeScript-only test hook: allows a script to fill asked questions before render.
export function setExamAsked(level: HeroLevel, asked: string[]): void {
  try {
    if (typeof window === "undefined") return;
    const all = readExamAsked();
    all[level] = asked;
    localStorage.setItem(EXAM_ASKED_KEY, JSON.stringify(all));
  } catch { /* ignore */ }
}

function readExamAsked(): Record<string, string[]> {
  try {
    const raw = typeof window !== "undefined" ? localStorage.getItem(EXAM_ASKED_KEY) : null;
    const obj = raw ? JSON.parse(raw) : {};
    return obj && typeof obj === "object" ? (obj as Record<string, string[]>) : {};
  } catch {
    return {};
  }
}

function recordExamAsked(level: HeroLevel, qs: HeroQuiz[]): void {
  if (typeof window === "undefined") return;
  try {
    const all = readExamAsked();
    const prev = Array.isArray(all[level]) ? all[level] : [];
    const merged = Array.from(new Set([...prev, ...qs.map((q) => q.q)]));
    const total = lessonQuestionsForLevel(level).length;
    all[level] = merged.length >= total ? qs.map((q) => q.q) : merged;
    localStorage.setItem(EXAM_ASKED_KEY, JSON.stringify(all));
  } catch { /* ignore */ }
}

function lessonQuestionsForLevel(level: HeroLevel): HeroQuiz[] {
  return HERO_LESSONS.filter((l) => l.level === level).flatMap((l) => l.quiz);
}

export function LevelExam({ level, onPass, onClose }: { level: HeroLevel; onPass: () => void; onClose: () => void; setAsked?: (qId: string) => void }) {
  const pool = useMemo(() => lessonQuestionsForLevel(level), [level]);
  const [asked, setAsked] = useState<Set<string>>(() => new Set());
  const [askedReady, setAskedReady] = useState(false);

  // سؤال‌های پرسیده‌شده فقط بعد از mount خوانده می‌شوند تا رندر سرور و کلاینت یکی بماند.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => {
    const all = readExamAsked();
    setAsked(new Set(Array.isArray(all[level]) ? all[level] : []));
    setAskedReady(true);
  }, [level]);

  const questions = useMemo(() => {
    const fresh = pool.filter((q) => !asked.has(q.q));
    const selected: HeroQuiz[] = fresh.length >= pool.length ? pool : fresh;
    return selected.length ? selected : pool.slice(0, Math.max(1, pool.length));
  }, [pool, asked]);

  useEffect(() => { if (askedReady) recordExamAsked(level, questions); }, [askedReady, level, questions]);

  const [picked, setPicked] = useState<Record<number, number>>({});
  const examDone = Object.keys(picked).length === questions.length;
  const correct = questions.filter((q, i) => picked[i] === q.answer).length;
  const pass = examDone && correct >= Math.ceil(questions.length * 2 / 3);
  const nextLevel = HERO_LEVELS[HERO_LEVELS.findIndex((l) => l.level === level) + 1]?.level;

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setPicked({}); }, [level, questions]);
  useEffect(() => { if (pass) onPass(); }, [pass, onPass]);

  return (
    <div className="rounded-3xl border-2 border-indigo-200 bg-indigo-50/40 p-5 space-y-3">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <h2 className="font-black">🏅 آزمون پایان سطح {level}</h2>
        <button onClick={onClose} className="text-xs font-black text-slate-500">بستن ✕</button>
      </div>
      {questions.length === 0 ? (
        <p className="text-sm text-slate-500">برای این سطح سؤالی تعریف نشده.</p>
      ) : (
        questions.map((q, i) => (
          <div key={i} className="rounded-2xl border bg-white p-3">
            <p className="text-sm font-bold leading-7">{faNum(i + 1)}. {q.q}</p>
            <div className="mt-2 grid sm:grid-cols-2 gap-2">
              {q.options.map((o, j) => (
                <button key={j} disabled={picked[i] !== undefined} onClick={() => setPicked({ ...picked, [i]: j })}
                  className={`text-right rounded-xl border px-3 py-2 text-xs font-en ${picked[i] === undefined ? "border-slate-200 hover:bg-slate-50" : j === q.answer ? "border-emerald-400 bg-emerald-50" : picked[i] === j ? "border-rose-300 bg-rose-50" : "border-slate-200 text-slate-400"}`} dir="ltr">{o}</button>
              ))}
            </div>
            {picked[i] !== undefined && (
              <p className={`mt-2 text-xs leading-6 ${picked[i] === q.answer ? "text-emerald-700" : "text-rose-700"}`}>
                {picked[i] === q.answer ? "✅ درست!" : "❌ اشتباه — دلیل: "}{q.explain}
              </p>
            )}
          </div>
        ))
      )}
      {examDone && (
        <div className="space-y-2">
          <p className={`text-sm font-black ${pass ? "text-emerald-700" : "text-rose-700"}`}>
            {pass ? `✅ قبول شدی! ${nextLevel ? `سطح ${nextLevel} باز شد.` : "همهٔ سطح‌ها را تمام کردی!"}` : `نتیجه: ${faNum(correct)} از ${faNum(questions.length)}. درس‌ها را مرور کن و دوباره بیا.`}
          </p>
          {!pass && (
            <div className="space-y-2">
              {questions.map((q, i) => {
                const chosen = picked[i];
                const isCorrect = chosen === q.answer;
                if (isCorrect) return null;
                return (
                  <div key={i} className="rounded-xl border bg-rose-50 p-2 text-xs">
                    <p className="font-bold leading-6">{faNum(i + 1)}. {q.q}</p>
                    <p className="text-rose-600">پاسخ شما: {q.options[chosen ?? -1] ?? "—"}</p>
                    <p className="text-emerald-700">پاسخ درست: {q.options[q.answer]}</p>
                    <p className="text-slate-600">💡 {q.explain}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
