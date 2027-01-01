"use client";
import { useEffect, useMemo, useState } from "react";
import type { SeedBook } from "@/lib/family-types";
import { WORD_PACKS, PACK_LEVELS } from "@/lib/word-packs";
import { faNum } from "@/lib/fa-num";
import { getLeitner, leitnerReview, LEITNER_GAPS } from "@/lib/advanced";

import { SpeakButtons } from "@/components/speak";
import { addXP, shuffle, syncWord } from "@/lib/client";
import { heroWordCards } from "@/lib/hero-review";

type Card = { key: string; en: string; fa: string; ph: string; exEn: string; emoji: string; label: string; kind: "book" | "pack" | "hero" };
type Source = "books" | "packs" | "hero" | "both";

const BOX_NAMES = ["🆕 جدید", "📦 جعبه ۱", "📦 جعبه ۲", "📦 جعبه ۳", "📦 جعبه ۴", "🏆 حفظ شده"];
type Dir = "en2fa" | "fa2en";

function bookCards(slug: string, books: SeedBook[]): Card[] {
  const out: Card[] = [];
  books.forEach((b) => {
    if (slug !== "all" && b.slug !== slug) return;
    b.units.forEach((u) => u.vocab.forEach((v) => out.push({
      key: `${b.slug}:${v.en}`, en: v.en, fa: v.fa, ph: v.ph, exEn: v.exEn, emoji: v.emoji, label: b.titleFa, kind: "book",
    })));
  });
  return out;
}

function packCards(level: string): Card[] {
  const out: Card[] = [];
  WORD_PACKS.forEach((p) => {
    if (level !== "همه" && p.level !== level) return;
    p.words.forEach((v) => out.push({
      key: `pack:${p.id}:${v.en}`, en: v.en, fa: v.fa, ph: v.ph, exEn: v.exEn, emoji: v.emoji, label: p.titleFa, kind: "pack",
    }));
  });
  return out;
}

function heroCards(): Card[] {
  return heroWordCards().map((v) => ({ ...v, kind: "hero" as const }));
}

function pool(source: Source, book: string, packLevel: string, books: SeedBook[]): Card[] {
  if (source === "books") return bookCards(book, books);
  if (source === "packs") return packCards(packLevel);
  if (source === "hero") return heroCards();
  return [...bookCards("all", books), ...packCards("all"), ...heroCards()];
}

