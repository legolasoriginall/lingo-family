"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { SeedBook } from "@/lib/family-types";
import { faNum } from "@/lib/fa-num";
import { addXP } from "@/lib/client";
import { ShareButton } from "@/components/extras";
import { PAGES_EXPORT } from "@/lib/asset";

export default function PlacementClient({ books }: { books: SeedBook[] }) {
  const allQ = books.flatMap((b) => b.units.flatMap((u) =>
    u.questions.slice(0, 2).map((q) => ({ ...q, level: b.level, bookFa: b.titleFa, slug: b.slug }))
  )).slice(0, 15);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const savedRef = useRef(false);
  const [history, setHistory] = useState<{ cefr: string; score: number; total: number; createdAt: string }[]>([]);

  useEffect(() => {
    if (!PAGES_EXPORT) fetch("/api/placement").then((r) => r.json()).then((d) => { if (d && Array.isArray(d.history)) setHistory(d.history); }).catch(() => {});
  }, []);

  // Persist placement result server-side (medal + history). Fire-and-forget.
  useEffect(() => {
    if (!done || savedRef.current) return;
    savedRef.current = true;
    const pct = score / allQ.length;
    const cefr = pct >= 0.85 ? "B1" : pct >= 0.65 ? "A2+" : pct >= 0.5 ? "A2" : pct >= 0.35 ? "A1+" : pct >= 0.2 ? "A1" : "Pre-A1";
    const rec = pct >= 0.85 ? books[5] : pct >= 0.65 ? books[4] : pct >= 0.5 ? books[3] : pct >= 0.35 ? books[2] : pct >= 0.2 ? books[1] : books[0];
    if (!PAGES_EXPORT) fetch("/api/placement", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ score, total: allQ.length, cefr, bookSlug: rec.slug }) }).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      if (done) return;
      const n = ["1", "2", "3", "4"].indexOf(e.key);
      const cur = allQ[i];
      if (n >= 0 && cur && picked === null && n < cur.options.length) setPicked(n);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [done, i, picked, allQ]);

  if (done) {
    const pct = score / allQ.length;
    const rec = pct >= 0.85 ? books[5] : pct >= 0.65 ? books[4] : pct >= 0.5 ? books[3] : pct >= 0.35 ? books[2] : pct >= 0.2 ? books[1] : books[0];
    const cefr = pct >= 0.85 ? "B1" : pct >= 0.65 ? "A2+" : pct >= 0.5 ? "A2" : pct >= 0.35 ? "A1+" : pct >= 0.2 ? "A1" : "Pre-A1";
    return (
      <div className="max-w-2xl mx-auto px-4 py-10 text-center">
        <div className="bg-white rounded-[2rem] p-8 border shadow anim-pop">
          <div className="text-6xl">🎯</div>
          <h1 className="mt-2 font-black text-2xl">نتیجه تعیین سطح تو!</h1>
          <div className="mt-4 text-5xl font-black font-en text-shine">{cefr}</div>
          <div className="mt-1 font-black">نمره: {score} از {allQ.length}</div>
          <div className="mt-4 rounded-2xl bg-indigo-50 p-4 text-sm leading-7">📚 کتاب پیشنهادی تو: <b>{rec.titleFa}</b><br />{rec.descFa.slice(0, 120)}...</div>
          <div className="mt-4 flex justify-center gap-2 flex-wrap items-center">
            <Link href={`/books/${rec.slug}`} className="px-6 py-3 rounded-2xl btn-magic text-white font-black">شروع کتاب پیشنهادی 🚀</Link>
            <button onClick={() => { setI(0); setScore(0); setPicked(null); setDone(false); }} className="px-6 py-3 rounded-2xl bg-slate-100 font-black">🔁 تلاش دوباره</button>
            <ShareButton text={`🎯 سطح زبان من ${cefr} شد! (نمره ${score} از ${allQ.length}) 🦊 تو هم تعیین سطح بده!`} />
          </div>
          {history.length > 0 && (
            <div className="mt-5 text-right">
              <div className="font-black text-sm">🕒 سوابق تعیین سطح تو</div>
              <div className="mt-2 flex gap-2 flex-wrap justify-center">
                {history.map((h, idx) => (
                  <span key={idx} className="text-[11px] font-black bg-slate-100 px-3 py-1.5 rounded-full">{h.cefr} • {h.score}/{h.total} • {String(h.createdAt || "").slice(0, 10)}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }
  const q = allQ[i];
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-black text-center">🎯 آزمون تعیین سطح (۳ دقیقه)</h1>
      <p className="text-center text-xs text-slate-500 mt-1">۱۵ سوال از آسان به سخت • سطح دقیق + کتاب مناسب • کلیدهای ۱ تا ۴ ⌨️</p>
      <div className="mt-4 bg-white rounded-3xl p-6 border shadow">
        <div className="flex justify-between text-xs font-black"><span>سوال {faNum(i + 1)} از {faNum(allQ.length)}</span><span>⭐ {faNum(score)}</span></div>
        <div className="mt-2 h-2 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-l from-amber-400 to-orange-500" style={{ width: `${((i + 1) / allQ.length) * 100}%` }} /></div>
        <div className="mt-3 text-[11px] font-black px-3 py-1 rounded-full bg-slate-100 inline-block">سطح سوال: {q.bookFa}</div>
        <div className="mt-2 font-black">{q.qFa}</div>
        <div className="font-en font-bold mt-1" dir="ltr" style={{ textAlign: "left" }}>{q.qEn}</div>
        <div className="mt-3 grid gap-2">
          {q.options.map((op, idx) => (
            <button key={idx} onClick={() => setPicked(idx)} className={`px-4 py-3 rounded-2xl border-2 text-sm font-bold text-right transition ${picked === idx ? "border-indigo-500 bg-indigo-50 ring-2 ring-indigo-200" : "border-slate-100 bg-slate-50/50"}`}>{picked === idx ? "✓ " : ""}{op}</button>
          ))}
        </div>
        <div className="mt-2 text-center text-[11px] font-bold text-slate-400">{picked === null ? "یکی از گزینه‌ها را انتخاب کن، بعد «ثبت و بعدی» را بزن." : "انتخاب شد ✓ — حالا «ثبت و بعدی» را بزن."}</div>
        <button disabled={picked === null} onClick={() => {
          if (picked === q.answer) { setScore((s) => s + 1); addXP(5, "placement"); }
          if (i + 1 >= allQ.length) { setDone(true); addXP(40, "placement"); } else { setI((x) => x + 1); setPicked(null); }
        }} className="mt-4 w-full py-3 rounded-2xl btn-magic text-white font-black disabled:opacity-40">ثبت و بعدی ←</button>
      </div>
    </div>
  );
}
