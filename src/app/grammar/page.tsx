"use client";
import { useState } from "react";
import Link from "next/link";
import { SEED_BOOKS } from "@/lib/family-data";

export default function GrammarIndex() {
  const [q, setQ] = useState("");
  const total = SEED_BOOKS.reduce((s, b) => s + b.units.length, 0);
  const books = SEED_BOOKS.map((b) => ({
    ...b,
    units: b.units.filter((u) =>
      !q.trim() || (u.gFa + u.gEn + u.titleFa + u.themeFa).includes(q.trim())
    ),
  })).filter((b) => b.units.length > 0);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🧠 فهرست گرامر هر ۹۰ درس</h1>
      <p className="text-center text-slate-500 text-sm mt-1">از حال ساده تا شرطی — روی هر گرامر بزن و مستقیم برو سر درسش ({total} گرامر)</p>
      <div className="mt-5 max-w-xl mx-auto">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="جست‌وجو... مثل گذشته یا آینده" className="w-full px-5 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold shadow text-sm" />
      </div>
      <div className="mt-6 space-y-6">
        {books.map((b) => (
          <div key={b.slug}>
            <div className="flex items-center gap-2">
              <span className="w-3 h-8 rounded-full" style={{ background: b.color }} />
              <h2 className="font-black text-lg">{b.titleFa} <span className="text-xs text-slate-400 font-bold">{b.cefr} • {b.units.length} گرامر</span></h2>
              <Link href={`/books/${b.slug}`} className="mr-auto text-[11px] font-black text-indigo-600">کتاب ←</Link>
            </div>
            <div className="mt-2 grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {b.units.map((u) => (
                <Link key={u.position} href={`/learn/${b.level * 100 + u.position}`} className="bg-white rounded-2xl border p-3.5 shadow card-hover flex gap-2 items-center">
                  <span className="w-8 h-8 rounded-xl grid place-items-center text-white text-sm font-black shrink-0" style={{ background: b.color }}>{u.position}</span>
                  <span className="min-w-0">
                    <span className="block font-black text-[13px] truncate">{u.gFa}</span>
                    <span className="block font-en text-[11px] text-slate-400 truncate" dir="ltr" style={{ textAlign: "left" }}>{u.gEn}</span>
                    <span className="block text-[10px] text-slate-400 font-bold">📖 {u.titleFa}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
      {books.length === 0 && <p className="text-center text-slate-400 font-bold mt-8">گرامری پیدا نشد 🔍</p>}
      <div className="mt-8 text-center">
        <Link href="/tutor" className="px-6 py-3 rounded-2xl btn-magic text-white font-black">سوال گرامری از معلم بپرس 🦉</Link>
      </div>
    </div>
  );
}
