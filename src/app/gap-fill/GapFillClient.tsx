"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { buildGapQuestions, GAP_LEVEL_LABEL, GAP_SOURCE_LABEL, type GapLevel, type GapQ, type GapSource } from "@/lib/gap-fill";
import type { PracticeSentence } from "@/lib/practice-utils";
import { faNum, STATS } from "@/lib/stats";
import { addXP } from "@/lib/client";
import { useStoredValue, writeStored } from "@/lib/browser";
import { SpeakButtons } from "@/components/speak";

const BEST_KEY = "lf_gapfill_best";
const FA_DIGITS = ["۱", "۲", "۳", "۴"];

function readBest(raw: string | null): number {
  try {
    const n = Number(raw);
    return Number.isFinite(n) ? n : 0;
  } catch {
    return 0;
  }
}

const faDigits = (s: string) => s.replace(/[0-9]/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);

export default function GapFillClient({ practice, translate }: { practice: PracticeSentence[]; translate: PracticeSentence[] }) {
  const [source, setSource] = useState<GapSource>("all");
  const [band, setBand] = useState<GapLevel>("all");
  const [offset, setOffset] = useState(0);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [hint, setHint] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const bestRaw = useStoredValue(BEST_KEY);
  const best = readBest(bestRaw);

  const list: GapQ[] = useMemo(() => buildGapQuestions(source, band, 10, offset, { practice, translate }), [source, band, offset, practice, translate]);
  const q = list[i];

  const restart = (nextSource: GapSource = source, nextBand: GapLevel = band, nextOffset = offset) => {
    setSource(nextSource);
    setBand(nextBand);
    setOffset(nextOffset);
    setI(0);
    setPicked(null);
    setHint(false);
    setScore(0);
    setFinished(false);
  };

  const choose = (idx: number) => {
    if (picked !== null || !q) return;
    setPicked(idx);
    if (q.options[idx] === q.answer) {
      setScore((s) => s + 1);
      addXP(3, "gapfill");
    }
  };

  const next = () => {
    if (i + 1 >= list.length) {
      setFinished(true);
      if (score > best) writeStored(BEST_KEY, String(score));
      return;
    }
    setI((n) => n + 1);
    setPicked(null);
    setHint(false);
  };

  const pct = list.length ? Math.round((score / list.length) * 100) : 0;

  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      <div className="rounded-3xl bg-gradient-to-l from-teal-600 via-cyan-600 to-sky-500 text-white p-6 sm:p-8 shadow-xl">
        <div className="text-xs font-black opacity-80 mb-2">تمرین واژه در متن • بدون حفظِ جداگانه</div>
        <h1 className="text-2xl sm:text-3xl font-black">🕳️ تمرین جای خالی (Cloze)</h1>
        <p className="mt-2 text-sm sm:text-base opacity-95 leading-relaxed">
          یک کلمه از جمله پنهان شده است؛ با کمک معنای فارسی و گزینه‌ها، جای درست را پیدا کن. جمله‌ها از {faNum(STATS.practiceSentences)} جملهٔ تمرینی و {faNum(STATS.readingPassages)} متن خواندنی همین اپ ساخته می‌شوند.
        </p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs font-black">
          <span className="px-3 py-1.5 rounded-xl bg-white/20">بهترین نمره: {faNum(best)} / ۱۰</span>
          <span className="px-3 py-1.5 rounded-xl bg-white/20">هر پاسخ درست: +۳ XP</span>
        </div>
      </div>

      <div className="mt-6 bg-white border border-slate-200 rounded-2xl p-4 space-y-3">
        <div>
          <div className="text-xs font-black text-slate-500 mb-2">منبع جمله</div>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(GAP_SOURCE_LABEL) as GapSource[]).map((s) => (
              <button key={s} type="button" onClick={() => restart(s, band, 0)}
                className={`px-3 py-2 rounded-xl text-xs font-black ${source === s ? "bg-teal-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-teal-50"}`}>
                {GAP_SOURCE_LABEL[s]}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="text-xs font-black text-slate-500 mb-2">سطح</div>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(GAP_LEVEL_LABEL) as GapLevel[]).map((b) => (
              <button key={b} type="button" onClick={() => restart(source, b, 0)}
                className={`px-3 py-2 rounded-xl text-xs font-black ${band === b ? "bg-cyan-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-cyan-50"}`}>
                {GAP_LEVEL_LABEL[b]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {finished ? (
        <div className="mt-6 rounded-3xl bg-white border-2 border-teal-200 p-8 text-center shadow">
          <div className="text-6xl">{score >= 8 ? "🏆" : score >= 5 ? "💪" : "📚"}</div>
          <h2 className="text-2xl font-black mt-3">نمرهٔ تو: {faNum(score)} از {faNum(list.length)} ({faNum(pct)}٪)</h2>
          <p className="text-sm text-slate-600 mt-2">
            {score >= 8 ? "عالی! کلمه‌ها را در متن به خوبی تشخیص می‌دهی." : score >= 5 ? "خوب پیش می‌روی؛ یک دورهٔ تازه بگیر تا محکم‌تر شود." : "طبیعی است؛ واژه‌های تازه را اول در صفحهٔ واژه‌های طلایی مرور کن."}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <button type="button" onClick={() => restart(source, band, offset + 10)} className="px-6 py-3 rounded-2xl btn-magic text-white font-black">۱۰ سؤال تازه ⟳</button>
            <Link href="/core-words" className="px-6 py-3 rounded-2xl bg-violet-100 text-violet-800 font-black">💎 واژه‌های طلایی</Link>
            <Link href="/dictation" className="px-6 py-3 rounded-2xl bg-sky-100 text-sky-800 font-black">🎧 دیکته</Link>
          </div>
        </div>
      ) : q ? (
        <div className="mt-6 rounded-3xl bg-white border-2 border-cyan-200 p-5 sm:p-7 shadow">
          <div className="flex items-center justify-between text-xs font-black text-slate-500">
            <span>سؤال {faNum(i + 1)} از {faNum(list.length)} • {q.level} • {faDigits(q.source)}</span>
            <span className="text-teal-700">⭐ {faNum(score)} درست</span>
          </div>
          <div className="mt-2 h-2 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-l from-teal-400 to-cyan-500 transition-all" style={{ width: `${((i + 1) / list.length) * 100}%` }} />
          </div>

          <div className="mt-5 rounded-2xl bg-slate-50 border border-slate-100 p-4 sm:p-5">
            <div className="font-en text-lg sm:text-xl font-extrabold leading-9 text-slate-800" dir="ltr" style={{ textAlign: "left" }}>
              {q.before}<span className={`inline-block min-w-[5rem] mx-1 px-2 rounded-lg border-b-4 text-center ${picked === null ? "border-cyan-500 bg-cyan-50 text-cyan-700" : picked !== null && q.options[picked] === q.answer ? "border-emerald-500 bg-emerald-50 text-emerald-700" : "border-rose-500 bg-rose-50 text-rose-700"}`}>
                {picked === null ? "_____" : q.options[picked]}
              </span>{q.after}
            </div>
            <div className="mt-3 text-xs text-slate-600 leading-6 border-t border-slate-200 pt-2">{q.fa}</div>
          </div>

          <div className="mt-4 grid sm:grid-cols-2 gap-2">
            {q.options.map((op, idx) => {
              const done = picked !== null;
              const isAns = done && op === q.answer;
              const isWrong = done && picked === idx && op !== q.answer;
              return (
                <button key={op} type="button" onClick={() => choose(idx)} disabled={done}
                  className={`text-left px-4 py-3 rounded-xl border-2 font-en font-black text-sm transition ${isAns ? "border-emerald-400 bg-emerald-50 text-emerald-800" : isWrong ? "border-rose-400 bg-rose-50 text-rose-800" : "border-slate-200 bg-white hover:border-cyan-400 hover:bg-cyan-50"}`}>
                  <span className="font-sans text-[11px] text-slate-400 ml-2">{FA_DIGITS[idx]}.</span> {op}
                </button>
              );
            })}
          </div>

          {picked === null && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button type="button" onClick={() => setHint(true)} className="px-4 py-2 rounded-xl bg-amber-100 text-amber-800 text-xs font-black">💡 سرنخ</button>
              {hint && <span className="text-xs font-black text-amber-700">شروع کلمه: {q.hint}</span>}
            </div>
          )}

          {picked !== null && (
            <div className="mt-4 rounded-2xl bg-emerald-50 border border-emerald-200 p-4">
              <div className="text-sm font-black text-emerald-800">
                {q.options[picked] === q.answer ? "✅ آفرین، درست است! +۳ XP" : `❌ پاسخ درست «${q.answer}» بود`}
              </div>
              <div className="mt-2 font-en text-sm text-slate-700" dir="ltr" style={{ textAlign: "left" }}>{q.before}{q.answer}{q.after}</div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <SpeakButtons text={`${q.before}${q.answer}${q.after}`} variant="plain" />
                <button type="button" onClick={next} className="px-6 py-2.5 rounded-2xl btn-magic text-white text-sm font-black">بعدی ←</button>
              </div>
            </div>
          )}
        </div>
      ) : null}

      <div className="mt-8 grid sm:grid-cols-3 gap-3">
        <Link href="/translate" className="rounded-2xl border border-teal-200 bg-teal-50 p-4 text-sm font-black text-teal-800 hover:bg-teal-100">🔁 تمرین ترجمه ←</Link>
        <Link href="/dictation" className="rounded-2xl border border-sky-200 bg-sky-50 p-4 text-sm font-black text-sky-800 hover:bg-sky-100">🎧 تمرین دیکته ←</Link>
        <Link href="/study-planner" className="rounded-2xl border border-indigo-200 bg-indigo-50 p-4 text-sm font-black text-indigo-800 hover:bg-indigo-100">🧭 برنامه‌ساز شخصی ←</Link>
      </div>
    </main>
  );
}