export default function FlashcardsClient({ books }: { books: SeedBook[] }) {
  const [source, setSource] = useState<Source>("books");
  const [level, setLevel] = useState("all");
  const [packLevel, setPackLevel] = useState("همه");
  const [mode, setMode] = useState<"due" | "all">("due");
  const [cards, setCards] = useState<Card[]>([]);
  const [dueCount, setDueCount] = useState(0);
  const [boxCounts, setBoxCounts] = useState<number[]>([0, 0, 0, 0, 0, 0]);
  const [leit, setLeit] = useState<Record<string, { box: number; next: number }>>({});
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [streak, setStreak] = useState(0);
  const [ver, setVer] = useState(0);
  const [dir, setDir] = useState<Dir>("en2fa");

  const build = (src: Source, lv: string, pl: string, m: string) => {
    const all = pool(src, lv, pl, books);
    const saved = getLeitner();
    const withDue = all.map((c) => ({ c, due: !saved[c.key] || Date.now() >= (saved[c.key]?.next ?? 0), box: saved[c.key]?.box ?? 0 }));
    const counts = [0, 0, 0, 0, 0, 0];
    for (const x of withDue) counts[Math.min(5, Math.max(0, x.box))] += 1;
    setLeit(saved);
    setBoxCounts(counts);
    setDueCount(withDue.filter((x) => x.due).length);
    const filtered = m === "due" ? withDue.filter((x) => x.due) : withDue;
    const sorted = filtered.sort((a, b) => a.box - b.box);
    setCards(shuffle(sorted.map((x) => x.c)));
    setI(0); setFlipped(false);
  };

  useEffect(() => { const t = setTimeout(() => build(source, level, packLevel, mode), 0); return () => clearTimeout(t); }, [ver, source, level, packLevel, mode]);

  const c = cards[i % (cards.length || 1)];

  const selection = useMemo(() => pool(source, level, packLevel, books), [source, level, packLevel, books]);

  const mark = (ok: boolean) => {
    if (!c) return;
    const nb = leitnerReview(c.key, ok);
    syncWord(c.en, ok);
    if (ok) { addXP(nb >= 5 ? 15 : 5); setStreak((s) => s + 1); } else setStreak(0);
    setFlipped(false);
    setTimeout(() => { setI((x) => x + 1); setVer((v) => v + 1); }, 150);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === " ") { e.preventDefault(); setFlipped((f) => !f); }
      if (e.key === "ArrowLeft") mark(false);
      if (e.key === "ArrowRight") mark(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const totalCards = selection.length;
  const sourceLabel = source === "books" ? "کتاب‌ها" : source === "packs" ? "بسته‌های موضوعی" : source === "hero" ? "دورهٔ صفر تا صد" : "کتاب‌ها + بسته‌ها + دوره";

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🃏 فلش‌کارت هوشمند لایتنر</h1>
      <p className="text-center text-slate-500 text-sm mt-1">۵ جعبه واقعی با فاصله‌گذاری هوشمند • ⏳ {faNum(dueCount)} کارت سررسیده امروز از {faNum(totalCards)} کارت ({sourceLabel}) • کلید Space برای چرخش، ← → برای نمره</p>

      <div className="mt-4 flex gap-2 justify-center flex-wrap">
        <button onClick={() => setSource("books")} className={`px-5 py-2 rounded-full text-xs font-black border ${source === "books" ? "btn-magic text-white" : "bg-white"}`}>📚 کتاب‌ها</button>
        <button onClick={() => setSource("packs")} className={`px-5 py-2 rounded-full text-xs font-black border ${source === "packs" ? "btn-magic text-white" : "bg-white"}`}>🗂️ بسته‌های موضوعی</button>
        <button data-testid="flashcards-source-hero" onClick={() => setSource("hero")} className={`px-5 py-2 rounded-full text-xs font-black border ${source === "hero" ? "btn-magic text-white" : "bg-white"}`}>🏆 دورهٔ صفر تا صد</button>
        <button onClick={() => setSource("both")} className={`px-5 py-2 rounded-full text-xs font-black border ${source === "both" ? "btn-magic text-white" : "bg-white"}`}>🌍 هر دو</button>
      </div>

      <div className="mt-3 flex gap-2 justify-center">
        <button onClick={() => { setMode("due"); setVer((v) => v + 1); }} className={`px-5 py-2 rounded-full text-xs font-black border ${mode === "due" ? "btn-magic text-white" : "bg-white"}`}>⏳ فقط سررسیده‌ها</button>
        <button onClick={() => { setMode("all"); setVer((v) => v + 1); }} className={`px-5 py-2 rounded-full text-xs font-black border ${mode === "all" ? "btn-magic text-white" : "bg-white"}`}>🌍 همه کارت‌ها</button>
      </div>
      <div className="mt-2 flex gap-2 justify-center">
        <button onClick={() => setDir("en2fa")} className={`px-5 py-2 rounded-full text-xs font-black border ${dir === "en2fa" ? "bg-indigo-600 text-white" : "bg-white"}`}>🔤 انگلیسی → فارسی</button>
        <button onClick={() => setDir("fa2en")} className={`px-5 py-2 rounded-full text-xs font-black border ${dir === "fa2en" ? "bg-indigo-600 text-white" : "bg-white"}`}>🔤 فارسی → انگلیسی (سخت‌تر!)</button>
      </div>

      <div className="mt-3 flex gap-1.5 justify-center flex-wrap">
        {boxCounts.map((n, b) => (
          <span key={b} className="text-[10px] font-black bg-white border rounded-full px-2.5 py-1">{BOX_NAMES[b]}: {faNum(n)}</span>
        ))}
      </div>
      <div className="mt-3 max-w-xl mx-auto bg-white border rounded-2xl p-3 shadow">
        <div className="text-[11px] font-black text-slate-500 mb-2">📊 توزیع حافظه‌ات (هرچه بیشتر سمت راست، بهتر!)</div>
        <div className="flex items-end justify-center gap-1.5 h-16">
          {boxCounts.map((n, b) => {
            const mx = Math.max(1, ...boxCounts);
            return (
              <div key={b} className="flex flex-col items-center gap-1 flex-1">
                <div className="text-[10px] font-black">{faNum(n)}</div>
                <div className="chart-bar w-full rounded-t-lg" style={{ height: `${Math.max(5, (n / mx) * 44)}px`, background: b === 5 ? "linear-gradient(180deg,#fbbf24,#f59e0b)" : b === 0 ? "linear-gradient(180deg,#fda4af,#f43f5e)" : "linear-gradient(180deg,#a5b4fc,#6366f1)" }} />
                <div className="text-[9px] font-bold text-slate-400">جعبه {faNum(b)}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-3 flex gap-2 justify-center flex-wrap text-xs font-black">
        {source === "books" && (
          <>
            <button onClick={() => setLevel("all")} className={`px-4 py-2 rounded-full border ${level === "all" ? "btn-magic text-white" : "bg-white"}`}>🌍 همه</button>
            {books.map((b) => (
              <button key={b.slug} onClick={() => setLevel(b.slug)} className={`px-4 py-2 rounded-full border ${level === b.slug ? "btn-magic text-white" : "bg-white"}`}>{b.titleFa}</button>
            ))}
          </>
        )}
        {source === "packs" && (
          <>
            {PACK_LEVELS.map((l) => (
              <button key={l} onClick={() => setPackLevel(l)} className={`px-4 py-2 rounded-full border ${packLevel === l ? "btn-magic text-white" : "bg-white"}`}>{l === "همه" ? "🌍 همه" : l}</button>
            ))}
          </>
        )}
        {source === "both" && (
          <span className="px-4 py-2 rounded-full border bg-white text-slate-500">{faNum(WORD_PACKS.length)} بستهٔ موضوعی + {faNum(books.length)} کتاب — همه در یک صف مرور</span>
        )}
      </div>

      {!cards.length ? (
        <div className="mt-8 bg-emerald-50 border border-emerald-200 rounded-3xl p-8 text-center">
          <div className="text-5xl">🎉</div>
          <div className="font-black text-xl mt-2">هیچ کارت سررسیده‌ای نیست!</div>
          <p className="text-sm text-slate-500 mt-1">مغزت استراحت می‌خواهد 🧠 — فردا برگرد یا حالت «همه کارت‌ها» را بزن. فاصله بعدی: {LEITNER_GAPS.slice(1).map(faNum).join("، ")} روز.</p>
        </div>
      ) : c && (
        <div className="mt-6">
          <div className="flex justify-between text-xs font-black text-slate-500"><span>کارت {faNum(i + 1)} از {faNum(cards.length)} • {BOX_NAMES[leit[c.key]?.box ?? 0]}</span><span>🔥 {faNum(streak)} • ⭐ XP</span></div>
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
                  <div className="mt-3 inline-flex">
                    <SpeakButtons text={c.en} variant="ghost" stopPropagation usLabel="🇺🇸 پخش" gbLabel="🇬🇧 پخش" />
                  </div>
                  <div className="text-[11px] mt-3 text-white/60">{c.kind === "pack" ? "🗂️ " : "📚 "}{c.label} • Space بزن 👆</div>
                </div>
              </div>
              <div className="flip-face flip-back absolute inset-0 rounded-[2rem] bg-white border-4 border-amber-200 grid place-items-center cursor-pointer shadow-2xl">
                <div className="text-center p-6">
                  {dir === "en2fa" ? (
                    <><div className="font-black text-4xl">{c.fa}</div><div className="font-en text-slate-500 mt-2" dir="ltr">“{c.exEn}”</div></>
                  ) : (
                    <><div className="font-en font-black text-4xl text-indigo-700">{c.en}</div><div className="font-en text-slate-400 text-sm mt-1">{c.ph}</div></>
                  )}
                  <SpeakButtons text={c.exEn} stopPropagation className="mt-3" usLabel="🇺🇸 پخش مثال" gbLabel="🇬🇧 پخش مثال" />
                </div>
              </div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <button onClick={() => mark(false)} className="py-3.5 rounded-2xl bg-rose-100 text-rose-700 font-black">😅 سخته → جعبه ۰</button>
            <button onClick={() => mark(true)} className="py-3.5 rounded-2xl bg-emerald-500 text-white font-black shadow-lg">😎 بلدم! → جعبه بعد (+۵)</button>
          </div>
          <div className="mt-4 rounded-2xl bg-indigo-50 border border-indigo-100 p-4 text-[13px] leading-7">💡 <b>روش لایتنر:</b> کارت درست → جعبه بالاتر و دیرتر برمی‌گردد (۱، ۳، ۷، ۱۴، ۳۰ روز). کارت غلط → برمی‌گردد جعبه صفر و فردا دوباره می‌بینی! واژه‌های کتاب‌ها و بسته‌های موضوعی هر کدام صف خودشان را دارند و در حالت «هر دو» با هم مرور می‌شوند.</div>
        </div>
      )}
    </div>
  );
}
