"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import {
  STRESS_RULES, STRESS_KINDS, STRESS_KIND_ICONS, searchStress,
} from "@/lib/stress-rules";
import { faNum } from "@/lib/fa-num";
import { SpeakButtons } from "@/components/speak";

export default function StressPage() {
  const [q, setQ] = useState("");
  const [kind, setKind] = useState<string>("همه");
  const list = useMemo(() => searchStress(q, kind), [q, kind]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🎵 {faNum(STRESS_RULES.length)} قاعدهٔ تکیه و آهنگ</h1>
      <p className="text-center text-slate-500 text-sm mt-1 leading-6">
        چرا imPORtant درست است و IMPortant غلط؟ تکیه کجای کلمه می‌نشیند و آهنگ جمله چه معنایی می‌سازد.
      </p>

      <div className="mt-5 max-w-xl mx-auto">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="جست‌وجو… مثل education یا «سؤال»"
          className="w-full px-5 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold shadow text-sm"
        />
      </div>

      <div className="mt-4 flex gap-2 justify-center flex-wrap text-sm font-black">
        <button onClick={() => setKind("همه")} className={`px-4 py-2 rounded-full border ${kind === "همه" ? "btn-magic text-white" : "bg-white"}`}>
          همه ({faNum(STRESS_RULES.length)})
        </button>
        {STRESS_KINDS.map((k) => (
          <button key={k} onClick={() => setKind(k)} className={`px-4 py-2 rounded-full border ${kind === k ? "btn-magic text-white" : "bg-white"}`}>
            {STRESS_KIND_ICONS[k]} {k} ({faNum(STRESS_RULES.filter((r) => r.kind === k).length)})
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <div className="mt-8 text-center bg-white border rounded-3xl p-8">
          <div className="text-5xl">🔍</div>
          <p className="mt-2 font-black">قاعده‌ای پیدا نشد</p>
          <p className="text-sm text-slate-500 mt-1">یک کلمهٔ انگلیسی یا نام دسته را بنویس.</p>
        </div>
      ) : (
        <div className="mt-5 grid gap-3">
          {list.map((r) => (
            <div key={r.id} className="bg-white rounded-3xl p-4 border shadow-sm">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-black bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">
                  {STRESS_KIND_ICONS[r.kind]} {r.kind}
                </span>
                <span className="font-en font-black text-[15px] text-slate-800" dir="ltr">{r.title}</span>
              </div>
              <div className="mt-1 text-sm text-slate-600 leading-6">{r.ruleFa}</div>
              <div className="mt-2 grid sm:grid-cols-2 gap-2">
                {r.examples.map((e) => (
                  <div key={e.en} className="bg-indigo-50 border border-indigo-100 rounded-2xl p-2.5">
                    <div className="flex items-center gap-2">
                      <span className="font-en font-black text-[13px] text-indigo-900" dir="ltr" style={{ textAlign: "left" }}>{e.stress}</span>
                      <SpeakButtons text={e.en} variant="icon" />
                    </div>
                    <div className="text-[11px] text-indigo-700 mt-0.5" dir="rtl">{e.fa}</div>
                  </div>
                ))}
              </div>
              {r.tip && <div className="mt-2 text-[11px] bg-amber-50 border border-amber-200 rounded-xl p-2 leading-5">💡 {r.tip}</div>}
            </div>
          ))}
        </div>
      )}

      <div className="mt-8 bg-white rounded-3xl border shadow p-5 text-center">
        <div className="font-black">تمرین شنیداری 🎧</div>
        <p className="text-sm text-slate-500 mt-1 leading-6">قاعده را بخوان، بعد مثال‌ها را با دکمهٔ 🔊 گوش بده و بلند تکرار کن. گوش، معلم اصلی تلفظ است.</p>
        <div className="mt-3 flex gap-2 justify-center flex-wrap text-sm font-black">
          <Link href="/pronunciation" className="px-5 py-2.5 rounded-2xl btn-magic text-white">🔊 کارگاه تلفظ</Link>
          <Link href="/connected-speech" className="px-5 py-2.5 rounded-2xl bg-indigo-50 text-indigo-700">🌊 گفتار پیوسته</Link>
          <Link href="/minimal-pairs" className="px-5 py-2.5 rounded-2xl bg-emerald-50 text-emerald-700">🎧 جفت‌های تلفظی</Link>
        </div>
      </div>
    </div>
  );
}
