"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { READING_LEVELS, READING_PASSAGES, readingByLevel, type ReadingPassage, type ReadingLevel } from "@/lib/reading-passages";
import { faNum } from "@/lib/stats";

import { SpeakButtons } from "@/components/speak";
export default function ReadingPage() {
  const [level, setLevel] = useState<string>("همه");
  const [sel, setSel] = useState<ReadingPassage>(READING_PASSAGES[0]);
  const [showFa, setShowFa] = useState(false);
  const [showGloss, setShowGloss] = useState(true);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);

  const list = useMemo(() => readingByLevel(level as ReadingLevel | "همه"), [level]);
  const score = sel.questions.filter((q, i) => answers[i] === q.answer).length;

  const choose = (p: ReadingPassage) => {
    setSel(p); setAnswers({}); setChecked(false); setShowFa(false);
  };

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-l from-teal-600 via-emerald-600 to-green-600 text-white rounded-3xl p-5 shadow-lg">
        <div className="text-xs font-black opacity-80">ورودی واقعی، از A1 تا C2</div>
        <h1 className="text-2xl font-black mt-1">📖 خواندن درجه‌بندی‌شده با درک مطلب</h1>
        <p className="text-sm opacity-90 mt-1 leading-6">
          {faNum(READING_PASSAGES.length)} متن کوتاه و اصیل در ۶ سطح CEFR (A1 تا C2)، با ترجمهٔ فارسی، واژه‌های کلیدی و {faNum(READING_PASSAGES.reduce((n, p) => n + p.questions.length, 0))} پرسش درک مطلب.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link href="/tutor" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">🦉 آزمون درک مطلب بگیر</Link>
          <Link href="/writing-templates" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">✉️ الگوهای نوشتاری</Link>
          <Link href="/stories" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">📚 داستان‌ها</Link>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-3 border flex flex-wrap gap-1.5">
        {["همه", ...READING_LEVELS].map((l) => (
          <button key={l} onClick={() => setLevel(l)}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-black ${level === l ? "bg-teal-600 text-white" : "bg-slate-100 text-slate-600"}`}>
            {l}
          </button>
        ))}
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {list.map((p) => (
          <button key={p.id} onClick={() => choose(p)}
            className={`shrink-0 px-3 py-2 rounded-2xl border text-right transition ${sel.id === p.id ? "bg-teal-600 text-white border-teal-600 shadow-sm" : "bg-white border-slate-200 text-slate-700 hover:border-teal-300"}`}>
            <div className="text-[12px] font-black">{p.titleFa}</div>
            <div className={`text-[10px] font-bold mt-0.5 ${sel.id === p.id ? "text-white/85" : "text-slate-400"}`}>{p.level} • {p.topic}</div>
          </button>
        ))}
      </div>

      <div className="bg-white rounded-3xl p-5 border shadow-sm space-y-4">
        <div className="flex items-start gap-3">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] font-black px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200">{sel.level}</span>
              <span className="text-[11px] font-black bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{sel.topic}</span>
            </div>
            <h2 className="text-xl font-black mt-1">{sel.titleFa}</h2>
            <div className="font-en text-[13px] text-slate-400 font-bold" dir="ltr" style={{ textAlign: "left" }}>{sel.title}</div>
          </div>
          <SpeakButtons text={sel.text} className="mr-auto" usLabel="🇺🇸 پخش متن" gbLabel="🇬🇧 پخش متن" />
        </div>

        <div className="bg-slate-50 rounded-2xl p-4">
          <p className="font-en text-[15px] leading-8 text-slate-800 whitespace-pre-line" dir="ltr" style={{ textAlign: "left" }}>
            {sel.text}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button onClick={() => setShowFa(!showFa)} className="px-3 py-1.5 rounded-xl text-xs font-black bg-slate-100 text-slate-700">
            {showFa ? "🙈 پنهان کردن ترجمه" : "🇮🇷 نشان دادن ترجمه"}
          </button>
          <button onClick={() => setShowGloss(!showGloss)} className="px-3 py-1.5 rounded-xl text-xs font-black bg-slate-100 text-slate-700">
            {showGloss ? "📕 پنهان واژه‌ها" : "📗 نشان واژه‌های کلیدی"}
          </button>
        </div>

        {showFa && <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 text-[13px] leading-7 text-slate-700 whitespace-pre-line">{sel.textFa}</div>}

        {showGloss && (
          <div className="grid gap-1.5 sm:grid-cols-2">
            {sel.gloss.map((g) => (
              <div key={g.en} className="flex items-center gap-2 bg-white border rounded-xl px-3 py-1.5">
                <div className="flex items-center gap-1">
                                  <span className="font-en font-black text-[12px] text-teal-700" dir="ltr">{g.en}</span>
                                  <SpeakButtons text={g.en} variant="plain" />
                                </div>
                <span className="text-[11px] text-slate-500">= {g.fa}</span>
              </div>
            ))}
          </div>
        )}

        <div className="border-t border-slate-100 pt-4 space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="text-sm font-black">🎯 درک مطلب ({faNum(sel.questions.length)} سؤال)</div>
            {checked && <div className="text-xs font-black text-teal-700">نمره: {faNum(score)} از {faNum(sel.questions.length)}</div>}
          </div>
          {sel.questions.map((q, i) => (
            <div key={i} className="bg-slate-50 rounded-2xl p-3 border">
              <div className="font-black text-[13px]">{faNum(i + 1)}. {q.qFa}</div>
              <div className="font-en text-[11px] text-slate-400 mt-0.5" dir="ltr" style={{ textAlign: "left" }}>{q.qEn}</div>
              <div className="grid gap-1.5 sm:grid-cols-2 mt-2">
                {q.options.map((o, j) => {
                  const picked = answers[i] === j;
                  const isRight = checked && j === q.answer;
                  const isWrong = checked && picked && j !== q.answer;
                  return (
                    <button key={j} onClick={() => !checked && setAnswers((a) => ({ ...a, [i]: j }))}
                      className={`px-3 py-2 rounded-xl border text-right font-en text-[12px] font-bold transition ${isRight ? "bg-emerald-100 border-emerald-400 text-emerald-900" : isWrong ? "bg-rose-100 border-rose-400 text-rose-900" : picked ? "bg-teal-600 border-teal-600 text-white" : "bg-white border-slate-200 text-slate-700 hover:border-teal-300"}`}
                      dir="ltr" style={{ textAlign: "left" }}>
                      {j + 1}. {o}
                    </button>
                  );
                })}
              </div>
              {checked && <div className="mt-2 text-[11px] bg-amber-50 border border-amber-200 rounded-xl p-2 leading-5">💡 {q.explainFa}</div>}
            </div>
          ))}
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setChecked(true)} disabled={checked || Object.keys(answers).length < sel.questions.length}
              className="px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-black disabled:opacity-40">
              ✅ تصحیح کن
            </button>
            <button onClick={() => { setAnswers({}); setChecked(false); }}
              className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-black">
              🔁 دوباره امتحان کن
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
