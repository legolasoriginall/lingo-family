"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { US_UK_CATS, US_UK_ITEMS, type UsUkItem } from "@/lib/us-vs-uk";
import { faNum, STATS } from "@/lib/stats";
import { SpeakButtons } from "@/components/speak";

const LEVELS = ["همه", "A1", "A2", "B1", "B2", "C1"];

function UsUkCard({ x }: { x: UsUkItem }) {
  return (
    <div className="bg-white rounded-3xl p-4 border shadow-sm card-hover">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-[10px] font-black bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full">{x.cat}</span>
        <span className="text-[10px] font-black bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{x.level}</span>
        <span className="mr-auto text-xs font-black text-slate-600">{x.fa}</span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-2xl bg-blue-50 border border-blue-100 p-2.5">
          <div className="text-[10px] font-black text-blue-700">🇺🇸 آمریکایی</div>
          <div className="flex items-center gap-1.5 mt-1 flex-wrap">
            <span className="font-en font-black text-[15px] text-blue-900" dir="ltr" style={{ textAlign: "left" }}>{x.us}</span>
            <SpeakButtons text={x.us} variant="plain" />
          </div>
        </div>
        <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-2.5">
          <div className="text-[10px] font-black text-emerald-700">🇬🇧 بریتانیایی</div>
          <div className="flex items-center gap-1.5 mt-1 flex-wrap">
            <span className="font-en font-black text-[15px] text-emerald-900" dir="ltr" style={{ textAlign: "left" }}>{x.uk}</span>
            <SpeakButtons text={x.uk} variant="plain" />
          </div>
        </div>
      </div>
      <div className="mt-2 bg-amber-50 border border-amber-200 rounded-xl p-2 text-[12px] leading-6">
        <span className="font-black text-amber-800">💡 نکته: </span>{x.note}
      </div>
      <div className="mt-2 grid gap-1.5">
        <div className="bg-slate-50 rounded-xl p-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-en text-[12px] font-bold text-blue-800" dir="ltr" style={{ textAlign: "left" }}>{x.exUs}</span>
            <SpeakButtons text={x.exUs} variant="plain" className="mr-auto" />
          </div>
        </div>
        <div className="bg-slate-50 rounded-xl p-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-en text-[12px] font-bold text-emerald-800" dir="ltr" style={{ textAlign: "left" }}>{x.exUk}</span>
            <SpeakButtons text={x.exUk} variant="plain" className="mr-auto" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function UsVsUkPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("همه");
  const [level, setLevel] = useState("همه");

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return US_UK_ITEMS.filter((x) =>
      (cat === "همه" || x.cat === cat) &&
      (level === "همه" || x.level === level) &&
      (!s || [x.us, x.uk, x.fa, x.note, x.exUs, x.exUk, x.cat].join(" ").toLowerCase().includes(s)),
    );
  }, [q, cat, level]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-5">
      <div className="bg-gradient-to-l from-blue-600 via-indigo-600 to-violet-600 text-white rounded-3xl p-5 shadow-lg">
        <div className="text-xs font-black opacity-80">یک زبان، دو لحجه و دو فرهنگ</div>
        <h1 className="text-2xl font-black mt-1">🇺🇸🇬🇧 {faNum(STATS.usUk)} تفاوت واقعی آمریکایی و بریتانیایی</h1>
        <p className="text-sm opacity-90 mt-1 leading-6">
          واژه، املا، گرامر، تلفظ، عبارت و نوشتار — هر مورد با جملهٔ نمونه و دکمهٔ شنیدنِ هر دو لحجه تا گوشت تفاوت را بشناسد.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link href="/tutor" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">🦉 آزمون US/UK بگیر</Link>
          <Link href="/connected-speech" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">🎙️ گفتار پیوسته</Link>
          <Link href="/pronunciation" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">🔊 تلفظ و IPA</Link>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-3 border space-y-2">
        <input value={q} onChange={(e) => setQ(e.target.value)}
          placeholder="جستجو: elevator، lift، آپارتمان، colour…"
          className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-indigo-400" />
        <div className="flex flex-wrap gap-1.5">
          {["همه", ...US_UK_CATS].map((k) => (
            <button key={k} onClick={() => setCat(k)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-black ${cat === k ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600"}`}>
              {k}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {LEVELS.map((l) => (
            <button key={l} onClick={() => setLevel(l)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-black ${level === l ? "bg-sky-600 text-white" : "bg-slate-100 text-slate-600"}`}>
              {l === "همه" ? "همهٔ سطح‌ها" : l}
            </button>
          ))}
        </div>
      </div>

      <div className="text-xs font-black text-slate-500 px-1">
        {faNum(list.length)} مورد یافت‌شده • روی 🇺🇸 یا 🇬🇧 بزن و جمله را با همان لحجه بشنو
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {list.map((x) => <UsUkCard key={x.id} x={x} />)}
      </div>
      {!list.length && <div className="text-center text-sm text-slate-500 py-10">چیزی پیدا نشد؛ عبارت کوتاه‌تری جستجو کن.</div>}
    </div>
  );
}
