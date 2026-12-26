"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { speak } from "@/lib/client";
import { CONFUSING_PAIRS, searchConfusing, type ConfusingPair } from "@/lib/confusing-words";
import { faNum } from "@/lib/stats";

const LEVELS = ["همه", "پایه", "متوسط", "پیشرفته"] as const;

function Side({ w, fa, exEn, exFa, showFa, tone }: { w: string; fa: string; exEn: string; exFa: string; showFa: boolean; tone: "indigo" | "emerald" }) {
  const c = tone === "indigo" ? "bg-indigo-50 border-indigo-100 text-indigo-800" : "bg-emerald-50 border-emerald-100 text-emerald-800";
  return (
    <div className={`rounded-2xl border p-3 ${c}`}>
      <div className="flex items-center justify-between gap-2">
        <span className="font-en font-black text-lg" dir="ltr" style={{ textAlign: "left" }}>{w}</span>
        <button onClick={() => speak(exEn)} className="w-8 h-8 rounded-xl bg-white/70 shrink-0 text-sm">🔊</button>
      </div>
      {showFa ? <div className="text-[13px] font-black mt-0.5">{fa}</div> : <div className="text-[13px] font-black mt-0.5 opacity-50">؟؟؟</div>}
      <div className="mt-2 bg-white/70 rounded-xl p-2">
        <div className="font-en font-bold text-[12px] text-slate-700" dir="ltr" style={{ textAlign: "left" }}>{exEn}</div>
        <div className="text-[12px] text-slate-500 mt-0.5">{showFa ? exFa : "…"}</div>
      </div>
    </div>
  );
}

function PairCard({ p, practice, open, onToggle }: { p: ConfusingPair; practice: boolean; open: boolean; onToggle: () => void }) {
  const show = !practice || open;
  return (
    <div onClick={() => practice && onToggle()} className={`bg-white rounded-3xl p-5 border shadow card-hover ${practice && !show ? "cursor-pointer hover:border-amber-300" : ""}`}>
      <div className="flex items-center gap-2">
        <span className="text-3xl">{p.emoji}</span>
        <div className="flex-1 min-w-0 font-en font-black text-slate-700" dir="ltr" style={{ textAlign: "left" }}>{p.a.w} <span className="text-slate-300">vs</span> {p.b.w}</div>
        <span className="text-[10px] font-black bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{p.level}</span>
      </div>
      <div className="mt-3 grid sm:grid-cols-2 gap-2">
        <Side {...p.a} showFa={show} tone="indigo" />
        <Side {...p.b} showFa={show} tone="emerald" />
      </div>
      {show ? (
        <div className="mt-2 text-[12px] bg-amber-50 border border-amber-200 rounded-xl p-2">💡 {p.tip}</div>
      ) : (
        <div className="mt-2 text-[12px] bg-amber-50 border border-amber-200 rounded-xl p-2 text-amber-700 font-black">🤔 فرقشان چیست؟ روی کارت بزن تا جواب و نکته را ببینی.</div>
      )}
    </div>
  );
}

export default function ConfusingWordsPage() {
  const [q, setQ] = useState("");
  const [level, setLevel] = useState<string>("همه");
  const [practice, setPractice] = useState(false);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const list = useMemo(
    () => searchConfusing(q).filter((p) => level === "همه" || p.level === level),
    [q, level],
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🔀 {faNum(CONFUSING_PAIRS.length)} جفت کلمهٔ گیج‌کننده</h1>
      <p className="text-center text-slate-500 text-sm mt-1">کلمه‌هایی که شبیه‌اند ولی فرق دارند: affect/effect، hear/listen، do/make و… — معنی، مثال و یک نکتهٔ حفظی</p>

      <div className="mt-5 max-w-xl mx-auto">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="جست‌وجو... مثل effect یا «تاریخ»" className="w-full px-5 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold shadow text-sm" />
      </div>

      <div className="mt-3 flex gap-2 justify-center flex-wrap text-sm font-black">
        {LEVELS.map((l) => (
          <button key={l} onClick={() => setLevel(l)} className={`px-4 py-2 rounded-full border ${level === l ? "btn-magic text-white" : "bg-white"}`}>
            {l === "همه" ? `همه (${faNum(CONFUSING_PAIRS.length)})` : `${l} (${faNum(CONFUSING_PAIRS.filter((p) => p.level === l).length)})`}
          </button>
        ))}
        <button onClick={() => { setPractice((p) => !p); setRevealed({}); }} className={`px-4 py-2 rounded-full border ${practice ? "bg-amber-500 text-white border-amber-500" : "bg-white"}`}>
          {practice ? "🙈 حالت تمرین روشن" : "🎯 حالت تمرین"}
        </button>
      </div>

      <div className="mt-5 space-y-3">
        {list.map((p) => (
          <PairCard key={p.id} p={p} practice={practice} open={!!revealed[p.id]} onToggle={() => setRevealed((r) => ({ ...r, [p.id]: !r[p.id] }))} />
        ))}
      </div>
      {list.length === 0 && <p className="text-center text-slate-400 font-bold mt-8">جفتی پیدا نشد 🔍</p>}

      <div className="mt-6 rounded-3xl bg-amber-50 border border-amber-200 p-5 text-[13px] leading-7">
        👩‍🏫 <b>چطور فرقشان را یاد بگیریم؟</b> هر جفت را با یک مثال شخصی حفظ کن: «My mother is a good cook, and our cooker is old.» وقتی دو کلمه را در یک جمله کنار هم بگذاری، دیگر قاطی نمی‌شوند.
      </div>

      <div className="mt-8 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/mistakes" className="px-6 py-3 rounded-2xl btn-magic text-white font-black">🚫 اشتباه‌های رایج</Link>
        <Link href="/phrasal-verbs" className="px-6 py-3 rounded-2xl bg-white border font-black">🧩 فعل‌های عبارتی</Link>
        <Link href="/tutor" className="px-6 py-3 rounded-2xl bg-white border font-black">🦉 آزمون کلمات از معلم</Link>
      </div>
    </div>
  );
}
