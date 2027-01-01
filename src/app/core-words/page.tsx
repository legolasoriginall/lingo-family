"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { CORE_BANDS, CORE_WORDS, type CoreWord } from "@/lib/core-words";
import { faNum } from "@/lib/stats";
import { addXP, shuffle } from "@/lib/client";
import { useStoredValue, writeStored } from "@/lib/browser";
import { leitnerReview, isDue, getLeitner } from "@/lib/advanced";
import { SpeakButtons } from "@/components/speak";

const KNOWN_KEY = "lf_core_known";

function readKnown(raw: string | null): Set<string> {
  try {
    const arr = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(arr) ? arr.filter((x): x is string => typeof x === "string") : []);
  } catch {
    return new Set();
  }
}

const ROUTINE = [
  { d: "روز ۱–۱۰", t: "باند ۱، ۱۰ واژه در روز", s: "ضمیرها، فعل‌های کمکی و پرکاربردترین فعل‌ها؛ هر واژه را با مثال بلند بخوان." },
  { d: "روز ۱۱–۲۰", t: "باند ۱ را مرور کن + باند ۲", s: "واژه‌هایی که بلد نیستی را دوباره گوش بده و در جملهٔ خودت به کار ببر." },
  { d: "روز ۲۱–۳۰", t: "باند ۲، ۱۰ واژه در روز", s: "خانه، غذا، زمان و مدرسه؛ هم‌زمان از صفحهٔ دیکته و ترجمه هم تمرین بگیر." },
  { d: "روز ۳۱–۴۰", t: "باند ۳، ۱۰ واژه در روز", s: "احساس‌ها، صفت‌ها و فعل‌های پرکاربرد؛ با فلش‌کارت لایتنر مرور کن." },
  { d: "روز ۴۱–۵۰", t: "باند ۴، ۱۰ واژه در روز", s: "واژه‌های قدرت C1/C2؛ هر کدام را در یک جملهٔ رسمی یا متن کوتاه در تصحیح‌گر به کار ببر." },
  { d: "روز ۵۱–۶۰", t: "باند ۵، ۱۰ واژه در روز", s: "واژه‌های روانی و تعامل: مذاکره، ایمیل، احساس دقیق و قیدهای لحن؛ هر روز ۳ واژه را در جملهٔ خودت به کار ببر." },
  { d: "روز ۶۱–۷۰", t: "باند ۶، ۱۰ واژه در روز", s: "خانه، خرید، سفر، فناوری روزمره و مدرسه؛ هر واژه را در یک موقعیت واقعی (خرید، آشپزخانه، مدرسه) به کار ببر." },
  { d: "پس از آن", t: "تکرار و کاربرد", s: "هر روز ۵ واژهٔ این فهرست را در یک جملهٔ تازه در تصحیح‌گر نوشته به کار ببر." },
];

