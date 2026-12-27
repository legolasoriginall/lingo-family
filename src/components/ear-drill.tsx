"use client";
import { useMemo, useState } from "react";
import { MINIMAL_PAIRS, type MinimalPair, type WordPair } from "@/lib/minimal-pairs";
import { faNum } from "@/lib/stats";
import { useAccent } from "@/components/speak";
import { speak } from "@/lib/client";

type Item = { p: MinimalPair; w: WordPair };

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** همهٔ واژه‌های جفت‌ها به‌صورت یک استخر تخت. */
function buildPool(list: MinimalPair[]): Item[] {
  return list.flatMap((p) => p.pairs.map((w) => ({ p, w })));
}

type Round = {
  item: Item;
  side: "a" | "b";
  correct: string;
  options: string[];
  picked?: string;
};

export function EarDrill() {
  const accent = useAccent();
  const [cat, setCat] = useState<"همه" | "هم‌خوان‌ها" | "مصوت‌ها">("همه");
  const [round, setRound] = useState<Round | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0 });
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);

  const pool = useMemo(() => {
    const src = cat === "همه" ? MINIMAL_PAIRS : MINIMAL_PAIRS.filter((p) => (cat === "مصوت‌ها") === (/\/[aeiouæɪʊɔəʌɑɜ]/i.test(p.a)));
    return buildPool(src);
  }, [cat]);

  function next(avoid?: Item) {
    if (!pool.length) return;
    let item = pick(pool);
    for (let i = 0; i < 8 && avoid && (item.w.a === avoid.w.a || item.w.b === avoid.w.b); i++) item = pick(pool);
    const side: "a" | "b" = Math.random() < 0.5 ? "a" : "b";
    const correct = side === "a" ? item.w.a : item.w.b;
    const other = side === "a" ? item.w.b : item.w.a;
    // distractors: words from OTHER pairs (never the twin — that's the whole point)
    const distract = shuffle(
      Array.from(new Set(pool
        .filter((x) => x.w.a !== item.w.a && x.w.b !== item.w.b && x.w.a !== other && x.w.b !== other)
        .map((x) => (Math.random() < 0.5 ? x.w.a : x.w.b)))),
    ).slice(0, 2);
    const options = shuffle([correct, other, ...distract]);
    setRound({ item, side, correct, options });
    speak(correct, accent, { rate: 0.85 });
  }

  function choose(word: string) {
    if (!round || round.picked) return;
    const ok = word === round.correct;
    setRound({ ...round, picked: word });
    setScore((s) => ({ right: s.right + (ok ? 1 : 0), total: s.total + 1 }));
    if (ok) {
      setStreak((st) => {
        const n = st + 1;
        setBest((b) => Math.max(b, n));
        return n;
      });
    } else setStreak(0);
  }

  function replay() {
    if (round) speak(round.correct, accent, { rate: 0.85 });
  }

  const answered = !!round?.picked;
  const correct = answered && round?.picked === round?.correct;

  return (
    <section className="bg-white rounded-3xl border shadow-sm p-4 space-y-3" id="ear-drill">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div>
          <h2 className="font-black text-base">👂 تمرین شنیداری: کدام واژه را شنیدی؟</h2>
          <p className="text-[12px] text-slate-600 leading-6 mt-1">
            یک واژه پخش می‌شود؛ از میان دو واژهٔ هم‌صدا آن را انتخاب کن. این تنها تمرینی است که واقعاً گوش را برای تمایز صداها می‌سازد.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(["همه", "هم‌خوان‌ها", "مصوت‌ها"] as const).map((k) => (
            <button key={k} onClick={() => { setCat(k); setRound(null); setStreak(0); }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-black ${cat === k ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600"}`}>
              {k}
            </button>
          ))}
        </div>
      </div>

      {!round ? (
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-4 text-center">
          <div className="text-[12px] text-indigo-800 font-black leading-6">
            {faNum(pool.length)} واژهٔ جفت‌شده آماده است • با هر پاسخ، لحن و سرعت تلفظ هم به گوشت می‌آید.
          </div>
          <button onClick={() => { setScore({ right: 0, total: 0 }); setStreak(0); next(); }}
            className="mt-3 px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-black text-sm hover:bg-indigo-700">
            ▶️ شروع تمرین
          </button>
        </div>
      ) : (
        <>
          <div className="flex items-center gap-2 flex-wrap text-[11px] font-black">
            <span className="px-2 py-1 rounded-lg bg-slate-100 text-slate-600">✅ {faNum(score.right)} از {faNum(score.total)}</span>
            <span className="px-2 py-1 rounded-lg bg-amber-50 text-amber-700">🔥 زنجیره: {faNum(streak)}</span>
            <span className="px-2 py-1 rounded-lg bg-violet-50 text-violet-700">🏆 بهترین: {faNum(best)}</span>
            <span className="px-2 py-1 rounded-lg bg-slate-100 text-slate-500 font-en" dir="ltr">{round.item.p.a} / {round.item.p.b}</span>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 text-center space-y-2">
            <button onClick={replay} aria-label="پخش دوباره"
              className="mx-auto w-16 h-16 rounded-full bg-indigo-600 text-white text-2xl hover:bg-indigo-700 active:scale-95 transition">
              🔊
            </button>
            <div className="text-[11px] text-slate-500">دکمه را بزن تا واژه دوباره پخش شود</div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {round.options.map((w) => {
              const isPicked = round.picked === w;
              const isAnswer = w === round.correct;
              const show = answered;
              return (
                <button key={w} onClick={() => choose(w)} disabled={answered}
                  className={`px-3 py-4 rounded-2xl border-2 font-en text-lg font-black transition ${
                    show && isAnswer ? "border-emerald-400 bg-emerald-50 text-emerald-800"
                    : show && isPicked ? "border-rose-400 bg-rose-50 text-rose-700"
                    : "border-slate-200 bg-white hover:border-indigo-400 text-slate-700"
                  } ${answered ? "cursor-default" : "active:scale-[0.98]"}`}
                  dir="ltr">
                  {w}
                </button>
              );
            })}
          </div>

          {answered && (
            <div className={`rounded-2xl p-3 border text-[12px] leading-6 ${correct ? "bg-emerald-50 border-emerald-200" : "bg-rose-50 border-rose-200"}`}>
              <div className="font-black">
                {correct ? "🎉 درست شنیدی!" : `❌ شنیدی «${round.picked}» — درستش «${round.correct}» بود.`}
              </div>
              <div className="mt-1 text-slate-700">
                <span className="font-en" dir="ltr">{round.item.w.a}</span> = {round.item.w.aFa} •{" "}
                <span className="font-en" dir="ltr">{round.item.w.b}</span> = {round.item.w.bFa}
              </div>
              <div className="mt-1 text-slate-600">{round.item.p.title} — {round.item.p.l1Tip}</div>
              <div className="mt-2 flex items-center gap-2 flex-wrap">
                <button onClick={() => next(round.item)}
                  className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-black text-[12px] hover:bg-indigo-700">
                  ⏭️ واژهٔ بعدی
                </button>
                <span className="text-[11px] text-slate-500">
                  <span className="font-en" dir="ltr">{round.item.p.a}</span> در برابر{" "}
                  <span className="font-en" dir="ltr">{round.item.p.b}</span>
                </span>
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}
