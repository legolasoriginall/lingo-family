"use client";
import { useEffect, useMemo, useState } from "react";
import type { SeedBook } from "@/lib/family-types";
import { speak, addXP, shuffle } from "@/lib/client";
import { seededPick, dailySeed, dailyDone, markDailyDone } from "@/lib/advanced";
import { fastReady, wfPick } from "@/lib/fast-engine";
import { ShareButton } from "@/components/extras";
import { useClientValue } from "@/lib/browser";
import { adaptiveQuestionCount, difficultyLabel, getAdaptiveLevel, recordAdaptiveScore, type Difficulty } from "@/lib/adaptive";
import { storySentences, normSentence } from "@/lib/auto-practice";

import { SpeakButtons } from "@/components/speak";
type W = { en: string; fa: string; emoji: string };
type DQ = { qEn: string; qFa: string; options: string[]; answer: number; explainFa: string; bookFa: string; level: number };

export default function GamesClient({ books }: { books: SeedBook[] }) {
  const [game, setGame] = useState<"scramble" | "memory" | "spelling" | "speed" | "daily" | "sentence">("daily");
  const [fastTick, setFastTick] = useState(0);
  useEffect(() => { fastReady().then((ok) => { if (ok) setFastTick(1); }); }, []);
  const sentences: { s: string; book: string; unit: string }[] = useMemo(() => {
    const a: { s: string; book: string; unit: string }[] = [];
    books.forEach((b) => b.units.forEach((u) => storySentences(u.storyEn).forEach((s) => a.push({ s, book: b.titleFa, unit: u.titleFa }))));
    return seededPick(a, 20, "games-sentences");
  }, [books]);
  const words: W[] = useMemo(() => {
    const a: W[] = [];
    books.forEach((b) => b.units.forEach((u) => u.vocab.forEach((v) => a.push({ en: v.en, fa: v.fa, emoji: v.emoji }))));
    return seededPick(a, 12, "games-words");
  }, [books]);
  const [doneToday, setDoneToday] = useState(() => { try { return dailyDone(); } catch { return false; } });
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🎮 پارک بازی واژگان</h1>
      <p className="text-center text-slate-500 text-sm mt-1">بازی کن، XP جمع کن، کلمات را برای همیشه حفظ شو! {doneToday ? "✅ چالش امروز انجام شده" : "🔥 چالش امروز منتظرته!"}</p>
      <div className="mt-4 flex gap-2 justify-center flex-wrap text-sm font-black">
        {[["daily", `📅 چالش روزانه${doneToday ? " ✅" : " 🔥"}`], ["scramble", "🧩 به‌هم‌ریخته"], ["memory", "🧠 حافظه"], ["spelling", "✍️ املا"], ["speed", "⚡ سرعتی"], ["sentence", "🧩 جمله‌سازی"]].map(([k, l]) => (
          <button key={k} onClick={() => setGame(k as typeof game)} className={`px-5 py-2.5 rounded-2xl border ${game === k ? "btn-magic text-white" : "bg-white"}`}>{l}</button>
        ))}
      </div>
      <div className="mt-6">{game === "daily" && <DailyChallenge tick={fastTick} books={books} />}{game === "scramble" && <Scramble words={words} />}{game === "memory" && <Memory words={words.slice(0, 8)} />}{game === "spelling" && <Spelling words={words} />}{game === "speed" && <Speed words={words} />}{game === "sentence" && <SentenceGame sentences={sentences} />}</div>
    </div>
  );
}

