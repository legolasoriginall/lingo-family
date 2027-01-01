"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { filterTransformItems, isTransformCorrect, TRANSFORM_ITEMS, TRANSFORM_TYPES, type TransformItem, type TransformType } from "@/lib/transform";
import { diffWords } from "@/lib/dictation";
import { DiffTokens } from "@/components/sentence-diff";
import { SpeakButtons } from "@/components/speak";
import { addXP } from "@/lib/client";
import { useStoredValue, writeStored } from "@/lib/browser";
import { faNum, STATS } from "@/lib/stats";

const DONE_KEY = "lf_transform_done";
const BEST_KEY = "lf_transform_best";

function readNum(raw: string | null): number {
  const n = Number(raw);
  return Number.isFinite(n) ? n : 0;
}

function readSet(raw: string | null): Set<string> {
  try {
    const arr = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(arr) ? arr.filter((x): x is string => typeof x === "string") : []);
  } catch {
    return new Set();
  }
}

export default function TransformPage() {
  const [type, setType] = useState<TransformType | "all">("all");
  const [level, setLevel] = useState<string>("all");
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState("");
  const [checked, setChecked] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [hint, setHint] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  const doneRaw = useStoredValue(DONE_KEY);
  const bestRaw = useStoredValue(BEST_KEY);
  const done = useMemo(() => readSet(doneRaw), [doneRaw]);
  const best = readNum(bestRaw);

  const list: TransformItem[] = useMemo(() => filterTransformItems(type, level), [type, level]);
  const q = list[Math.min(i, list.length - 1)];
  const ok = q ? isTransformCorrect(typed, q) : false;
  const diff = q && checked ? diffWords(q.answerEn, typed) : null;

  const reset = (t: TransformType | "all" = type, l: string = level) => {
    setType(t); setLevel(l); setI(0); setTyped(""); setChecked(false); setRevealed(false); setHint(false); setCorrectCount(0);
  };

  const check = () => {
    if (!q || checked || !typed.trim()) return;
    setChecked(true);
    if (ok) {
      setCorrectCount((n) => n + 1);
      addXP(4, "transform");
      if (!done.has(q.id)) writeStored(DONE_KEY, JSON.stringify([...done, q.id]));
    }
  };

  const next = () => {
    if (i + 1 >= list.length) {
      if (correctCount > best) writeStored(BEST_KEY, String(correctCount));
      setI(0); setTyped(""); setChecked(false); setRevealed(false); setHint(false); setCorrectCount(0);
      return;
    }
    setI((n) => n + 1);
    setTyped(""); setChecked(false); setRevealed(false); setHint(false);
  };

  const pct = Math.round((done.size / TRANSFORM_ITEMS.length) * 100);

  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      <div className="rounded-3xl bg-gradient-to-l from-violet-600 via-indigo-600 to-blue-600 text-white p-6 sm:p-8 shadow-xl">
        <div className="text-xs font-black opacity-80 mb-2">از صفر تا صد • تبدیل ساختار، تقویت تسلط</div>
        <h1 className="text-2xl sm:text-3xl font-black">🔄 آزمایشگاه تبدیل جمله</h1>
        <p className="mt-2 text-sm sm:text-base opacity-95 leading-relaxed">
          {faNum(STATS.transformItems)} تمرین در ۵ الگوی کلیدی: مجهول‌سازی، نقل قول، شرطی و وارونگی، بازنویسی و ترکیب جمله. معنا را حفظ کن و فقط ساختار را عوض کن — دقیقاً همان مهارتی که در آزمون‌ها و نوشتار پیشرفته فرق می‌سازد.
        </p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs font-black">
          <span className="px-3 py-1.5 rounded-xl bg-white/20">تکمیل‌شده: {faNum(done.size)} / {faNum(TRANSFORM_ITEMS.length)} ({faNum(pct)}٪)</span>
          <span className="px-3 py-1.5 rounded-xl bg-white/20">بهترین دوره: {faNum(best)} درست پیاپی</span>
          <span className="px-3 py-1.5 rounded-xl bg-white/20">هر پاسخ درست: +۴ XP</span>
        </div>
      </div>

      <div className="mt-6 bg-white border border-slate-200 rounded-2xl p-4 space-y-3">
        <div>
          <div className="text-xs font-black text-slate-500 mb-2">الگوی تمرین</div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => reset("all", level)} className={`px-3 py-2 rounded-xl text-xs font-black ${type === "all" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-indigo-50"}`}>همه ({faNum(TRANSFORM_ITEMS.length)})</button>
            {TRANSFORM_TYPES.map((t) => (
              <button key={t.id} type="button" onClick={() => reset(t.id, level)} className={`px-3 py-2 rounded-xl text-xs font-black ${type === t.id ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-indigo-50"}`}>
                {t.icon} {t.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="text-xs font-black text-slate-500 mb-2">سطح</div>
          <div className="flex flex-wrap gap-2">
            {["all", "A2", "B1", "B2", "C1", "C2"].map((l) => (
              <button key={l} type="button" onClick={() => reset(type, l)} className={`px-3 py-2 rounded-xl text-xs font-black ${level === l ? "bg-violet-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-violet-50"}`}>
                {l === "all" ? "همه سطوح" : l}
              </button>
            ))}
          </div>
        </div>
      </div>

      {q && (
        <div className="mt-6 bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-sm">
          <div className="flex items-center justify-between flex-wrap gap-2 text-xs font-black">
            <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700">{TRANSFORM_TYPES.find((t) => t.id === q.type)?.icon} {TRANSFORM_TYPES.find((t) => t.id === q.type)?.label} • {q.level}</span>
            <span className="text-slate-400">تمرین {faNum(i + 1)} از {faNum(list.length)} {done.has(q.id) && "• ✓ تکمیل‌شده"}</span>
          </div>

          <div className="mt-4 rounded-2xl bg-slate-50 border border-slate-100 p-4">
            <div className="text-xs font-black text-indigo-600">{q.promptFa}</div>
            <div className="mt-2 text-lg sm:text-xl font-black text-slate-900 font-en" dir="ltr" style={{ textAlign: "left" }}>{q.sourceEn}</div>
            <div className="mt-2"><SpeakButtons text={q.sourceEn} variant="plain" /></div>
          </div>

          <div className="mt-4">
            <label className="text-xs font-black text-slate-500 block mb-1.5">جملهٔ تبدیل‌شده را بنویس:</label>
            <input
              value={typed}
              onChange={(e) => { setTyped(e.target.value); setChecked(false); setRevealed(false); }}
              onKeyDown={(e) => { if (e.key === "Enter" && !checked) check(); }}
              disabled={checked}
              dir="ltr"
              placeholder="Write the transformed sentence..."
              className="w-full px-4 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-en text-[15px]"
              style={{ textAlign: "left" }}
            />
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={check} disabled={checked || !typed.trim()} className={`px-5 py-2.5 rounded-xl text-xs font-black ${checked || !typed.trim() ? "bg-slate-100 text-slate-400" : "btn-magic text-white"}`}>بررسی کن ✓</button>
            <button type="button" onClick={() => setHint(true)} className="px-4 py-2.5 rounded-xl bg-amber-50 text-amber-800 text-xs font-black">💡 سرنخ</button>
            <button type="button" onClick={() => { setChecked(true); setRevealed(true); }} className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-600 text-xs font-black">👁️ پاسخ را ببین</button>
            {checked && <button type="button" onClick={next} className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-black">{i + 1 >= list.length ? "شروع دورهٔ بعدی ↻" : "بعدی ←"}</button>}
          </div>

          {hint && !checked && (
            <div className="mt-3 rounded-2xl bg-amber-50 border border-amber-200 p-3 text-[13px] text-amber-900 leading-6">💡 {q.hintFa}</div>
          )}

          {checked && (
            <div className={`mt-4 rounded-2xl border p-4 ${!revealed && ok ? "bg-emerald-50 border-emerald-200" : "bg-rose-50 border-rose-200"}`}>
              <div className="font-black text-sm">{revealed ? "👁️ پاسخ نمونه — نوشته‌ات را با آن مقایسه کن:" : ok ? "🎉 دقیقاً درست است!" : "✏️ نزدیک بود؛ تفاوت‌ها را ببین:"}</div>
              {(!ok || revealed) && diff && <div className="mt-3"><DiffTokens tokens={diff.tokens} /></div>}
              <div className="mt-3 text-xs font-black text-slate-500">پاسخِ نمونه:</div>
              <div className="mt-1 font-en text-[15px] font-black text-emerald-800" dir="ltr" style={{ textAlign: "left" }}>{q.answerEn}</div>
              {(q.alternatives?.length ?? 0) > 0 && (
                <div className="mt-1 text-xs text-slate-600" dir="ltr" style={{ textAlign: "left" }}>
                  ALSO OK: {q.alternatives!.join(" | ")}
                </div>
              )}
              <div className="mt-2 text-[12.5px] leading-6 text-slate-700">📘 {q.explainFa}</div>
              <div className="mt-2"><SpeakButtons text={q.answerEn} variant="plain" /></div>
            </div>
          )}
        </div>
      )}

      <div className="mt-6 rounded-3xl bg-indigo-50 border border-indigo-100 p-5 text-[13px] leading-7">
        <div className="font-black mb-1">🧠 چرا تبدیل جمله تمرین خوبی است؟</div>
        <p>وقتی یک معنا را در دو ساختارِ متفاوت می‌نویسی، دیگر فقط قاعده را حفظ نکرده‌ای؛ می‌فهمی هر ساختار چه بارِ معنایی و لحنی دارد. پیش از آزمون، ۵ تمرین مجهول و ۵ تمرین شرطی بزن تا آماده شوی.</p>
      </div>

      <div className="mt-6 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/grammar" className="px-6 py-3 rounded-2xl bg-white border font-black">🧠 مرجع گرامر ({faNum(STATS.grammarCards)} برگه)</Link>
        <Link href="/writing-check" className="px-6 py-3 rounded-2xl bg-white border font-black">🪄 تصحیح‌گر نوشته</Link>
        <Link href="/mock-exam" className="px-6 py-3 rounded-2xl bg-white border font-black">📋 آزمون آزمایشی</Link>
      </div>
    </main>
  );
}
