"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { speak } from "@/lib/client";
import {
  SENTENCE_BUILDERS, SENTENCE_LEVELS, SENTENCE_CATS, searchSentenceBuilders, type SentenceBuilder,
} from "@/lib/sentence-builders";
import { faNum } from "@/lib/stats";

const LEVEL_STYLE: Record<string, string> = {
  A1: "bg-emerald-50 text-emerald-700 border-emerald-200",
  A2: "bg-sky-50 text-sky-700 border-sky-200",
  B1: "bg-amber-50 text-amber-700 border-amber-200",
  B2: "bg-violet-50 text-violet-700 border-violet-200",
  C1: "bg-rose-50 text-rose-700 border-rose-200",
};

function BuilderCard({ b, practice, open, onToggle }: { b: SentenceBuilder; practice: boolean; open: boolean; onToggle: () => void }) {
  const show = !practice || open;
  return (
    <div
      onClick={() => practice && onToggle()}
      className={`bg-white rounded-3xl p-4 border shadow-sm card-hover ${practice && !show ? "cursor-pointer hover:border-amber-300" : ""}`}
    >
      <div className="flex items-center gap-2 flex-wrap">
        <span className="font-black text-sm">{b.fa}</span>
        <span className={`text-[10px] font-black px-2 py-0.5 rounded-full border ${LEVEL_STYLE[b.level]}`}>{b.level}</span>
        <span className="text-[10px] font-black bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{b.cat}</span>
        <button
          onClick={(e) => { e.stopPropagation(); speak(b.exEn); }}
          className="mr-auto w-8 h-8 rounded-xl bg-indigo-50 text-indigo-700 shrink-0 text-sm"
          aria-label="پخش مثال"
        >🔊</button>
      </div>
      <div className="mt-2 font-en text-[12px] font-black text-indigo-700 bg-indigo-50/70 rounded-xl px-2.5 py-1.5" dir="ltr" style={{ textAlign: "left" }}>
        {b.formula}
      </div>
      <div className="mt-2 bg-slate-50 rounded-xl p-2">
        <div className="font-en text-[13px] font-bold text-slate-800" dir="ltr" style={{ textAlign: "left" }}>{b.exEn}</div>
        {show && <div className="text-[12px] text-slate-500 mt-0.5">{b.exFa}</div>}
      </div>
      {show && b.wrongEn && (
        <div className="mt-2 text-[11px] bg-rose-50 border border-rose-100 text-rose-700 rounded-xl p-2 font-en" dir="ltr" style={{ textAlign: "left" }}>
          ❌ {b.wrongEn}
        </div>
      )}
      {show && <div className="mt-2 text-[11px] bg-amber-50 border border-amber-200 rounded-xl p-2 leading-5">💡 {b.tip}</div>}
      {!show && <div className="mt-2 text-[11px] text-amber-700 font-black">🤔 ترجمه و نکته را ببین؟ روی کارت بزن.</div>}
    </div>
  );
}

export default function SentenceBuildersPage() {
  const [q, setQ] = useState("");
  const [level, setLevel] = useState("همه");
  const [cat, setCat] = useState("همه");
  const [practice, setPractice] = useState(false);
  const [open, setOpen] = useState<Record<string, boolean>>({});

  const list = useMemo(() => searchSentenceBuilders(q, level, cat), [q, level, cat]);

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-l from-indigo-600 via-violet-600 to-fuchsia-600 text-white rounded-3xl p-5 shadow-lg">
        <div className="text-xs font-black opacity-80">از اولین جمله تا جمله‌های C1</div>
        <h1 className="text-2xl font-black mt-1">🏗️ ساختار جمله و ترتیب کلمات</h1>
        <p className="text-sm opacity-90 mt-1 leading-6">
          {faNum(SENTENCE_BUILDERS.length)} الگوی آماده از A1 تا C1: فرمول، مثال، ترجمه، غلط رایج و نکتهٔ کاربرد — تا بتوانی هر فکری را درست بسازی.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link href="/tutor" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">🦉 از معلم آزمون بگیر</Link>
          <Link href="/word-formation" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">🧬 ساخت واژه</Link>
          <Link href="/journey" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">🧭 مسیر صفر تا صد</Link>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-3 border space-y-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="جستجو: شرطی، مجهول، ترتیب صفت، although…"
          className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-indigo-400"
        />
        <div className="flex flex-wrap gap-1.5">
          {SENTENCE_LEVELS.map((lv) => (
            <button key={lv} onClick={() => setLevel(lv)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-black ${level === lv ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600"}`}>
              {lv}
            </button>
          ))}
          <button onClick={() => setPractice(!practice)}
            className={`mr-auto px-2.5 py-1 rounded-lg text-[11px] font-black ${practice ? "bg-amber-500 text-white" : "bg-slate-100 text-slate-600"}`}>
            🎯 حالت تمرین
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {["همه", ...SENTENCE_CATS].map((c) => (
            <button key={c} onClick={() => setCat(c)}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-black ${cat === c ? "bg-violet-600 text-white" : "bg-slate-50 border border-slate-200 text-slate-600"}`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="text-xs font-black text-slate-500 px-1">
        {faNum(list.length)} الگوی یافت‌شده {practice ? "• روی هر کارت بزن تا پاسخ نشان داده شود" : ""}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {list.map((b) => (
          <BuilderCard key={b.id} b={b} practice={practice} open={!!open[b.id]} onToggle={() => setOpen((p) => ({ ...p, [b.id]: !p[b.id] }))} />
        ))}
      </div>
      {!list.length && <div className="text-center text-sm text-slate-500 py-10">چیزی پیدا نشد؛ عبارت کوتاه‌تری جستجو کن.</div>}
    </div>
  );
}
