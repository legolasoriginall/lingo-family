"use client";
import { useEffect, useState } from "react";
import type { SeedBook } from "@/lib/family-types";
import { ALL_PACK_WORDS } from "@/lib/word-packs";
import { faNum } from "@/lib/fa-num";
import Link from "next/link";

import { SpeakButtons } from "@/components/speak";
import { PAGES_EXPORT } from "@/lib/asset";
type R = { wordEn: string; fa: string; phonetic: string; exampleEn: string; exampleFa: string; emoji: string; pos: string; unitTitle?: string; bookTitle?: string };

/** Local fallback so search also works on the static export / offline (no /api). */
function searchLocal(qq: string, books: SeedBook[]): { results: R[]; total: number } {
  const q = qq.trim().toLowerCase();
  const flat: R[] = [];
  for (const b of books)
    for (const u of b.units)
      for (const v of u.vocab)
        flat.push({ wordEn: v.en, fa: v.fa, phonetic: v.ph, exampleEn: v.exEn, exampleFa: v.exFa, emoji: v.emoji, pos: v.pos, unitTitle: `${u.titleEn} • ${u.titleFa}`, bookTitle: b.titleFa });
  for (const w of ALL_PACK_WORDS)
    flat.push({ wordEn: w.en, fa: w.fa, phonetic: w.ph, exampleEn: w.exEn, exampleFa: w.exFa, emoji: w.emoji, pos: w.pos, unitTitle: w.packFa, bookTitle: "واژه‌نامهٔ موضوعی" });
  const filtered = flat.filter((v) => !q || v.wordEn.toLowerCase().includes(q) || v.fa.includes(qq.trim()));
  return { results: filtered.slice(0, 60), total: filtered.length };
}

export default function DictionaryClient({ books }: { books: SeedBook[] }) {
  const bookWordCount = books.reduce((n, b) => n + b.units.reduce((m, u) => m + u.vocab.length, 0), 0);
  const [q, setQ] = useState("");
  const [results, setResults] = useState<R[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const search = (qq: string) => {
    const applyLocal = () => { const f = searchLocal(qq, books); setResults(f.results); setTotal(f.total); setLoading(false); };
    if (PAGES_EXPORT) { applyLocal(); return; }
    fetch(`/api/dictionary?q=${encodeURIComponent(qq)}`).then((r) => r.json()).then((d) => { setResults(d.results || []); setTotal(d.total || 0); setLoading(false); }).catch(applyLocal);
  };
  useEffect(() => { search(""); }, [books]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">📖 دیکشنری تصویری فمیلی</h1>
      <p className="text-center text-slate-500 text-sm mt-1">{faNum(bookWordCount)} واژه کتاب‌ها + {faNum(ALL_PACK_WORDS.length)} واژهٔ موضوعی با تلفظ، مثال و ترجمه — فارسی یا انگلیسی جست‌وجو کن</p>
      <div className="mt-5 max-w-2xl mx-auto flex gap-2">
        <input value={q} onChange={(e) => { setQ(e.target.value); setLoading(true); search(e.target.value); }} placeholder="...مثل apple یا سیب جست‌وجو کن" className="flex-1 min-w-0 px-5 py-3.5 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold shadow" />
        <button onClick={() => { setLoading(true); search(q); }} className="px-6 py-3.5 rounded-2xl btn-magic text-white font-black">🔍</button>
      </div>
      <div className="text-center text-xs font-bold text-slate-400 mt-2">{loading ? "در حال جست‌وجو..." : `${total} واژه پیدا شد`}</div>
      <div className="text-center mt-2">
        <Link href="/vocabulary" className="text-xs font-black text-indigo-600 bg-indigo-50 px-4 py-2 rounded-full">🗂️ دیدن واژه‌نامهٔ موضوعی</Link>
      </div>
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
            <div className="mt-2 flex flex-col gap-1.5">
                          <SpeakButtons text={r.wordEn} className="w-full" btnClass="flex-1 py-1.5 rounded-xl text-[11px] font-black" />
                          <SpeakButtons text={r.exampleEn} className="w-full" btnClass="flex-1 py-1.5 rounded-xl text-[11px] font-black" usLabel="🇺🇸 مثال" gbLabel="🇬🇧 مثال" />
                        </div>
          </div>
        ))}
      </div>
    </div>
  );
}
