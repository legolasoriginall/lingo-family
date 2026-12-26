"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { speak } from "@/lib/client";
import { IRREGULAR_VERBS, IRREGULAR_PATTERNS, PATTERN_LABELS, searchIrregular } from "@/lib/irregular-verbs";
import { faNum } from "@/lib/stats";

export default function IrregularPage() {
  const [q, setQ] = useState("");
  const [pat, setPat] = useState<string>("همه");
  const [practice, setPractice] = useState(false);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const list = useMemo(
    () => searchIrregular(q).filter((v) => pat === "همه" || v.pattern === pat),
    [q, pat],
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">📕 {faNum(IRREGULAR_VERBS.length)} فعل بی‌قاعدهٔ پرکاربرد</h1>
      <p className="text-center text-slate-500 text-sm mt-1">قلب گذشته و حال کامل! شکل اول – دوم – سوم، معنی و تلفظ 🔊 — با الگوهای AAA، ABB، ABC و ABA</p>

      <div className="mt-5 max-w-xl mx-auto">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="جست‌وجو... مثل go، went یا «رفتن»" className="w-full px-5 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold shadow text-sm" />
      </div>

      <div className="mt-3 flex gap-2 justify-center flex-wrap text-sm font-black">
        {IRREGULAR_PATTERNS.map((p) => (
          <button key={p} onClick={() => setPat(p)} className={`px-4 py-2 rounded-full border ${pat === p ? "btn-magic text-white" : "bg-white"}`}>
            {p === "همه" ? `همه (${faNum(IRREGULAR_VERBS.length)})` : `${p} (${faNum(IRREGULAR_VERBS.filter((v) => v.pattern === p).length)})`}
          </button>
        ))}
        <button onClick={() => { setPractice((x) => !x); setRevealed({}); }} className={`px-4 py-2 rounded-full border ${practice ? "bg-amber-500 text-white border-amber-500" : "bg-white"}`}>
          {practice ? "🙈 حالت تمرین روشن" : "🎯 حالت تمرین"}
        </button>
      </div>
      <p className="mt-2 text-center text-[12px] font-bold text-slate-500">
        {pat === "همه" ? "الگوهای افعال: AAA = هر سه یکی • ABB = دوم و سوم یکی • ABC = هر سه متفاوت • ABA = اول و سوم یکی" : PATTERN_LABELS[pat]}
      </p>

      <div className="mt-5 grid sm:grid-cols-2 gap-2">
        {list.map((v) => {
          const open = !practice || !!revealed[v.b];
          return (
            <div key={v.b}
              onClick={() => practice && setRevealed((r) => ({ ...r, [v.b]: !r[v.b] }))}
              className={`bg-white rounded-2xl border p-3.5 shadow card-hover flex items-center gap-2 ${practice && !open ? "cursor-pointer hover:border-amber-300" : ""}`}>
              <div className="flex-1 min-w-0">
                <div className="font-en font-black text-indigo-700" dir="ltr" style={{ textAlign: "left" }}>
                  {v.b} – {open ? v.p : "؟"} – {open ? v.pp : "؟"}
                </div>
                <div className="text-xs font-black mt-0.5 flex items-center gap-1.5 flex-wrap">
                  <span>{v.fa}</span>
                  <span className="text-[10px] font-en bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">{v.pattern}</span>
                </div>
              </div>
              <button onClick={(e) => { e.stopPropagation(); speak(`${v.b}. ${v.p}. ${v.pp}.`); }} title="تلفظ هر سه شکل" className="w-9 h-9 rounded-xl bg-blue-50 shrink-0">🔊</button>
            </div>
          );
        })}
      </div>
      {list.length === 0 && <p className="text-center text-slate-400 font-bold mt-8">فعلی پیدا نشد 🔍</p>}

      <div className="mt-6 rounded-3xl bg-indigo-50 border border-indigo-100 p-5 text-[13px] leading-7">
        👩‍🏫 <b>روش حفظ سریع:</b> افعال را دسته‌ای یاد بگیر، نه حرف‌به‌حرف. الگوی ABB (buy–bought–bought) و ABC (go–went–gone) را جدا تمرین کن؛ روزی ۵ فعل + یک دیکتهٔ کوتاه از همان‌ها کافی است.
      </div>

      <div className="mt-8 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/tenses" className="px-6 py-3 rounded-2xl btn-magic text-white font-black">🕰️ ۱۲ زمان انگلیسی</Link>
        <Link href="/tutor" className="px-6 py-3 rounded-2xl bg-white border font-black">🦉 آزمون افعال از معلم</Link>
        <Link href="/mistakes" className="px-6 py-3 rounded-2xl bg-white border font-black">🚫 اشتباه‌های رایج</Link>
      </div>
    </div>
  );
}
