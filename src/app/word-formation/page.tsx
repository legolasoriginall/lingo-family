"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { speak } from "@/lib/client";
import {
  WORD_FORMS, WORD_FORM_KINDS, searchWordForms, type WordForm, type WordFormKind,
} from "@/lib/word-formation";
import { faNum } from "@/lib/stats";

const KIND_STYLE: Record<WordFormKind, string> = {
  "پیشوند": "bg-sky-50 text-sky-700 border-sky-200",
  "پسوند": "bg-emerald-50 text-emerald-700 border-emerald-200",
  "ریشه": "bg-violet-50 text-violet-700 border-violet-200",
};

function FormCard({ w, practice, open, onToggle }: { w: WordForm; practice: boolean; open: boolean; onToggle: () => void }) {
  const show = !practice || open;
  return (
    <div
      onClick={() => practice && onToggle()}
      className={`bg-white rounded-3xl p-4 border shadow-sm card-hover ${practice && !show ? "cursor-pointer hover:border-amber-300" : ""}`}
    >
      <div className="flex items-center gap-2 flex-wrap">
        <span className="font-en font-black text-slate-800 text-[16px]" dir="ltr" style={{ textAlign: "left" }}>{w.en}</span>
        <span className={`text-[10px] font-black px-2 py-0.5 rounded-full border ${KIND_STYLE[w.kind]}`}>{w.kind}</span>
        <span className="text-[10px] font-black bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{w.pos}</span>
        <button
          onClick={(e) => { e.stopPropagation(); speak(w.derived); }}
          className="mr-auto w-8 h-8 rounded-xl bg-indigo-50 text-indigo-700 shrink-0 text-sm"
          aria-label="پخش واژه"
        >🔊</button>
      </div>
      {show ? (
        <div className="mt-1 font-black text-sm">{w.fa}</div>
      ) : (
        <div className="mt-1 text-[11px] text-amber-700 font-black">🤔 معنی‌اش چیست؟ روی کارت بزن.</div>
      )}
      <div className="mt-2 flex items-center gap-2 flex-wrap font-en text-[13px] font-bold" dir="ltr" style={{ textAlign: "left" }}>
        <span className="text-slate-400">{w.base}</span>
        <span className="text-indigo-400">→</span>
        <span className="text-indigo-700 underline decoration-indigo-200">{w.derived}</span>
        {show && <span className="font-fa text-[12px] text-slate-600" dir="rtl">= {w.derivedFa}</span>}
      </div>
      <div className="mt-2 bg-slate-50 rounded-xl p-2">
        <div className="font-en text-[12px] font-bold text-slate-700" dir="ltr" style={{ textAlign: "left" }}>{w.exEn}</div>
        {show && <div className="text-[11px] text-slate-500 mt-0.5">{w.exFa}</div>}
      </div>
      {show && w.note && (
        <div className="mt-2 text-[11px] bg-amber-50 border border-amber-200 rounded-xl p-2 leading-5">💡 {w.note}</div>
      )}
    </div>
  );
}

export default function WordFormationPage() {
  const [q, setQ] = useState("");
  const [kind, setKind] = useState("همه");
  const [practice, setPractice] = useState(false);
  const [open, setOpen] = useState<Record<string, boolean>>({});

  const list = useMemo(() => searchWordForms(q, kind), [q, kind]);

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-l from-emerald-600 via-teal-600 to-cyan-600 text-white rounded-3xl p-5 shadow-lg">
        <div className="text-xs font-black opacity-80">یک کلید، ده‌ها واژهٔ تازه</div>
        <h1 className="text-2xl font-black mt-1">🧬 ساخت واژه: پیشوند، پسوند و ریشه</h1>
        <p className="text-sm opacity-90 mt-1 leading-6">
          {faNum(WORD_FORMS.length)} پیشوند، پسوند و ریشهٔ پرکاربرد با واژهٔ مشتق‌شده، مثال و نکته — واژه‌های ناآشنا را خودت حدس بزن.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link href="/tutor" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">🦉 از معلم آزمون بگیر</Link>
          <Link href="/sentence-builders" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">🏗️ ساختار جمله</Link>
          <Link href="/vocabulary" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">📖 واژه‌نامه</Link>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-3 border space-y-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="جستجو: un-، -ness، port، reliable…"
          className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-emerald-400"
        />
        <div className="flex flex-wrap gap-1.5">
          {WORD_FORM_KINDS.map((k) => (
            <button key={k} onClick={() => setKind(k)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-black ${kind === k ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-600"}`}>
              {k}
            </button>
          ))}
          <button onClick={() => setPractice(!practice)}
            className={`mr-auto px-2.5 py-1 rounded-lg text-[11px] font-black ${practice ? "bg-amber-500 text-white" : "bg-slate-100 text-slate-600"}`}>
            🎯 حالت تمرین
          </button>
        </div>
      </div>

      <div className="text-xs font-black text-slate-500 px-1">
        {faNum(list.length)} مورد یافت‌شده {practice ? "• روی هر کارت بزن تا پاسخ نشان داده شود" : ""}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {list.map((w) => (
          <FormCard key={w.id} w={w} practice={practice} open={!!open[w.id]} onToggle={() => setOpen((p) => ({ ...p, [w.id]: !p[w.id] }))} />
        ))}
      </div>
      {!list.length && <div className="text-center text-sm text-slate-500 py-10">چیزی پیدا نشد؛ عبارت کوتاه‌تری جستجو کن.</div>}
    </div>
  );
}
