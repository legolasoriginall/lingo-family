"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import {
  FUNCTIONS, FUNC_CATS, FUNC_CAT_ICONS, searchFunctions, type FuncItem,
} from "@/lib/functions";
import { faNum } from "@/lib/fa-num";
import { SpeakButtons } from "@/components/speak";

function Row({ label, text, tone }: { label: string; text: string; tone: string }) {
  return (
    <div className={`rounded-2xl p-3 border ${tone}`}>
      <div className="flex items-center gap-2">
        <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-white/70">{label}</span>
        <SpeakButtons text={text} variant="icon" />
      </div>
      <div className="mt-1 font-en text-[13px] font-bold text-slate-800" dir="ltr" style={{ textAlign: "left" }}>{text}</div>
    </div>
  );
}

function Card({ f }: { f: FuncItem }) {
  return (
    <div className="bg-white rounded-3xl p-4 border shadow-sm">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-[10px] font-black bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">
          {FUNC_CAT_ICONS[f.cat]} {f.cat}
        </span>
        <span className="font-black text-sm">{f.fa}</span>
      </div>
      <div className="mt-2 grid gap-2">
        <Row label="رسمی" text={f.formal} tone="bg-violet-50 border-violet-200" />
        <Row label="معمولی" text={f.neutral} tone="bg-indigo-50 border-indigo-200" />
        <Row label="خودی" text={f.casual} tone="bg-emerald-50 border-emerald-200" />
      </div>
      {f.tip && <div className="mt-2 text-[11px] bg-amber-50 border border-amber-200 rounded-xl p-2 leading-5">💡 {f.tip}</div>}
    </div>
  );
}

export default function FunctionsPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("همه");
  const list = useMemo(() => searchFunctions(q, cat), [q, cat]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🎭 {faNum(FUNCTIONS.length)} کارکرد زبان در سه لحن</h1>
      <p className="text-center text-slate-500 text-sm mt-1 leading-6">
        درخواست، عذرخواهی، مخالفت، تشکر… — همان معنا در سه سطح: رسمی، معمولی، خودی. دیگر گیر نمی‌کنی «این را چطور بگویم؟».
      </p>

      <div className="mt-5 max-w-xl mx-auto">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="جست‌وجو… مثل apologize یا «عذرخواهی»"
          className="w-full px-5 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold shadow text-sm"
        />
      </div>

      <div className="mt-4 flex gap-2 justify-center flex-wrap text-sm font-black">
        <button onClick={() => setCat("همه")} className={`px-4 py-2 rounded-full border ${cat === "همه" ? "btn-magic text-white" : "bg-white"}`}>
          همه ({faNum(FUNCTIONS.length)})
        </button>
        {FUNC_CATS.map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`px-4 py-2 rounded-full border ${cat === c ? "btn-magic text-white" : "bg-white"}`}>
            {FUNC_CAT_ICONS[c]} {c} ({faNum(FUNCTIONS.filter((f) => f.cat === c).length)})
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <div className="mt-8 text-center bg-white border rounded-3xl p-8">
          <div className="text-5xl">🔍</div>
          <p className="mt-2 font-black">چیزی پیدا نشد</p>
          <p className="text-sm text-slate-500 mt-1">دستهٔ دیگری را امتحان کن یا عبارت ساده‌تری بنویس.</p>
        </div>
      ) : (
        <div className="mt-5 grid md:grid-cols-2 gap-3">
          {list.map((f) => <Card key={f.id} f={f} />)}
        </div>
      )}

      <div className="mt-8 bg-white rounded-3xl border shadow p-5 text-center">
        <div className="font-black">این‌ها را کجا تمرین کنم؟ 🤔</div>
        <p className="text-sm text-slate-500 mt-1 leading-6">لحن را در موقعیت‌های واقعی امتحان کن؛ معلم هوشمند هم می‌تواند نقش طرف مقابل را بازی کند.</p>
        <div className="mt-3 flex gap-2 justify-center flex-wrap text-sm font-black">
          <Link href="/tutor" className="px-5 py-2.5 rounded-2xl btn-magic text-white">🤖 نقش‌بازی با معلم</Link>
          <Link href="/small-talk" className="px-5 py-2.5 rounded-2xl bg-indigo-50 text-indigo-700">💬 گفت‌وگوی روزمره</Link>
          <Link href="/situations" className="px-5 py-2.5 rounded-2xl bg-emerald-50 text-emerald-700">🗺️ موقعیت‌ها</Link>
        </div>
      </div>
    </div>
  );
}
