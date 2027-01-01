"use client";

import Link from "next/link";
import { SEED_BOOKS } from "@/lib/family-data";
import { STATS, faNum } from "@/lib/stats";
import { ResponsiveImg } from "@/components/responsive-img";

export function HomeBooks() {
  return (
    <section className="max-w-7xl mx-auto px-4 mt-12">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-2xl md:text-3xl font-black">📚 کتاب‌های Family and Friends</h2>
          <p className="text-slate-500 mt-1 text-sm">هر کتاب {faNum(STATS.lessons / STATS.books)} درس کامل با داستان، واژه، گرامر و آزمون — روی کتاب بزن و وارد درس شو</p>
        </div>
        <Link href="/books" className="text-indigo-600 font-black text-sm whitespace-nowrap">همه کتاب‌ها ←</Link>
      </div>
      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {SEED_BOOKS.map((b) => (
          <Link key={b.slug} href={`/books/${b.slug}`} className="card-hover bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-lg group">
            <div className="relative">
              <ResponsiveImg src={b.cover} alt={b.titleFa} variant="cover" sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="h-44 w-full object-cover group-hover:scale-105 transition duration-500" />
              <span className="absolute top-3 right-3 text-xs font-black px-3 py-1 rounded-full text-white shadow" style={{ background: b.color }}>{b.cefr}</span>
              <span className="absolute bottom-3 right-3 text-xs font-black px-3 py-1 rounded-full bg-white/90">🎂 {b.age}</span>
            </div>
            <div className="p-5">
              <div className="font-black text-lg">{b.titleFa}</div>
              <div className="font-en text-xs text-slate-400 font-bold">{b.titleEn}</div>
              <p className="mt-2 text-[13px] text-slate-500 leading-6">{b.tagline}</p>
              <div className="mt-3 flex items-center gap-2 text-[12px] font-bold">
                <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full">📖 {faNum(b.units.length)} درس</span>
                <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full">🔤 {faNum(b.units.reduce((n, u) => n + u.vocab.length, 0))} واژه</span>
                <span className="bg-amber-50 text-amber-700 px-3 py-1 rounded-full">📝 {faNum(b.units.reduce((n, u) => n + u.questions.length, 0))} تست</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}