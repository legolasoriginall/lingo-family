"use client";
import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { COURSE_STEPS, COURSE_STAGES, COURSE_TOTAL_MINUTES, type CourseStep } from "@/lib/course";
import { faNum } from "@/lib/fa-num";
import { setStepProgress, addXP } from "@/lib/client";

const KEY = "lf-course-progress-v1";
type Done = Record<string, boolean>;

function load(): Done {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Done) : {};
  } catch {
    return {};
  }
}

function Step({ s, done, toggle }: { s: CourseStep; done: boolean; toggle: () => void }) {
  return (
    <div className={`rounded-2xl border p-3 ${done ? "bg-emerald-50/60 border-emerald-200" : "bg-white"}`}>
      <div className="flex items-start gap-3">
        <button
          onClick={toggle}
          aria-label={done ? "انجام شد" : "علامت‌گذاری انجام‌شده"}
          className={`shrink-0 w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-black ${
            done ? "bg-emerald-500 border-emerald-500 text-white" : "border-slate-300 text-slate-300"
          }`}
        >
          ✓
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[11px] font-black text-slate-400">{faNum(s.n)}</span>
            <span className={`font-black text-[14px] ${done ? "line-through text-slate-400" : ""}`}>{s.fa}</span>
            <span className="font-en text-[10px] text-slate-400" dir="ltr">{s.title}</span>
            <span className="text-[10px] font-black bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">⏱ {faNum(s.minutes)}′</span>
          </div>
          <p className="text-[12px] text-slate-600 mt-1 leading-6">🎯 {s.goal}</p>
          <p className="text-[12px] text-emerald-700 mt-0.5 leading-6">✅ معیار موفقیت: {s.test}</p>
          <div className="mt-2 flex gap-2 flex-wrap text-[11px] font-black">
            <Link href={s.learn.href} className="px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-700">📘 {s.learn.label}</Link>
            <Link href={s.practice.href} className="px-3 py-1.5 rounded-full bg-amber-50 text-amber-800">✍️ {s.practice.label}</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CoursePage() {
  const [done, setDone] = useState<Done>({});
  // خواندن پیشرفت ذخیره‌شده فقط سمت مرورگر؛ انتقال به رندر باعث ناهم‌خوانی hydration می‌شود.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setDone(load()); }, []);
  const [open, setOpen] = useState<number | null>(1);
  const [filter, setFilter] = useState<"all" | "todo" | "done">("all");
  const [celebration, setCelebration] = useState<{ stage: number } | null>(null);
  const confettiPieces = useMemo(() => Array.from({ length: 40 }, (_, i) => ({
    left: `${(i * 37 + 13) % 100}%`,
    delay: `${(i % 7) * 0.12}s`,
    duration: `${2.2 + (i % 5) * 0.35}s`,
    color: ["#f59e0b", "#ef4444", "#10b981", "#6366f1", "#ec4899", "#06b6d4"][i % 6],
    size: 6 + (i % 4) * 3,
  })), []);

  const toggle = (id: string) => {
    setDone((prev) => {
      const next = { ...prev };
      const now = !next[id];
      if (next[id]) delete next[id];
      else next[id] = true;
      try { setStepProgress(id, now); } catch { /* ذخیره‌سازی در دسترس نیست */ }
      if (now) {
        const step = COURSE_STEPS.find((s) => s.id === id);
        if (step) {
          const stageSteps = COURSE_STEPS.filter((s) => s.stage === step.stage);
          const wasComplete = stageSteps.every((s) => !!prev[s.id]);
          const isComplete = stageSteps.every((s) => !!next[s.id]);
          if (!wasComplete && isComplete) {
            window.setTimeout(() => {
              setCelebration({ stage: step.stage });
              try { addXP(60, "course-stage"); } catch { /* ignore */ }
            }, 0);
          }
        }
      }
      return next;
    });
  };

  const doneCount = useMemo(() => COURSE_STEPS.filter((s) => done[s.id]).length, [done]);
  const nextStep = useMemo(() => COURSE_STEPS.find((s) => !done[s.id]), [done]);
  const percent = Math.round((doneCount / COURSE_STEPS.length) * 100);
  const hours = Math.round(COURSE_TOTAL_MINUTES / 60);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🗺️ دورهٔ {faNum(COURSE_STEPS.length)} گامی: از صفر تا C1</h1>
      <p className="text-center text-slate-500 text-sm mt-1 leading-6">
        {faNum(COURSE_STAGES.length)} مرحله، {faNum(COURSE_STEPS.length)} گام و حدود {faNum(hours)} ساعت تمرین.
        هر گام: هدف، منبع، تمرین و معیار موفقیت. فقط گام بعدی را انجام بده.
      </p>

      <div className="mt-5 bg-white rounded-3xl border shadow p-4">
        <div className="flex items-center justify-between text-sm font-black">
          <span>پیشرفت تو</span>
          <span>{faNum(doneCount)} از {faNum(COURSE_STEPS.length)} ({faNum(percent)}٪)</span>
        </div>
        <div className="mt-2 h-3 rounded-full bg-slate-100 overflow-hidden">
          <div className="h-full btn-magic" style={{ width: `${percent}%` }} />
        </div>
        {nextStep ? (
          <div className="mt-3 flex flex-wrap items-center gap-2 text-[12px] font-black">
            <span className="text-slate-500">قدم بعدی:</span>
            <button onClick={() => { setOpen(nextStep.stage); setFilter("all"); }} className="px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-700">
              {nextStep.fa} (مرحلهٔ {faNum(nextStep.stage)})
            </button>
            <Link href={nextStep.learn.href} className="px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700">📘 شروع</Link>
          </div>
        ) : (
          <div className="mt-3 text-[12px] font-black text-emerald-700">🏆 همهٔ گام‌ها را کامل کردی! حالا آزمون پایانی بده و سطح C1 را نگه دار.</div>
        )}
        <div className="mt-3 flex gap-2 flex-wrap text-[12px] font-black">
          {([["all", "همه"], ["todo", "باقی‌مانده"], ["done", "انجام‌شده"]] as const).map(([k, label]) => (
            <button key={k} onClick={() => setFilter(k)} className={`px-3 py-1.5 rounded-full border ${filter === k ? "btn-magic text-white" : "bg-white"}`}>
              {label}
            </button>
          ))}
          <Link href="/mock-exam" className="px-3 py-1.5 rounded-full bg-rose-50 text-rose-700">📝 آزمون آزمایشی</Link>
          <Link href="/placement" className="px-3 py-1.5 rounded-full bg-sky-50 text-sky-700">📍 سطح‌سنجی</Link>
        </div>
      </div>

      <div className="mt-4 grid gap-3">
        {COURSE_STAGES.map((stage) => {
          const steps = COURSE_STEPS.filter((s) => s.stage === stage.n);
          const shown = steps.filter((s) => (filter === "all" ? true : filter === "done" ? done[s.id] : !done[s.id]));
          const stageDone = steps.filter((s) => done[s.id]).length;
          const isOpen = open === stage.n;
          return (
            <div key={stage.n} className={`rounded-3xl border-2 ${stage.color} overflow-hidden`}>
              <button onClick={() => setOpen(isOpen ? null : stage.n)} className="w-full text-right p-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{stage.emoji}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[11px] font-black px-2 py-0.5 rounded-full bg-white/70">{stage.cefr}</span>
                      <span className="font-black">{stage.title}</span>
                      <span className="text-[11px] font-black text-slate-500">{faNum(stageDone)}/{faNum(steps.length)}</span>
                      {stageDone === steps.length && steps.length > 0 && (
                        <span className="text-[10px] font-black bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full anim-pop">✅ کامل شد</span>
                      )}
                    </div>
                    <div className="text-[12px] text-slate-600 mt-1 leading-6">{stage.summary}</div>
                  </div>
                  <span className="text-slate-500 text-xs font-black">{isOpen ? "▲" : "▼"}</span>
                </div>
              </button>
              {isOpen && (
                <div className="px-3 pb-3 grid gap-2">
                  {shown.length === 0 ? (
                    <div className="text-center text-[12px] font-black text-slate-500 py-3">
                      {filter === "done" ? "هنوز گامی از این مرحله انجام نشده." : "همهٔ گام‌های این مرحله انجام شده‌اند 🎉"}
                    </div>
                  ) : (
                    shown.map((s) => <Step key={s.id} s={s} done={Boolean(done[s.id])} toggle={() => toggle(s.id)} />)
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-8 bg-white rounded-3xl border shadow p-5 text-center">
        <div className="font-black">دوره را شروع کردی؟ این‌ها کمکت می‌کنند</div>
        <div className="mt-3 flex gap-2 justify-center flex-wrap text-sm font-black">
          <Link href="/daily" className="px-5 py-2.5 rounded-2xl btn-magic text-white">🗓️ مأموریت امروز</Link>
          <Link href="/methods" className="px-5 py-2.5 rounded-2xl bg-amber-50 text-amber-800">🧠 روش‌های یادگیری</Link>
          <Link href="/tutor" className="px-5 py-2.5 rounded-2xl bg-emerald-50 text-emerald-700">🤖 از معلم بپرس</Link>
        </div>
      </div>

      {celebration && (() => {
        const stage = COURSE_STAGES.find((st) => st.n === celebration.stage);
        const nextStage = COURSE_STAGES.find((st) => st.n === celebration.stage + 1);
        const isLast = celebration.stage >= COURSE_STAGES.length;
        return (
          <div className="fixed inset-0 z-[80] bg-black/60 grid place-items-center p-4" onClick={() => setCelebration(null)}>
            <div className="relative overflow-hidden rounded-[2rem] bg-white max-w-md w-full text-center p-8 anim-pop shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                {confettiPieces.map((p, i) => (
                  <span key={i} className="absolute top-0" style={{
                    left: p.left,
                    width: `${p.size}px`,
                    height: `${p.size * 1.6}px`,
                    background: p.color,
                    animation: `confetti ${p.duration} linear ${p.delay} 1`,
                    borderRadius: "2px",
                  }} />
                ))}
              </div>
              <div className="relative">
                <div className="text-7xl anim-wiggle">{stage?.emoji ?? "🏆"}</div>
                <div className="font-black text-2xl mt-3 text-indigo-700">مرحلهٔ {faNum(celebration.stage)} کامل شد!</div>
                <div className="text-sm text-slate-600 mt-1 font-bold">{stage?.title} • {stage?.cefr}</div>
                <div className="mt-3 text-[13px] text-emerald-700 font-black">+۶۰ XP پاداش گرفتی ⭐</div>
                <div className="mt-4 rounded-2xl bg-indigo-50 p-3 text-[12px] font-bold text-slate-700 leading-6">
                  {isLast
                    ? "🏆 همهٔ مراحل را کامل کردی! حالا آزمون پایانی بده و سطح C1 را نگه دار."
                    : `قدم بعدی: مرحلهٔ ${faNum(celebration.stage + 1)} — ${nextStage?.title} (${nextStage?.cefr}). ${nextStage?.summary}`}
                </div>
                <div className="mt-5 flex gap-2 justify-center flex-wrap">
                  {!isLast && (
                    <button
                      onClick={() => { setOpen(celebration.stage + 1); setFilter("all"); setCelebration(null); }}
                      className="px-5 py-2.5 rounded-2xl btn-magic text-white text-sm font-black"
                    >
                      مرحلهٔ بعدی ←
                    </button>
                  )}
                  {isLast && (
                    <Link href="/mock-exam" onClick={() => setCelebration(null)} className="px-5 py-2.5 rounded-2xl btn-magic text-white text-sm font-black">📝 آزمون آزمایشی</Link>
                  )}
                  <button onClick={() => setCelebration(null)} className="px-5 py-2.5 rounded-2xl bg-slate-100 text-slate-700 text-sm font-black">بستن</button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
