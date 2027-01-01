"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { WRITING_PROMPTS, WRITING_LEVELS, promptOfDay, checkWriting, type WritingPrompt, type WritingCheck } from "@/lib/writing";
import { LINT_RULES } from "@/lib/writing-lint";
import { useStoredValue, writeStored } from "@/lib/browser";
import { SpeakButtons } from "@/components/speak";
import { addXP } from "@/lib/client";
import { faNum } from "@/lib/stats";
export default function WritingPage() {
  const [level, setLevel] = useState<string>("همه");
  const [prompt, setPrompt] = useState<WritingPrompt>(WRITING_PROMPTS[0]);
  // موضوع روز به تاریخ دستگاه وابسته است؛ بعد از mount انتخاب می‌شود تا hydration خطا ندهد.
  useEffect(() => { setPrompt(promptOfDay()); }, []);
  const [text, setText] = useState("");
  const [result, setResult] = useState<WritingCheck | null>(null);
  const bestRaw = useStoredValue("lf_writing_best");
  const best = Number(bestRaw || 0);

  const options = useMemo(
    () => WRITING_PROMPTS.filter((p) => level === "همه" || p.level === level),
    [level],
  );

  const pick = () => {
    const list = options.length ? options : WRITING_PROMPTS;
    const next = list[Math.floor(Math.random() * list.length)];
    setPrompt(next);
    setResult(null);
  };

  const check = () => {
    const r = checkWriting(text, prompt.words);
    setResult(r);
    if (r.score > 0) {
      addXP(3, "writing");
      if (r.score > best) writeStored("lf_writing_best", String(r.score));
    }
  };

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">✍️ تمرین نوشتن با تصحیح فوری</h1>
      <p className="text-center text-slate-500 text-sm mt-1">
        {WRITING_PROMPTS.length} موضوع از سطح پایه تا پیشرفته — بنویس، همان لحظه بازخورد بگیر
        {best > 0 && <span className="font-black text-indigo-600"> • رکورد تو: {best} از ۱۰۰</span>}
      </p>

      <div className="mt-4 flex items-center justify-between gap-3 flex-wrap bg-gradient-to-l from-violet-50 to-fuchsia-50 border border-violet-100 rounded-2xl px-4 py-3">
        <div className="text-[13px] text-slate-600">
          <b className="text-violet-700">متن آزاد داری؟</b> جمله‌های خودت را در <b>تصحیح‌گر هوشمند</b> بگذار؛ {faNum(LINT_RULES)} قاعدهٔ گرامر، حرف اضافه، املا و نقطه‌گذاری را بررسی می‌کند.
        </div>
        <Link href="/writing-check" className="px-4 py-2 rounded-xl bg-violet-600 text-white text-xs font-black whitespace-nowrap">🪄 امتحان کن</Link>
      </div>

      <div className="mt-4 flex gap-2 justify-center flex-wrap text-sm font-black">
        {WRITING_LEVELS.map((l) => (
          <button key={l} onClick={() => setLevel(l)} className={`px-4 py-2 rounded-full border ${level === l ? "bg-indigo-600 text-white" : "bg-white"}`}>{l}</button>
        ))}
      </div>

      <div className="mt-5 bg-white rounded-3xl border shadow p-5">
        <div className="flex items-start gap-3">
          <span className="text-4xl">📝</span>
          <div className="flex-1">
            <div className="text-[10px] font-black text-indigo-600 bg-indigo-50 inline-block px-2 py-0.5 rounded-full">{prompt.level}</div>
            <h2 className="font-black text-lg mt-1">{prompt.titleFa}</h2>
            <div className="font-en text-slate-700 text-[13px] mt-1" dir="ltr" style={{ textAlign: "left" }}>{prompt.promptEn}</div>
            <ul className="mt-2 space-y-1">
              {prompt.tips.map((t) => <li key={t} className="text-[12px] text-slate-500">💡 {t}</li>)}
            </ul>
            <div className="mt-2 flex gap-1.5 flex-wrap">
              {prompt.words.map((w) => (
                <span key={w} className="text-[10px] font-black bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-en" dir="ltr">{w}</span>
              ))}
            </div>
          </div>
          <button onClick={pick} className="shrink-0 px-3 py-2 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-black">موضوع دیگر 🎲</button>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-3xl border shadow p-4">
        <textarea
          value={text}
          onChange={(e) => { setText(e.target.value); setResult(null); }}
          rows={7}
          dir="ltr"
          placeholder="Start writing here..."
          className="w-full px-4 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-en text-[15px] leading-7"
          style={{ textAlign: "left" }}
        />
        <div className="mt-2 flex items-center justify-between text-xs font-black text-slate-400">
          <span>{wordCount} واژه • {text.split(/[.!?]+/).filter((s) => s.trim()).length} جمله</span>
          <SpeakButtons text={text} disabled={!text.trim()} usLabel="🇺🇸 بخوانش" gbLabel="🇬🇧 بخوانش" />
        </div>
        <button
          onClick={check}
          disabled={wordCount < 3}
          className={`mt-3 w-full py-3 rounded-2xl font-black ${wordCount < 3 ? "bg-slate-100 text-slate-400" : "btn-magic text-white"}`}
        >
          {wordCount < 3 ? "حداقل ۳ واژه بنویس" : "تصحیح کن و امتیاز بگیر ✅"}
        </button>
      </div>

      {result && (
        <div className="mt-4 bg-white rounded-3xl border shadow p-5">
          <div className="flex items-center gap-4">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center text-2xl font-black text-white ${result.score >= 80 ? "bg-emerald-500" : result.score >= 50 ? "bg-amber-500" : "bg-rose-500"}`}>
              {result.score}
            </div>
            <div className="flex-1">
              <div className="font-black">
                {result.score >= 80 ? "🏆 عالی نوشتی!" : result.score >= 50 ? "🌟 خوب بود، چند اصلاح دارد" : "💪 شروع خوبی است، با اصلاح‌ها بهتر می‌شود"}
              </div>
              <div className="text-[12px] text-slate-500 mt-1">{result.words} واژه • {result.sentences} جمله • {result.usedWords.length} واژهٔ هدف استفاده شد</div>
            </div>
          </div>

          <div className="mt-4">
            <div className="text-xs font-black text-slate-500 mb-1">✅ نسخهٔ اصلاح‌شده:</div>
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3 font-en text-[14px] leading-7" dir="ltr" style={{ textAlign: "left" }}>{result.text}</div>
            <SpeakButtons text={result.text} className="mt-2" usLabel="🇺🇸 شنیدن نسخهٔ درست" gbLabel="🇬🇧 شنیدن نسخهٔ درست" />
          </div>

          <div className="mt-4">
            <div className="text-xs font-black text-slate-500 mb-1">📋 بازخورد:</div>
            <ul className="space-y-1">
              {result.notes.map((n) => <li key={n} className="text-[12px] text-slate-600">• {n}</li>)}
            </ul>
          </div>

          <div className="mt-4 flex gap-2 flex-wrap">
            <button onClick={check} className="px-5 py-2.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-black">دوباره تصحیح کن ↻</button>
            <button onClick={() => { setText(""); setResult(null); }} className="px-5 py-2.5 rounded-xl bg-white border text-xs font-black">متن جدید ✍️</button>
            <button onClick={pick} className="px-5 py-2.5 rounded-xl btn-magic text-white text-xs font-black">موضوع بعدی ➡️</button>
          </div>
        </div>
      )}

      <div className="mt-8 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/situations" className="px-6 py-3 rounded-2xl bg-white border font-black">🗣️ جمله‌های موقعیتی</Link>
        <Link href="/vocabulary" className="px-6 py-3 rounded-2xl bg-white border font-black">🗂️ واژه‌نامهٔ موضوعی</Link>
        <Link href="/mistakes" className="px-6 py-3 rounded-2xl bg-white border font-black">🚫 اشتباه‌های رایج</Link>
        <Link href="/tutor" className="px-6 py-3 rounded-2xl bg-white border font-black">از معلم بپرس 🦉</Link>
      </div>
    </div>
  );
}
