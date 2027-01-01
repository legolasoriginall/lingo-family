"use client";
import { useState } from "react";
import Link from "next/link";
import type { SeedBook } from "@/lib/family-types";
import { faNum } from "@/lib/fa-num";
import { ResponsiveImg } from "@/components/responsive-img";

export default function StoriesClient({ books }: { books: SeedBook[] }) {
  const [q, setQ] = useState("");
  const [book, setBook] = useState("همه");
  const total = books.reduce((s, b) => s + b.units.length, 0);
  const filteredBooks = books.map((b) => ({
    ...b,
    units: b.units.filter(
      (u) =>
        (book === "همه" || b.slug === book) &&
        (!q.trim() || (u.titleFa + u.titleEn + u.sFaTitle + u.sEnTitle + u.themeFa).includes(q.trim()))
    ),
  })).filter((b) => b.units.length > 0);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">📚 فهرست هر ۱۰۵ داستان</h1>
      <p className="text-center text-slate-500 text-sm mt-1">هر داستان یک ماجراست: بخوان، گوش بده، ترجمه را ببین — روی داستان بزن و وارد درس شو</p>
      <div className="mt-5 max-w-xl mx-auto flex gap-2">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="جست‌وجوی داستان..." className="flex-1 px-5 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold shadow text-sm" />
      </div>
      <div className="mt-3 flex gap-2 justify-center flex-wrap text-sm font-black">
        {["همه", ...books.map((b) => b.slug)].map((s) => (
          <button key={s} onClick={() => setBook(s)} className={`px-4 py-2 rounded-full border ${book === s ? "btn-magic text-white" : "bg-white"}`}>
            {s === "همه" ? "🌍 همه" : books.find((b) => b.slug === s)?.titleFa}
          </button>
        ))}
      </div>
      {filteredBooks.map((b) => (
        <div key={b.slug} className="mt-7">
          <div className="flex items-center gap-2">
            <span className="w-3 h-8 rounded-full" style={{ background: b.color }} />
            <h2 className="font-black text-lg">{b.titleFa} <span className="text-xs text-slate-400 font-bold">{b.cefr} • {b.units.length} داستان</span></h2>
          </div>
          <div className="mt-2 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {b.units.map((u) => (
              <Link key={u.position} href={`/learn/${b.level * 100 + u.position}`} className="bg-white rounded-3xl overflow-hidden border shadow card-hover group">
                <div className="relative">
                  <ResponsiveImg src={u.image} alt={u.titleFa} variant="photo" sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="h-32 w-full object-cover group-hover:scale-105 transition duration-500" />
                  <span className="absolute top-2 right-2 w-8 h-8 rounded-xl grid place-items-center text-white text-sm font-black shadow" style={{ background: b.color }}>{faNum(u.position)}</span>
                </div>
                <div className="p-4">
                  <div className="font-black text-sm">{u.sFaTitle}</div>
                  <div className="font-en text-[11px] text-slate-400 font-bold" dir="ltr" style={{ textAlign: "left" }}>{u.sEnTitle}</div>
                  <div className="text-[11px] text-slate-500 font-bold mt-1">📖 {u.titleFa} • 🧠 {u.themeFa}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ))}
      {filteredBooks.length === 0 && <p className="text-center text-slate-400 font-bold mt-8">داستانی پیدا نشد 🔍</p>}
      <p className="text-center text-[11px] text-slate-400 font-bold mt-6">مجموع {faNum(total)} داستان مصور با ترجمه خط‌به‌خط 📖</p>
    </div>
  );
}
