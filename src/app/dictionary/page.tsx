"use client";
import { useEffect, useState } from "react";
import { speak } from "@/lib/client";

type R = { wordEn: string; fa: string; phonetic: string; exampleEn: string; exampleFa: string; emoji: string; pos: string; unitTitle?: string; bookTitle?: string };

export default function Dictionary() {
  const [q, setQ] = useState("");
  const [results, setResults] = useState<R[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const search = (qq: string) => {
    setLoading(true);
    fetch(`/api/dictionary?q=${encodeURIComponent(qq)}`).then((r) => r.json()).then((d) => { setResults(d.results || []); setTotal(d.total || 0); setLoading(false); }).catch(() => setLoading(false));
  };
  useEffect(() => { search(""); }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">📖 دیکشنری تصویری فمیلی</h1>
      <p className="text-center text-slate-500 text-sm mt-1">۷۲۰ واژه هر ۶ کتاب با تلفظ، مثال و ترجمه — فارسی یا انگلیسی جست‌وجو کن</p>
      <div className="mt-5 max-w-2xl mx-auto flex gap-2">
        <input value={q} onChange={(e) => { setQ(e.target.value); search(e.target.value); }} placeholder="...مثل apple یا سیب جست‌وجو کن" className="flex-1 px-5 py-3.5 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold shadow" />
        <button onClick={() => search(q)} className="px-6 py-3.5 rounded-2xl btn-magic text-white font-black">🔍</button>
      </div>
      <div className="text-center text-xs font-bold text-slate-400 mt-2">{loading ? "در حال جست‌وجو..." : `${total} واژه پیدا شد`}</div>
      <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {results.map((r, idx) => (
          <div key={idx} className="bg-white rounded-3xl p-5 border shadow card-hover">
            <div className="flex items-start justify-between">
              <span className="text-4xl">{r.emoji}</span>
              <span className="text-[10px] font-black bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-full">{r.pos} • {r.bookTitle}</span>
            </div>
            <div className="mt-2 font-en font-black text-xl text-indigo-700" dir="ltr" style={{ textAlign: "left" }}>{r.wordEn}</div>
            <div className="font-en text-[11px] text-slate-400" dir="ltr" style={{ textAlign: "left" }}>{r.phonetic}</div>
            <div className="font-black text-lg mt-1">{r.fa}</div>
            <div className="mt-2 text-[12px] bg-slate-50 rounded-2xl p-2.5 leading-6"><span className="font-en" dir="ltr">“{r.exampleEn}”</span><br /><span className="text-slate-500">{r.exampleFa}</span></div>
            <div className="text-[10px] text-slate-400 font-bold mt-2">📚 {r.unitTitle}</div>
            <div className="mt-2 flex gap-1.5">
              <button onClick={() => speak(r.wordEn, "en-US")} className="flex-1 py-1.5 rounded-xl bg-blue-50 text-[11px] font-black">🇺🇸</button>
              <button onClick={() => speak(r.wordEn, "en-GB")} className="flex-1 py-1.5 rounded-xl bg-emerald-50 text-[11px] font-black">🇬🇧</button>
              <button onClick={() => speak(r.exampleEn)} className="flex-1 py-1.5 rounded-xl bg-amber-50 text-[11px] font-black">🔊 مثال</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
