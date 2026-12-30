"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { HERO_LESSONS, HERO_LEVELS, type HeroLesson, type HeroLevel } from "@/lib/hero-course";
import { faNum } from "@/lib/fa-num";
import { addXP } from "@/lib/client";

const KEY = "lf-hero-course-v1";
type Progress = Record<string, boolean>;

function load(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Progress) : {};
  } catch {
    return {};
  }
}

function LessonView({ lesson, onDone, done }: { lesson: HeroLesson; onDone: () => void; done: boolean }) {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [shown, setShown] = useState<Record<number, boolean>>({});
  const [picked, setPicked] = useState<Record<number, number>>({});

  useEffect(() => { setAnswers({}); setShown({}); setPicked({}); }, [lesson.id]);

  const quizPicked = Object.keys(picked).length;
  const quizCorrect = lesson.quiz.filter((q, i) => picked[i] === q.answer).length;

  return (
    <div className="rounded-3xl border bg-white p-5 space-y-5">
      <div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[11px] font-black bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full">{lesson.level}</span>
          <h2 className="text-lg font-black">{lesson.titleFa}</h2>
          <span className="font-en text-xs text-slate-400" dir="ltr">{lesson.titleEn}</span>
        </div>
        <p className="text-sm text-slate-600 mt-2 leading-7">🎯 هدف: {lesson.goal}</p>
      </div>

      <section>
        <h3 className="font-black text-sm mb-2">📘 نکته‌های درس</h3>
        <ul className="space-y-1.5 text-sm leading-7 text-slate-700 list-disc pr-5">
          {lesson.points.map((p, i) => <li key={i}>{p}</li>)}
        </ul>
      </section>

      <section>
        <h3 className="font-black text-sm mb-2">💬 مثال‌ها</h3>
        <div className="space-y-3">
          {lesson.examples.map((e, i) => (
            <div key={i} className="rounded-2xl bg-slate-50 p-3">
              <p className="font-en text-sm font-bold" dir="ltr">{e.en}</p>
              <p className="text-xs text-slate-500 mt-1">{e.fa}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="font-black text-sm mb-2">✍️ تمرین</h3>
        <div className="space-y-3">
          {lesson.practice.map((p, i) => (
            <div key={i} className="rounded-2xl border p-3">
              <p className="text-sm leading-7">{p.prompt}</p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <input
                  value={answers[i] ?? ""}
                  onChange={(e) => setAnswers({ ...answers, [i]: e.target.value })}
                  className="flex-1 min-w-[180px] rounded-xl border px-3 py-2 text-sm font-en"
                  dir="ltr"
                  placeholder="پاسخ انگلیسی..."
                />
                <button onClick={() => setShown({ ...shown, [i]: true })} className="px-3 py-2 rounded-xl bg-amber-100 text-amber-800 text-xs font-black">
                  نمایش پاسخ
                </button>
              </div>
              {shown[i] && (
                <p className="mt-2 text-xs text-emerald-700 leading-6">
                  ✅ پاسخ نمونه: <span className="font-en font-bold" dir="ltr">{p.answer}</span>
                  <span className="text-slate-500"> — راهنما: {p.hint}</span>
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="font-black text-sm mb-2">📝 آزمون کوتاه</h3>
        <div className="space-y-3">
          {lesson.quiz.map((q, i) => {
            const pick = picked[i];
            return (
              <div key={i} className="rounded-2xl border p-3">
                <p className="text-sm font-bold leading-7">{faNum(i + 1)}. {q.q}</p>
                <div className="mt-2 grid sm:grid-cols-2 gap-2">
                  {q.options.map((o, j) => {
                    const isPicked = pick === j;
                    const cls = pick === undefined
                      ? "border-slate-200 hover:bg-slate-50"
                      : j === q.answer
                        ? "border-emerald-400 bg-emerald-50 text-emerald-800"
                        : isPicked
                          ? "border-rose-300 bg-rose-50 text-rose-700"
                          : "border-slate-200 text-slate-400";
                    return (
                      <button key={j} disabled={pick !== undefined} onClick={() => setPicked({ ...picked, [i]: j })}
                        className={`text-right rounded-xl border px-3 py-2 text-xs font-en ${cls}`} dir="ltr">
                        {o}
                      </button>
                    );
                  })}
                </div>
                {pick !== undefined && (
                  <p className="mt-2 text-xs leading-6 text-slate-600">
                    {pick === q.answer ? "✅ درست!" : "❌ اشتباه."} {q.explain}
                  </p>
                )}
              </div>
            );
          })}
        </div>
        {quizPicked > 0 && (
          <p className="mt-3 text-sm font-black text-indigo-700">
            نتیجهٔ آزمون: {faNum(quizCorrect)} از {faNum(lesson.quiz.length)} درست
          </p>
        )}
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <button onClick={onDone} className={`px-4 py-2 rounded-xl text-sm font-black ${done ? "bg-emerald-100 text-emerald-700" : "bg-indigo-600 text-white"}`}>
          {done ? "✅ این درس را کامل کردی" : "درس را کامل کردم"}
        </button>
        <Link href="/course" className="text-xs font-black text-slate-500">دورهٔ ۱۲۰ گامی 📚</Link>
      </div>
    </div>
  );
}

export default function ZeroToHeroPage() {
  const [progress, setProgress] = useState<Progress>({});
  const [level, setLevel] = useState<HeroLevel>("A1");
  const [activeId, setActiveId] = useState(HERO_LESSONS[0].id);

  useEffect(() => { setProgress(load()); }, []);

  const lessons = HERO_LESSONS.filter((l) => l.level === level);
  const active = HERO_LESSONS.find((l) => l.id === activeId) ?? HERO_LESSONS[0];
  const doneCount = HERO_LESSONS.filter((l) => progress[l.id]).length;

  function toggleDone(id: string) {
    const next = { ...progress };
    if (next[id]) delete next[id];
    else { next[id] = true; addXP(15, "hero-course"); }
    setProgress(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* ignore */ }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="text-center mb-6">
        <h1 className="text-3xl md:text-4xl font-black">🏆 دورهٔ کامل صفر تا صد (A1 تا C2)</h1>
        <p className="text-slate-500 mt-2 text-sm">۱۸ درس، از الفبا تا تسلط؛ هر درس با نکته، مثال، تمرین و آزمون کوتاه</p>
        <p className="text-xs font-black text-indigo-700 mt-2">پیشرفت تو: {faNum(doneCount)} از {faNum(HERO_LESSONS.length)} درس</p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {HERO_LEVELS.map((lv) => {
          const count = HERO_LESSONS.filter((l) => l.level === lv.level && progress[l.id]).length;
          return (
            <button key={lv.level} onClick={() => { setLevel(lv.level); const first = HERO_LESSONS.find((l) => l.level === lv.level); if (first) setActiveId(first.id); }}
              className={`px-4 py-2 rounded-2xl text-sm font-black border ${level === lv.level ? "bg-indigo-600 text-white border-indigo-600" : "bg-white text-slate-700 hover:bg-slate-50"}`}>
              {lv.emoji} {lv.level} — {lv.label} ({faNum(count)}/{faNum(lessons.length)})
            </button>
          );
        })}
      </div>

      <p className="text-center text-xs text-slate-500 mb-6">{HERO_LEVELS.find((l) => l.level === level)?.desc}</p>

      <div className="grid lg:grid-cols-[260px_1fr] gap-5">
        <div className="space-y-2">
          {lessons.map((l) => (
            <button key={l.id} onClick={() => setActiveId(l.id)}
              className={`w-full text-right rounded-2xl border p-3 ${activeId === l.id ? "border-indigo-400 bg-indigo-50" : "bg-white hover:bg-slate-50"}`}>
              <div className="text-sm font-black">{progress[l.id] ? "✅ " : ""}{l.titleFa}</div>
              <div className="font-en text-[11px] text-slate-400" dir="ltr">{l.titleEn}</div>
            </button>
          ))}
        </div>
        <LessonView lesson={active} done={!!progress[active.id]} onDone={() => toggleDone(active.id)} />
      </div>
    </div>
  );
}
