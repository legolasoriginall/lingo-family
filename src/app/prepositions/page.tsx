"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { speak } from "@/lib/client";
import { PREPOSITIONS, PREP_CATS, searchPrepositions, type PrepItem } from "@/lib/prepositions";
import { faNum } from "@/lib/stats";

function PrepCard({ p, practice, open, onToggle }: { p: PrepItem; practice: boolean; open: boolean; onToggle: () => void }) {
  const show = !practice || open;
  return (
    <div
      onClick={() => practice && onToggle()}
      className={`bg-white rounded-3xl p-4 border shadow-sm card-hover ${practice && !show ? "cursor-pointer hover:border-amber-300" : ""}`}
    >
      <div className="flex items-center gap-2">
        <span className="font-en font-black text-indigo-800 text-[15px]" dir="ltr" style={{ textAlign: "left" }}>{p.head}</span>
        <button
          onClick={(e) => { e.stopPropagation(); speak(p.exEn); }}
          className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-700 shrink-0 text-sm"
          aria-label="پخش مثال"
        >🔊</button>
        <span className="mr-auto text-[10px] font-black bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{p.cat}</span>
      </div>
      {show ? (
        <div className="mt-1 font-black text-sm">{p.fa}</div>
      ) : (
        <div className="mt-1 text-[11px] text-amber-700 font-black">🤔 معنی‌اش چیست؟ روی کارت بزن.</div>
      )}
      <div className="mt-2 bg-slate-50 rounded-xl p-2">
        <div className="font-en text-[12px] font-bold text-slate-700" dir="ltr" style={{ textAlign: "left" }}>{p.exEn}</div>
        {show && <div className="text-[11px] text-slate-500 mt-0.5">{p.exFa}</div>}
      </div>
      {show && p.wrong && (
        <div className="mt-2 text-[11px] bg-rose-50 border border-rose-100 text-rose-700 rounded-xl p-2 font-en" dir="ltr" style={{ textAlign: "left" }}>
          ❌ {p.wrong}
        </div>
      )}
      {show && p.tip && (
        <div className="mt-2 text-[11px] bg-amber-50 border border-amber-200 rounded-xl p-2 leading-5">💡 {p.tip}</div>
      )}
    </div>
  );
}

export default function PrepositionsPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("همه");
  const [practice, setPractice] = useState(false);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const list = useMemo(() => searchPrepositions(q, cat), [q, cat]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">📍 {faNum(PREPOSITIONS.length)} حرف اضافه و ترکیب درست</h1>
      <p className="text-center text-slate-500 text-sm mt-1">
        in / on / at، since / for، depend on، good at، reason for… — زمان، مکان، فعل، صفت و اسم، با مثال، غلط رایج و نکته
      </p>

      <div className="mt-5 max-w-xl mx-auto">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="جست‌وجو... مثل depend یا «زمان»"
          className="w-full px-5 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold shadow text-sm"
        />
      </div>

      <div className="mt-4 flex gap-2 justify-center flex-wrap text-sm font-black">
        <button onClick={() => setCat("همه")} className={`px-4 py-2 rounded-full border ${cat === "همه" ? "btn-magic text-white" : "bg-white"}`}>
          همه ({faNum(PREPOSITIONS.length)})
        </button>
        {PREP_CATS.map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`px-4 py-2 rounded-full border ${cat === c ? "btn-magic text-white" : "bg-white"}`}>
            {c} ({faNum(PREPOSITIONS.filter((p) => p.cat === c).length)})
          </button>
        ))}
        <button
          onClick={() => { setPractice((p) => !p); setRevealed({}); }}
          className={`px-4 py-2 rounded-full border ${practice ? "bg-amber-500 text-white border-amber-500" : "bg-white"}`}
        >
          {practice ? "🙈 حالت تمرین روشن" : "🎯 حالت تمرین"}
        </button>
      </div>

      <div className="mt-5 grid md:grid-cols-2 gap-3">
        {list.map((p) => (
          <PrepCard
            key={p.id}
            p={p}
            practice={practice}
            open={!!revealed[p.id]}
            onToggle={() => setRevealed((r) => ({ ...r, [p.id]: !r[p.id] }))}
          />
        ))}
      </div>
      {list.length === 0 && <p className="text-center text-slate-400 font-bold mt-8">موردی پیدا نشد 🔍</p>}

      <div className="mt-8 rounded-3xl bg-sky-50 border border-sky-200 p-5 text-[13px] leading-7">
        🧭 <b>قاعدهٔ طلایی:</b> حرف اضافه را هرگز تنها ترجمه نکن؛ آن را همراه با فعل، صفت یا اسمش حفظ کن.
        سه خط زمان را همیشه یادت باشد: <b>in</b> برای ماه/سال/فصل، <b>on</b> برای روز/تاریخ، <b>at</b> برای ساعت.
      </div>

      <div className="mt-8 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/collocations" className="px-6 py-3 rounded-2xl btn-magic text-white font-black">🧱 هم‌نشینی‌ها</Link>
        <Link href="/linking-words" className="px-6 py-3 rounded-2xl bg-white border font-black">🔗 کلمات ربط</Link>
        <Link href="/tutor" className="px-6 py-3 rounded-2xl bg-white border font-black">🦉 آزمون حرف اضافه از معلم</Link>
      </div>
    </div>
  );
}
