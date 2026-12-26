"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { speak } from "@/lib/client";
import { MISTAKES, MISTAKE_CATS, searchMistakes } from "@/lib/mistakes";
import { faNum } from "@/lib/stats";

export default function MistakesPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("همه");
  const list = useMemo(() => searchMistakes(q, cat), [q, cat]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🚫 {faNum(MISTAKES.length)} اشتباه رایج فارسی‌زبان‌ها</h1>
      <p className="text-center text-slate-500 text-sm mt-1">غلط بنویس، درست یاد بگیر! هر کارت: ❌ غلط رایج ← ✅ شکل درست + چرا + یک نکته</p>

      <div className="mt-5 max-w-xl mx-auto">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="جست‌وجو... مثل agree، at night یا «حرف اضافه»" className="w-full px-5 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold shadow text-sm" />
      </div>

      <div className="mt-3 flex gap-2 justify-center flex-wrap text-sm font-black">
        <button onClick={() => setCat("همه")} className={`px-4 py-2 rounded-full border ${cat === "همه" ? "btn-magic text-white" : "bg-white"}`}>همه ({faNum(MISTAKES.length)})</button>
        {MISTAKE_CATS.map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`px-4 py-2 rounded-full border ${cat === c ? "btn-magic text-white" : "bg-white"}`}>
            {c} ({faNum(MISTAKES.filter((m) => m.cat === c).length)})
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-3">
        {list.map((m, i) => (
          <div key={m.wrong + i} className="bg-white rounded-3xl p-5 border shadow card-hover">
            <div className="flex items-center gap-2 text-sm font-black">
              <span className="w-7 h-7 rounded-xl bg-rose-500 text-white grid place-items-center text-xs font-black">{faNum(i + 1)}</span>
              <span className="text-slate-400">اشتباه شمارهٔ {faNum(i + 1)}</span>
              <span className="mr-auto text-[10px] bg-slate-100 text-slate-500 px-2.5 py-1 rounded-full">{m.cat}</span>
            </div>
            <div className="mt-2 font-en text-lg font-black text-rose-500 line-through" dir="ltr" style={{ textAlign: "left" }}>❌ {m.wrong}</div>
            <div className="mt-1 font-en text-xl font-black text-emerald-600" dir="ltr" style={{ textAlign: "left" }}>✅ {m.right}</div>
            <div className="mt-2 text-[13px] leading-7"><b>چرا؟</b> {m.fa}</div>
            <div className="mt-1 text-[12px] bg-amber-50 border border-amber-200 rounded-xl p-2">💡 <span className="font-en" dir="ltr">{m.tip}</span></div>
            <button onClick={() => speak(m.right)} className="mt-2 text-[11px] font-black bg-blue-50 px-3 py-1.5 rounded-full">🔊 تلفظ شکل درست</button>
          </div>
        ))}
      </div>
      {list.length === 0 && <p className="text-center text-slate-400 font-bold mt-8">موردی پیدا نشد 🔍</p>}

      <div className="mt-8 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/tutor" className="px-6 py-3 rounded-2xl btn-magic text-white font-black">تمرین با معلم 🦉</Link>
        <Link href="/confusing-words" className="px-6 py-3 rounded-2xl bg-white border font-black">🔀 کلمات گیج‌کننده</Link>
        <Link href="/grammar" className="px-6 py-3 rounded-2xl bg-white border font-black">🧠 فهرست گرامر</Link>
      </div>
    </div>
  );
}
