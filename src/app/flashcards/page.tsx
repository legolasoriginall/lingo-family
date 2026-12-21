"use client";
import { useEffect, useState } from "react";
import { SEED_BOOKS } from "@/lib/family-data";
import { speak, addXP, shuffle } from "@/lib/client";

type Card = { en: string; fa: string; ph: string; exEn: string; emoji: string; book: string };

export default function Flashcards() {
  const [cards, setCards] = useState<Card[]>([]);
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [level, setLevel] = useState("all");
  const [streak, setStreak] = useState(0);

  const build = (lv: string) => {
    const all: Card[] = [];
    SEED_BOOKS.forEach((b) => {
      if (lv !== "all" && b.slug !== lv) return;
      b.units.forEach((u) => u.vocab.forEach((v) => all.push({ en: v.en, fa: v.fa, ph: v.ph, exEn: v.exEn, emoji: v.emoji, book: b.titleFa })));
    });
    setCards(shuffle(all));
    setI(0); setFlipped(false);
  };
  useEffect(() => { build("all"); }, []);

  const c = cards[i % (cards.length || 1)];
  const mark = (ok: boolean) => {
    if (ok) { addXP(5); setStreak((s) => s + 1); } else setStreak(0);
    setFlipped(false);
    setTimeout(() => setI((x) => x + 1), 120);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🃏 فلش‌کارت هوشمند</h1>
      <p className="text-center text-slate-500 text-sm mt-1">سیستم لایتنر: بلدی ← امتیاز بگیر • سخته ← دوباره می‌بینی</p>
      <div className="mt-4 flex gap-2 justify-center flex-wrap text-xs font-black">
        <button onClick={() => { setLevel("all"); build("all"); }} className={`px-4 py-2 rounded-full border ${level === "all" ? "btn-magic text-white" : "bg-white"}`}>🌍 همه ({SEED_BOOKS.reduce((s, b) => s + b.units.length * 8, 0)})</button>
        {SEED_BOOKS.map((b) => (
          <button key={b.slug} onClick={() => { setLevel(b.slug); build(b.slug); }} className={`px-4 py-2 rounded-full border ${level === b.slug ? "btn-magic text-white" : "bg-white"}`}>{b.titleFa}</button>
        ))}
      </div>
      {c && (
        <div className="mt-6">
          <div className="flex justify-between text-xs font-black text-slate-500"><span>کارت {i + 1} از {cards.length}</span><span>🔥 زنجیره: {streak}</span></div>
          <div className="mt-2 h-2 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-l from-emerald-400 to-teal-500 transition-all" style={{ width: `${((i + 1) / cards.length) * 100}%` }} /></div>
          <div className={`flip mt-4 ${flipped ? "flipped" : ""}`} onClick={() => setFlipped(!flipped)}>
            <div className="flip-inner relative h-80">
              <div className="flip-face absolute inset-0 rounded-[2rem] bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 text-white grid place-items-center cursor-pointer shadow-2xl">
                <div className="text-center p-6">
                  <div className="text-7xl anim-floaty">{c.emoji}</div>
                  <div className="font-en font-black text-4xl mt-3">{c.en}</div>
                  <div className="font-en text-white/60 text-sm mt-1">{c.ph}</div>
                  <div className="mt-3 inline-flex gap-2">
                    <button onClick={(e) => { e.stopPropagation(); speak(c.en, "en-US"); }} className="px-4 py-1.5 rounded-full bg-white/20 text-xs font-black">🇺🇸 پخش</button>
                    <button onClick={(e) => { e.stopPropagation(); speak(c.en, "en-GB"); }} className="px-4 py-1.5 rounded-full bg-white/20 text-xs font-black">🇬🇧 پخش</button>
                  </div>
                  <div className="text-[11px] mt-3 text-white/60">بزن تا معنی را ببینی 👆 • {c.book}</div>
                </div>
              </div>
              <div className="flip-face flip-back absolute inset-0 rounded-[2rem] bg-white border-4 border-amber-200 grid place-items-center cursor-pointer shadow-2xl">
                <div className="text-center p-6">
                  <div className="font-black text-4xl">{c.fa}</div>
                  <div className="font-en text-slate-500 mt-2" dir="ltr">“{c.exEn}”</div>
                  <button onClick={(e) => { e.stopPropagation(); speak(c.exEn); }} className="mt-3 px-4 py-1.5 rounded-full bg-amber-100 text-xs font-black">🔊 پخش مثال</button>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <button onClick={() => mark(false)} className="py-3.5 rounded-2xl bg-rose-100 text-rose-700 font-black">😅 سخته، دوباره (+۰)</button>
            <button onClick={() => mark(true)} className="py-3.5 rounded-2xl bg-emerald-500 text-white font-black shadow-lg">😎 بلدم! (+۵ XP)</button>
          </div>
          <div className="mt-4 rounded-2xl bg-indigo-50 border border-indigo-100 p-4 text-[13px] leading-7">💡 <b>روش علمی:</b> هر کارت را با صدای بلند ۳ بار تکرار کن، بعد برای خودت یک جمله بساز. کلماتی که «سخته» می‌زنی در همین جلسه دوباره برمی‌گردند!</div>
        </div>
      )}
    </div>
  );
}
