"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { SEED_BOOKS } from "@/lib/family-data";
import { STUDY_TIPS } from "@/lib/study-tips";
import { ESSENTIAL_PHRASES } from "@/lib/essential-phrases";
import { IDIOMS } from "@/lib/idioms";
import { searchPackWords } from "@/lib/word-packs";
import { searchSituations } from "@/lib/situations";
import { speak } from "@/lib/client";

export default function SearchPage() {
  const [q, setQ] = useState("");
  const res = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (needle.length < 2) return { words: [], units: [], grams: [], tips: [], phrases: [], idioms: [], packs: [], situations: [] };
    const words: { en: string; fa: string; emoji: string; book: string; unit: string; level: number; pos: number }[] = [];
    const units: { titleFa: string; titleEn: string; book: string; slug: string; level: number; pos: number }[] = [];
    const grams: { gFa: string; gEn: string; unitFa: string; book: string; level: number; pos: number }[] = [];
    SEED_BOOKS.forEach((b) => b.units.forEach((u) => {
      if (u.titleFa.includes(q.trim()) || u.titleEn.toLowerCase().includes(needle) || u.themeFa.includes(q.trim()))
        units.push({ titleFa: u.titleFa, titleEn: u.titleEn, book: b.titleFa, slug: b.slug, level: b.level, pos: u.position });
      if (u.gFa.includes(q.trim()) || u.gEn.toLowerCase().includes(needle))
        grams.push({ gFa: u.gFa, gEn: u.gEn, unitFa: u.titleFa, book: b.titleFa, level: b.level, pos: u.position });
      u.vocab.forEach((v) => {
        if (v.en.toLowerCase().includes(needle) || v.fa.includes(q.trim()))
          words.push({ en: v.en, fa: v.fa, emoji: v.emoji, book: b.titleFa, unit: u.titleFa, level: b.level, pos: u.position });
      });
    }));
    return { words: words.slice(0, 24), units: units.slice(0, 8), grams: grams.slice(0, 8),
      tips: STUDY_TIPS.filter((t) => t.t.includes(q.trim()) || t.d.includes(q.trim())).slice(0, 9),
      phrases: ESSENTIAL_PHRASES.filter((p) => p.en.toLowerCase().includes(needle) || p.fa.includes(q.trim())).slice(0, 9),
      idioms: IDIOMS.filter((x) => x.en.toLowerCase().includes(needle) || x.fa.includes(q.trim()) || x.literal.includes(q.trim())).slice(0, 9),
      packs: searchPackWords(q.trim()).slice(0, 9),
      situations: searchSituations(q.trim()).slice(0, 6),
    };
  }, [q]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🔍 جست‌وجوی سراسری</h1>
      <p className="text-center text-slate-500 text-sm mt-1">واژه، درس، گرامر، اصطلاح، موقعیت و واژه‌نامه — با کلید <kbd className="bg-slate-100 border rounded px-1.5 font-en">/</kbd> سریع باز کن</p>
      <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="...مثل apple، سیب، گذشته، سفر"
        className="mt-5 w-full px-5 py-4 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold shadow text-lg" />
      {q.trim().length >= 2 && (
        <div className="mt-6 space-y-6">
          {res.units.length > 0 && (
            <div><div className="font-black mb-2">📖 درس‌ها ({res.units.length})</div>
              <div className="grid sm:grid-cols-2 gap-2">{res.units.map((u, i) => (
                <Link key={i} href={`/learn/${u.level * 100 + u.pos}`} className="bg-white rounded-2xl p-3 border shadow text-sm font-bold">📖 {u.titleFa} <span className="font-en text-xs text-slate-400">{u.titleEn}</span><div className="text-[11px] text-slate-400">{u.book}</div></Link>
              ))}</div></div>
          )}
          {res.grams.length > 0 && (
            <div><div className="font-black mb-2">🧠 گرامرها ({res.grams.length})</div>
              <div className="grid sm:grid-cols-2 gap-2">{res.grams.map((g, i) => (
                <Link key={i} href={`/learn/${g.level * 100 + g.pos}`} className="bg-violet-50 border border-violet-200 rounded-2xl p-3 text-sm font-bold">✏️ {g.gFa}<div className="font-en text-xs text-slate-500">{g.gEn}</div><div className="text-[11px] text-slate-400">{g.unitFa} • {g.book}</div></Link>
              ))}</div></div>
          )}
                      {res.idioms.length > 0 && (
              <div><div className="font-black mb-2">🧩 اصطلاح‌ها ({res.idioms.length})</div>
                <div className="grid sm:grid-cols-2 gap-2">{res.idioms.map((x, i) => (
                  <Link key={i} href="/idioms" className="bg-fuchsia-50 border border-fuchsia-200 rounded-2xl p-3 text-sm font-bold"><span className="font-en" dir="ltr">{x.en}</span> — {x.fa}<div className="text-[11px] text-slate-400">{x.kind} • {x.level}</div></Link>
                ))}</div></div>
            )}
            {res.packs.length > 0 && (
              <div><div className="font-black mb-2">🗂️ واژه‌نامهٔ موضوعی ({res.packs.length})</div>
                <div className="grid sm:grid-cols-3 gap-2">{res.packs.map((w, i) => (
                  <Link key={i} href="/vocabulary" className="bg-lime-50 border border-lime-200 rounded-2xl p-3 text-sm font-bold"><span className="font-en" dir="ltr">{w.en}</span> — {w.fa}<div className="text-[11px] text-slate-400">{w.packEmoji} {w.packFa}</div></Link>
                ))}</div></div>
            )}
            {res.situations.length > 0 && (
              <div><div className="font-black mb-2">🗣️ موقعیت‌ها ({res.situations.length})</div>
                <div className="grid sm:grid-cols-2 gap-2">{res.situations.map((x) => (
                  <Link key={x.id} href={`/situations#${x.id}`} className="bg-teal-50 border border-teal-200 rounded-2xl p-3 text-sm font-bold">{x.emoji} {x.titleFa}<div className="text-[11px] text-slate-500">{x.lines.length} جمله • {x.level}</div></Link>
                ))}</div></div>
            )}
            {res.phrases.length > 0 && (
              <div><div className="font-black mb-2">🗣️ جمله‌ها ({res.phrases.length})</div>
                <div className="grid sm:grid-cols-2 gap-2">{res.phrases.map((p, i) => (
                  <Link key={i} href="/phrases" className="bg-sky-50 border border-sky-200 rounded-2xl p-3 text-sm font-bold"><span className="font-en" dir="ltr">{p.en}</span><div className="text-[11px] text-slate-500">{p.fa}</div></Link>
                ))}</div></div>
            )}
            {res.tips.length > 0 && (
              <div><div className="font-black mb-2">💡 نکته‌ها ({res.tips.length})</div>
                <div className="grid sm:grid-cols-2 gap-2">{res.tips.map((t, i) => (
                  <Link key={i} href="/tips" className="bg-amber-50 border border-amber-200 rounded-2xl p-3 text-sm font-bold">{t.e} {t.t}<div className="text-[11px] text-slate-500 font-normal mt-1">{t.d}</div></Link>
                ))}</div></div>
            )}
            {res.words.length > 0 && (
            <div><div className="font-black mb-2">🔤 واژه‌ها ({res.words.length})</div>
              <div className="grid sm:grid-cols-3 gap-2">{res.words.map((w, i) => (
                <div key={i} className="bg-white rounded-2xl p-3 border shadow flex items-center gap-2">
                  <span className="text-3xl">{w.emoji}</span>
                  <div className="flex-1"><div className="font-en font-black text-indigo-700" dir="ltr" style={{ textAlign: "left" }}>{w.en}</div><div className="text-sm font-black">{w.fa}</div><div className="text-[10px] text-slate-400">{w.book} • {w.unit}</div></div>
                  <button onClick={() => speak(w.en)} className="text-lg">🔊</button>
                </div>
              ))}</div></div>
          )}
                      {res.words.length === 0 && res.units.length === 0 && res.grams.length === 0 && res.tips.length === 0 && res.phrases.length === 0 && res.idioms.length === 0 && res.packs.length === 0 && res.situations.length === 0 && (
            <div className="text-center text-slate-400 font-bold py-10">چیزی پیدا نشد 😢 — املای دیگری را امتحان کن</div>
          )}
        </div>
      )}
    </div>
  );
}
