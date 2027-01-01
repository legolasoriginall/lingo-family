"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import type { SeedBook } from "@/lib/family-types";
import { ALL_PACK_WORDS } from "@/lib/word-packs";
import { addXP, setAccent, speak } from "@/lib/client";
import { SpeakButtons, useAccent } from "@/components/speak";

type Item = { en: string; fa: string; sentence: string; sentenceFa: string; level: number };
type Q = { item: Item; options: string[]; answer: number };

const LEVELS = [
  { id: "all", label: "همه", test: () => true },
  { id: "easy", label: "آسان (استارتر-۱)", test: (lv: number) => lv <= 1 },
  { id: "mid", label: "متوسط (۲-۳)", test: (lv: number) => lv >= 2 && lv <= 3 },
  { id: "hard", label: "سخت (۴-۶)", test: (lv: number) => lv >= 4 },
];

const PACK_LEVEL: Record<string, number> = { "پایه": 0, "متوسط": 3, "پیشرفته": 5 };

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function say(text: string, rate: number) {
  speak(text, undefined, { rate, pitch: 1.02 });
}

export default function ListeningClient({ books }: { books: SeedBook[] }) {
  const pool = useMemo<Item[]>(() => {
    const out: Item[] = [];
    books.forEach((b) => b.units.forEach((u) => u.vocab.forEach((v) => out.push({
      en: v.en, fa: v.fa, sentence: v.exEn, sentenceFa: v.exFa, level: b.level,
    }))));
    ALL_PACK_WORDS.forEach((w) => out.push({
      en: w.en, fa: w.fa, sentence: w.exEn, sentenceFa: w.exFa, level: PACK_LEVEL[w.level] ?? 2,
    }));
    return out.filter((x) => x.sentence.length > 8);
  }, [books]);

  const accent = useAccent();
  const [level, setLevel] = useState("all");
  const [speed, setSpeed] = useState(0.85);
  const [qs, setQs] = useState<Q[]>([]);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [played, setPlayed] = useState(false);

  const start = () => {
    const rule = LEVELS.find((l) => l.id === level)?.test ?? (() => true);
    const filtered = pool.filter((x) => rule(x.level));
    const chosen = shuffle(filtered).slice(0, 6);
    const list = chosen.map((it) => {
      const others = shuffle(filtered.filter((p) => p.en !== it.en && p.fa !== it.fa)).slice(0, 3).map((p) => p.en);
      const options = shuffle([it.en, ...others]);
      return { item: it, options, answer: options.indexOf(it.en) };
    });
    setQs(list);
    setI(0); setScore(0); setPicked(null); setDone(false); setPlayed(false);
    setTimeout(() => say(list[0]?.item.sentence ?? "", speed), 120);
  };

  const cur = qs[i];

  const choose = (idx: number) => {
    if (picked !== null || !cur) return;
    setPicked(idx);
    if (idx === cur.answer) setScore((s) => s + 1);
  };

  const next = () => {
    if (i + 1 >= qs.length) {
      setDone(true);
      addXP(5, "listening");
      return;
    }
    const ni = i + 1;
    setI(ni); setPicked(null); setPlayed(false);
    setTimeout(() => say(qs[ni].item.sentence, speed), 120);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🎧 تمرین شنیداری</h1>
      <p className="text-center text-slate-500 text-sm mt-1">
        جمله را گوش کن و واژهٔ درست را انتخاب کن — {pool.length.toLocaleString("fa-IR")} جمله از کتاب‌ها و واژه‌نامهٔ موضوعی
      </p>

      {qs.length === 0 && (
        <div className="mt-6 bg-white rounded-3xl border shadow p-6">
          <div className="font-black mb-2">سطح را انتخاب کن</div>
          <div className="flex gap-2 flex-wrap text-sm font-black">
            {LEVELS.map((l) => (
              <button key={l.id} onClick={() => setLevel(l.id)} className={`px-4 py-2 rounded-full border ${level === l.id ? "bg-indigo-600 text-white" : "bg-white"}`}>{l.label}</button>
            ))}
          </div>
          <div className="font-black mb-2 mt-5">لهجه تلفظ (یا از بالای صفحه انتخاب کن)</div>
          <div className="flex gap-2 flex-wrap text-sm font-black">
            {(["en-US", "en-GB"] as const).map((a) => (
              <button key={a} onClick={() => setAccent(a)} className={`px-4 py-2 rounded-full border ${accent === a ? "bg-indigo-600 text-white" : "bg-white"}`}>{a === "en-US" ? "🇺🇸 آمریکایی" : "🇬🇧 بریتانیایی"}</button>
            ))}
          </div>
          <div className="font-black mb-2 mt-5">سرعت پخش</div>
          <div className="flex gap-2 flex-wrap text-sm font-black">
            {[{ v: 0.6, t: "کند 🐢" }, { v: 0.85, t: "معمولی 🚶" }, { v: 1, t: "سریع 🐇" }].map((s) => (
              <button key={s.v} onClick={() => setSpeed(s.v)} className={`px-4 py-2 rounded-full border ${speed === s.v ? "bg-indigo-600 text-white" : "bg-white"}`}>{s.t}</button>
            ))}
          </div>
          <button onClick={start} className="mt-6 w-full py-3 rounded-2xl btn-magic text-white font-black">شروع ۶ سوال 🎯</button>
          <p className="text-[11px] text-slate-400 mt-2 text-center">با هدفون یا بلندگو گوش کن؛ هر جمله دو بار پخش می‌شود.</p>
        </div>
      )}

      {cur && !done && (
        <div className="mt-6 bg-white rounded-3xl border shadow p-6">
          <div className="flex items-center justify-between text-xs font-black text-slate-400">
            <span>سوال {i + 1} از {qs.length}</span>
            <span>امتیاز: {score}</span>
          </div>
          <div className="mt-4 text-center">
            <div className="flex justify-center">
              <SpeakButtons text={cur.item.sentence} variant="labeled" rate={speed} onPlay={() => setPlayed(true)} usLabel="🇺🇸 پخش آمریکایی" gbLabel="🇬🇧 پخش بریتانیایی" />
            </div>
            <div className="text-xs font-black text-slate-400 mt-2">برای شنیدن دوباره با هر لهجه بزن</div>
          </div>
          <div className="mt-4 font-black text-center">کدام واژه در جمله شنیده شد؟</div>
          <div className="mt-3 grid sm:grid-cols-2 gap-2">
            {cur.options.map((opt, idx) => {
              const isCorrect = idx === cur.answer;
              const cls = picked === null
                ? "bg-white border hover:border-indigo-400"
                : isCorrect
                  ? "bg-emerald-50 border-emerald-400 text-emerald-800"
                  : idx === picked
                    ? "bg-rose-50 border-rose-400 text-rose-700"
                    : "bg-white border opacity-60";
              return (
                <button key={opt} disabled={picked !== null} onClick={() => choose(idx)} className={`px-4 py-3 rounded-2xl border-2 font-black text-center ${cls}`}>
                  <span className="font-en" dir="ltr">{opt}</span>
                </button>
              );
            })}
          </div>

          {picked !== null && (
            <div className="mt-4 rounded-2xl bg-slate-50 border p-4">
              <div className="text-sm font-black">
                {picked === cur.answer ? "✅ آفرین! درست بود." : `❌ نه، جواب «${cur.item.en}» بود.`}
              </div>
              <div className="font-en text-slate-700 text-[13px] mt-2" dir="ltr" style={{ textAlign: "left" }}>
                {cur.item.sentence}
              </div>
              <div className="text-slate-500 text-[12px]">{cur.item.sentenceFa}</div>
              <div className="text-[11px] text-indigo-600 mt-1 font-black">{cur.item.en} = «{cur.item.fa}»</div>
            </div>
          )}

          <button
            onClick={next}
            disabled={picked === null}
            className={`mt-4 w-full py-3 rounded-2xl font-black ${picked === null ? "bg-slate-100 text-slate-400" : "btn-magic text-white"}`}
          >
            {i + 1 === qs.length ? "دیدن نتیجه 🏁" : "سوال بعدی ➡️"}
          </button>
          {!played && picked === null && <p className="text-[11px] text-slate-400 text-center mt-2">اول جمله را گوش کن 🎧</p>}
        </div>
      )}

      {done && (
        <div className="mt-6 bg-white rounded-3xl border shadow p-6 text-center">
          <div className="text-5xl">{score >= 5 ? "🏆" : score >= 3 ? "🌟" : "💪"}</div>
          <div className="text-2xl font-black mt-2">امتیاز تو: {score} از {qs.length}</div>
          <p className="text-sm text-slate-500 mt-1">
            {score >= 5 ? "گوش‌ات عالی کار می‌کند! یک بار دیگر با سطح سخت‌تر امتحان کن." : score >= 3 ? "خوب بود! با سرعت کندتر یا سطح آسان‌تر تمرین کن و دوباره بیا." : "نگران نباش؛ اول جمله را با سرعت کند گوش کن و واژه‌های جدید را در واژه‌نامه ببین."}
          </p>
          <div className="mt-4 flex gap-2 justify-center flex-wrap">
            <button onClick={start} className="px-6 py-3 rounded-2xl btn-magic text-white font-black">دوباره 🎯</button>
            <button onClick={() => { setQs([]); setDone(false); }} className="px-6 py-3 rounded-2xl bg-white border font-black">تغییر سطح ⚙️</button>
          </div>
        </div>
      )}

      <div className="mt-8 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/vocabulary" className="px-6 py-3 rounded-2xl bg-white border font-black">🗂️ واژه‌نامهٔ موضوعی</Link>
        <Link href="/phrases" className="px-6 py-3 rounded-2xl bg-white border font-black">🗣️ جمله‌های کاربردی</Link>
        <Link href="/writing" className="px-6 py-3 rounded-2xl bg-white border font-black">✍️ تمرین نوشتن</Link>
        <Link href="/tutor" className="px-6 py-3 rounded-2xl bg-white border font-black">از معلم بپرس 🦉</Link>
      </div>
    </div>
  );
}
