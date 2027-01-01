"use client";
import { useState } from "react";
import Link from "next/link";
import type { SeedBook } from "@/lib/family-types";
import { GRAMMAR_CARDS } from "@/lib/grammar-plus";
import { faNum } from "@/lib/stats";
import { SpeakButtons } from "@/components/speak";

const CARD_LEVELS = ["همه", "A1", "A2", "B1", "B2", "C1", "C2"] as const;

export default function GrammarClient({ books }: { books: SeedBook[] }) {
  const [q, setQ] = useState("");
  const [level, setLevel] = useState<string>("همه");
  const [openId, setOpenId] = useState<string | null>(GRAMMAR_CARDS[0]?.id ?? null);
  const total = books.reduce((s, b) => s + b.units.length, 0);
  const needle = q.trim();
  const filteredBooks = books.map((b) => ({
    ...b,
    units: b.units.filter((u) =>
      !needle || (u.gFa + u.gEn + u.titleFa + u.themeFa).includes(needle)
    ),
  })).filter((b) => b.units.length > 0);

  const cards = GRAMMAR_CARDS.filter((c) =>
    (level === "همه" || c.level === level) &&
    (!needle || (c.titleFa + c.titleEn + c.formula + c.explain + c.mistake).includes(needle))
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🧠 گرامر کامل: از A1 تا C2</h1>
      <p className="text-center text-slate-500 text-sm mt-1">
        {faNum(total)} گرامر در دل درس‌های کتاب + {faNum(GRAMMAR_CARDS.length)} برگهٔ مرجع با فرمول، مثال، اشتباه رایج و توضیح فارسی — جست‌وجو کن و روی هر کارت بزن
      </p>

      <div className="mt-5 max-w-xl mx-auto">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="جست‌وجو... مثل گذشته، شرطی، مجهول، articles" className="w-full px-5 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold shadow text-sm" />
      </div>

      <div className="mt-6">
        <div className="flex items-center gap-2 flex-wrap">
          <h2 className="font-black text-xl">📚 کتابخانهٔ برگه‌های گرامری</h2>
          <span className="text-[11px] font-black text-slate-400">{faNum(cards.length)} برگه</span>
        </div>
        <div className="mt-2 flex gap-2 flex-wrap text-[12px] font-black">
          {CARD_LEVELS.map((l) => (
            <button key={l} onClick={() => setLevel(l)}
              className={`px-3 py-1.5 rounded-full border ${level === l ? "bg-indigo-600 text-white border-indigo-600" : "bg-white border-slate-200 text-slate-600"}`}>
              {l}{l !== "همه" ? ` (${faNum(GRAMMAR_CARDS.filter((c) => c.level === l).length)})` : ""}
            </button>
          ))}
        </div>

        <div className="mt-4 grid md:grid-cols-2 gap-3">
          {cards.map((c) => {
            const open = openId === c.id;
            return (
              <div key={c.id} className={`bg-white rounded-3xl border shadow-sm overflow-hidden ${open ? "border-indigo-300" : "border-slate-100"}`}>
                <button onClick={() => setOpenId(open ? null : c.id)} className="w-full text-right p-4 flex gap-3 items-start">
                  <span className="text-[10px] font-black px-2 py-1 rounded-full bg-indigo-50 text-indigo-700 shrink-0">{c.level}</span>
                  <span className="flex-1 min-w-0">
                    <span className="block font-black text-[14px]">{c.titleFa}</span>
                    <span className="block font-en text-[11px] text-slate-400 font-bold" dir="ltr" style={{ textAlign: "left" }}>{c.titleEn}</span>
                  </span>
                  <span className="text-slate-400 text-sm">{open ? "−" : "+"}</span>
                </button>
                {open && (
                  <div className="px-4 pb-4 border-t border-slate-100 pt-3">
                    <div className="rounded-2xl bg-indigo-50 border border-indigo-100 p-3 text-[12px] font-black text-indigo-800 font-en leading-6" dir="ltr" style={{ textAlign: "left" }}>{c.formula}</div>
                    <p className="text-[13px] text-slate-600 leading-7 mt-2">{c.explain}</p>
                    <div className="mt-2 space-y-1.5">
                      {c.examples.map((ex, i) => (
                        <div key={i} className="rounded-xl bg-slate-50 border border-slate-100 px-3 py-2">
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-en font-bold text-[12px]" dir="ltr" style={{ textAlign: "left" }}>{ex.en}</span>
                            <SpeakButtons text={ex.en} variant="icon" />
                          </div>
                          <div className="text-[11px] text-slate-500 mt-0.5">{ex.fa}</div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-2 text-[12px] rounded-xl bg-rose-50 border border-rose-100 text-rose-700 px-3 py-2 leading-6">{c.mistake}</div>
                    <div className="mt-2 flex gap-2 flex-wrap">
                      <Link href="/tutor" className="text-[11px] font-black px-3 py-1.5 rounded-lg bg-amber-100 text-amber-800">از معلم بپرس 🦉</Link>
                      <Link href="/sentence-builders" className="text-[11px] font-black px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-700">تمرین جمله‌سازی 🏗️</Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        {cards.length === 0 && <p className="text-center text-slate-400 font-bold mt-6">برگه‌ای پیدا نشد 🔍</p>}
      </div>

      <div className="mt-10">
        <h2 className="font-black text-xl">📖 گرامرِ هر {faNum(total)} درس کتاب</h2>
        <p className="text-[12px] text-slate-500 mt-1">روی هر گرامر بزن و مستقیم برو سر درسش — از حال ساده تا شرطی و مجهول</p>
      </div>
      <div className="mt-4 space-y-6">
        {filteredBooks.map((b) => (
          <div key={b.slug}>
            <div className="flex items-center gap-2">
              <span className="w-3 h-8 rounded-full" style={{ background: b.color }} />
              <h2 className="font-black text-lg">{b.titleFa} <span className="text-xs text-slate-400 font-bold">{b.cefr} • {faNum(b.units.length)} گرامر</span></h2>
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
      {filteredBooks.length === 0 && <p className="text-center text-slate-400 font-bold mt-8">گرامری پیدا نشد 🔍</p>}
      <div className="mt-8 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/tutor" className="px-6 py-3 rounded-2xl btn-magic text-white font-black">سوال گرامری از معلم بپرس 🦉</Link>
        <Link href="/journey" className="px-6 py-3 rounded-2xl bg-white border font-black">مسیر صفر تا صد 🧭</Link>
        <Link href="/sentence-builders" className="px-6 py-3 rounded-2xl bg-white border font-black">الگوهای جمله 🏗️</Link>
      </div>
    </div>
  );
}
