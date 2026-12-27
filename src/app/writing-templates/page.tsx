"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { speak } from "@/lib/client";
import {
  WRITING_TEMPLATES, WRITING_CATS, WRITING_LEVELS, searchTemplates, type WritingTemplate,
} from "@/lib/writing-templates";
import { faNum } from "@/lib/stats";

const LEVEL_STYLE: Record<string, string> = {
  "پایه": "bg-emerald-50 text-emerald-700 border-emerald-200",
  "متوسط": "bg-sky-50 text-sky-700 border-sky-200",
  "پیشرفته": "bg-violet-50 text-violet-700 border-violet-200",
};

export default function WritingTemplatesPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("همه");
  const [level, setLevel] = useState("همه");
  const [sel, setSel] = useState<WritingTemplate>(WRITING_TEMPLATES[0]);
  const [copied, setCopied] = useState(false);
  const [fill, setFill] = useState("");

  const list = useMemo(() => searchTemplates(q, cat, level), [q, cat, level]);

  const copy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(sel.template).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }).catch(() => {});
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-l from-sky-600 via-blue-600 to-indigo-600 text-white rounded-3xl p-5 shadow-lg">
        <div className="text-xs font-black opacity-80">از صفر تا نوشتار رسمی و آیلتس</div>
        <h1 className="text-2xl font-black mt-1">✉️ الگوهای نوشتاری آماده</h1>
        <p className="text-sm opacity-90 mt-1 leading-6">
          {faNum(WRITING_TEMPLATES.length)} قالب برای ایمیل، نامه، رزومه، پاراگراف، انشای آیلتس و خلاصه — با مراحل، عبارت‌های کلیدی و چک‌لیست پیش از تحویل.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link href="/tutor" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">🦉 تصحیح جمله و نوشته</Link>
          <Link href="/writing" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">✍️ تمرین نوشتن</Link>
          <Link href="/reading" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">📖 خواندن درجه‌بندی‌شده</Link>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-3 border space-y-2">
        <input value={q} onChange={(e) => setQ(e.target.value)}
          placeholder="جستجو: ایمیل، شکایت، آیلتس، رزومه، invitation…"
          className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-sky-400" />
        <div className="flex flex-wrap gap-1.5">
          {["همه", ...WRITING_CATS].map((k) => (
            <button key={k} onClick={() => setCat(k)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-black ${cat === k ? "bg-sky-600 text-white" : "bg-slate-100 text-slate-600"}`}>
              {k}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {["همه", ...WRITING_LEVELS].map((l) => (
            <button key={l} onClick={() => setLevel(l)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-black ${level === l ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600"}`}>
              {l}
            </button>
          ))}
        </div>
      </div>

      <div className="text-xs font-black text-slate-500 px-1">{faNum(list.length)} قالب یافت‌شده</div>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {list.map((t) => (
          <button key={t.id} onClick={() => setSel(t)}
            className={`shrink-0 px-3 py-2 rounded-2xl border text-right transition ${sel.id === t.id ? "bg-sky-600 text-white border-sky-600 shadow-sm" : "bg-white border-slate-200 text-slate-700 hover:border-sky-300"}`}>
            <div className="text-[12px] font-black">{t.fa}</div>
            <div className={`text-[10px] font-bold mt-0.5 ${sel.id === t.id ? "text-white/85" : "text-slate-400"}`}>{t.title}</div>
          </button>
        ))}
      </div>

      <div className="bg-white rounded-3xl p-5 border shadow-sm space-y-4">
        <div className="flex items-start gap-3 flex-wrap">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl font-black">{sel.fa}</h2>
              <span className={`text-[10px] font-black px-2 py-0.5 rounded-full border ${LEVEL_STYLE[sel.level]}`}>{sel.level}</span>
              <span className="text-[10px] font-black bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{sel.cat}</span>
            </div>
            <div className="font-en text-[13px] text-slate-400 font-bold mt-0.5" dir="ltr" style={{ textAlign: "left" }}>{sel.title}</div>
            <p className="text-[12px] text-slate-600 mt-1 leading-6">🕰️ {sel.when}</p>
          </div>
          <button onClick={copy} className="mr-auto px-3 py-1.5 rounded-xl bg-sky-50 text-sky-700 text-xs font-black border border-sky-200">
            {copied ? "✅ کپی شد" : "📋 کپی قالب"}
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <div className="text-xs font-black text-slate-700">🧱 ساختار و مراحل</div>
            <ol className="space-y-1.5">
              {sel.structure.map((st, i) => (
                <li key={i} className="text-[12px] bg-slate-50 rounded-xl px-3 py-2 flex gap-2">
                  <span className="font-black text-sky-600">{faNum(i + 1)}.</span><span>{st}</span>
                </li>
              ))}
            </ol>
            <div className="text-xs font-black text-slate-700 pt-2">🔑 عبارت‌های کلیدی</div>
            <div className="flex flex-wrap gap-1.5">
              {sel.phrases.map((p) => (
                <button key={p} onClick={() => speak(p)}
                  className="font-en text-[11px] font-bold px-2 py-1 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-100" dir="ltr" title="پخش">
                  {p} 🔊
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="text-xs font-black text-slate-700">📝 قالب قابل پر کردن</div>
              <button onClick={() => speak(sel.template)} className="text-xs px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200">🔊</button>
            </div>
            <pre className="font-en text-[12px] leading-6 whitespace-pre-wrap bg-slate-900 text-slate-100 rounded-2xl p-3" dir="ltr" style={{ textAlign: "left" }}>
              {sel.template}
            </pre>
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3">
          <div className="text-xs font-black text-amber-800">✅ چک‌لیست پیش از تحویل</div>
          <ul className="mt-1.5 space-y-1">
            {sel.checklist.map((c, i) => <li key={i} className="text-[12px] text-amber-900">• {c}</li>)}
          </ul>
        </div>

        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3">
          <div className="flex items-center justify-between">
            <div className="text-xs font-black text-emerald-800">🌟 نمونهٔ کامل</div>
            <button onClick={() => speak(sel.exEn)} className="text-xs px-2 py-1 rounded-lg bg-emerald-100 text-emerald-800">🔊 پخش</button>
          </div>
          <pre className="font-en text-[12px] leading-6 whitespace-pre-wrap mt-1.5 text-slate-800" dir="ltr" style={{ textAlign: "left" }}>{sel.exEn}</pre>
          <div className="text-[12px] text-slate-600 mt-2 leading-6 border-t border-emerald-200 pt-2">{sel.exFa}</div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-3">
          <div className="text-xs font-black text-slate-700">✍️ نوشتهٔ خودت را امتحان کن</div>
          <textarea value={fill} onChange={(e) => setFill(e.target.value)} rows={5}
            placeholder="قالب را با جمله‌های خودت پر کن…"
            className="w-full mt-2 px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-sky-400" />
          <div className="text-[11px] text-slate-400 mt-1">
            {faNum(fill.trim() ? fill.trim().split(/\s+/).length : 0)} واژه نوشته‌ای • برای تصحیح، متن را در چت معلم بفرست.
          </div>
        </div>
      </div>
    </div>
  );
}
