"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { ACADEMIC_FIELDS, ACADEMIC_WORDS, type AcademicWord } from "@/lib/academic-words";
import { faNum, STATS } from "@/lib/stats";
import { SpeakButtons } from "@/components/speak";

const LEVELS = ["همه", "A2", "B1", "B2", "C1"];

function AcademicCard({ x }: { x: AcademicWord }) {
  return (
    <div className="bg-white rounded-3xl p-4 border shadow-sm card-hover">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="font-en font-black text-[16px] text-teal-800" dir="ltr" style={{ textAlign: "left" }}>{x.en}</span>
        <SpeakButtons text={x.en} variant="plain" />
        <span className="font-en text-[10px] font-black bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded" dir="ltr">{x.pos}</span>
        <span className="mr-auto text-[10px] font-black bg-teal-50 text-teal-700 px-2 py-0.5 rounded-full">{x.field}</span>
        <span className="text-[10px] font-black bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full">{x.level}</span>
      </div>
      <div className="font-black text-sm mt-1.5">{x.fa}</div>
      <div className="mt-2 text-[12px] text-slate-600 leading-6">
        <span className="font-en text-slate-700" dir="ltr" style={{ textAlign: "left" }}>{x.defEn}</span>
      </div>
      <div className="mt-2 bg-emerald-50 border border-emerald-200 rounded-xl p-2">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-en text-[12px] font-bold text-emerald-900" dir="ltr" style={{ textAlign: "left" }}>{x.exampleEn}</span>
          <SpeakButtons text={x.exampleEn} variant="plain" className="mr-auto" />
        </div>
        <div className="text-[11px] text-slate-600 mt-0.5">{x.exampleFa}</div>
      </div>
      <div className="mt-2 grid gap-1 text-[11px] leading-5">
        <div className="bg-amber-50 rounded-lg px-2 py-1"><b className="text-amber-800">🧱 هم‌نشینی: </b><span className="font-en" dir="ltr" style={{ textAlign: "left" }}>{x.collocation}</span></div>
        <div className="bg-violet-50 rounded-lg px-2 py-1"><b className="text-violet-800">🧬 خانوادهٔ واژه: </b><span className="font-en" dir="ltr" style={{ textAlign: "left" }}>{x.family}</span></div>
      </div>
    </div>
  );
}

export default function AcademicWordsPage() {
  const [q, setQ] = useState("");
  const [field, setField] = useState("همه");
  const [level, setLevel] = useState("همه");

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return ACADEMIC_WORDS.filter((x) =>
      (field === "همه" || x.field === field) &&
      (level === "همه" || x.level === level) &&
      (!s || [x.en, x.fa, x.defEn, x.exampleEn, x.collocation, x.family, x.field].join(" ").toLowerCase().includes(s)),
    );
  }, [q, field, level]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-5">
      <div className="bg-gradient-to-l from-teal-600 via-emerald-600 to-green-600 text-white rounded-3xl p-5 shadow-lg">
        <div className="text-xs font-black opacity-80">از مدرسه تا دانشگاه و محل کار</div>
        <h1 className="text-2xl font-black mt-1">🎓 {faNum(STATS.academicWords)} واژهٔ آکادمیک و حرفه‌ای</h1>
        <p className="text-sm opacity-90 mt-1 leading-6">
          در ۸ زمینهٔ کاربردی با تعریف انگلیسی، مثال، هم‌نشینی و خانوادهٔ واژه — برای نوشتن انشا، ارائه، مصاحبه و آیلتس.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link href="/tutor" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">🦉 آزمون آکادمیک بگیر</Link>
          <Link href="/writing-templates" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">✉️ الگوهای نوشتاری</Link>
          <Link href="/word-formation" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">🧬 ساخت واژه</Link>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-3 border space-y-2">
        <input value={q} onChange={(e) => setQ(e.target.value)}
          placeholder="جستجو: analyze، تحلیل، evidence، research…"
          className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-teal-400" />
        <div className="flex flex-wrap gap-1.5">
          {["همه", ...ACADEMIC_FIELDS].map((k) => (
            <button key={k} onClick={() => setField(k)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-black ${field === k ? "bg-teal-600 text-white" : "bg-slate-100 text-slate-600"}`}>
              {k}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {LEVELS.map((l) => (
            <button key={l} onClick={() => setLevel(l)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-black ${level === l ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600"}`}>
              {l === "همه" ? "همهٔ سطح‌ها" : l}
            </button>
          ))}
        </div>
      </div>

      <div className="text-xs font-black text-slate-500 px-1">
        {faNum(list.length)} واژه یافت‌شده • هر واژه را با هر دو لحجه بشنو و در یک جملهٔ خودت به کار ببر
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {list.map((x) => <AcademicCard key={x.id} x={x} />)}
      </div>
      {!list.length && <div className="text-center text-sm text-slate-500 py-10">چیزی پیدا نشد؛ عبارت کوتاه‌تری جستجو کن.</div>}
    </div>
  );
}