function DailyChallenge({ tick, books }: { tick: number; books: SeedBook[] }) {
  const adaptive = useClientValue<Difficulty>(() => getAdaptiveLevel(), "normal");
  const count = adaptiveQuestionCount(5, adaptive);
  const [qs, setQs] = useState<DQ[]>([]);
  const [seed, setSeed] = useState("");
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [fin, setFin] = useState(() => { try { return dailyDone(); } catch { return false; } });
  const [finishedTotal, setFinishedTotal] = useState<number | null>(null);
  useEffect(() => {
    if (fin) return;
    const t = setTimeout(() => {
      const all: DQ[] = [];
      books.forEach((b) => b.units.forEach((u) => u.questions.forEach((q) => all.push({ ...q, bookFa: b.titleFa, level: b.level }))));
      const focused = adaptive === "easy"
        ? all.filter((q) => q.level <= 2)
        : adaptive === "hard"
          ? all.filter((q) => q.level >= 4)
          : all;
      const pool = focused.length >= count ? focused : all;
      const s = dailySeed();
      setSeed(s);
      const idx = wfPick(pool.length, count, s);
      setQs(idx ? idx.map((j) => pool[j]).filter(Boolean).slice(0, count) : seededPick(pool, count, s));
      setI(0);
      setPicked(null);
      setScore(0);
      setFinishedTotal(null);
    }, 0);
    return () => clearTimeout(t);
  }, [tick, books, adaptive, count, fin]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      if (fin) return;
      const n = ["1", "2", "3", "4"].indexOf(e.key);
      const cur = qs[i];
      if (n >= 0 && cur && picked === null && n < cur.options.length) {
        setPicked(n);
        if (n === cur.answer) { setScore((s) => s + 1); addXP(10, "daily"); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  const total = qs.length || count;
  const q = qs[i];
  if (fin) {
    const s = Number(localStorage.getItem("lf_daily_score") || score);
    const finTotal = finishedTotal ?? (Number(localStorage.getItem("lf_daily_total") || 0) || 5);
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-10 text-center max-w-xl mx-auto anim-pop">
        <div className="text-6xl">🏅</div>
        <div className="font-black text-2xl mt-2">چالش امروز تمام شد!</div>
        <div className="mt-2"><span data-testid="adaptive-level" className="inline-block px-3 py-1 rounded-full bg-white border border-emerald-200 text-emerald-800 text-[11px] font-black">🎚️ سطح چالش: {difficultyLabel(adaptive)}</span></div>
        <p className="text-sm text-slate-500 mt-1">نمره‌ات: {s} از {finTotal} • فردا یک چالش جدید می‌آید 🔥 استریکت را نگه دار!</p>
        <div className="mt-4"><ShareButton text={`📅 چالش روزانه لینگو فمیلی: ${s} از ${finTotal} 🏅 رکورد من را بزن!`} /></div>
      </div>
    );
  }
  if (!q) return <div className="bg-white rounded-3xl p-8 border shadow text-center max-w-xl mx-auto text-sm font-black text-slate-400">در حال آماده‌سازی چالش امروز…</div>;
  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 border shadow max-w-xl mx-auto">
      <div className="mb-2 flex justify-end"><span data-testid="adaptive-level" className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-black">🎚️ سطح چالش: {difficultyLabel(adaptive)} • {total} سوال</span></div>
      <div className="flex justify-between text-xs font-black"><span>📅 چالش {seed || "—"} • سوال {i + 1} از {total}</span><span>⭐ {score}</span></div>
      <div className="mt-2 h-2 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-l from-amber-400 to-orange-500" style={{ width: `${((i + 1) / total) * 100}%` }} /></div>
      <div className="mt-3 text-[11px] font-black bg-amber-50 text-amber-800 inline-block px-3 py-1 rounded-full">{q.bookFa}</div>
      <div className="mt-2 font-black">{q.qFa}</div>
      <div className="font-en font-bold" dir="ltr" style={{ textAlign: "left" }}>{q.qEn}</div>
      <div className="mt-3 grid gap-2">
        {q.options.map((op, idx) => (
          <button key={idx} onClick={() => { if (picked !== null) return; setPicked(idx); if (idx === q.answer) { setScore((s) => s + 1); addXP(10, "daily"); } }}
            className={`px-4 py-3 rounded-2xl border-2 text-sm font-bold text-right ${picked !== null && idx === q.answer ? "border-emerald-400 bg-emerald-50" : picked === idx ? "border-rose-400 bg-rose-50" : "border-slate-100 bg-slate-50/50"}`}>{op}</button>
        ))}
      </div>
      {picked !== null && <div className="mt-2 text-[13px] bg-amber-50 border rounded-2xl p-3">💡 {q.explainFa}</div>}
      <button disabled={picked === null} onClick={() => {
        if (i + 1 >= total) {
          try { localStorage.setItem("lf_daily_score", String(score)); localStorage.setItem("lf_daily_total", String(total)); } catch {}
          recordAdaptiveScore(score, total);
          markDailyDone();
          addXP(50, "daily");
          setFinishedTotal(total);
          setFin(true);
        } else { setI((x) => x + 1); setPicked(null); }
      }} className="mt-4 w-full py-3 rounded-2xl btn-magic text-white font-black disabled:opacity-40">{i + 1 >= total ? "🏁 پایان + ۵۰ XP جایزه" : "بعدی ←"}</button>
    </div>
  );
}

function Scramble({ words }: { words: W[] }) {
  const [i, setI] = useState(0);
  const [guess, setGuess] = useState("");
  const [msg, setMsg] = useState("");
  const w = words[i % words.length];
  const scrambled = useMemo(() => shuffle(w.en.replace(/ /g, "").split("")).join(" • "), [w]);
  const check = () => {
    if (guess.trim().toLowerCase() === w.en.toLowerCase()) { setMsg("🎉 آفرین! +۲۰ XP"); addXP(20, "game"); setTimeout(() => { setI((x) => x + 1); setGuess(""); setMsg(""); }, 900); }
    else setMsg("😅 دوباره تلاش کن!");
  };
  return (
    <div className="bg-white rounded-3xl p-8 border shadow text-center max-w-xl mx-auto">
      <div className="text-6xl">{w.emoji}</div>
      <div className="font-black text-lg mt-2">{w.fa} به انگلیسی چی می‌شود؟</div>
      <div className="mt-1">
              <SpeakButtons text={w.en} usLabel="🇺🇸 راهنمایی" gbLabel="🇬🇧 راهنمایی" className="justify-center" />
              <div className="text-[10px] font-bold text-slate-400 mt-0.5">−۵ XP نمی‌گیرد!</div>
            </div>
      <div className="mt-3 font-en font-black text-2xl tracking-widest text-fuchsia-600" dir="ltr">{scrambled}</div>
      <input value={guess} onChange={(e) => setGuess(e.target.value)} onKeyDown={(e) => e.key === "Enter" && check()} placeholder="...کلمه را مرتب بنویس" className="mt-4 w-full px-5 py-3 rounded-2xl border-2 border-indigo-100 font-en font-bold text-center text-lg outline-none focus:border-indigo-400" dir="ltr" />
      <button onClick={check} className="mt-3 w-full py-3 rounded-2xl btn-magic text-white font-black">بررسی ✅</button>
      {msg && <div className="mt-2 font-black text-sm">{msg}</div>}
      <div className="text-xs text-slate-400 font-bold mt-2">کلمه {(i % words.length) + 1} از {words.length}</div>
    </div>
  );
}

function Memory({ words }: { words: W[] }) {
  const deck = useMemo(() => shuffle([...words.map((w) => ({ k: w.en, t: w.en, emoji: w.emoji })), ...words.map((w) => ({ k: w.en, t: w.fa, emoji: w.emoji }))]), [words]);
  const [open, setOpen] = useState<number[]>([]);
  const [done, setDone] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const flip = (idx: number) => {
    if (open.includes(idx) || done.includes(idx) || open.length === 2) return;
    const no = [...open, idx];
    setOpen(no);
    if (no.length === 2) {
      setMoves((m) => m + 1);
      if (deck[no[0]].k === deck[no[1]].k) {
        setTimeout(() => { setDone((d) => [...d, ...no]); setOpen([]); addXP(10, "game"); if (done.length + 2 >= deck.length) addXP(50, "game"); }, 500);
      } else setTimeout(() => setOpen([]), 800);
    }
  };
  return (
    <div className="bg-white rounded-3xl p-6 border shadow">
      <div className="flex justify-between text-sm font-black"><span>حرکت: {moves}</span><span>جفت‌شده: {done.length / 2} از {words.length}</span></div>
      {done.length >= deck.length && <div className="mt-2 text-center font-black text-emerald-600 text-lg anim-pop">🏆 بردی! +۵۰ XP جایزه!</div>}
      <div className="mt-4 grid grid-cols-4 gap-1.5 sm:gap-2.5">
        {deck.map((c, idx) => {
          const vis = open.includes(idx) || done.includes(idx);
          return (
            <button key={idx} onClick={() => flip(idx)} className={`aspect-square rounded-2xl font-black text-[11px] sm:text-sm grid place-items-center border-2 transition overflow-hidden px-0.5 ${vis ? "bg-indigo-50 border-indigo-300" : "bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white text-2xl"}`}>
              {vis ? <span className="leading-tight break-words"><span className="text-xl sm:text-2xl block">{c.emoji}</span>{c.t}</span> : "❓"}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Spelling({ words }: { words: W[] }) {
  const [i, setI] = useState(0);
  const [v, setV] = useState("");
  const [msg, setMsg] = useState("");
  const w = words[i % words.length];
  useEffect(() => { speak(w.en); }, [i, w.en]);
  const check = () => {
    if (v.trim().toLowerCase() === w.en.toLowerCase()) { setMsg("✅ عالی! +۲۰ XP"); addXP(20, "game"); setTimeout(() => { setI((x) => x + 1); setV(""); setMsg(""); }, 900); }
    else setMsg(`❌ درستش: ${w.en}`);
  };
  return (
    <div className="bg-white rounded-3xl p-8 border shadow text-center max-w-xl mx-auto">
      <div className="text-6xl">🎧</div>
      <div className="font-black mt-2">آنچه می‌شنوی را بنویس</div>
      <div className="text-4xl mt-2">{w.emoji} <span className="text-lg font-black">{w.fa}</span></div>
      <SpeakButtons text={w.en} className="mt-3 justify-center" usLabel="🇺🇸 پخش دوباره" gbLabel="🇬🇧 پخش دوباره" />
      <input value={v} onChange={(e) => setV(e.target.value)} onKeyDown={(e) => e.key === "Enter" && check()} className="mt-4 w-full px-5 py-3 rounded-2xl border-2 font-en font-bold text-center text-xl outline-none focus:border-indigo-400" dir="ltr" placeholder="type..." />
      <button onClick={check} className="mt-3 w-full py-3 rounded-2xl btn-magic text-white font-black">بررسی</button>
      {msg && <div className="mt-2 font-black font-en" dir="ltr">{msg}</div>}
    </div>
  );
}

function Speed({ words }: { words: W[] }) {
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(30);
  const w = words[i % words.length];
  const opts = useMemo(() => {
    const others = shuffle(words.filter((x) => x.en !== w.en)).slice(0, 3).map((x) => x.fa);
    return shuffle([w.fa, ...others]);
  }, [words, w.en, w.fa]);
  useEffect(() => {
    if (time <= 0) return;
    const t = setTimeout(() => setTime((x) => x - 1), 1000);
    return () => clearTimeout(t);
  }, [time]);
  if (time <= 0) return <div className="bg-white rounded-3xl p-10 border shadow text-center"><div className="text-6xl">⏰</div><div className="font-black text-2xl mt-2">وقت تمام! امتیاز: {score}</div><button onClick={() => { setScore(0); setI(0); setTime(30); }} className="mt-3 px-6 py-2.5 rounded-2xl btn-magic text-white font-black">🔁 دوباره</button></div>;
  return (
    <div className="bg-white rounded-3xl p-8 border shadow text-center max-w-xl mx-auto">
      <div className="flex justify-between font-black text-sm"><span>⏱️ {time} ثانیه</span><span>⭐ {score}</span></div>
      <div className="text-7xl mt-3">{w.emoji}</div>
      <div className="font-en font-black text-3xl mt-1">{w.en}</div>
      <div className="grid grid-cols-2 gap-2 mt-4">
        {opts.map((o) => (
          <button key={o} onClick={() => { if (o === w.fa) { setScore((s) => s + 1); addXP(5, "game"); } setI((x) => x + 1); }} className="py-3 rounded-2xl bg-slate-50 border-2 hover:border-indigo-400 font-black text-sm">{o}</button>
        ))}
      </div>
    </div>
  );
}

function SentenceGame({ sentences }: { sentences: { s: string; book: string; unit: string }[] }) {
  const [i, setI] = useState(0);
  const [guess, setGuess] = useState("");
  const [msg, setMsg] = useState("");
  const [hint, setHint] = useState(false);
  const cur = sentences[i % sentences.length];
  const words = useMemo(() => shuffle(cur.s.replace(/[.!?]/g, "").split(/\s+/)), [cur]);
  const check = () => {
    if (normSentence(guess) === normSentence(cur.s)) {
      setMsg("🎉 جمله درست شد! +۲۵ XP"); addXP(25, "game");
      setTimeout(() => { setI((x) => x + 1); setGuess(""); setMsg(""); setHint(false); }, 1100);
    } else setMsg("😅 هنوز مرتب نیست — دوباره بچین!");
  };
  return (
    <div className="bg-white rounded-3xl p-8 border shadow text-center max-w-xl mx-auto">
      <div className="font-black">🧩 جمله به‌هم‌ریخته از داستان «{cur.unit}»</div>
      <div className="text-[11px] text-slate-400 font-bold mt-1">📚 {cur.book}</div>
      <div className="mt-3 flex flex-wrap justify-center gap-1.5" dir="ltr">
        {words.map((w, idx) => <span key={idx} className="font-en font-bold bg-indigo-50 border border-indigo-200 rounded-xl px-2.5 py-1.5 text-sm">{w}</span>)}
      </div>
      <div className="mt-2 flex justify-center gap-2">
        <SpeakButtons text={cur.s} usLabel="🇺🇸 گوش بده" gbLabel="🇬🇧 گوش بده" />
        <button onClick={() => setHint(!hint)} className="text-xs font-black px-3 py-1.5 rounded-xl bg-slate-100">💡 {hint ? "مخفی" : "اول کلمه؟"}</button>
      </div>
      {hint && <div className="mt-1 font-en font-black text-indigo-600" dir="ltr">Starts with: “{cur.s.split(/\s+/)[0]}...”</div>}
      <input value={guess} onChange={(e) => setGuess(e.target.value)} onKeyDown={(e) => e.key === "Enter" && check()} placeholder="Type the sentence..." className="mt-4 w-full px-5 py-3 rounded-2xl border-2 border-indigo-100 font-en font-bold text-center outline-none focus:border-indigo-400" dir="ltr" />
      <button onClick={check} className="mt-3 w-full py-3 rounded-2xl btn-magic text-white font-black">بررسی ✅</button>
      {msg && <div className="mt-2 font-black text-sm">{msg}</div>}
      <div className="text-xs text-slate-400 font-bold mt-2">جمله {i + 1} از {sentences.length} • نقطه‌گذاری لازم نیست</div>
    </div>
  );
}
