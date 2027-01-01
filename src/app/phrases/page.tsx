"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { ESSENTIAL_PHRASES, PHRASE_CATS, phraseOfDay } from "@/lib/essential-phrases";
import { MORE_PHRASES, MORE_PHRASE_CATS } from "@/lib/essential-phrases-more";
import { MORE2_PHRASES, MORE2_PHRASE_CATS } from "@/lib/essential-phrases-more2";
import { MORE3_PHRASES, MORE3_PHRASE_CATS } from "@/lib/essential-phrases-more3";
import { MORE4_PHRASES, MORE4_PHRASE_CATS } from "@/lib/essential-phrases-more4";
import { MORE5_PHRASES, MORE5_PHRASE_CATS } from "@/lib/essential-phrases-more5";
import { MORE6_PHRASES, MORE6_PHRASE_CATS } from "@/lib/essential-phrases-more6";
import { SpeakButtons } from "@/components/speak";
const ALL_PHRASES = [...ESSENTIAL_PHRASES, ...MORE_PHRASES, ...MORE2_PHRASES, ...MORE3_PHRASES, ...MORE4_PHRASES, ...MORE5_PHRASES, ...MORE6_PHRASES];
const ALL_PHRASE_CATS = [...PHRASE_CATS, ...MORE_PHRASE_CATS, ...MORE2_PHRASE_CATS, ...MORE3_PHRASE_CATS, ...MORE4_PHRASE_CATS, ...MORE5_PHRASE_CATS, ...MORE6_PHRASE_CATS];

export default function PhrasesPage() {
  const [cat, setCat] = useState<string>("همه");
  const [q, setQ] = useState("");
  const today = useMemo(() => phraseOfDay(), []);
  const list = ALL_PHRASES.filter(
    (p) => (cat === "همه" || p.cat === cat) && (!q.trim() || p.en.toLowerCase().includes(q.trim().toLowerCase()) || p.fa.includes(q.trim()))
  );
  const countOf = (c: string) => ALL_PHRASES.filter((p) => p.cat === c).length;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🗣️ کتابچه جمله‌های کاربردی</h1>
      <p className="text-center text-slate-500 text-sm mt-1">{ALL_PHRASES.length} جملهٔ ضروری از صفر تا موقعیت‌های واقعی: سلام، مدرسه، خانه، غذا، بازی، سفر، سلامت، کار و احساسات — با تلفظ 🔊</p>

      <div className="mt-5 max-w-2xl mx-auto rounded-3xl btn-magic text-white p-5 flex gap-3 items-center">
        <span className="text-4xl">{today.emoji}</span>
        <div className="flex-1">
          <div className="text-xs font-black opacity-80">🌟 جمله امروز • {today.cat}</div>
          <div className="font-en font-black text-xl" dir="ltr" style={{ textAlign: "left" }}>{today.en}</div>
          <div className="font-black">{today.fa}</div>
        </div>
        <div className="flex flex-col gap-1.5">
          <SpeakButtons text={today.en} variant="ghost" />
          <SpeakButtons text={today.en} rate={0.55} variant="ghost" usLabel="🐢🇺🇸" gbLabel="🐢🇬🇧" title="تلفظ آهسته" />
        </div>
      </div>

      <div className="mt-5 max-w-2xl mx-auto flex gap-2">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="جست‌وجو... مثل hello یا سلام" className="flex-1 px-5 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold shadow text-sm" />
      </div>
      <div className="mt-3 flex gap-2 justify-center flex-wrap text-sm font-black">
        <button onClick={() => setCat("همه")} className={`px-4 py-2 rounded-full border ${cat === "همه" ? "btn-magic text-white" : "bg-white"}`}>همه ({ALL_PHRASES.length})</button>
        {ALL_PHRASE_CATS.map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`px-4 py-2 rounded-full border ${cat === c ? "btn-magic text-white" : "bg-white"}`}>{c} ({countOf(c)})</button>
        ))}
      </div>

      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {list.map((p, i) => (
          <div key={i} className="bg-white rounded-3xl p-4 border shadow card-hover flex gap-3 items-center">
            <span className="text-3xl">{p.emoji}</span>
            <div className="flex-1 min-w-0">
              <div className="font-en font-black text-indigo-700" dir="ltr" style={{ textAlign: "left" }}>{p.en}</div>
              <div className="text-sm font-black">{p.fa}</div>
              <div className="text-[10px] font-bold text-slate-400">{p.cat}</div>
            </div>
            <div className="flex flex-col items-center gap-1">
              <SpeakButtons text={p.en} variant="icon" />
              <SpeakButtons text={p.en} rate={0.55} variant="plain" usLabel="🐢🇺🇸" gbLabel="🐢🇬🇧" title="تلفظ آهسته" />
            </div>
          </div>
        ))}
      </div>
      {list.length === 0 && <p className="text-center text-slate-400 font-bold mt-8">جمله‌ای پیدا نشد 🔍</p>}

      <div className="mt-8 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/tutor" className="px-6 py-3 rounded-2xl btn-magic text-white font-black">تمرین با معلم 🦉</Link>
        <Link href="/journey" className="px-6 py-3 rounded-2xl bg-white border font-black">🧭 مسیر A1 تا C2</Link>
        <Link href="/roadmap" className="px-6 py-3 rounded-2xl bg-white border font-black">🗺️ نقشه راه</Link>
      </div>
    </div>
  );
}
