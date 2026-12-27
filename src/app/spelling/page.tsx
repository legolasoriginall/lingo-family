"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { speak } from "@/lib/client";
import { SPELLING_ITEMS, SPELLING_KINDS, searchSpelling, type SpellingItem } from "@/lib/spelling";
import { faNum } from "@/lib/stats";

const KIND_STYLE: Record<string, string> = {
  "قاعده": "bg-sky-50 text-sky-700 border-sky-200",
  "املای دشوار": "bg-amber-50 text-amber-700 border-amber-200",
  "هم‌آوا": "bg-violet-50 text-violet-700 border-violet-200",
  "انگلیسی / آمریکایی": "bg-emerald-50 text-emerald-700 border-emerald-200",
};

function Card({ s, practice, open, onToggle }: { s: SpellingItem; practice: boolean; open: boolean; onToggle: () => void }) {
  const show = !practice || open;
  return (
    <div
      onClick={() => practice && onToggle()}
      className={`bg-white rounded-3xl p-4 border shadow-sm card-hover ${practice && !show ? "cursor-pointer hover:border-amber-300" : ""}`}
    >
      <div className="flex items-center gap-2 flex-wrap">
        <span className={`text-[10px] font-black px-2 py-0.5 rounded-full border ${KIND_STYLE[s.kind] ?? ""}`}>{s.kind}</span>
        <span className="text-[10px] font-black bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{s.cat}</span>
        <button
          onClick={(e) => { e.stopPropagation(); speak(s.exEn); }}
          className="mr-auto w-8 h-8 rounded-xl bg-indigo-50 text-indigo-700 shrink-0 text-sm"
          aria-label="پخش مثال"
        >🔊</button>
      </div>
      <div className="mt-2 font-black text-sm text-slate-800">{s.head} <span className="text-slate-400 font-bold">— {s.fa}</span></div>
      <div className="mt-2 flex items-center gap-2 flex-wrap font-en text-[13px]" dir="ltr" style={{ textAlign: "left" }}>
        <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 font-black border border-emerald-200">{s.right}</span>
        {show && <span className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 line-through border border-rose-200">{s.wrong}</span>}
      </div>
      {show ? (
        <>
          <div className="mt-2 text-[12px] text-slate-700 leading-6">{s.rule}</div>
          <div className="mt-2 bg-slate-50 rounded-xl p-2">
            <div className="font-en text-[12px] font-bold text-slate-700" dir="ltr" style={{ textAlign: "left" }}>{s.exEn}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">{s.exFa}</div>
          </div>
          {s.tip && <div className="mt-2 text-[11px] bg-amber-50 border border-amber-200 rounded-xl p-2 leading-5">💡 {s.tip}</div>}
        </>
      ) : (
        <div className="mt-2 text-[11px] text-amber-700 font-black">🤔 املای درست کدام است؟ روی کارت بزن.</div>
      )}
    </div>
  );
}

export default function SpellingPage() {
  const [q, setQ] = useState("");
  const [kind, setKind] = useState("همه");
  const [practice, setPractice] = useState(false);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const list = useMemo(() => searchSpelling(q, kind), [q, kind]);

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-l from-amber-600 via-orange-600 to-rose-600 text-white rounded-3xl p-5 shadow-lg">
        <div className="text-xs font-black opacity-80">اشتباه‌های املایی را یک‌بار برای همیشه ببند</div>
        <h1 className="text-2xl font-black mt-1">🔤 املا و هجی انگلیسی</h1>
        <p className="text-sm opacity-90 mt-1 leading-6">
          {faNum(SPELLING_ITEMS.length)} قاعده، واژهٔ پرخطا، هم‌آوا و تفاوت بریتانیایی/آمریکایی — با شکل غلط رایج، دلیل و مثال.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link href="/tutor" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">🦉 آزمون املا بگیر</Link>
          <Link href="/minimal-pairs" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">🎧 تلفظ مشابه</Link>
          <Link href="/writing-templates" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">✉️ الگوهای نوشتاری</Link>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-3 border space-y-2">
        <input value={q} onChange={(e) => setQ(e.target.value)}
          placeholder="جستجو: because، جمع، silent، colour، their…"
          className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-amber-400" />
        <div className="flex flex-wrap gap-1.5">
          {["همه", ...SPELLING_KINDS].map((k) => (
            <button key={k} onClick={() => setKind(k)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-black ${kind === k ? "bg-amber-600 text-white" : "bg-slate-100 text-slate-600"}`}>
              {k}
            </button>
          ))}
          <button onClick={() => setPractice(!practice)}
            className={`mr-auto px-2.5 py-1 rounded-lg text-[11px] font-black ${practice ? "bg-violet-600 text-white" : "bg-slate-100 text-slate-600"}`}>
            🎯 حالت تمرین
          </button>
        </div>
      </div>

      <div className="text-xs font-black text-slate-500 px-1">
        {faNum(list.length)} مورد یافت‌شده {practice ? "• روی کارت بزن تا پاسخ نشان داده شود" : ""}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {list.map((s) => (
          <Card key={s.id} s={s} practice={practice} open={!!open[s.id]}
            onToggle={() => setOpen((p) => ({ ...p, [s.id]: !p[s.id] }))} />
        ))}
      </div>
      {!list.length && <div className="text-center text-sm text-slate-500 py-10">چیزی پیدا نشد؛ عبارت کوتاه‌تری جستجو کن.</div>}
    </div>
  );
}
