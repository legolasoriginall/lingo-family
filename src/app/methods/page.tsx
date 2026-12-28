"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { METHODS, METHOD_LEVELS, type Method } from "@/lib/methods";
import { faNum } from "@/lib/fa-num";

const LEVEL_STYLE: Record<string, string> = {
  "مبتدی": "bg-emerald-50 text-emerald-700",
  "متوسط": "bg-sky-50 text-sky-700",
  "پیشرفته": "bg-violet-50 text-violet-700",
};

function Card({ m, open, onToggle }: { m: Method; open: boolean; onToggle: () => void }) {
  return (
    <div className="bg-white rounded-3xl border shadow-sm overflow-hidden">
      <button onClick={onToggle} className="w-full text-right p-4 flex items-start gap-3">
        <span className="text-3xl">{m.emoji}</span>
        <span className="flex-1">
          <span className="flex items-center gap-2 flex-wrap">
            <span className="font-black text-[15px]">{m.fa}</span>
            <span className="font-en text-[11px] text-slate-400" dir="ltr">{m.title}</span>
            <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${LEVEL_STYLE[m.level]}`}>{m.level}</span>
          </span>
          <span className="block text-[12px] text-slate-500 mt-1 leading-6">{m.why}</span>
        </span>
        <span className="text-slate-400 text-xs font-black mt-1">{open ? "▲" : "▼"}</span>
      </button>
      {open && (
        <div className="px-4 pb-4">
          <ol className="bg-indigo-50 border border-indigo-100 rounded-2xl p-3 space-y-1">
            {m.steps.map((s, i) => (
              <li key={s} className="text-[12px] font-bold text-indigo-900 flex gap-2">
                <span className="shrink-0 w-5 h-5 rounded-full bg-white text-indigo-700 flex items-center justify-center text-[11px]">{faNum(i + 1)}</span>
                <span className="leading-5">{s}</span>
              </li>
            ))}
          </ol>
          <div className="mt-2 flex flex-wrap gap-2 text-[11px] font-black">
            <span className="bg-emerald-50 text-emerald-700 px-2 py-1 rounded-full">⏱️ {m.time}</span>
            <span className="bg-rose-50 text-rose-700 px-2 py-1 rounded-full">⚠️ {m.pitfall}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function MethodsPage() {
  const [q, setQ] = useState("");
  const [level, setLevel] = useState<string>("همه");
  const [opened, setOpened] = useState<Record<string, boolean>>({});
  const [today, setToday] = useState<Method | null>(null);

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return METHODS.filter((m) => {
      if (level !== "همه" && m.level !== level) return false;
      if (!needle) return true;
      return (
        m.fa.includes(q.trim()) || m.title.toLowerCase().includes(needle) ||
        m.why.includes(q.trim()) || m.steps.some((s) => s.includes(q.trim()))
      );
    });
  }, [q, level]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🧠 {faNum(METHODS.length)} روش علمی برای یادگیری زبان</h1>
      <p className="text-center text-slate-500 text-sm mt-1 leading-6">
        هر روش: چرا کار می‌کند، گام‌های دقیق، زمان لازم و اشتباه رایج. یکی را انتخاب کن و ۳۰ روز انجام بده.
      </p>

      <div className="mt-5 max-w-xl mx-auto">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="جست‌وجو… مثل shadowing یا «حفظ»"
          className="w-full px-5 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold shadow text-sm"
        />
      </div>

      <div className="mt-4 flex gap-2 justify-center flex-wrap text-sm font-black">
        {METHOD_LEVELS.map((l) => (
          <button key={l} onClick={() => setLevel(l)} className={`px-4 py-2 rounded-full border ${level === l ? "btn-magic text-white" : "bg-white"}`}>
            {l === "همه" ? `همه (${faNum(METHODS.length)})` : l}
          </button>
        ))}
        <button
          onClick={() => setToday(METHODS[Math.floor(Math.random() * METHODS.length)])}
          className="px-4 py-2 rounded-full border bg-amber-50 border-amber-300 text-amber-800"
        >
          🎲 امروز با کدام شروع کنم؟
        </button>
      </div>

      {today && (
        <div className="mt-4 bg-amber-50 border-2 border-amber-200 rounded-3xl p-4 text-center">
          <div className="text-4xl">{today.emoji}</div>
          <div className="font-black mt-1">{today.fa}</div>
          <div className="text-[12px] text-slate-600 mt-1 leading-6">{today.why}</div>
          <div className="mt-2 text-[12px] font-bold text-amber-800">⏱️ {today.time} — امروز همین را امتحان کن.</div>
        </div>
      )}

      <div className="mt-4 text-center text-xs text-slate-400 font-bold">{faNum(list.length)} روش</div>

      {list.length === 0 ? (
        <div className="mt-8 text-center bg-white border rounded-3xl p-8">
          <div className="text-5xl">🔍</div>
          <p className="mt-2 font-black">چیزی پیدا نشد</p>
          <p className="text-sm text-slate-500 mt-1">عبارت ساده‌تری بنویس یا سطح را عوض کن.</p>
        </div>
      ) : (
        <div className="mt-4 grid gap-3">
          {list.map((m) => (
            <Card key={m.id} m={m} open={Boolean(opened[m.id])} onToggle={() => setOpened((o) => ({ ...o, [m.id]: !o[m.id] }))} />
          ))}
        </div>
      )}

      <div className="mt-8 bg-white rounded-3xl border shadow p-5 text-center">
        <div className="font-black">روش را انتخاب کردی؟ حالا تمرینش کن 🚀</div>
        <div className="mt-3 flex gap-2 justify-center flex-wrap text-sm font-black">
          <Link href="/daily" className="px-5 py-2.5 rounded-2xl btn-magic text-white">🗓️ مأموریت امروز</Link>
          <Link href="/study-planner" className="px-5 py-2.5 rounded-2xl bg-indigo-50 text-indigo-700">🧭 برنامه‌ساز هفتگی</Link>
          <Link href="/tutor" className="px-5 py-2.5 rounded-2xl bg-emerald-50 text-emerald-700">🤖 از معلم بپرس</Link>
        </div>
      </div>
    </div>
  );
}
