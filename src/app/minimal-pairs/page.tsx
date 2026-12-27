"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { MINIMAL_PAIRS, PAIR_CATS, pairCat, searchPairs, type MinimalPair } from "@/lib/minimal-pairs";
import { faNum } from "@/lib/stats";

import { SpeakButtons } from "@/components/speak";
import { EarDrill } from "@/components/ear-drill";
function PairCard({ p, practice, open, onToggle }: { p: MinimalPair; practice: boolean; open: boolean; onToggle: () => void }) {
  const show = !practice || open;
  const cat = pairCat(p);
  return (
    <div
      onClick={() => practice && onToggle()}
      className={`bg-white rounded-3xl p-4 border shadow-sm card-hover ${practice && !show ? "cursor-pointer hover:border-indigo-300" : ""}`}
    >
      <div className="flex items-center gap-2 flex-wrap">
        <span className="font-en text-[14px] font-black text-indigo-700 px-2 py-0.5 rounded-lg bg-indigo-50" dir="ltr">{p.a} vs {p.b}</span>
        <span className="text-[10px] font-black bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{cat}</span>
      </div>
      <div className="font-black text-sm mt-2">{p.title}</div>
      <div className="text-[12px] text-slate-600 mt-1 leading-6">{p.fa}</div>
      <div className="mt-2 bg-slate-50 rounded-xl p-2 text-[12px] leading-6">
        <span className="font-black text-indigo-700">👄 دهان: </span>{p.mouth}
      </div>
      {show ? (
        <>
          <div className="mt-2 bg-amber-50 border border-amber-200 rounded-xl p-2 text-[12px] leading-6">
            <span className="font-black text-amber-800">⚠️ دام فارسی: </span>{p.l1Tip}
          </div>
          <div className="mt-2 grid gap-1.5">
            {p.pairs.map((w) => (
              <div key={w.a + w.b} className="flex items-center gap-2 flex-wrap bg-white border rounded-xl px-2 py-1.5">
                <div className="flex items-center gap-1 bg-sky-50 px-2 py-1 rounded-lg">
                                  <span className="font-en font-black text-[13px] text-sky-700" dir="ltr">{w.a}</span>
                                  <SpeakButtons text={w.a} variant="plain" />
                                </div>
                <span className="text-[11px] text-slate-500">{w.aFa}</span>
                <span className="text-slate-300 text-[11px]">|</span>
                <div className="flex items-center gap-1 bg-rose-50 px-2 py-1 rounded-lg">
                                  <span className="font-en font-black text-[13px] text-rose-700" dir="ltr">{w.b}</span>
                                  <SpeakButtons text={w.b} variant="plain" />
                                </div>
                <span className="text-[11px] text-slate-500">{w.bFa}</span>
              </div>
            ))}
          </div>
          <div className="mt-2 bg-emerald-50 border border-emerald-200 rounded-xl p-2">
            <div className="flex items-center gap-2">
              <span className="font-en text-[12px] font-bold text-emerald-800" dir="ltr" style={{ textAlign: "left" }}>{p.sentence}</span>
              <SpeakButtons text={p.sentence} className="mr-auto" variant="plain" />
            </div>
            <div className="text-[11px] text-slate-600 mt-0.5">{p.sentenceFa}</div>
          </div>
        </>
      ) : (
        <div className="mt-2 text-[11px] text-amber-700 font-black">🤔 می‌توانی دو واژه را از هم تشخیص بدهی؟ روی کارت بزن.</div>
      )}
    </div>
  );
}

export default function MinimalPairsPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("همه");
  const [practice, setPractice] = useState(false);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const list = useMemo(() => searchPairs(q, cat), [q, cat]);

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-l from-indigo-600 via-violet-600 to-purple-600 text-white rounded-3xl p-5 shadow-lg">
        <div className="text-xs font-black opacity-80">تلفظی که معنی را عوض می‌کند</div>
        <h1 className="text-2xl font-black mt-1">🎧 حداقل جفت‌ها: صداهایی که فارسی‌زبانان اشتباه می‌گیرند</h1>
        <p className="text-sm opacity-90 mt-1 leading-6">
          {faNum(MINIMAL_PAIRS.length)} جفت صدا (p/b، v/w، th/s، r/l، æ/e…) با جای زبان، دامِ زبان مادری، واژه‌های جفت و دکمهٔ شنیدن — به‌همراه تمرین شنیداری که واقعاً گوش را می‌سازد.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <a href="#ear-drill" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">👂 تمرین شنیداری</a>
          <Link href="/tutor" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">🦉 آزمون تلفظ بگیر</Link>
          <Link href="/pronunciation" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">🔤 جدول IPA</Link>
          <Link href="/spelling" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">🔤 املا و هجی</Link>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-3 border space-y-2">
        <input value={q} onChange={(e) => setQ(e.target.value)}
          placeholder="جستجو: ship، /v/، خوان، گوسفند، three…"
          className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-indigo-400" />
        <div className="flex flex-wrap gap-1.5">
          {["همه", ...PAIR_CATS].map((k) => (
            <button key={k} onClick={() => setCat(k)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-black ${cat === k ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600"}`}>
              {k}
            </button>
          ))}
          <button onClick={() => setPractice(!practice)}
            className={`mr-auto px-2.5 py-1 rounded-lg text-[11px] font-black ${practice ? "bg-amber-500 text-white" : "bg-slate-100 text-slate-600"}`}>
            🎯 حالت تمرین
          </button>
        </div>
      </div>

      <EarDrill />

      <div className="text-xs font-black text-slate-500 px-1">
        {faNum(list.length)} جفت یافت‌شده {practice ? "• ابتدا حدس بزن، سپس کارت را باز کن" : "• روی 🇺🇸 یا 🇬🇧 کلیک کن و به تفاوت گوش بده"}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {list.map((p) => (
          <PairCard key={p.id} p={p} practice={practice} open={!!open[p.id]}
            onToggle={() => setOpen((o) => ({ ...o, [p.id]: !o[p.id] }))} />
        ))}
      </div>
      {!list.length && <div className="text-center text-sm text-slate-500 py-10">چیزی پیدا نشد؛ عبارت کوتاه‌تری جستجو کن.</div>}
    </div>
  );
}
