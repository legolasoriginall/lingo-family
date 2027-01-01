"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { LEVEL_BANDS, type LevelBand, type PracticeSentence } from "@/lib/practice-utils";
import { checkTranslation, maskSentence, type TranslationCheck } from "@/lib/translate";
import { addXP, shuffle } from "@/lib/client";
import { SpeakButtons } from "@/components/speak";
import { DiffLegend, DiffTokens } from "@/components/sentence-diff";

const COUNT = 5;

export default function TranslateClient({ TRANSLATE_SENTENCES }: { TRANSLATE_SENTENCES: PracticeSentence[] }) {
  const [band, setBand] = useState<LevelBand>("all");
  const [items, setItems] = useState<PracticeSentence[]>([]);
  const [idx, setIdx] = useState(0);
  const [typed, setTyped] = useState("");
  const [result, setResult] = useState<TranslationCheck | null>(null);
  const [hintUsed, setHintUsed] = useState(false);
  const [solved, setSolved] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [xp, setXp] = useState(0);
  const [done, setDone] = useState(false);

  const pool = useMemo(() => {
    const test = LEVEL_BANDS.find((b) => b.id === band)?.test ?? (() => true);
    return TRANSLATE_SENTENCES.filter((s) => test(s.level));
  }, [band]);

  const cur = items[idx];

  const start = () => {
    const picked = shuffle(pool).slice(0, COUNT);
    if (!picked.length) return;
    setItems(picked);
    setIdx(0);
    setTyped("");
    setResult(null);
    setHintUsed(false);
    setSolved(false);
    setRevealed(false);
    setCorrect(0);
    setXp(0);
    setDone(false);
  };

  const check = () => {
    if (!cur || solved || !typed.trim()) return;
    const r = checkTranslation(cur.en, typed);
    setResult(r);
    if (r.ok) {
      setSolved(true);
      setCorrect((c) => c + 1);
      const gain = hintUsed ? 5 : 10;
      setXp((x) => x + gain);
      addXP(gain, "translate");
    }
  };

  const reveal = () => {
    if (!cur || solved) return;
    setRevealed(true);
    setSolved(true);
    setResult(checkTranslation(cur.en, typed));
  };

  const next = () => {
    if (idx + 1 >= items.length) {
      setDone(true);
      return;
    }
    setIdx(idx + 1);
    setTyped("");
    setResult(null);
    setHintUsed(false);
    setSolved(false);
    setRevealed(false);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🔁 تمرین ترجمهٔ فارسی ← انگلیسی</h1>
      <p className="text-center text-slate-500 text-sm mt-1">
        جملهٔ فارسی را به انگلیسی بنویس؛ تصحیح کلمه‌به‌کلمه و بازخورد فوری — {pool.length.toLocaleString("fa-IR")} جمله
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
          <div className="mt-5 rounded-2xl bg-indigo-50 border border-indigo-100 p-4 text-[13px] leading-7 text-indigo-900">
            <b>چطور بازی کنم؟</b> جملهٔ فارسی را می‌بینی؛ معادل انگلیسی‌اش را تایپ کن و «بررسی» را بزن.
            اگر گیر کردی «راهنما» حرف اول کلمه‌ها را نشان می‌دهد (XP کمتری می‌گیری). حروف بزرگ و کوچک و نقطه‌گذاری مهم نیست.
          </div>
          <button
            type="button"
            onClick={start}
            disabled={!pool.length}
            className="mt-6 w-full py-3 rounded-2xl btn-magic text-white font-black disabled:opacity-40"
          >
            شروع {COUNT.toLocaleString("fa-IR")} جمله 🎯
          </button>
        </div>
      )}

      {cur && !done && (
        <div className="mt-6 bg-white rounded-3xl border shadow p-6">
          <div className="flex items-center justify-between text-xs font-black text-slate-400">
            <span>جملهٔ {(idx + 1).toLocaleString("fa-IR")} از {items.length.toLocaleString("fa-IR")}</span>
            <span>⭐ {xp.toLocaleString("fa-IR")} XP</span>
          </div>
          <div className="mt-2 h-2 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-l from-teal-500 to-emerald-500 transition-all" style={{ width: `${((idx + (solved ? 1 : 0)) / items.length) * 100}%` }} />
          </div>

          <div className="mt-5 rounded-2xl bg-gradient-to-l from-indigo-50 to-fuchsia-50 border border-indigo-100 p-5 text-center">
            <div className="text-[11px] font-black text-indigo-500">این جمله را به انگلیسی بگو:</div>
            <div className="text-2xl font-black mt-2 leading-10">{cur.fa}</div>
            <div className="text-[11px] font-bold text-slate-400 mt-2">📚 {cur.source}</div>
          </div>

          <input
            value={typed}
            onChange={(e) => { setTyped(e.target.value); if (result) setResult(null); }}
            onKeyDown={(e) => {
              if (e.key !== "Enter") return;
              e.preventDefault();
              if (solved) next();
              else check();
            }}
            dir="ltr"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            disabled={solved}
            placeholder="Write the English sentence..."
            aria-label="ترجمهٔ انگلیسی جمله"
            className="mt-4 w-full px-5 py-3.5 rounded-2xl border-2 border-indigo-100 font-en font-bold text-lg text-center outline-none focus:border-indigo-400 disabled:opacity-70"
          />

          {hintUsed && !solved && (
            <div className="mt-3 rounded-2xl bg-amber-50 border border-amber-200 p-3 text-center">
              <div className="text-[11px] font-black text-amber-700">💡 راهنما — {cur.en.trim().split(/\s+/).length.toLocaleString("fa-IR")} کلمه</div>
              <div className="font-en font-black text-amber-900 mt-1" dir="ltr">{maskSentence(cur.en)}</div>
            </div>
          )}

          {!solved ? (
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setHintUsed(true)}
                disabled={hintUsed}
                className="py-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 font-black disabled:opacity-40"
              >
                💡 راهنما
              </button>
              <button
                type="button"
                onClick={check}
                disabled={!typed.trim()}
                className="py-3 rounded-2xl btn-magic text-white font-black disabled:opacity-40"
              >
                بررسی ✅
              </button>
            </div>
          ) : null}

          {result && !solved && (
            <div className="mt-4 rounded-2xl bg-rose-50 border border-rose-200 p-4 text-center">
              <div className="text-sm font-black text-rose-700">{result.feedback}</div>
              <div className="mt-3">
                <DiffTokens tokens={result.tokens} />
              </div>
              <div className="mt-2">
                <DiffLegend />
              </div>
              <div className="mt-3 flex gap-2 justify-center flex-wrap">
                <button
                  type="button"
                  onClick={() => setResult(null)}
                  className="px-4 py-2 rounded-xl bg-white border text-xs font-black"
                >
                  ✏️ دوباره تلاش کن
                </button>
                <button
                  type="button"
                  onClick={reveal}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-black"
                >
                  👀 نمایش پاسخ درست
                </button>
              </div>
            </div>
          )}

          {solved && result && (
            <div className={`mt-4 rounded-2xl p-4 text-center ${revealed && !result.ok ? "bg-amber-50 border border-amber-200" : "bg-emerald-50 border border-emerald-200"}`}>
              <div className="text-sm font-black">{revealed && !result.ok ? "پاسخ درست را ببین و یک بار دیگر بخوان:" : result.feedback}</div>
              <div className="mt-2 font-en font-black text-xl text-indigo-700" dir="ltr">{cur.en}</div>
              <div className="flex justify-center mt-2">
                <SpeakButtons text={cur.en} variant="labeled" usLabel="🇺🇸 آمریکایی" gbLabel="🇬🇧 بریتانیایی" />
              </div>
              {!result.ok && (
                <div className="mt-3">
                  <DiffTokens tokens={result.tokens} />
                </div>
              )}
              <div className="mt-2 text-[12px] font-bold text-slate-500">
                {result.ok && !revealed ? `⭐ ${hintUsed ? "۵" : "۱۰"} XP گرفتی` : "این جمله امتیاز نداشت — اشکالی ندارد، ادامه بده!"}
              </div>
              <button
                type="button"
                onClick={next}
                className="mt-3 w-full py-3 rounded-2xl btn-magic text-white font-black"
              >
                {idx + 1 >= items.length ? "🏁 دیدن نتیجه" : "جملهٔ بعدی ←"}
              </button>
            </div>
          )}
        </div>
      )}

      {done && items.length > 0 && (
        <div className="mt-6 bg-white rounded-3xl border shadow p-8 text-center anim-pop">
          <div className="text-6xl">{correct >= 4 ? "🏆" : correct >= 2 ? "🎉" : "💪"}</div>
          <div className="font-black text-2xl mt-2">تمرین ترجمه تمام شد!</div>
          <div className="text-4xl font-black font-en text-emerald-600 mt-3">
            {correct.toLocaleString("fa-IR")} از {items.length.toLocaleString("fa-IR")}
          </div>
          <div className="text-sm font-bold text-slate-500 mt-1">درست ترجمه کردی • ⭐ {xp.toLocaleString("fa-IR")} XP</div>
          <div className="mt-5 grid sm:grid-cols-2 gap-2">
            <button type="button" onClick={start} className="py-3 rounded-2xl btn-magic text-white font-black">🔁 یک دور دیگر</button>
            <Link href="/dictation" className="py-3 rounded-2xl bg-white border font-black grid place-items-center">🎧 تمرین دیکته</Link>
          </div>
          <div className="mt-4 text-xs font-bold text-slate-400">
            <Link href="/daily" className="text-indigo-600">🗓️ مأموریت روزانه</Link> • <Link href="/worksheets" className="text-indigo-600">🖨️ کاربرگ چاپی</Link>
          </div>
        </div>
      )}
    </div>
  );
}
