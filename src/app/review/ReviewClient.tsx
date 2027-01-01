"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import type { SeedBook } from "@/lib/family-types";
import { useStoredValue, writeStored } from "@/lib/browser";
import { SpeakButtons } from "@/components/speak";
import { addXP, shuffle } from "@/lib/client";
type RQ = { kind: string; q: string; options: string[]; answer: number; explain: string; en?: string };

function buildQuiz(bookSlug: string, count: number, books: SeedBook[]): RQ[] {
  const scoped = bookSlug === "all" ? books : books.filter((b) => b.slug === bookSlug);
  const pool = scoped.flatMap((b) => b.units.flatMap((u) => u.vocab.map((v) => v)));
  const allFa = Array.from(new Set(pool.map((v) => v.fa)));
  const allEn = Array.from(new Set(pool.map((v) => v.en)));
  const out: RQ[] = [];
  for (const v of pool) {
    const faOpts = shuffle([v.fa, ...shuffle(allFa.filter((f) => f !== v.fa)).slice(0, 3)]);
    out.push({
      kind: "واژه • EN→FA", q: `معنی «${v.en}» چیست؟`, options: faOpts,
      answer: faOpts.indexOf(v.fa), explain: `${v.en} یعنی ${v.fa}. مثال: ${v.exEn}`, en: v.en,
    });
    const enOpts = shuffle([v.en, ...shuffle(allEn.filter((e) => e !== v.en)).slice(0, 3)]);
    out.push({
      kind: "واژه • FA→EN", q: `«${v.fa}» به انگلیسی؟`, options: enOpts,
      answer: enOpts.indexOf(v.en), explain: `${v.fa} یعنی ${v.en}. مثال: ${v.exEn}`, en: v.en,
    });
  }
  for (const b of scoped) for (const u of b.units) for (const q of u.questions) {
    out.push({ kind: q.kind, q: q.qEn, options: q.options, answer: q.answer, explain: q.explainFa, en: q.qEn });
  }
  return shuffle(out).slice(0, count);
}

