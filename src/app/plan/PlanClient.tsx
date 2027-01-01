"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { planProgress, type PlanDay } from "@/lib/plan30";

const KEY = "lf_plan30";

export default function PlanClient({ days }: { days: PlanDay[] }) {
  const [done, setDone] = useState<string[]>([]);
  const [onlyToday, setOnlyToday] = useState(true);
  // پیشرفت ذخیره‌شده را بعد از mount بخوان تا رندر سرور و کلاینت یکسان بماند.
  useEffect(() => {
    try { const arr = JSON.parse(localStorage.getItem(KEY) || "[]"); if (Array.isArray(arr)) setDone(arr); } catch {}
  }, []);

  const toggle = (id: string) => {
    setDone((prev) => {
      const nx = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(KEY, JSON.stringify(nx));
      } catch {}
      return nx;
    });
  };

  const prog = planProgress(done, days);
  const todayIdx = days.findIndex((d) => d.tasks.some((_, ti) => !done.includes(`${d.day}:${ti}`)));
  const today = days[todayIdx === -1 ? days.length - 1 : todayIdx];
  const shown = onlyToday ? [today] : days;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🗺️ برنامه ۳۰ روزه صفر تا صد</h1>
      <p className="text-center text-slate-500 text-sm mt-1">روزی ۱۵ دقیقه • هر روز ۳ قدم • تیک بزن و جلو برو!</p>

      <div className="mt-5 bg-white rounded-3xl p-5 border shadow text-center">
        <div className="font-black">پیشرفت کل مسیر: {prog.done} از {prog.total} قدم ({prog.pct}٪)</div>
        <div className="mt-2 h-4 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-l from-emerald-400 via-teal-400 to-cyan-500 transition-all" style={{ width: `${prog.pct}%` }} />
        </div>
        <div className="mt-2 text-sm font-bold text-indigo-700">📌 امروز: روز {today.day} — {today.title}</div>
        <button onClick={() => setOnlyToday((v) => !v)} className="mt-2 px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-black">
          {onlyToday ? "نمایش همه ۳۰ روز" : "فقط امروز"}
        </button>
      </div>

      <div className="mt-5 space-y-4">
        {shown.map((d) => {
          const dcnt = d.tasks.filter((_, ti) => done.includes(`${d.day}:${ti}`)).length;
          const dpct = Math.round((dcnt / d.tasks.length) * 100);
          const isToday = d.day === today.day;
          return (
            <div key={d.day} className={`bg-white rounded-3xl p-5 border shadow ${isToday ? "border-indigo-300 ring-2 ring-indigo-100" : ""}`}>
              <div className="flex items-center gap-3 flex-wrap">
                <span className={`w-10 h-10 rounded-2xl grid place-items-center font-black text-white font-en ${dpct === 100 ? "bg-emerald-500" : "btn-magic"}`}>{dpct === 100 ? "✓" : d.day}</span>
                <div className="flex-1">
                  <div className="font-black">{d.title} {isToday && <span className="text-[10px] bg-indigo-600 text-white px-2 py-0.5 rounded-full">امروز</span>}</div>
                  <div className="text-[11px] font-bold text-slate-400">{d.focus} • {dcnt} از {d.tasks.length}</div>
                </div>
                <span className="font-en font-black text-indigo-600">{dpct}٪</span>
              </div>
              <div className="mt-3 space-y-2">
                {d.tasks.map((t, ti) => {
                  const id = `${d.day}:${ti}`;
                  const on = done.includes(id);
                  return (
                    <div key={id} className="flex gap-2">
                      <button onClick={() => toggle(id)} className={`flex-1 flex items-center gap-2.5 rounded-2xl border-2 p-3 text-right transition ${on ? "border-emerald-200 bg-emerald-50/50" : "border-slate-100 hover:border-indigo-300 bg-slate-50/50"}`}>
                        <span className={`w-6 h-6 rounded-lg grid place-items-center text-sm shrink-0 ${on ? "bg-emerald-500 text-white" : "bg-slate-100"}`}>{on ? "✓" : ""}</span>
                        <span className={`flex-1 text-sm font-bold ${on ? "line-through text-slate-400" : ""}`}>{t.label}</span>
                      </button>
                      <Link href={t.href} className="px-4 grid place-items-center rounded-2xl btn-magic text-white text-sm font-black shrink-0">برو ←</Link>
                    </div>
                  );
                })}
              </div>
              <div className="mt-3 text-[12px] bg-amber-50 border border-amber-200 rounded-2xl p-2.5 leading-6">💡 نکته روز {d.day}: {d.tip}</div>
            </div>
          );
        })}
      </div>

      {prog.pct === 100 && (
        <div className="mt-6 rounded-3xl btn-magic text-white p-8 text-center anim-pop">
          <div className="text-5xl">🏆</div>
          <div className="font-black text-2xl mt-2">۳۰ روز تمام شد، قهرمان!</div>
          <p className="text-sm text-white/80 mt-1">حالا وقتشه سطح‌های بالاتر و جدول رتبه — بترکون! 🚀</p>
          <Link href="/leaderboard" className="mt-3 inline-block px-6 py-2.5 rounded-2xl bg-white text-indigo-700 font-black">جدول قهرمانان 🏆</Link>
        </div>
      )}
    </div>
  );
}
