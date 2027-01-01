"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { buildWeeklyPlan, GOAL_LABEL, MINUTES_LABEL, type PlanGoal, type PlanMinutes } from "@/lib/study-planner";
import { faNum } from "@/lib/stats";
import { addXP } from "@/lib/client";
import { useStoredValue, writeStored } from "@/lib/browser";

const CFG_KEY = "lf_study_plan_cfg";
const DONE_KEY = "lf_study_plan_done";

const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2", "تعیین‌نشده"];

function readJSON<T>(raw: string | null, fallback: T): T {
  try {
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

type Cfg = { goal: PlanGoal; minutes: PlanMinutes; level: string };
const DEFAULT_CFG: Cfg = { goal: "zero", minutes: 20, level: "" };

export default function StudyPlannerPage() {
  const cfgRaw = useStoredValue(CFG_KEY);
  const doneRaw = useStoredValue(DONE_KEY);
  const coreRaw = useStoredValue("lf_core_known");
  const lessonsRaw = useStoredValue("lf_done");
  const profileRaw = useStoredValue("lf_profile");

  const checked = useMemo(() => new Set<string>(readJSON<string[]>(doneRaw, [])), [doneRaw]);
  const knownCore = useMemo(() => readJSON<string[]>(coreRaw, []).length, [coreRaw]);
  const doneLessons = useMemo(() => Object.keys(readJSON<Record<string, unknown>>(lessonsRaw, {})).length, [lessonsRaw]);
  const savedLevel = useMemo(() => readJSON<{ cefr?: string }>(profileRaw, {}).cefr, [profileRaw]);

  const [goal, setGoal] = useState<PlanGoal>("zero");
  const [minutes, setMinutes] = useState<PlanMinutes>(20);
  const [level, setLevel] = useState<string>("تعیین‌نشده");
  const [built, setBuilt] = useState(false);

  // تنظیمات ذخیره‌شده بعد از mount وارد فرم می‌شوند تا هم hydration امن باشد هم انتخاب قبلی کاربر برگردد.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => {
    const c = readJSON<Cfg>(cfgRaw, DEFAULT_CFG);
    setGoal(c.goal);
    setMinutes(c.minutes);
    setLevel(c.level && LEVELS.includes(c.level) ? c.level : savedLevel || "تعیین‌نشده");
  }, [cfgRaw, savedLevel]);

  const plan = useMemo(() => buildWeeklyPlan({ goal, minutes, level, knownCore, doneLessons }), [goal, minutes, level, knownCore, doneLessons]);
  const allTasks = plan.days.flatMap((d) => d.tasks.map((t) => `${d.day}:${t.id}`));
  const doneCount = allTasks.filter((k) => checked.has(k)).length;
  const pct = allTasks.length ? Math.round((doneCount / allTasks.length) * 100) : 0;

  const apply = () => {
    writeStored(CFG_KEY, JSON.stringify({ goal, minutes, level }));
    setBuilt(true);
  };

  const toggle = (key: string) => {
    const next = new Set(checked);
    if (next.has(key)) next.delete(key);
    else { next.add(key); addXP(4, "study-plan"); }
    writeStored(DONE_KEY, JSON.stringify([...next]));
  };

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <div className="rounded-3xl bg-gradient-to-l from-indigo-600 via-violet-600 to-fuchsia-500 text-white p-6 sm:p-8 shadow-xl">
        <div className="text-xs font-black opacity-80 mb-2">برنامهٔ شخصی • بر اساس وقت و پیشرفت واقعی تو</div>
        <h1 className="text-2xl sm:text-3xl font-black">🧭 برنامه‌ساز هفتگی</h1>
        <p className="mt-2 text-sm sm:text-base opacity-95 leading-relaxed">
          هدف و وقت روزانه‌ات را انتخاب کن تا یک هفتهٔ متعادل از واژه، شنیدن، خواندن، تمرین و مرور بسازیم. هر کار را که تمام کردی تیک بزن (+۴ XP).
        </p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs font-black">
          <span className="px-3 py-1.5 rounded-xl bg-white/20">💎 {faNum(knownCore)} واژهٔ بلد</span>
          <span className="px-3 py-1.5 rounded-xl bg-white/20">📚 {faNum(doneLessons)} درس خوانده</span>
          <span className="px-3 py-1.5 rounded-xl bg-white/20">⏱️ {faNum(plan.totalMinutes)} دقیقه در هفته</span>
        </div>
      </div>

      <div className="mt-6 bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-4">
        <div>
          <div className="text-xs font-black text-slate-500 mb-2">هدف اصلی</div>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(GOAL_LABEL) as PlanGoal[]).map((g) => (
              <button key={g} type="button" onClick={() => setGoal(g)}
                className={`px-3 py-2 rounded-xl text-xs font-black ${goal === g ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-indigo-50"}`}>
                {GOAL_LABEL[g]}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="text-xs font-black text-slate-500 mb-2">وقت روزانه</div>
          <div className="flex flex-wrap gap-2">
            {([10, 20, 30, 45] as PlanMinutes[]).map((m) => (
              <button key={m} type="button" onClick={() => setMinutes(m)}
                className={`px-3 py-2 rounded-xl text-xs font-black ${minutes === m ? "bg-violet-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-violet-50"}`}>
                {MINUTES_LABEL[m]}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="text-xs font-black text-slate-500 mb-2">سطح فعلی</div>
          <div className="flex flex-wrap gap-2">
            {LEVELS.map((lv) => (
              <button key={lv} type="button" onClick={() => setLevel(lv)}
                className={`px-3 py-2 rounded-xl text-xs font-black ${level === lv ? "bg-fuchsia-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-fuchsia-50"}`}>
                {lv}
              </button>
            ))}
          </div>
        </div>
        <button type="button" onClick={apply} className="w-full sm:w-auto px-6 py-3 rounded-2xl btn-magic text-white font-black text-sm">
          ✨ برنامهٔ من را بساز
        </button>
      </div>

      <div className="mt-6 bg-white border border-slate-200 rounded-2xl p-4">
        <div className="flex justify-between text-xs font-black text-slate-500 mb-1.5">
          <span>پیشرفت این هفته</span>
          <span>{faNum(doneCount)} / {faNum(allTasks.length)} ({faNum(pct)}٪)</span>
        </div>
        <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-l from-emerald-400 to-indigo-500 transition-all" style={{ width: `${pct}%` }} />
        </div>
        {(built || cfgRaw) && (
          <div className="mt-2 text-[11px] text-slate-500">
            برنامه نمایش‌شده مخصوص «{GOAL_LABEL[goal]}» • {MINUTES_LABEL[minutes]} • سطح {level} است. برای شروع دوباره، تیک‌ها را می‌توانی هر روز عوض کنی.
          </div>
        )}
      </div>

      <div className="mt-6 grid md:grid-cols-2 gap-4">
        {plan.days.map((d) => {
          const dayDone = d.tasks.filter((t) => checked.has(`${d.day}:${t.id}`)).length;
          return (
            <div key={d.day} className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="font-black text-sm text-indigo-700">روز {faNum(d.day)} • {d.titleFa}</div>
                <div className="text-[11px] font-black text-slate-400">{faNum(dayDone)}/{faNum(d.tasks.length)} ✓</div>
              </div>
              <div className="mt-3 space-y-2">
                {d.tasks.map((t) => {
                  const key = `${d.day}:${t.id}`;
                  const on = checked.has(key);
                  return (
                    <div key={key} className={`rounded-xl border p-3 transition ${on ? "bg-emerald-50/70 border-emerald-200" : "bg-slate-50/70 border-slate-100"}`}>
                      <div className="flex items-start gap-2">
                        <input type="checkbox" checked={on} onChange={() => toggle(key)} className="mt-1 accent-emerald-600 w-4 h-4 shrink-0" aria-label={t.title} />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[13px] font-black text-slate-800">{t.icon} {t.title}</span>
                            <span className="text-[11px] font-black text-slate-400 whitespace-nowrap">{faNum(t.minutes)} د</span>
                          </div>
                          <div className="text-[11px] text-slate-500 leading-5 mt-0.5">{t.desc}</div>
                          <Link href={t.href} className="inline-block mt-1.5 text-[11px] font-black text-indigo-600 hover:underline">باز کردن بخش ←</Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 grid sm:grid-cols-3 gap-3">
        <Link href="/daily" className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm font-black text-amber-800 hover:bg-amber-100">🗓️ مأموریت روزانه ←</Link>
        <Link href="/plan" className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-black text-emerald-800 hover:bg-emerald-100">📅 برنامه ۳۰ روزه ←</Link>
        <Link href="/tutor" className="rounded-2xl border border-orange-200 bg-orange-50 p-4 text-sm font-black text-orange-800 hover:bg-orange-100">🦉 از معلم برنامه بگیر ←</Link>
      </div>
    </main>
  );
}
