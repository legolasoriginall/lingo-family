"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { READING_LEVELS, READING_PASSAGES, readingByLevel, type ReadingPassage, type ReadingLevel } from "@/lib/reading-passages";
import { SpeakButtons } from "@/components/speak";
import { addXP, speak } from "@/lib/client";
import { faNum } from "@/lib/stats";

type Stage = "listen" | "quiz" | "done";

export default function ListeningComprehensionPage() {
  const [level, setLevel] = useState<string>("A1");
  const list = useMemo(() => readingByLevel(level as ReadingLevel | "همه"), [level]);
  const [sel, setSel] = useState<ReadingPassage>(() => readingByLevel("A1")[0]);
  const [stage, setStage] = useState<Stage>("listen");
  const [showText, setShowText] = useState(false);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [plays, setPlays] = useState(0);

  const choose = (p: ReadingPassage) => {
    setSel(p);
    setStage("listen");
    setShowText(false);
    setAnswers({});
    setPlays(0);
  };

  const changeLevel = (l: string) => {
    setLevel(l);
    const next = readingByLevel(l as ReadingLevel | "همه")[0];
    if (next) choose(next);
  };

  const score = sel.questions.filter((q, i) => answers[i] === q.answer).length;
  const allAnswered = Object.keys(answers).length === sel.questions.length;

  const slow = () => {
    speak(sel.text, undefined, { rate: 0.62 });
    setPlays((n) => n + 1);
  };

  const finish = () => {
    setStage("done");
    addXP(score >= sel.questions.length ? 5 : 3, "listening-comprehension");
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🎧 شنیدن و درک مطلب</h1>
      <p className="text-center text-slate-500 text-sm mt-1">
        اول فقط گوش بده، بعد به سؤال‌ها جواب بده — متن را تا آخرین لحظه نمی‌بینی. {faNum(READING_PASSAGES.length)} متن از A1 تا C2 با {faNum(READING_PASSAGES.reduce((n, p) => n + p.questions.length, 0))} سؤال
      </p>

      <div className="mt-4 bg-white rounded-2xl p-3 border flex flex-wrap gap-1.5 justify-center">
        {READING_LEVELS.map((l) => (
          <button
            key={l}
            onClick={() => changeLevel(l)}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-black ${level === l ? "bg-sky-600 text-white" : "bg-slate-100 text-slate-600"}`}
          >
            {l}
          </button>
        ))}
      </div>

      <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
        {list.map((p) => (
          <button
            key={p.id}
            onClick={() => choose(p)}
            className={`shrink-0 px-3 py-2 rounded-2xl border text-right transition ${
              sel.id === p.id ? "bg-sky-600 text-white border-sky-600 shadow-sm" : "bg-white border-slate-200 text-slate-700 hover:border-sky-300"
            }`}
          >
            <div className="text-[12px] font-black">{p.titleFa}</div>
            <div className={`text-[10px] font-bold mt-0.5 ${sel.id === p.id ? "text-white/85" : "text-slate-400"}`}>{p.level} • {p.topic}</div>
          </button>
        ))}
      </div>

      <div className="mt-4 bg-white rounded-3xl border shadow p-5">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div>
            <div className="text-[10px] font-black text-sky-600 bg-sky-50 inline-block px-2 py-0.5 rounded-full">{sel.level} • {sel.topic}</div>
            <h2 className="font-black text-xl mt-1">{sel.titleFa}</h2>
            <div className="font-en text-slate-500 text-[13px]" dir="ltr" style={{ textAlign: "left" }}>{sel.title}</div>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <SpeakButtons text={sel.text} usLabel="🇺🇸 پخش" gbLabel="🇬🇧 پخش" onPlay={() => setPlays((n) => n + 1)} />
            <button onClick={slow} className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-600 text-xs font-black">🐢 آهسته</button>
          </div>
        </div>

        <div className="mt-3 flex gap-2 flex-wrap text-[11px] font-black">
          <span className={`px-3 py-1 rounded-full ${stage === "listen" ? "bg-sky-600 text-white" : "bg-slate-100 text-slate-500"}`}>۱) گوش کن</span>
          <span className={`px-3 py-1 rounded-full ${stage === "quiz" ? "bg-sky-600 text-white" : "bg-slate-100 text-slate-500"}`}>۲) جواب بده</span>
          <span className={`px-3 py-1 rounded-full ${stage === "done" ? "bg-sky-600 text-white" : "bg-slate-100 text-slate-500"}`}>۳) نتیجه</span>
          {plays > 0 && <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700">{faNum(plays)} بار پخش شد</span>}
        </div>

        {stage === "listen" && (
          <div className="mt-5 rounded-2xl bg-sky-50 border border-sky-100 p-5 text-center">
            <div className="text-4xl">🎧</div>
            <div className="font-black mt-2">متن را پخش کن و با دقت گوش بده</div>
            <div className="text-[12px] text-slate-500 mt-1 leading-6">
              بار اول فقط گوش بده و سعی کن موضوع کلی را بفهمی. اگر لازم شد، بار دوم آهسته‌تر گوش بده.
              <br />
              سؤال‌ها بعد از گوش دادن باز می‌شوند تا مجبور باشی واقعاً بشنوی.
            </div>
            <div className="mt-4 flex gap-2 justify-center flex-wrap">
              <button onClick={() => setStage("quiz")} className="px-6 py-3 rounded-2xl btn-magic text-white font-black">✅ به سؤال‌ها جواب می‌دهم</button>
              <button onClick={() => setShowText((v) => !v)} className="px-6 py-3 rounded-2xl bg-white border font-black">
                {showText ? "متن را پنهان کن" : "متن را ببینم (کمک)"}
              </button>
            </div>
            {showText && (
              <div className="mt-4 text-right rounded-2xl bg-white border p-4 font-en text-[14px] leading-7" dir="ltr" style={{ textAlign: "left" }}>
                {sel.text}
              </div>
            )}
          </div>
        )}

        {(stage === "quiz" || stage === "done") && (
          <>
            <div className="mt-4 rounded-2xl bg-slate-50 border p-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="text-[12px] font-black text-slate-600">🎯 سؤال‌های درک مطلب ({faNum(sel.questions.length)} سؤال)</div>
                <button onClick={() => setShowText((v) => !v)} className="text-[11px] font-black text-sky-700 bg-white border px-2 py-1 rounded-lg">
                  {showText ? "پنهان کردن متن" : "نمایش متن"}
                </button>
              </div>
              {showText && (
                <div className="mt-2 rounded-xl bg-white border p-3 font-en text-[13px] leading-7" dir="ltr" style={{ textAlign: "left" }}>
                  {sel.text}
                </div>
              )}
            </div>

            <div className="mt-3 space-y-3">
              {sel.questions.map((q, i) => (
                <div key={i} className="rounded-2xl border p-4">
                  <div className="font-black text-[14px]">{faNum(i + 1)}. {q.qFa}</div>
                  <div className="font-en text-[12px] text-slate-500" dir="ltr" style={{ textAlign: "left" }}>{q.qEn}</div>
                  <div className="mt-2 grid sm:grid-cols-2 gap-1.5">
                    {q.options.map((opt, j) => {
                      const picked = answers[i] === j;
                      const isRight = stage === "done" && j === q.answer;
                      const isWrong = stage === "done" && picked && j !== q.answer;
                      return (
                        <button
                          key={j}
                          onClick={() => stage === "quiz" && setAnswers((a) => ({ ...a, [i]: j }))}
                          className={`text-right px-3 py-2 rounded-xl border text-[12px] font-black transition ${
                            isRight ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                              : isWrong ? "bg-rose-50 border-rose-300 text-rose-700"
                                : picked ? "bg-sky-50 border-sky-400 text-sky-800"
                                  : "bg-white border-slate-200 hover:border-sky-300"
                          }`}
                        >
                          <span className="font-en" dir="ltr">{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                  {stage === "done" && (
                    <div className="mt-2 text-[11px] bg-amber-50 border border-amber-200 rounded-xl p-2 leading-5">💡 {q.explainFa}</div>
                  )}
                </div>
              ))}
            </div>

            {stage === "quiz" ? (
              <button
                onClick={finish}
                disabled={!allAnswered}
                className={`mt-4 w-full py-3 rounded-2xl font-black ${allAnswered ? "btn-magic text-white" : "bg-slate-100 text-slate-400"}`}
              >
                {allAnswered ? "تصحیح کن و نتیجه را ببین ✅" : `${faNum(sel.questions.length - Object.keys(answers).length)} سؤال باقی مانده`}
              </button>
            ) : (
              <div className="mt-4 rounded-2xl bg-emerald-50 border border-emerald-200 p-4">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div className="font-black text-lg">🏁 نمرهٔ تو: {faNum(score)} از {faNum(sel.questions.length)}</div>
                  <div className="text-[12px] text-slate-600">
                    {score === sel.questions.length ? "عالی! همه را درست فهمیدی 🌟" : score >= sel.questions.length / 2 ? "خوب بود؛ جاهای اشتباه را با متن دوباره گوش بده 💪" : "سخت بود؟ آهسته‌تر گوش بده و متن را یک بار بخوان، بعد دوباره امتحان کن 📚"}
                  </div>
                </div>
                <div className="mt-3 flex gap-2 flex-wrap">
                  <button onClick={() => { setStage("quiz"); setAnswers({}); }} className="px-5 py-2.5 rounded-xl bg-white border text-xs font-black">دوباره جواب بده ↻</button>
                  <button onClick={() => setShowText(true)} className="px-5 py-2.5 rounded-xl bg-white border text-xs font-black">متن و ترجمه را ببین 📖</button>
                  <Link href="/reading" className="px-5 py-2.5 rounded-xl bg-white border text-xs font-black">خواندن همین متن 📖</Link>
                </div>
                {showText && (
                  <div className="mt-3 rounded-2xl bg-white border p-4 space-y-3">
                    <div className="font-en text-[14px] leading-7" dir="ltr" style={{ textAlign: "left" }}>{sel.text}</div>
                    <div className="text-[13px] leading-7 text-slate-600">{sel.textFa}</div>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>

      <div className="mt-6 rounded-3xl bg-sky-50 border border-sky-100 p-5 text-[13px] leading-7">
        <div className="font-black mb-1">👂 سه عادت برای شنیدن بهتر</div>
        <ol className="list-decimal pr-5 space-y-1">
          <li><b>بار اول فقط موضوع کلی:</b> لازم نیست هر کلمه را بفهمی؛ ببین دربارهٔ چه چیزی است.</li>
          <li><b>بار دوم دنبال کلمه‌های کلیدی:</b> اسم‌ها، فعل‌ها و عددها را بگیر.</li>
          <li><b>بار سوم با متن:</b> جمله‌هایی را که نفهمیدی پیدا کن و همراه صدا بخوان.</li>
        </ol>
        <div className="mt-2 text-slate-500">این صفحه از همان متن‌های خواندنی استفاده می‌کند، ولی این بار اول باید بشنوی و بعد جواب بدهی — دقیقاً مثل آزمون‌های شنیداری واقعی.</div>
      </div>

      <div className="mt-6 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/listening" className="px-6 py-3 rounded-2xl bg-white border font-black">🎧 شنیداری واژه‌ها</Link>
        <Link href="/dictation" className="px-6 py-3 rounded-2xl bg-white border font-black">✍️ تمرین دیکته</Link>
        <Link href="/speaking" className="px-6 py-3 rounded-2xl bg-white border font-black">🎤 تمرین گفتار</Link>
        <Link href="/tutor" className="px-6 py-3 rounded-2xl bg-white border font-black">از معلم بپرس 🦉</Link>
      </div>
    </div>
  );
}
