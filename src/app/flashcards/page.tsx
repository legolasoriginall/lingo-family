"use client";
import { useEffect, useMemo, useState } from "react";
import { SEED_BOOKS } from "@/lib/family-data";
import { speak, addXP, shuffle, syncWord } from "@/lib/client";
import { getLeitner, leitnerReview, isDue, LEITNER_GAPS } from "@/lib/advanced";

type Card = { key: string; en: string; fa: string; ph: string; exEn: string; emoji: string; book: string };

const BOX_NAMES = ["🆕 جدید", "📦 جعبه ۱", "📦 جعبه ۲", "📦 جعبه ۳", "📦 جعبه ۴", "🏆 حفظ شده"];
type Dir = "en2fa" | "fa2en";

export default function Flashcards() {
  const [level, setLevel] = useState("all");
  const [mode, setMode] = useState<"due" | "all">("due");
  const [cards, setCards] = useState<Card[]>([]);
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [streak, setStreak] = useState(0);
  const [ver, setVer] = useState(0);
  const [dir, setDir] = useState<Dir>("en2fa");

  const build = (lv: string, m: string) => {
    const all: Card[] = [];
    SEED_BOOKS.forEach((b) => {
      if (lv !== "all" && b.slug !== lv) return;
      b.units.forEach((u) => u.vocab.forEach((v) => all.push({ key: `${b.slug}:${v.en}`, en: v.en, fa: v.fa, ph: v.ph, exEn: v.exEn, emoji: v.emoji, book: b.titleFa })));
    });
    const leit = getLeitner();
    const withDue = all.map((c) => ({ c, due: !leit[c.key] || Date.now() >= (leit[c.key]?.next ?? 0), box: leit[c.key]?.box ?? 0 }));
    const filtered = m === "due" ? withDue.filter((x) => x.due) : withDue;
    const sorted = filtered.sort((a, b) => a.box - b.box);
    setCards(shuffle(sorted.map((x) => x.c)));
    setI(0); setFlipped(false);
  };

  useEffect(() => { build(level, mode); }, [ver]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === " ") { e.preventDefault(); setFlipped((f) => !f); }
      if (e.key === "ArrowLeft") mark(false);
      if (e.key === "ArrowRight") mark(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const c = cards[i % (cards.length || 1)];
  const leit = useMemo(() => getLeitner(), [ver, i]);
  const dueCount = useMemo(() => {
    let n = 0;
    SEED_BOOKS.forEach((b) => b.units.forEach((u) => u.vocab.forEach((v) => { if (isDue(`${b.slug}:${v.en}`)) n++; })));
    return n;
  }, [ver]);

  const mark = (ok: boolean) => {
    if (!c) return;
    const nb = leitnerReview(c.key, ok);
    syncWord(c.en, ok);
    if (ok) { addXP(nb >= 5 ? 15 : 5); setStreak((s) => s + 1); } else setStreak(0);
    setFlipped(false);
    setTimeout(() => { setI((x) => x + 1); setVer((v) => v + 1); }, 150);
  };

  const boxCounts = useMemo(() => {
    const counts = [0, 0, 0, 0, 0, 0];
    const l = getLeitner();
    SEED_BOOKS.forEach((b) => b.units.forEach((u) => u.vocab.forEach((v) => {
      if (level !== "all" && b.slug !== level) return;
      counts[l[`${b.slug}:${v.en}`]?.box ?? 0]++;
    })));
    return counts;
  }, [ver, level]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🃏 فلش‌کارت هوشمند لایتنر</h1>
      <p className="text-center text-slate-500 text-sm mt-1">۵ جعبه واقعی با فاصله‌گذاری هوشمند • ⏳ {dueCount} کارت سررسیده امروز • کلید Space برای چرخش، ← → برای نمره</p>
      <div className="mt-4 flex gap-2 justify-center">
        <button onClick={() => { setMode("due"); setVer((v) => v + 1); setTimeout(() => build(level, "due"), 0); }} className={`px-5 py-2 rounded-full text-xs font-black border ${mode === "due" ? "btn-magic text-white" : "bg-white"}`}>⏳ فقط سررسیده‌ها</button>
        <button onClick={() => { setMode("all"); setTimeout(() => build(level, "all"), 0); }} className={`px-5 py-2 rounded-full text-xs font-black border ${mode === "all" ? "btn-magic text-white" : "bg-white"}`}>🌍 همه کارت‌ها</button>
      </div>
      <div className="mt-2 flex gap-2 justify-center">
        <button onClick={() => setDir("en2fa")} className={`px-5 py-2 rounded-full text-xs font-black border ${dir === "en2fa" ? "bg-indigo-600 text-white" : "bg-white"}`}>🔤 انگلیسی → فارسی</button>
        <button onClick={() => setDir("fa2en")} className={`px-5 py-2 rounded-full text-xs font-black border ${dir === "fa2en" ? "bg-indigo-600 text-white" : "bg-white"}`}>🔤 فارسی → انگلیسی (سخت‌تر!)</button>
      </div>
      <div className="mt-3 flex gap-1.5 justify-center flex-wrap">
        {boxCounts.map((n, b) => (
          <span key={b} className="text-[10px] font-black bg-white border rounded-full px-2.5 py-1">{BOX_NAMES[b]}: {n}</span>
        ))}
      </div>
      <div className="mt-3 max-w-xl mx-auto bg-white border rounded-2xl p-3 shadow">
        <div className="text-[11px] font-black text-slate-500 mb-2">📊 توزیع حافظه‌ات (هرچه بیشتر سمت راست، بهتر!)</div>
        <div className="flex items-end justify-center gap-1.5 h-16">
          {boxCounts.map((n, b) => {
            const mx = Math.max(1, ...boxCounts);
            return (
              <div key={b} className="flex flex-col items-center gap-1 flex-1">
                <div className="text-[10px] font-black font-en">{n}</div>
                <div className="chart-bar w-full rounded-t-lg" style={{ height: `${Math.max(5, (n / mx) * 44)}px`, background: b === 5 ? "linear-gradient(180deg,#fbbf24,#f59e0b)" : b === 0 ? "linear-gradient(180deg,#fda4af,#f43f5e)" : "linear-gradient(180deg,#a5b4fc,#6366f1)" }} />
                <div className="text-[9px] font-bold text-slate-400">جعبه {b}</div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-3 flex gap-2 justify-center flex-wrap text-xs font-black">
        <button onClick={() => { setLevel("all"); setTimeout(() => build("all", mode), 0); }} className={`px-4 py-2 rounded-full border ${level === "all" ? "btn-magic text-white" : "bg-white"}`}>🌍 همه</button>
        {SEED_BOOKS.map((b) => (
          <button key={b.slug} onClick={() => { setLevel(b.slug); setTimeout(() => build(b.slug, mode), 0); }} className={`px-4 py-2 rounded-full border ${level === b.slug ? "btn-magic text-white" : "bg-white"}`}>{b.titleFa}</button>
        ))}
      </div>
      {!cards.length ? (
        <div className="mt-8 bg-emerald-50 border border-emerald-200 rounded-3xl p-8 text-center">
          <div className="text-5xl">🎉</div>
          <div className="font-black text-xl mt-2">هیچ کارت سررسیده‌ای نیست!</div>
          <p className="text-sm text-slate-500 mt-1">مغزت استراحت می‌خواهد 🧠 — فردا برگرد یا حالت «همه کارت‌ها» را بزن. فاصله بعدی: {LEITNER_GAPS.slice(1).join("، ")} روز.</p>
        </div>
      ) : c && (
        <div className="mt-6">
          <div className="flex justify-between text-xs font-black text-slate-500"><span>کارت {i + 1} از {cards.length} • {BOX_NAMES[leit[c.key]?.box ?? 0]}</span><span>🔥 {streak} • ⭐ XP</span></div>
          <div className="mt-2 h-2 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-l from-emerald-400 to-teal-500 transition-all" style={{ width: `${((i + 1) / cards.length) * 100}%` }} /></div>
          <div className={`flip mt-4 ${flipped ? "flipped" : ""}`} onClick={() => setFlipped(!flipped)}>
            <div className="flip-inner relative h-80">
              <div className="flip-face absolute inset-0 rounded-[2rem] bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 text-white grid place-items-center cursor-pointer shadow-2xl">
                <div className="text-center p-6">
                  <div className="text-7xl anim-floaty">{c.emoji}</div>
                  {dir === "en2fa" ? (
                    <><div className="font-en font-black text-4xl mt-3">{c.en}</div><div className="font-en text-white/60 text-sm mt-1">{c.ph}</div></>
                  ) : (
                    <><div className="font-black text-4xl mt-3">{c.fa}</div><div className="text-white/60 text-xs mt-1 font-bold">به انگلیسی بگو! 🗣️</div></>
                  )}
                  <div className="mt-3 inline-flex gap-2">
                    <button onClick={(e) => { e.stopPropagation(); speak(c.en, "en-US"); }} className="px-4 py-1.5 rounded-full bg-white/20 text-xs font-black">🇺🇸 پخش</button>
                    <button onClick={(e) => { e.stopPropagation(); speak(c.en, "en-GB"); }} className="px-4 py-1.5 rounded-full bg-white/20 text-xs font-black">🇬🇧 پخش</button>
                  </div>
                  <div className="text-[11px] mt-3 text-white/60">Space بزن 👆 • {c.book}</div>
                </div>
              </div>
              <div className="flip-face flip-back absolute inset-0 rounded-[2rem] bg-white border-4 border-amber-200 grid place-items-center cursor-pointer shadow-2xl">
                <div className="text-center p-6">
                  {dir === "en2fa" ? (
                    <><div className="font-black text-4xl">{c.fa}</div><div className="font-en text-slate-500 mt-2" dir="ltr">“{c.exEn}”</div></>
                  ) : (
                    <><div className="font-en font-black text-4xl text-indigo-700">{c.en}</div><div className="font-en text-slate-400 text-sm mt-1">{c.ph}</div></>
                  )}
                  <button onClick={(e) => { e.stopPropagation(); speak(c.exEn); }} className="mt-3 px-4 py-1.5 rounded-full bg-amber-100 text-xs font-black">🔊 پخش مثال</button>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <button onClick={() => mark(false)} className="py-3.5 rounded-2xl bg-rose-100 text-rose-700 font-black">😅 سخته → جعبه ۰</button>
            <button onClick={() => mark(true)} className="py-3.5 rounded-2xl bg-emerald-500 text-white font-black shadow-lg">😎 بلدم! → جعبه بعد (+۵)</button>
          </div>
          <div className="mt-4 rounded-2xl bg-indigo-50 border border-indigo-100 p-4 text-[13px] leading-7">💡 <b>روش لایتنر:</b> کارت درست → جعبه بالاتر و دیرتر برمی‌گردد (۱، ۳، ۷، ۱۴، ۳۰ روز). کارت غلط → برمی‌گردد جعبه صفر و فردا دوباره می‌بینی!</div>
        </div>
      )}
    </div>
  );
}
