"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CAN_DO_MISSIONS, CEFR_INFO, CEFR_LEVELS, MISSION_SKILLS, type CanDoMission } from "@/lib/can-do";
import { faNum, STATS } from "@/lib/stats";
import { addXP } from "@/lib/client";
import { SpeakButtons } from "@/components/speak";

const CHECKS_KEY = "lf_mission_checks";
const DONE_KEY = "lf_missions";

function MissionCard({
  m, checked, done, onCheck, onToggleDone,
}: {
  m: CanDoMission;
  checked: number[];
  done: boolean;
  onCheck: (idx: number) => void;
  onToggleDone: () => void;
}) {
  return (
    <div className={`bg-white rounded-3xl p-4 border shadow-sm card-hover ${done ? "border-emerald-300 ring-1 ring-emerald-200" : ""}`}>
      <div className="flex items-center gap-2 flex-wrap">
        <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${CEFR_INFO[m.level].color}`}>{m.level}</span>
        <span className="text-[10px] font-black bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{m.skill}</span>
        <span className="font-en text-[10px] font-bold text-slate-400 mr-auto" dir="ltr" style={{ textAlign: "left" }}>{m.titleEn}</span>
        {done && <span className="text-[10px] font-black bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">✅ انجام شد</span>}
      </div>
      <div className="font-black text-[15px] mt-2">{m.titleFa}</div>
      <div className="text-[12px] text-slate-600 mt-1 leading-6">{m.task}</div>
      <div className="mt-2 space-y-1">
        {m.checklist.map((c, idx) => (
          <button key={idx} type="button" onClick={() => onCheck(idx)}
            className={`w-full text-right flex items-start gap-2 px-2.5 py-1.5 rounded-xl text-[12px] leading-5 transition ${checked.includes(idx) ? "bg-emerald-50 text-emerald-900" : "bg-slate-50 text-slate-600 hover:bg-indigo-50"}`}>
            <span className="font-black">{checked.includes(idx) ? "☑️" : "⬜"}</span>
            <span>{c}</span>
          </button>
        ))}
      </div>
      <div className="mt-2 bg-indigo-50 border border-indigo-100 rounded-xl p-2.5">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-en text-[12px] font-bold text-indigo-900" dir="ltr" style={{ textAlign: "left" }}>{m.modelEn}</span>
          <SpeakButtons text={m.modelEn} variant="plain" className="mr-auto" />
        </div>
        <div className="text-[11px] text-slate-600 mt-0.5">{m.modelFa}</div>
      </div>
      <div className="mt-2 text-[11px] text-amber-800 bg-amber-50 rounded-lg px-2 py-1 leading-5">💡 {m.tip}</div>
      <div className="mt-3 flex items-center gap-2 flex-wrap">
        <button type="button" onClick={onToggleDone}
          className={`px-3 py-1.5 rounded-xl text-[11px] font-black ${done ? "bg-slate-100 text-slate-600" : "bg-emerald-600 text-white hover:bg-emerald-700"}`}>
          {done ? "↩️ لغو تیک" : `✅ مأموریت انجام شد (+${faNum(m.xp)} XP)`}
        </button>
        <Link href={m.link} className="px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 text-[11px] font-black hover:bg-indigo-100">مرور مربوطه 📚</Link>
      </div>
    </div>
  );
}

export default function CanDoPage() {
  const [level, setLevel] = useState("همه");
  const [skill, setSkill] = useState("همه");
  const [checks, setChecks] = useState<Record<string, number[]>>({});
  const [done, setDone] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const t = setTimeout(() => {
      try {
        const c = JSON.parse(localStorage.getItem(CHECKS_KEY) || "{}");
        const d = JSON.parse(localStorage.getItem(DONE_KEY) || "{}");
        if (c && typeof c === "object") setChecks(c);
        if (d && typeof d === "object") setDone(d);
      } catch {}
    }, 0);
    return () => clearTimeout(t);
  }, []);

  const save = (c: Record<string, number[]>, d: Record<string, boolean>) => {
    setChecks(c);
    setDone(d);
    try {
      localStorage.setItem(CHECKS_KEY, JSON.stringify(c));
      localStorage.setItem(DONE_KEY, JSON.stringify(d));
    } catch {}
  };

  const toggleDone = (m: CanDoMission) => {
    if (done[m.id]) {
      const next = { ...done };
      delete next[m.id];
      save(checks, next);
    } else {
      save(checks, { ...done, [m.id]: true });
      addXP(m.xp, "mission");
    }
  };

  const checkItem = (m: CanDoMission, idx: number) => {
    const cur = checks[m.id] ?? [];
    const next = cur.includes(idx) ? cur.filter((x) => x !== idx) : [...cur, idx];
    const nextChecks = { ...checks, [m.id]: next };
    const complete = next.length >= m.checklist.length;
    const nextDone = complete && !done[m.id] ? { ...done, [m.id]: true } : done;
    save(nextChecks, nextDone);
    if (complete && !done[m.id]) addXP(m.xp, "mission");
  };

  const list = useMemo(
    () => CAN_DO_MISSIONS.filter((m) => (level === "همه" || m.level === level) && (skill === "همه" || m.skill === skill)),
    [level, skill],
  );
  const completed = Object.values(done).filter(Boolean).length;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-5">
      <div className="bg-gradient-to-l from-violet-600 via-purple-600 to-indigo-600 text-white rounded-3xl p-5 shadow-lg">
        <div className="text-xs font-black opacity-80">مسیر صفر تا تسلط، گام‌به‌گام</div>
        <h1 className="text-2xl font-black mt-1">✅ {faNum(STATS.missions)} مأموریت «من می‌توانم» از A1 تا C2</h1>
        <p className="text-sm opacity-90 mt-1 leading-6">
          هر سطح ۱۰ مأموریت واقعی در ۵ مهارت گفتن، شنیدن، خواندن، نوشتن و واژه/گرامر. چک‌لیست را تیک بزن، جملهٔ نمونه را بشنو و XP بگیر.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link href="/tutor" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">🦉 آزمون تطبیقی بگیر</Link>
          <Link href="/journey" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">🧭 مسیر A1 تا C2</Link>
          <Link href="/beginner" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">🚀 راهنمای صفر تا صد</Link>
        </div>
        <div className="mt-4 bg-white/15 rounded-2xl p-3">
          <div className="flex items-center justify-between text-xs font-black">
            <span>پیشرفت تو: {faNum(completed)} از {faNum(STATS.missions)} مأموریت</span>
            <span>{faNum(Math.round((completed / STATS.missions) * 100))}٪</span>
          </div>
          <div className="mt-2 h-2.5 rounded-full bg-white/25 overflow-hidden">
            <div className="h-full rounded-full bg-emerald-300 transition-all" style={{ width: `${Math.round((completed / STATS.missions) * 100)}%` }} />
          </div>
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {CEFR_LEVELS.map((l) => (
          <button key={l} type="button" onClick={() => setLevel(level === l ? "همه" : l)}
            className={`rounded-2xl p-3 border text-right transition ${level === l ? "btn-magic text-white shadow" : "bg-white hover:border-indigo-300"}`}>
            <div className="flex items-center justify-between">
              <span className="font-en font-black text-lg" dir="ltr">{l}</span>
              <span className="text-[10px] font-black">{faNum(CAN_DO_MISSIONS.filter((m) => m.level === l && done[m.id]).length)}/{faNum(CAN_DO_MISSIONS.filter((m) => m.level === l).length)}</span>
            </div>
            <div className={`text-[11px] font-black mt-1 ${level === l ? "text-white" : "text-slate-700"}`}>{CEFR_INFO[l].name}</div>
            <div className={`text-[10px] mt-0.5 leading-4 ${level === l ? "text-white/80" : "text-slate-500"}`}>{CEFR_INFO[l].hours}</div>
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-3 border flex flex-wrap gap-1.5">
        {["همه", ...MISSION_SKILLS].map((k) => (
          <button key={k} onClick={() => setSkill(k)}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-black ${skill === k ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600"}`}>
            {k}
          </button>
        ))}
        <span className="mr-auto self-center text-[11px] font-black text-slate-500">{faNum(list.length)} مأموریت</span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {list.map((m) => (
          <MissionCard key={m.id} m={m} checked={checks[m.id] ?? []} done={!!done[m.id]}
            onCheck={(idx) => checkItem(m, idx)} onToggleDone={() => toggleDone(m)} />
        ))}
      </div>
      {!list.length && <div className="text-center text-sm text-slate-500 py-10">چیزی پیدا نشد؛ فیلتر دیگری امتحان کن.</div>}
    </div>
  );
}