export default function CoreWordsPage() {
  const raw = useStoredValue(KNOWN_KEY);
  const known = useMemo(() => readKnown(raw), [raw]);
  const [band, setBand] = useState<1 | 2 | 3 | 4 | 5 | 6 | 0>(0);
  const [q, setQ] = useState("");
  const [onlyNew, setOnlyNew] = useState(false);
  const [dueOnly, setDueOnly] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);
  const [reviewCards, setReviewCards] = useState<CoreWord[]>([]);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [reviewFlipped, setReviewFlipped] = useState(false);

  const toggle = (w: CoreWord) => {
    const next = new Set(known);
    const adding = !next.has(w.en);
    if (adding) { next.add(w.en); addXP(2); } else { next.delete(w.en); }
    writeStored(KNOWN_KEY, JSON.stringify([...next]));
    // Keep a parallel SRS schedule (keyed vw:<word>) without touching lf_core_known.
    leitnerReview(`vw:${w.en}`, adding);
  };

  const startReview = () => {
    const due = CORE_WORDS.filter((w) => isDue(`vw:${w.en}`));
    // Cap to a manageable session size.
    const capped = shuffle(due).slice(0, 20);
    setReviewCards(capped);
    setReviewIndex(0);
    setReviewFlipped(false);
    setReviewMode(true);
  };

  const exitReview = () => {
    setReviewMode(false);
    setReviewCards([]);
    setReviewIndex(0);
    setReviewFlipped(false);
  };

  const markReview = (ok: boolean) => {
    const w = reviewCards[reviewIndex];
    if (!w) return;
    leitnerReview(`vw:${w.en}`, ok);
    if (ok && !known.has(w.en)) {
      const next = new Set(known);
      next.add(w.en);
      writeStored(KNOWN_KEY, JSON.stringify([...next]));
      addXP(2);
    }
    setReviewFlipped(false);
    setTimeout(() => {
      setReviewIndex((x) => x + 1);
    }, 150);
  };

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return CORE_WORDS.filter((w) => {
      if (band && w.band !== band) return false;
      if (onlyNew && known.has(w.en)) return false;
      if (dueOnly) {
        const key = `vw:${w.en}`;
        const entry = getLeitner()[key];
        if (!entry) return false; // only reviewed words can be "due"
        if (!isDue(key)) return false;
      }
      if (!needle) return true;
      return w.en.toLowerCase().includes(needle) || w.fa.includes(q.trim()) || w.exEn.toLowerCase().includes(needle);
    });
  }, [band, q, onlyNew, known]);

  const pct = Math.round((known.size / CORE_WORDS.length) * 100);

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <div className="rounded-3xl bg-gradient-to-l from-indigo-600 via-blue-600 to-sky-500 text-white p-6 sm:p-8 shadow-xl">
        <div className="text-xs font-black opacity-80 mb-2">از صفر تا صد • گام نخست</div>
        <h1 className="text-2xl sm:text-3xl font-black">{faNum(CORE_WORDS.length)} واژهٔ طلایی انگلیسی</h1>
        <p className="mt-2 text-sm sm:text-base opacity-95 leading-relaxed">
          {faNum(CORE_BANDS.length)} باند، از «من / تو / هستم» تا واژه‌های قدرت C1/C2، واژه‌های روانیِ مکالمه و ایمیل، و باند تازهٔ خانه، خرید و مدرسه. هر واژه با تلفظ، معنی و یک جملهٔ کوتاه؛ تیک «بلدم» بزن تا مسیرت را ببینی.
        </p>
        <div className="mt-5 flex items-center gap-3 flex-wrap">
          <div className="flex-1 min-w-[180px] bg-white/15 rounded-2xl p-3">
            <div className="flex justify-between text-xs font-black mb-1.5">
              <span>پیشرفت تو</span><span>{faNum(known.size)} / {faNum(CORE_WORDS.length)} ({faNum(pct)}٪)</span>
            </div>
            <div className="h-2.5 bg-white/25 rounded-full overflow-hidden">
              <div className="h-full bg-amber-300 rounded-full transition-all" style={{ width: `${pct}%` }} />
            </div>
          </div>
          <Link href="/flashcards" className="px-4 py-2.5 rounded-xl bg-white text-indigo-700 text-xs font-black whitespace-nowrap">🃏 مرور فلش‌کارت</Link>
          <button onClick={startReview} className="px-4 py-2.5 rounded-xl bg-amber-300 text-indigo-900 text-xs font-black whitespace-nowrap hover:bg-amber-200">🧠 مرور SRS واژگان</button>
        </div>
      </div>

      <div className="mt-6 bg-white border border-slate-200 rounded-2xl p-4">
        <div className="text-xs font-black text-slate-500 mb-2">برنامهٔ ۷۰ روزه برای تسلط بر واژه‌های طلایی</div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {ROUTINE.map((r) => (
            <div key={r.d} className="rounded-xl bg-slate-50 border border-slate-100 p-3">
              <div className="text-[11px] font-black text-indigo-600">{r.d}</div>
              <div className="text-[13px] font-black text-slate-800 mt-0.5">{r.t}</div>
              <div className="text-[11px] text-slate-500 mt-1 leading-relaxed">{r.s}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2 items-center">
        <button type="button" onClick={() => setBand(0)} className={`px-3 py-2 rounded-xl text-xs font-black ${band === 0 ? "bg-indigo-600 text-white" : "bg-white border border-slate-200 text-slate-600"}`}>همه ({faNum(CORE_WORDS.length)})</button>
        {CORE_BANDS.map((b) => {
          const total = CORE_WORDS.filter((w) => w.band === b.id).length;
          const done = CORE_WORDS.filter((w) => w.band === b.id && known.has(w.en)).length;
          return (
            <button key={b.id} type="button" onClick={() => setBand(b.id)} className={`px-3 py-2 rounded-xl text-xs font-black ${band === b.id ? "bg-indigo-600 text-white" : "bg-white border border-slate-200 text-slate-600"}`}>
              {b.label} • {faNum(done)}/{faNum(total)}
            </button>
          );
        })}
        <label className="mr-auto flex items-center gap-2 text-xs font-black text-slate-600 cursor-pointer select-none">
          <input type="checkbox" checked={onlyNew} onChange={(e) => setOnlyNew(e.target.checked)} className="accent-indigo-600 w-4 h-4" />
          فقط بلد نیستم
        </label>
        <label className="flex items-center gap-2 text-xs font-black text-slate-600 cursor-pointer select-none">
          <input type="checkbox" checked={dueOnly} onChange={(e) => setDueOnly(e.target.checked)} className="accent-indigo-600 w-4 h-4" />
          فقط سررسیده‌ها (SRS)
        </label>
      </div>

      <div className="mt-3 flex gap-2">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="جستجو: واژه، معنای فارسی یا جمله…" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
      </div>

      <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {list.map((w) => {
          const isKnown = known.has(w.en);
          return (
            <div key={w.en} className={`rounded-2xl border p-4 transition ${isKnown ? "bg-emerald-50/60 border-emerald-200" : "bg-white border-slate-200 hover:border-indigo-200"}`}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-lg font-black text-slate-900" dir="ltr">{w.en}</div>
                  <div className="text-[11px] text-slate-400 font-mono" dir="ltr">{w.ph}</div>
                </div>
                <button type="button" onClick={() => toggle(w)} title="بلدم" className={`px-2.5 py-1.5 rounded-xl text-[11px] font-black whitespace-nowrap ${isKnown ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-500 hover:bg-indigo-100 hover:text-indigo-700"}`}>
                  {isKnown ? "✓ بلدم" : "+ بلدم"}
                </button>
              </div>
              <div className="mt-2 text-sm font-bold text-indigo-700">{w.fa}</div>
              <div className="mt-2 text-xs text-slate-600 leading-relaxed" dir="ltr">{w.exEn}</div>
              <div className="mt-2 flex items-center justify-between gap-2">
                <span className="text-[10px] font-black text-slate-400">باند {faNum(w.band)}</span>
                <SpeakButtons text={w.en} variant="plain" />
              </div>
            </div>
          );
        })}
      </div>
      {!list.length && <div className="mt-6 text-center text-sm text-slate-500">هیچ واژه‌ای پیدا نشد. فیلتر یا جستجو را عوض کن.</div>}

      <div className="mt-8 grid sm:grid-cols-3 gap-3">
        <Link href="/dictation" className="rounded-2xl border border-sky-200 bg-sky-50 p-4 text-sm font-black text-sky-800 hover:bg-sky-100">🎧 دیکتهٔ شنیداری ←</Link>
        <Link href="/translate" className="rounded-2xl border border-teal-200 bg-teal-50 p-4 text-sm font-black text-teal-800 hover:bg-teal-100">🔁 تمرین ترجمه ←</Link>
        <Link href="/speaking" className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm font-black text-amber-800 hover:bg-amber-100">🎤 تمرین صحبت با تشخیص گفتار ←</Link>
      </div>
      {reviewMode && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="مرور SRS واژگان">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <div className="text-sm font-black text-slate-700">🧠 مرور SRS واژگان</div>
              <button onClick={exitReview} className="text-slate-400 hover:text-slate-700 text-xl" aria-label="بستن">✕</button>
            </div>
            {reviewCards.length === 0 && (
              <div className="text-center text-sm text-slate-500 py-8">هیچ واژهٔ سررسیده‌ای نیست. بعداً دوباره بیا.</div>
            )}
            {reviewCards.length > 0 && reviewIndex >= reviewCards.length && (
              <div className="text-center py-8">
                <div className="text-2xl mb-2">🎉</div>
                <div className="text-sm font-black text-slate-700">مرور امروز تمام شد!</div>
                <button onClick={exitReview} className="mt-4 px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-black">بستن</button>
              </div>
            )}
            {reviewCards.length > 0 && reviewIndex < reviewCards.length && (() => {
              const w = reviewCards[reviewIndex];
              return (
                <div>
                  <div className="text-[11px] font-black text-slate-400 mb-2">{reviewIndex + 1} / {reviewCards.length}</div>
                  <div className="rounded-2xl bg-indigo-50 border border-indigo-100 p-5 text-center">
                    <div className="text-2xl font-black text-slate-900" dir="ltr">{w.en}</div>
                    <div className="text-xs text-slate-400 font-mono mt-1" dir="ltr">{w.ph}</div>
                    {reviewFlipped && (
                      <>
                        <div className="mt-3 text-base font-bold text-indigo-700">{w.fa}</div>
                        <div className="mt-2 text-xs text-slate-600 leading-relaxed" dir="ltr">{w.exEn}</div>
                      </>
                    )}
                  </div>
                  <div className="mt-3 flex justify-center">
                    <SpeakButtons text={w.en} variant="plain" />
                  </div>
                  {!reviewFlipped ? (
                    <button onClick={() => setReviewFlipped(true)} className="mt-4 w-full px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-black">نمایش معنی</button>
                  ) : (
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      <button onClick={() => markReview(false)} className="px-4 py-2.5 rounded-xl bg-rose-500 text-white text-sm font-black">نمی‌دانم</button>
                      <button onClick={() => markReview(true)} className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-black">بلدم</button>
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </main>
  );
}
