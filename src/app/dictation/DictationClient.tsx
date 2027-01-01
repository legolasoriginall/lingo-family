"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { LEVEL_BANDS, type LevelBand, type PracticeSentence } from "@/lib/practice-utils";
import { diffWords, type DiffResult } from "@/lib/dictation";
import { addXP, setAccent, shuffle, speak } from "@/lib/client";
import { SpeakButtons, useAccent } from "@/components/speak";
import { DiffLegend, DiffTokens } from "@/components/sentence-diff";

const SPEEDS = [
  { v: 0.6, label: "کند 🐢" },
  { v: 0.85, label: "معمولی 🚶" },
  { v: 1, label: "سریع 🐇" },
];

const COUNT = 5;

export default function DictationClient({ DICTATION_SENTENCES }: { DICTATION_SENTENCES: PracticeSentence[] }) {
  const accent = useAccent();
  const [band, setBand] = useState<LevelBand>("all");
  const [speed, setSpeed] = useState(0.85);
  const [items, setItems] = useState<PracticeSentence[]>([]);
  const [idx, setIdx] = useState(0);
  const [typed, setTyped] = useState("");
  const [result, setResult] = useState<DiffResult | null>(null);
  const [scoreSum, setScoreSum] = useState(0);
  const [xp, setXp] = useState(0);
  const [done, setDone] = useState(false);
  const [showFa, setShowFa] = useState(false);

  const pool = useMemo(() => {
    const test = LEVEL_BANDS.find((b) => b.id === band)?.test ?? (() => true);
    return DICTATION_SENTENCES.filter((s) => test(s.level));
  }, [band, DICTATION_SENTENCES]);

  const cur = items[idx];

  const start = () => {
    const picked = shuffle(pool).slice(0, COUNT);
    if (!picked.length) return;
    setItems(picked);
    setIdx(0);
    setTyped("");
    setResult(null);
    setScoreSum(0);
    setXp(0);
    setDone(false);
    setShowFa(false);
    setTimeout(() => speak(picked[0].en, accent, { rate: speed }), 200);
  };

  const check = () => {
    if (!cur || result || !typed.trim()) return;
    const r = diffWords(cur.en, typed);
    const gain = Math.max(1, Math.round(r.pct / 10));
    setResult(r);
    setScoreSum((s) => s + r.pct);
    setXp((x) => x + gain);
    addXP(gain, "dictation");
  };

  const next = () => {
    if (idx + 1 >= items.length) {
      setDone(true);
      return;
    }
    const ni = idx + 1;
    setIdx(ni);
    setTyped("");
    setResult(null);
    setShowFa(false);
    setTimeout(() => speak(items[ni].en, accent, { rate: speed }), 150);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🎧 تمرین دیکته</h1>
      <p className="text-center text-slate-500 text-sm mt-1">
        جمله را گوش کن، تایپ کن و کلمه‌به‌کلمه ببین چقدر درست نوشتی — {pool.length.toLocaleString("fa-IR")} جملهٔ آماده
      </p>

      {items.length === 0 && (
        <div className="mt-6 bg-white rounded-3xl border shadow p-6">
          <div className="font-black mb-2">سطح جمله‌ها</div>
          <div className="flex gap-2 flex-wrap text-sm font-black">
            {LEVEL_BANDS.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setBand(b.id)}
                className={`px-4 py-2 rounded-full border ${band === b.id ? "bg-indigo-600 text-white" : "bg-white"}`}
              >
                {b.label}
              </button>
            ))}
          </div>

          <div className="font-black mb-2 mt-5">لهجه تلفظ (یا از بالای صفحه انتخاب کن)</div>
          <div className="flex gap-2 flex-wrap text-sm font-black">
            {(["en-US", "en-GB"] as const).map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setAccent(a)}
                className={`px-4 py-2 rounded-full border ${accent === a ? "bg-indigo-600 text-white" : "bg-white"}`}
              >
                {a === "en-US" ? "🇺🇸 آمریکایی" : "🇬🇧 بریتانیایی"}
              </button>
            ))}
          </div>

          <div className="font-black mb-2 mt-5">سرعت پخش</div>
          <div className="flex gap-2 flex-wrap text-sm font-black">
            {SPEEDS.map((s) => (
              <button
                key={s.v}
                type="button"
                data-testid={`dictation-speed-${s.v}`}
                onClick={() => setSpeed(s.v)}
                className={`px-4 py-2 rounded-full border ${speed === s.v ? "bg-indigo-600 text-white" : "bg-white"}`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={start}
            disabled={!pool.length}
            className="mt-6 w-full py-3 rounded-2xl btn-magic text-white font-black disabled:opacity-40"
          >
            شروع {COUNT.toLocaleString("fa-IR")} جمله 🎯
          </button>
          <p className="text-[11px] text-slate-400 mt-2 text-center">
            با هدفون یا بلندگو گوش کن. می‌توانی هر جمله را با هر لهجه و هر سرعتی دوباره پخش کنی.
          </p>
        </div>
      )}

      {cur && !done && (
        <div className="mt-6 bg-white rounded-3xl border shadow p-6">
          <div className="flex items-center justify-between text-xs font-black text-slate-400">
            <span>جملهٔ {(idx + 1).toLocaleString("fa-IR")} از {items.length.toLocaleString("fa-IR")}</span>
            <span>⭐ {xp.toLocaleString("fa-IR")} XP</span>
          </div>
          <div className="mt-2 h-2 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-l from-indigo-500 to-fuchsia-500 transition-all" style={{ width: `${((idx + (result ? 1 : 0)) / items.length) * 100}%` }} />
          </div>

          <div className="mt-5 text-center">
            <div className="flex justify-center">
              <SpeakButtons
                text={cur.en}
                variant="labeled"
                rate={speed}
                usLabel="🇺🇸 پخش آمریکایی"
                gbLabel="🇬🇧 پخش بریتانیایی"
                title="پخش جمله"
              />
            </div>
            <div className="text-xs font-black text-slate-400 mt-2">برای شنیدن دوباره بزن — با هر لهجه‌ای که می‌خواهی</div>
          </div>

          <input
            data-testid="dictation-input"
            data-correct={cur.en}
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== "Enter") return;
              e.preventDefault();
              if (result) next();
              else check();
            }}
            dir="ltr"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            placeholder="Sentence goes here..."
            aria-label="جمله‌ای که شنیدی را بنویس"
            className="mt-5 w-full px-5 py-3.5 rounded-2xl border-2 border-indigo-100 font-en font-bold text-lg text-center outline-none focus:border-indigo-400"
          />

          {!result ? (
            <button
              type="button"
              data-testid="dictation-check"
              onClick={check}
              disabled={!typed.trim()}
              className="mt-3 w-full py-3 rounded-2xl btn-magic text-white font-black disabled:opacity-40"
            >
              بررسی ✅
            </button>
          ) : (
            <div className="mt-4">
              <div className={`rounded-2xl p-4 text-center ${result.perfect ? "bg-emerald-50 border border-emerald-200" : result.pct >= 70 ? "bg-amber-50 border border-amber-200" : "bg-rose-50 border border-rose-200"}`}>
                <div className="text-3xl font-black font-en">{result.pct.toLocaleString("fa-IR")}٪</div>
                <div className="text-sm font-black mt-1">
                  {result.perfect
                    ? "🎉 بی‌عیب! دقیقاً مثل جمله نوشتی."
                    : result.pct >= 70
                      ? "👏 خیلی خوب! کلمه‌های رنگی را ببین و درستش کن."
                      : "💪 اشکالی ندارد! یک بار دیگر گوش بده و کلمه‌ها را مقایسه کن."}
                </div>
                <div className="mt-3">
                  <DiffTokens tokens={result.tokens} />
                </div>
                <div className="mt-3">
                  <DiffLegend />
                </div>
              </div>

              <div className="mt-3 rounded-2xl bg-slate-50 border p-3 text-center">
                <div className="text-[11px] font-black text-slate-400">جملهٔ درست</div>
                <div data-testid="dictation-correct-sentence" className="font-en font-black text-indigo-700 mt-1" dir="ltr">{cur.en}</div>
                <div className="flex justify-center mt-2">
                  <SpeakButtons text={cur.en} variant="chips" rate={speed} />
                </div>
                <div className="mt-2 text-[12px] text-slate-500">
                  <button type="button" data-testid="dictation-translation-toggle" onClick={() => setShowFa((v) => !v)} className="font-black text-indigo-600">
                    {showFa ? "🙈 مخفی کردن ترجمه" : "🐵 نمایش ترجمهٔ فارسی"}
                  </button>
                  {showFa && <div className="mt-1 font-bold">{cur.fa}</div>}
                  <div className="mt-1 text-[11px] text-slate-400">📚 {cur.source}</div>
                </div>
              </div>

              <button
                type="button"
                onClick={next}
                className="mt-4 w-full py-3 rounded-2xl btn-magic text-white font-black"
              >
                {idx + 1 >= items.length ? "🏁 دیدن نتیجه" : "جملهٔ بعدی ←"}
              </button>
            </div>
          )}
        </div>
      )}

      {done && items.length > 0 && (
        <div className="mt-6 bg-white rounded-3xl border shadow p-8 text-center anim-pop">
          <div className="text-6xl">🏅</div>
          <div className="font-black text-2xl mt-2">دیکتهٔ امروز تمام شد!</div>
          <div className="text-4xl font-black font-en text-indigo-600 mt-3">
            {Math.round(scoreSum / items.length).toLocaleString("fa-IR")}٪
          </div>
          <div className="text-sm font-bold text-slate-500 mt-1">میانگین دقت • ⭐ {xp.toLocaleString("fa-IR")} XP گرفتی</div>
          <div className="mt-5 grid sm:grid-cols-2 gap-2">
            <button type="button" onClick={start} className="py-3 rounded-2xl btn-magic text-white font-black">🔁 یک دور دیگر</button>
            <Link href="/translate" className="py-3 rounded-2xl bg-white border font-black grid place-items-center">🔁 برو سراغ ترجمه</Link>
          </div>
          <div className="mt-4 text-xs font-bold text-slate-400">
            <Link href="/daily" className="text-indigo-600">🗓️ مأموریت روزانه</Link> • <Link href="/worksheets" className="text-indigo-600">🖨️ کاربرگ چاپی</Link>
          </div>
        </div>
      )}
    </div>
  );
}