export default function ReviewClient({ books }: { books: SeedBook[] }) {
  const bestRaw = useStoredValue("lf_review_best");
  const best = Number(bestRaw ?? 0) || 0;
  const [book, setBook] = useState("all");
  const [count, setCount] = useState(10);
  const [stage, setStage] = useState<"setup" | "quiz" | "done">("setup");
  const [qs, setQs] = useState<RQ[]>([]);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [wrong, setWrong] = useState<RQ[]>([]);

  const scopeLabel = useMemo(
    () => (book === "all" ? "همه کتاب‌ها" : books.find((b) => b.slug === book)?.titleFa ?? ""),
    [book, books],
  );

  const start = () => {
    const list = buildQuiz(book, count, books);
    setQs(list);
    setI(0);
    setPicked(null);
    setScore(0);
    setWrong([]);
    setStage("quiz");
  };

  const choose = (idx: number) => {
    if (picked !== null) return;
    setPicked(idx);
    const q = qs[i];
    if (idx === q.answer) setScore((s) => s + 1);
    else setWrong((w) => [...w, q]);
  };

  const next = () => {
    if (i + 1 >= qs.length) {
      const xp = score * 5;
      if (xp > 0) addXP(xp, "quiz");
      if (score > best) writeStored("lf_review_best", String(score));
      setStage("done");
      return;
    }
    setI(i + 1);
    setPicked(null);
  };

  const q = qs[i];
  const pct = qs.length > 0 ? Math.round(((i + (picked === null ? 0 : 1)) / qs.length) * 100) : 0;

  if (stage === "setup") {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-black text-center">📝 آزمون جامع</h1>
        <p className="text-center text-slate-500 text-sm mt-1">سوال ترکیبی از واژه، گرامر و داستان همه درس‌ها — نتیجه و XP ذخیره می‌شود</p>
        {best > 0 && <div className="mt-3 text-center text-sm font-black text-amber-600">🏅 بهترین رکورد تو: {best} سوال درست</div>}

        <div className="mt-6 bg-white rounded-3xl border shadow p-5">
          <div className="font-black mb-3">۱) محدوده آزمون</div>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setBook("all")} className={`px-4 py-2 rounded-2xl border text-sm font-black ${book === "all" ? "btn-magic text-white" : "bg-white"}`}>همه کتاب‌ها</button>
            {books.map((b) => (
              <button key={b.slug} onClick={() => setBook(b.slug)} className={`px-4 py-2 rounded-2xl border text-sm font-black ${book === b.slug ? "btn-magic text-white" : "bg-white"}`}>{b.titleFa}</button>
            ))}
          </div>
        </div>

        <div className="mt-4 bg-white rounded-3xl border shadow p-5">
          <div className="font-black mb-3">۲) تعداد سوال</div>
          <div className="flex flex-wrap gap-2">
            {[3, 10, 20, 30].map((n) => (
              <button key={n} onClick={() => setCount(n)} className={`px-5 py-2 rounded-2xl border text-sm font-black ${count === n ? "btn-magic text-white" : "bg-white"}`}>{n === 3 ? "۳ سوال سریع" : `${n} سوال`}</button>
            ))}
          </div>
        </div>

        <button onClick={start} className="mt-6 w-full py-4 rounded-3xl btn-magic text-white font-black text-lg">شروع آزمون از {scopeLabel} ✨</button>
        <div className="mt-4 text-center"><Link href="/books" className="text-sm font-black text-indigo-600">بازگشت به کتاب‌ها 📚</Link></div>
      </div>
    );
  }

  if (stage === "quiz" && q) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between text-xs font-black text-slate-500">
          <span>📝 {scopeLabel} • سوال {i + 1} از {qs.length}</span>
          <span>✅ {score}</span>
        </div>
        <div className="mt-2 h-3 rounded-full bg-slate-100 overflow-hidden">
          <div className="h-full btn-magic transition-all" style={{ width: `${pct}%` }} />
        </div>

        <div className="mt-6 bg-white rounded-3xl border shadow p-6">
          <div className="text-[10px] font-black bg-indigo-50 text-indigo-700 inline-block px-3 py-1 rounded-full">{q.kind}</div>
          <div className="mt-3 font-black text-lg" dir="auto">{q.q}</div>
          {q.en && <SpeakButtons text={q.en!} className="mt-2" />}

          <div className="mt-4 grid gap-2">
            {q.options.map((opt, idx) => {
              const isCorrect = idx === q.answer;
              const isPicked = picked === idx;
              const cls = picked === null
                ? "bg-white border-2 hover:border-indigo-300"
                : isCorrect
                  ? "bg-emerald-50 border-2 border-emerald-400"
                  : isPicked
                    ? "bg-rose-50 border-2 border-rose-400"
                    : "bg-white border-2 opacity-60";
              return (
                <button key={idx} onClick={() => choose(idx)} className={`text-right px-4 py-3 rounded-2xl font-bold ${cls}`}>
                  {opt}
                </button>
              );
            })}
          </div>

          {picked !== null && (
            <div className="mt-4 rounded-2xl bg-amber-50 border border-amber-200 p-4 text-sm leading-7">
              {picked === q.answer ? "✅ درست!" : "❌ اشتباه"} — {q.explain}
            </div>
          )}
          {picked !== null && (
            <button onClick={next} className="mt-4 w-full py-3 rounded-2xl btn-magic text-white font-black">{i + 1 >= qs.length ? "دیدن نتیجه 🏁" : "سوال بعدی ➡️"}</button>
          )}
        </div>
      </div>
    );
  }

  const finalScore = score;
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="bg-white rounded-3xl border shadow p-8 text-center">
        <div className="text-6xl">{finalScore >= qs.length * 0.8 ? "🏆" : finalScore >= qs.length * 0.5 ? "🎉" : "💪"}</div>
        <h1 className="mt-3 text-2xl font-black">نتیجه آزمون جامع</h1>
        <div className="mt-2 text-5xl font-black text-indigo-700">{finalScore} / {qs.length}</div>
        <div className="mt-2 text-sm font-black text-amber-600">+{finalScore * 5} XP</div>
        <p className="mt-3 text-sm text-slate-500 leading-7">
          {finalScore >= qs.length * 0.8 ? "فوق‌العاده بود! آماده‌ای برای سطح بالاتر." : finalScore >= qs.length * 0.5 ? "خوب بود! غلط‌ها را مرور کن و دوباره بزن." : "اشکالی ندارد! اول درس‌های مربوطه را بخوان، بعد دوباره آزمون بده."}
        </p>
        <div className="mt-5 flex gap-2 justify-center flex-wrap">
          <button onClick={start} className="px-6 py-3 rounded-2xl btn-magic text-white font-black">آزمون دوباره 🔁</button>
          <button onClick={() => setStage("setup")} className="px-6 py-3 rounded-2xl bg-white border font-black">تنظیمات آزمون ⚙️</button>
          <Link href="/mistakes" className="px-6 py-3 rounded-2xl bg-rose-50 border font-black">جعبه اشتباه‌ها 🚫</Link>
        </div>
      </div>

      {wrong.length > 0 && (
        <div className="mt-6 bg-white rounded-3xl border shadow p-6">
          <div className="font-black mb-3">🚫 {wrong.length} سوال اشتباه</div>
          <div className="space-y-2">
            {wrong.map((w, idx) => (
              <div key={idx} className="rounded-2xl bg-rose-50 border border-rose-200 p-3 text-sm">
                <div className="font-bold">{w.q}</div>
                <div className="text-emerald-700 text-xs mt-1">جواب درست: {w.options[w.answer]}</div>
                <div className="text-slate-500 text-xs mt-1">{w.explain}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
