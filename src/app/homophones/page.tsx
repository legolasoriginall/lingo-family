"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { HOMOPHONES, HOMOPHONE_LEVELS, type Homophone } from "@/lib/homophones";
import { faNum } from "@/lib/stats";
import { SpeakButtons } from "@/components/speak";

function Card({ h }: { h: Homophone }) {
  return (
    <div className="bg-white rounded-3xl p-4 border shadow-sm card-hover">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-[10px] font-black bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{h.level}</span>
      </div>
      <div className="mt-2 grid gap-1.5">
        {h.words.map((w) => (
          <div key={w.en} className="flex items-center gap-2 bg-indigo-50 rounded-xl px-2 py-1.5">
            <span className="text-base">{w.emoji}</span>
            <span className="font-en font-black text-[14px] text-indigo-800" dir="ltr">{w.en}</span>
            <SpeakButtons text={w.en} variant="plain" />
            <span className="text-[11px] text-slate-600 mr-auto">{w.fa}</span>
          </div>
        ))}
      </div>
      <div className="mt-2 text-[12px] text-slate-600 leading-6">{h.note}</div>
      <div className="mt-2 bg-emerald-50 border border-emerald-200 rounded-xl p-2">
        <div className="flex items-center gap-2">
          <span className="font-en text-[12px] font-bold text-emerald-800" dir="ltr" style={{ textAlign: "left" }}>{h.sentence}</span>
          <SpeakButtons text={h.sentence} className="mr-auto" variant="plain" />
        </div>
        <div className="text-[11px] text-slate-600 mt-0.5">{h.sentenceFa}</div>
      </div>
    </div>
  );
}

export default function HomophonesPage() {
  const [q, setQ] = useState("");
  const [level, setLevel] = useState("همه");

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return HOMOPHONES.filter((h) => {
      if (level !== "همه" && h.level !== level) return false;
      if (!needle) return true;
      return h.words.some((w) => w.en.toLowerCase().includes(needle) || w.fa.includes(q.trim())) || h.note.includes(q.trim());
    });
  }, [q, level]);

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-l from-sky-600 via-indigo-600 to-violet-600 text-white rounded-3xl p-5 shadow-lg">
        <div className="text-xs font-black opacity-80">یک صدا، چند املا</div>
        <h1 className="text-2xl font-black mt-1">🎧 هم‌آواها: کلمه‌هایی که یک‌شکل خوانده می‌شوند</h1>
        <p className="text-sm opacity-90 mt-1 leading-6">
          {faNum(HOMOPHONES.length)} دستهٔ هم‌صد مثل two/to/too و there/their/they&apos;re — با معنی، توضیح تفاوت و جملهٔ نمونه. نوشتنِ درست را از شنیدن جدا کن تا املا غلط نشود.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link href="/minimal-pairs" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">🎧 جفت‌های کمینه</Link>
          <Link href="/pronunciation" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">🔤 جدول IPA</Link>
          <Link href="/tutor" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">🦉 از معلم بپرس</Link>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-3 border space-y-2">
        <input value={q} onChange={(e) => setQ(e.target.value)}
          placeholder="جستجو: two، son، باران، دسر…"
          className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-indigo-400" />
        <div className="flex flex-wrap gap-1.5">
          {HOMOPHONE_LEVELS.map((k) => (
            <button key={k} onClick={() => setLevel(k)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-black ${level === k ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600"}`}>
              {k}
            </button>
          ))}
        </div>
      </div>

      <div className="text-xs font-black text-slate-500 px-1">
        {faNum(list.length)} دسته یافت‌شده • روی 🔊 بزن و تفاوت تلفظ را بشنو
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {list.map((h) => <Card key={h.id} h={h} />)}
      </div>
      {!list.length && <div className="text-center text-sm text-slate-500 py-10">چیزی پیدا نشد؛ کلمهٔ کوتاه‌تری جستجو کن.</div>}
    </div>
  );
}
