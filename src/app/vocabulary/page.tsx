"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { WORD_PACKS, ALL_PACK_WORDS, PACK_LEVELS, packOfDay } from "@/lib/word-packs";
import { speak } from "@/lib/client";

const LEVEL_STYLE: Record<string, string> = {
  "پایه": "bg-emerald-50 text-emerald-700",
  "متوسط": "bg-amber-50 text-amber-700",
  "پیشرفته": "bg-rose-50 text-rose-700",
};

export default function VocabularyPage() {
  const [q, setQ] = useState("");
  const [level, setLevel] = useState<string>("همه");
  const [pack, setPack] = useState<string>("همه");
  const today = useMemo(() => packOfDay(), []);
  const needle = q.trim();
  const lneedle = needle.toLowerCase();

  const counts = useMemo(() => {
    const m: Record<string, number> = {};
    ALL_PACK_WORDS.forEach((w) => { m[w.pack] = (m[w.pack] ?? 0) + 1; });
    return m;
  }, []);

  const list = useMemo(
    () => ALL_PACK_WORDS.filter((w) =>
      (level === "همه" || w.level === level) &&
      (pack === "همه" || w.pack === pack) &&
      (!needle || w.en.toLowerCase().includes(lneedle) || w.fa.includes(needle) || w.packFa.includes(needle))
    ),
    [level, pack, needle, lneedle],
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🗂️ واژه‌نامهٔ موضوعی</h1>
      <p className="text-center text-slate-500 text-sm mt-1">
        {ALL_PACK_WORDS.length} واژهٔ تازه در {WORD_PACKS.length} بستهٔ موضوعی، جدا از ۷۲۰ واژهٔ کتاب‌ها — با تلفظ و مثال
      </p>

      <div className="mt-5 max-w-3xl mx-auto rounded-3xl btn-magic text-white p-5 flex gap-3 items-center">
        <span className="text-4xl">{today.emoji}</span>
        <div className="flex-1">
          <div className="text-xs font-black opacity-80">📦 بستهٔ امروز • {today.level}</div>
          <div className="font-black text-lg">{today.titleFa}</div>
          <div className="text-[12px] opacity-90 leading-6 mt-0.5">
            {today.words.slice(0, 5).map((w) => w.en).join(" • ")} …
          </div>
        </div>
        <button
          onClick={() => setPack(today.id)}
          className="shrink-0 px-4 py-2 rounded-xl bg-white/20 font-black text-sm"
        >
          دیدن بسته
        </button>
      </div>

      <div className="mt-5 max-w-2xl mx-auto">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="جست‌وجو... مثل passport، چمدان، خرید"
          className="w-full px-5 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold shadow text-sm"
        />
      </div>

      <div className="mt-4 flex gap-2 justify-center flex-wrap text-sm font-black">
        {PACK_LEVELS.map((l) => (
          <button key={l} onClick={() => setLevel(l)} className={`px-4 py-2 rounded-full border ${level === l ? "bg-indigo-600 text-white" : "bg-white"}`}>{l}</button>
        ))}
      </div>

      <div className="mt-3 flex gap-2 flex-wrap justify-center text-xs font-black">
        <button onClick={() => setPack("همه")} className={`px-3 py-1.5 rounded-full border ${pack === "همه" ? "btn-magic text-white" : "bg-white"}`}>
          همه ({ALL_PACK_WORDS.length})
        </button>
        {WORD_PACKS.map((p) => (
          <button key={p.id} onClick={() => setPack(p.id)} className={`px-3 py-1.5 rounded-full border ${pack === p.id ? "btn-magic text-white" : "bg-white"}`}>
            {p.emoji} {p.titleFa} ({counts[p.id] ?? 0})
          </button>
        ))}
      </div>

      <div className="mt-3 text-center text-xs font-black text-slate-400">{list.length} واژه پیدا شد</div>

      <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {list.map((w) => (
          <div key={w.pack + w.en} className="bg-white rounded-3xl p-5 border shadow card-hover flex flex-col">
            <div className="flex items-start gap-2">
              <span className="text-3xl">{w.emoji}</span>
              <div className="flex-1">
                <div className="font-en font-black text-indigo-700 text-lg" dir="ltr" style={{ textAlign: "left" }}>{w.en}</div>
                <div className="font-black">{w.fa}</div>
                <div className="text-[11px] text-slate-400 font-en" dir="ltr" style={{ textAlign: "left" }}>{w.ph}</div>
              </div>
              <button onClick={() => speak(w.en)} className="text-xl shrink-0" aria-label="پخش تلفظ">🔊</button>
            </div>
            <div className="mt-2 flex items-center gap-1.5 flex-wrap">
              <span className="text-[10px] font-black bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{w.pos}</span>
              <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${LEVEL_STYLE[w.level] ?? "bg-slate-100"}`}>{w.level}</span>
              <span className="text-[10px] font-black bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full">{w.packEmoji} {w.packFa}</span>
            </div>
            <div className="mt-2 rounded-2xl bg-slate-50 border p-3 text-[12px] leading-6">
              <div className="font-en text-slate-700 flex items-start gap-1" dir="ltr" style={{ textAlign: "left" }}>
                <span className="flex-1">{w.exEn}</span>
                <button onClick={() => speak(w.exEn)} className="text-sm shrink-0" aria-label="پخش مثال">🔉</button>
              </div>
              <div className="text-slate-500">{w.exFa}</div>
            </div>
          </div>
        ))}
      </div>
      {list.length === 0 && <p className="text-center text-slate-400 font-bold mt-8">واژه‌ای پیدا نشد 🔍</p>}

      <div className="mt-8 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/dictionary" className="px-6 py-3 rounded-2xl bg-white border font-black">📖 دیکشنری کتاب‌ها</Link>
        <Link href="/flashcards" className="px-6 py-3 rounded-2xl btn-magic text-white font-black">🃏 فلش‌کارت</Link>
        <Link href="/listening" className="px-6 py-3 rounded-2xl bg-white border font-black">🎧 تمرین شنیداری</Link>
        <Link href="/tutor" className="px-6 py-3 rounded-2xl bg-white border font-black">از معلم بپرس 🦉</Link>
      </div>
    </div>
  );
}
