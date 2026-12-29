"use client";
import { useState, useRef, useCallback, useEffect, useMemo } from "react";
import Link from "next/link";
import { SpeakButtons } from "@/components/speak";
import { STATS, faNum } from "@/lib/stats";
import { readStored } from "@/lib/browser";
import {
  KIDS_BADGES_KEY,
  bumpKidsBadges,
  parseKidsBadges,
  recordKidsQuizAnswer,
  recordKidsMatchAnswer,
  recordKidError,
  loadKidsStats,
  type KidsMatchTopic,
} from "@/lib/kids-progress";
import {
  KIDS_ALPHABET, KIDS_NUMBERS, KIDS_ORDINALS, KIDS_COLORS, KIDS_DAYS, KIDS_MONTHS,
  KIDS_SHAPES, KIDS_FAMILY, KIDS_PHRASES, KIDS_POEMS,
} from "@/lib/kids";

function shuffle<T>(arr: T[], seed = 1): T[] {
  const a = [...arr];
  let s = seed || 1;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    const j = s % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
// Per-topic seed so topics with equal-length names shuffle differently.
function topicSeed(topic: string, salt = 0): number {
  let h = salt || 1;
  for (let i = 0; i < topic.length; i++) h = (h * 31 + topic.charCodeAt(i)) >>> 0;
  return h || 1;
}

export default function KidsPage() {
  const [mounted, setMounted] = useState(false);
  const [badges, setBadges] = useState(0);
  useEffect(() => {
    setMounted(true); // eslint-disable-line react-hooks/set-state-in-effect
    const refresh = () => setBadges(parseKidsBadges(readStored(KIDS_BADGES_KEY)));
    refresh();
    const handler = () => refresh();
    window.addEventListener("storage", handler);
    window.addEventListener("lf:browser-store", handler);
    return () => {
      window.removeEventListener("storage", handler);
      window.removeEventListener("lf:browser-store", handler);
    };
  }, []);

  // ----- Multiple-choice quiz (colors) -----
  const colorItems = KIDS_COLORS;
  const mcQuestions = colorItems.slice(0, 8).map((c, idx) => {
    const distractors = colorItems.filter((x) => x.en !== c.en).slice(idx % (colorItems.length - 1), idx % (colorItems.length - 1) + 3).map((x) => x.fa);
    const opts = mounted ? shuffle([c.fa, ...distractors.slice(0, 3)], idx + 1) : [c.fa, ...distractors.slice(0, 3)];
    return { en: c.en, correct: c.fa, opts };
  });
  const [mcIndex, setMcIndex] = useState(0);
  const [mcScore, setMcScore] = useState(0);
  const [mcSelected, setMcSelected] = useState<string | null>(null);
  const [mcDone, setMcDone] = useState(false);
  const [mcHint, setMcHint] = useState(false);
  const [mcAwarded, setMcAwarded] = useState(false);
  const [matchAwarded, setMatchAwarded] = useState(false);
  useEffect(() => {
    try {
      setCbMode(localStorage.getItem("lf_kids_cb") === "1");
      const raw = localStorage.getItem("lf_kids_streak");
      const s = raw ? JSON.parse(raw) : {};
      let fr = Number(localStorage.getItem("lf_kids_freeze") || 0);
      if (!localStorage.getItem("lf_kids_freeze")) { fr = 1; localStorage.setItem("lf_kids_freeze", "1"); }
      setFreeze(fr);
      const today = new Date().toISOString().slice(0, 10);
      if (s && s.lastDate === today) { setStreak(s.streak || 0); setDailyDone(true); }
      else { setStreak(s?.streak || 0); setDailyDone(false); }
    } catch {}
  }, []);
  const mcStartRef = useRef<number | null>(null);
  const matchStartRef = useRef<number | null>(null);
  const roundErrorsRef = useRef(0);
  const mcQ = mcQuestions[mcIndex];
  const handleMc = (opt: string) => {
    if (mcSelected) return;
    if (mcStartRef.current === null) mcStartRef.current = Date.now(); // eslint-disable-line react-hooks/purity
    setMcSelected(opt);
    const correct = opt === mcQ.correct;
    if (!correct) recordKidError({ kind: "quiz", topic: "colors", en: mcQ.en, fa: mcQ.correct, chosen: opt });
    if (correct) setMcScore((s) => s + 1);
    setTimeout(() => {
      if (mcIndex + 1 >= mcQuestions.length) {
        setMcDone(true);
        if (!mcAwarded) {
          setMcAwarded(true);
          bumpKidsBadges();
          const duration = mcStartRef.current ? (Date.now() - mcStartRef.current) / 1000 : undefined;
          recordKidsQuizAnswer(correct, { score: mcScore + (correct ? 1 : 0), total: mcQuestions.length }, duration);
          mcStartRef.current = null;
        }
      } else {
        recordKidsQuizAnswer(correct);
        setMcIndex((i) => i + 1); setMcSelected(null); setMcHint(false);
      }
    }, 700);
  };
  const resetMc = () => { setMcIndex(0); setMcScore(0); setMcSelected(null); setMcDone(false); setMcAwarded(false); mcStartRef.current = null; };

  // ----- Matching quiz (colors / shapes / numbers / family) -----
  const [matchTopic, setMatchTopic] = useState("colors");
  const [matchCount, setMatchCount] = useState(6);
  const [audioMode, setAudioMode] = useState(false);
  const [shuffleKey, setShuffleKey] = useState(0);
  const [celebrate, setCelebrate] = useState(false);
  const [lastMiss, setLastMiss] = useState<{ en: string; fa: string; chosen: string } | null>(null);
  const [newRecord, setNewRecord] = useState(false);
  const [showRaise, setShowRaise] = useState(false);
  const [twoPlayer, setTwoPlayer] = useState(false);
  const [players, setPlayers] = useState([0, 0]);
  const [currentPlayer, setCurrentPlayer] = useState(0);
  const [cbMode, setCbMode] = useState(false);
  const [streak, setStreak] = useState(0);
  const [freeze, setFreeze] = useState(0);
  const [dailyDone, setDailyDone] = useState(false);
  const matchItems = useMemo(() => {
    const pool =
      matchTopic === "shapes" ? KIDS_SHAPES :
      matchTopic === "numbers" ? KIDS_NUMBERS :
      matchTopic === "family" ? KIDS_FAMILY :
      matchTopic === "days" ? KIDS_DAYS :
      matchTopic === "months" ? KIDS_MONTHS :
      matchTopic === "ordinals" ? KIDS_ORDINALS :
      matchTopic === "phrases" ? KIDS_PHRASES : KIDS_COLORS;
    const n = Math.min(matchCount, pool.length);
    return pool.slice(0, n);
  }, [matchTopic, matchCount]);
  const [leftOrder, setLeftOrder] = useState<string[]>([]);
  const [rightOrder, setRightOrder] = useState<string[]>([]);
  useEffect(() => {
    const en = matchItems.map((x) => x.en);
    const fa = matchItems.map((x) => x.fa);
    setLeftOrder(mounted ? shuffle(en, topicSeed(matchTopic, 1) + shuffleKey) : en); // eslint-disable-line react-hooks/set-state-in-effect
    setRightOrder(mounted ? shuffle(fa, topicSeed(matchTopic, 7) + shuffleKey) : fa);
    setCelebrate(false);
  }, [mounted, matchItems, matchTopic, shuffleKey]);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matched, setMatched] = useState<Record<string, string>>({});
  const matchScore = Object.keys(matched).length;
  const handleLeft = (en: string) => { if (matched[en]) return; if (matchStartRef.current === null) matchStartRef.current = Date.now(); // eslint-disable-line react-hooks/purity
    setSelectedLeft(en); };
  const tryMatch = (en: string, fa: string) => {
    if (matched[en]) return;
    const item = matchItems.find((x) => x.en === en);
    const topic = matchTopic as KidsMatchTopic;
    if (item && item.fa === fa) {
      if (twoPlayer) { setPlayers((p) => { const n = [...p]; n[currentPlayer] = n[currentPlayer] + 1; return n; }); setCurrentPlayer((c) => (c + 1) % 2); }
      setMatched((m) => {
        const next = { ...m, [en]: fa };
        const finished = Object.keys(next).length === matchItems.length;
        const duration = finished && matchStartRef.current ? (Date.now() - matchStartRef.current) / 1000 : undefined;
        const stats = recordKidsMatchAnswer(topic, true, finished, duration);
        if (finished) matchStartRef.current = null;
        if (finished && !matchAwarded) {
          setMatchAwarded(true);
          bumpKidsBadges();
        }
        if (finished) {
          setCelebrate(true);
          try { window.speechSynthesis?.cancel(); const u = new SpeechSynthesisUtterance("Great job!"); u.lang = "en-US"; window.speechSynthesis?.speak(u); } catch {}
          setTimeout(() => setCelebrate(false), 2500);
          // streak + daily goal
          try {
            const today = new Date().toISOString().slice(0, 10);
            const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
            const twoDays = new Date(Date.now() - 172800000).toISOString().slice(0, 10);
            const raw = localStorage.getItem("lf_kids_streak");
            const s = raw ? JSON.parse(raw) : {};
            let newStreak = 1;
            let freeze = Number(localStorage.getItem("lf_kids_freeze") || 0);
            if (s.lastDate === today) newStreak = s.streak || 1;
            else if (s.lastDate === yesterday) newStreak = (s.streak || 0) + 1;
            else if (s.lastDate === twoDays && freeze > 0) { newStreak = (s.streak || 0); freeze -= 1; localStorage.setItem("lf_kids_freeze", String(freeze)); }
            else newStreak = 1;
            const ns = { lastDate: today, streak: newStreak, dailyDone: true };
            localStorage.setItem("lf_kids_streak", JSON.stringify(ns));
            setStreak(newStreak); setDailyDone(true);
          } catch {}
          if (twoPlayer) { /* keep scores */ }
          // new record check
          const best = stats.match[topic]?.best ?? 0;
          if (duration && (best === 0 || duration <= best)) setNewRecord(true);
          else setNewRecord(false);
          setTimeout(() => setNewRecord(false), 3000);
          if (roundErrorsRef.current === 0 && matchCount < 8) setShowRaise(true);
          else setShowRaise(false);
        }
        return next;
      });
    } else {
      roundErrorsRef.current += 1;
      recordKidsMatchAnswer(topic, false, false);
      if (item) {
        recordKidError({ kind: "match", topic, en: item.en, fa: item.fa, chosen: fa });
        setLastMiss({ en: item.en, fa: item.fa, chosen: fa });
        try { window.speechSynthesis?.cancel(); const u1 = new SpeechSynthesisUtterance(item.en); u1.lang="en-US"; u1.rate=0.8; window.speechSynthesis?.speak(u1); } catch {}
        setTimeout(() => setLastMiss(null), 3000);
      }
    }
    setSelectedLeft(null);
  };
  const handleRight = (fa: string) => {
    if (!selectedLeft) return;
    tryMatch(selectedLeft, fa);
  };
  const resetMatch = () => { setSelectedLeft(null); setMatched({}); setMatchAwarded(false); matchStartRef.current = null; setCelebrate(false); setLastMiss(null); setNewRecord(false); setShowRaise(false); roundErrorsRef.current = 0; setPlayers([0,0]); setCurrentPlayer(0); };
  const shuffleAgain = () => { setShuffleKey((k) => k + 1); setSelectedLeft(null); setMatched({}); setMatchAwarded(false); matchStartRef.current = null; setLastMiss(null); setShowRaise(false); roundErrorsRef.current = 0; setPlayers([0,0]); setCurrentPlayer(0); };
  const playWord = (text: string) => { try { window.speechSynthesis?.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = "en-US"; u.rate = 0.8; window.speechSynthesis?.speak(u); } catch {} };
  const isTopicUnlocked = (id: string) => {
    if (id === "colors" || id === "shapes") return true;
    const s = loadKidsStats();
    const c = s.match.colors; const sh = s.match.shapes;
    const cTot = (c?.correct || 0) + (c?.wrong || 0);
    const shTot = (sh?.correct || 0) + (sh?.wrong || 0);
    const cOk = !!c && cTot >= 4 && c.correct / Math.max(1, cTot) >= 0.8;
    const shOk = !!sh && shTot >= 4 && sh.correct / Math.max(1, shTot) >= 0.8;
    return cOk && shOk;
  };
  const selectMatchTopic = (id: string) => {
    setMatchTopic(id);
    setSelectedLeft(null);
    setMatched({});
    setMatchAwarded(false);
    matchStartRef.current = null;
    setShuffleKey(0);
    setCelebrate(false);
    setLastMiss(null);
    setShowRaise(false);
    roundErrorsRef.current = 0;
    setPlayers([0,0]);
    setCurrentPlayer(0);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">👶 پایهٔ کودکان</h1>
      <p className="text-center text-slate-500 text-sm mt-1 leading-6">
        الفبا با تلفظ، اعداد، اعداد ترتیبی، رنگ‌ها، روزها و ماه‌ها، شکل‌ها، خانواده، مکالمهٔ پایه و شعرهای کوتاه — همه در یک‌جا. روی 🔊 بزن و تکرار کن.
      </p>
              <div className="mt-3 flex justify-center gap-2 no-print flex-wrap">
          <Link href="/kids/worksheets" className="px-4 py-2 rounded-full bg-indigo-600 text-white text-xs font-black">🖨️ کاربرگ چاپی کودکان</Link>
          <Link href="/kids/errors" className="px-4 py-2 rounded-full bg-rose-500 text-white text-xs font-black">📓 دفترچهٔ اشتباهات</Link>
        </div>
        <div className="mt-3 text-center text-xs font-black text-slate-400">
        {faNum(STATS.kidsLetters)} حرف • {faNum(STATS.kidsNumbers)} عدد • {faNum(STATS.kidsOrdinals)} ترتیبی • {faNum(STATS.kidsColors)} رنگ • {faNum(STATS.kidsDays)} روز • {faNum(STATS.kidsMonths)} ماه • {faNum(STATS.kidsShapes)} شکل • {faNum(STATS.kidsFamily)} خانواده • {faNum(STATS.kidsPhrases)} جمله • {faNum(STATS.kidsPoems)} شعر
      </div>

      <KidsAutoplay />

      <Section title="🔤 الفبا با تلفظ" count={KIDS_ALPHABET.length}>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
          {KIDS_ALPHABET.map((k) => (
            <div key={k.letter} className="bg-white rounded-2xl border p-3 text-center">
              <div className="text-3xl font-black text-indigo-700">{k.letter}</div>
              <div className="text-2xl">{k.emoji}</div>
              <div className="font-en font-bold text-sm mt-1" dir="ltr">{k.word}</div>
              <div className="text-xs font-black">{k.fa}</div>
              <div className="text-[10px] text-slate-400 mt-1 font-en" dir="ltr">{k.sound}</div>
              <div className="text-[10px] text-slate-500 mt-1">{k.exFa}</div>
              <SpeakButtons text={k.word} className="mt-1" />
            </div>
          ))}
        </div>
      </Section>

      <Section title="🔢 اعداد ۱ تا ۲۰" count={KIDS_NUMBERS.length}>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2">
          {KIDS_NUMBERS.map((k) => (
            <div key={k.n} className="bg-white rounded-2xl border p-3 text-center">
              <div className="text-2xl font-black text-indigo-700">{faNum(k.n)}</div>
              <div className="font-en font-bold text-sm" dir="ltr">{k.en}</div>
              <div className="text-xs font-black">{k.fa}</div>
              <div className="text-[10px] text-slate-400 font-en" dir="ltr">{k.sound}</div>
              <div className="text-[10px] text-slate-500 mt-1">{k.exFa}</div>
              <SpeakButtons text={k.en} className="mt-1" />
            </div>
          ))}
        </div>
      </Section>

      <Section title="🏅 اعداد ترتیبی" count={KIDS_ORDINALS.length}>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
          {KIDS_ORDINALS.map((k) => (
            <div key={k.n} className="bg-white rounded-2xl border p-3 text-center">
              <div className="text-xl font-black text-indigo-700">{faNum(k.n)}</div>
              <div className="font-en font-bold text-sm" dir="ltr">{k.en}</div>
              <div className="text-xs font-black">{k.fa}</div>
              <div className="text-[10px] text-slate-400 font-en" dir="ltr">{k.sound}</div>
              <div className="text-[10px] text-slate-500 mt-1">{k.exFa}</div>
              <SpeakButtons text={k.en} className="mt-1" />
            </div>
          ))}
        </div>
      </Section>

      <Section title="🎨 رنگ‌ها" count={KIDS_COLORS.length}>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
          {KIDS_COLORS.map((k) => (
            <div key={k.en} className="bg-white rounded-2xl border p-3 text-center">
              <div className="w-10 h-10 mx-auto rounded-full border" style={{ background: k.hex }} />
              <div className="font-en font-bold text-sm mt-2" dir="ltr">{k.en}</div>
              <div className="text-xs font-black">{k.fa}</div>
              <div className="text-[10px] text-slate-400 font-en" dir="ltr">{k.sound}</div>
              <div className="text-[10px] text-slate-500 mt-1">{k.exFa}</div>
              <SpeakButtons text={k.en} className="mt-1" />
            </div>
          ))}
        </div>
      </Section>

      <Section title="📅 روزهای هفته" count={KIDS_DAYS.length}>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
          {KIDS_DAYS.map((k) => (
            <div key={k.en} className="bg-white rounded-2xl border p-3 text-center">
              <div className="font-en font-bold text-sm" dir="ltr">{k.en}</div>
              <div className="text-xs font-black">{k.fa}</div>
              <div className="text-[10px] text-slate-400 font-en" dir="ltr">{k.sound}</div>
              <div className="text-[10px] text-slate-500 mt-1">{k.exFa}</div>
              <SpeakButtons text={k.en} className="mt-1" />
            </div>
          ))}
        </div>
      </Section>

      <Section title="📆 ماه‌های سال" count={KIDS_MONTHS.length}>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
          {KIDS_MONTHS.map((k) => (
            <div key={k.en} className="bg-white rounded-2xl border p-3 text-center">
              <div className="font-en font-bold text-sm" dir="ltr">{k.en}</div>
              <div className="text-xs font-black">{k.fa}</div>
              <div className="text-[10px] text-slate-400 font-en" dir="ltr">{k.sound}</div>
              <div className="text-[10px] text-slate-500 mt-1">{k.exFa}</div>
              <SpeakButtons text={k.en} className="mt-1" />
            </div>
          ))}
        </div>
      </Section>

      <Section title="🔷 شکل‌ها" count={KIDS_SHAPES.length}>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {KIDS_SHAPES.map((k) => (
            <div key={k.en} className="bg-white rounded-2xl border p-3 text-center">
              <div className="text-3xl">{k.emoji}</div>
              <div className="font-en font-bold text-sm mt-1" dir="ltr">{k.en}</div>
              <div className="text-xs font-black">{k.fa}</div>
              <div className="text-[10px] text-slate-400 font-en" dir="ltr">{k.sound}</div>
              <div className="text-[10px] text-slate-500 mt-1">{k.exFa}</div>
              <SpeakButtons text={k.en} className="mt-1" />
            </div>
          ))}
        </div>
      </Section>

      <Section title="👨‍👩‍👧‍👦 خانواده" count={KIDS_FAMILY.length}>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
          {KIDS_FAMILY.map((k) => (
            <div key={k.en} className="bg-white rounded-2xl border p-3 text-center">
              <div className="text-3xl">{k.emoji}</div>
              <div className="font-en font-bold text-sm mt-1" dir="ltr">{k.en}</div>
              <div className="text-xs font-black">{k.fa}</div>
              <div className="text-[10px] text-slate-400 font-en" dir="ltr">{k.sound}</div>
              <div className="text-[10px] text-slate-500 mt-1">{k.exFa}</div>
              <SpeakButtons text={k.en} className="mt-1" />
            </div>
          ))}
        </div>
      </Section>

      <Section title="🗣️ مکالمهٔ پایه" count={KIDS_PHRASES.length}>
        <div className="grid sm:grid-cols-2 gap-2">
          {KIDS_PHRASES.map((k) => (
            <div key={k.en} className="bg-white rounded-2xl border p-3 flex items-center gap-3">
              <div className="flex-1">
                <div className="font-en font-bold text-indigo-700" dir="ltr">{k.en}</div>
                <div className="text-xs font-black">{k.fa}</div>
                <div className="text-[10px] text-slate-400 font-en mt-1" dir="ltr">{k.sound}</div>
              </div>
              <SpeakButtons text={k.en} />
            </div>
          ))}
        </div>
      </Section>

      <Section title="🎵 شعرهای کوتاه" count={KIDS_POEMS.length}>
        <div className="grid sm:grid-cols-2 gap-3">
          {KIDS_POEMS.map((k) => (
            <div key={k.title} className="bg-white rounded-2xl border p-4">
              <div className="font-black text-indigo-700">{k.title}</div>
              <div className="mt-2 space-y-0.5 text-sm font-en leading-6" dir="ltr">
                {k.lines.map((l, i) => <div key={i}>{l}</div>)}
              </div>
              <SpeakButtons text={k.lines.join(" ")} className="mt-2" />
            </div>
          ))}
        </div>
      </Section>

      {mounted && (<Section id="kids-quiz" title="📝 آزمون چندگزینه‌ای (رنگ‌ها)" count={mcQuestions.length}>
        <div className="max-w-md mx-auto bg-white rounded-2xl border p-4 text-center">
          {mcDone ? (
            <div>
              <div className="text-4xl">🏅</div>
              <div className="font-black text-xl mt-2">امتیاز: {faNum(mcScore)} از {faNum(mcQuestions.length)}</div>
              <button onClick={resetMc} className="mt-3 px-5 py-2 rounded-2xl btn-magic text-white font-black">دوباره</button>
            </div>
          ) : (
            <>
              <div className="text-sm text-slate-500">سؤال {faNum(mcIndex + 1)} از {faNum(mcQuestions.length)}</div>
              <div className="text-2xl font-black text-indigo-700 mt-2" dir="ltr">{mcQ.en}</div>
              <SpeakButtons text={mcQ.en} className="mt-1 justify-center" />
              <div className="mt-2 flex justify-center">
                <button onClick={() => setMcHint(true)} disabled={mcHint} className="px-3 py-1 rounded-xl bg-white border text-xs font-black">💡 راهنما</button>
              </div>
              {mcHint && <div className="mt-1 text-xs font-black text-indigo-600">حرف اول: {mcQ.correct.charAt(0)}</div>}
              <div className="mt-3 grid grid-cols-2 gap-2">
                {mcQ.opts.map((opt) => {
                  const isCorrect = opt === mcQ.correct;
                  const isSelected = opt === mcSelected;
                  let cls = "bg-white border";
                  if (mcSelected) {
                    if (isCorrect) cls = "bg-emerald-100 border-emerald-400";
                    else if (isSelected) cls = "bg-rose-100 border-rose-400";
                  }
                  return (
                    <button key={opt} onClick={() => handleMc(opt)} disabled={!!mcSelected}
                      className={`px-4 py-2.5 rounded-xl font-black border ${cls}`}>{opt}</button>
                  );
                })}
              </div>
              <div className="mt-2 text-xs font-black text-slate-400">امتیاز: {faNum(mcScore)}</div>
            </>
          )}
        </div>
      </Section>
      )}

      {mounted && (<Section id="kids-match" title="🔗 بازی تطبیق" count={matchItems.length}>
        <div className="max-w-2xl mx-auto">
          <div className="flex flex-wrap gap-2 justify-center mb-3">
            {[
              { id: "colors", label: "🎨 رنگ‌ها" },
              { id: "shapes", label: "🔺 شکل‌ها" },
              { id: "numbers", label: "🔢 اعداد" },
              { id: "family", label: "👨‍👩‍👧 خانواده" },
              { id: "days", label: "📅 روزها" },
              { id: "months", label: "📆 ماه‌ها" },
              { id: "ordinals", label: "🏅 ترتیبی" },
              { id: "phrases", label: "🗣️ مکالمه" },
            ].map((t) => (
              <button key={t.id} onClick={() => isTopicUnlocked(t.id) && selectMatchTopic(t.id)} disabled={!isTopicUnlocked(t.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-black border ${!isTopicUnlocked(t.id) ? "bg-slate-100 text-slate-400 cursor-not-allowed" : matchTopic === t.id ? "bg-indigo-100 border-indigo-400 text-indigo-700" : "bg-white"}`}>
                {isTopicUnlocked(t.id) ? t.label : `🔒 ${t.label}`}
              </button>
            ))}
          </div>
          <div className="flex justify-between items-center mb-2 text-sm font-black text-slate-500">
            <span>تطبیق‌یافته: {faNum(matchScore)} از {faNum(matchItems.length)}</span>
            <button onClick={resetMatch} className="px-3 py-1 rounded-xl bg-white border text-xs">از نو</button>
          </div>
          <div className="flex flex-wrap gap-2 justify-center mb-3 text-xs font-black">
            <span className="px-2 py-1 rounded-xl bg-white border">تعداد: 
              {[4, 6, 8].map((n) => (
                <button key={n} onClick={() => setMatchCount(n)} className={`mx-1 px-2 py-0.5 rounded-lg border ${matchCount === n ? "bg-indigo-100 border-indigo-400" : "bg-white"}`}>{faNum(n)}</button>
              ))}
            </span>
            <button onClick={() => setAudioMode((v) => !v)} className={`px-3 py-1 rounded-xl border ${audioMode ? "bg-indigo-100 border-indigo-400" : "bg-white"}`}>{audioMode ? "🎧 شنیداری: روشن" : "🎧 شنیداری: خاموش"}</button>
            <button onClick={() => { setTwoPlayer((v) => !v); setPlayers([0,0]); setCurrentPlayer(0); }} className={`px-3 py-1 rounded-xl border ${twoPlayer ? "bg-indigo-100 border-indigo-400" : "bg-white"}`}>{twoPlayer ? "👥 دو نفره: روشن" : "👥 دو نفره: خاموش"}</button>
            <button onClick={() => { const n = !cbMode; setCbMode(n); try { localStorage.setItem("lf_kids_cb", n ? "1" : "0"); } catch {} }} className={`px-3 py-1 rounded-xl border ${cbMode ? "bg-indigo-100 border-indigo-400" : "bg-white"}`}>{cbMode ? "🎨 کم‌بینا: روشن" : "🎨 کم‌بینا: خاموش"}</button>
            <button onClick={shuffleAgain} className="px-3 py-1 rounded-xl bg-white border">🔀 دوباره چینش</button>
            {(() => { const s = loadKidsStats(); const b = s.match[matchTopic as KidsMatchTopic]?.best; return b ? <span className="px-3 py-1 rounded-xl bg-amber-50 border border-amber-200 text-amber-700">🏆 بهترین: {faNum(b)}s</span> : null; })()}
          </div>
          <div className="mb-3 flex flex-wrap gap-2 justify-center text-xs font-black">
            <span className="px-3 py-1 rounded-xl bg-amber-50 border border-amber-200 text-amber-700">🔥 استریک: {faNum(streak)} روز</span>
            <button onClick={() => { setFreeze((f) => { const n = Math.min(3, f + 1); try { localStorage.setItem("lf_kids_freeze", String(n)); } catch {} return n; }); }} className="px-3 py-1 rounded-xl bg-sky-50 border border-sky-200 text-sky-700">🧊 فریز: {faNum(freeze)}</button>
            <span className={`px-3 py-1 rounded-xl border ${dailyDone ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-white"}`}>🎯 هدف امروز: {dailyDone ? "✓" : "○"}</span>
            {twoPlayer && <span className="px-3 py-1 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700">بازیکن ۱: {faNum(players[0])} | بازیکن ۲: {faNum(players[1])} (نوبت: {faNum(currentPlayer + 1)})</span>}
          </div>
          {celebrate && <div className="mb-3 text-center text-2xl font-black text-emerald-600 animate-bounce" role="status" aria-live="polite">🎉 همه تطبیق یافت!</div>}
          {newRecord && <div className="mb-3 text-center text-sm font-black text-amber-600" role="status">🏆 رکورد جدید!</div>}
          {lastMiss && <div className="mb-3 text-center text-xs font-black text-rose-600" role="status">❌ {lastMiss.en} = {lastMiss.fa} (اشتباه: {lastMiss.chosen})</div>}
          {showRaise && <div className="mb-3 text-center"><button onClick={() => { setMatchCount((c) => Math.min(8, c + 2)); setShowRaise(false); resetMatch(); }} className="px-3 py-1 rounded-xl bg-indigo-100 border border-indigo-400 text-xs font-black">افزایش به {faNum(Math.min(8, matchCount + 2))} 🔼</button></div>}
          <div className="sr-only" aria-live="polite">{selectedLeft ? `انتخاب شده: ${selectedLeft}` : ""}</div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              {leftOrder.map((en) => {
                const done = !!matched[en];
                const active = selectedLeft === en;
                return (
                  <button key={en} onClick={() => { handleLeft(en); if (audioMode) playWord(en); }} disabled={done}
                    draggable={!done}
                    onDragStart={(e) => { e.dataTransfer.setData("text/plain", en); setSelectedLeft(en); }}
                    aria-label={audioMode ? `پخش ${en}` : en}
                    aria-pressed={active}
                    className={`w-full px-4 py-2.5 rounded-xl font-en font-bold border text-left touch-manipulation select-none ${cbMode ? "border-dashed border-2" : ""} ${done ? "bg-emerald-100 border-emerald-400 line-through" : active ? "bg-indigo-100 border-indigo-400" : "bg-white"}`} dir="ltr">
                    {audioMode ? (
                      <span className="inline-flex items-center gap-2">🔊 {done ? "✓" : ""}</span>
                    ) : (
                      <>{en} {done && "✓"}</>
                    )}
                  </button>
                );
              })}
            </div>
            <div className="space-y-2">
              {rightOrder.map((fa) => {
                const done = Object.values(matched).includes(fa);
                return (
                  <button key={fa} onClick={() => handleRight(fa)} disabled={done}
                    onDragOver={(e) => { if (!done) e.preventDefault(); }}
                    onDrop={(e) => { e.preventDefault(); const en = e.dataTransfer.getData("text/plain"); if (en) tryMatch(en, fa); }}
                    aria-label={fa}
                    className={`w-full px-4 py-2.5 rounded-xl font-black border touch-manipulation select-none ${done ? "bg-emerald-100 border-emerald-400 line-through" : "bg-white"}`}>
                    {fa} {done && "✓"}
                  </button>
                );
              })}
            </div>
          </div>
          {selectedLeft && <div className="mt-2 text-center text-xs text-indigo-600 font-black">انتخاب شده: {selectedLeft} — رنگ فارسی را بزن</div>}
        </div>
      </Section>
      )}

      <div className="mt-4 text-center text-sm font-black text-amber-600">🏅 نشان‌ها: {faNum(badges)}</div>
      <div className="mt-8 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/phonics" className="px-5 py-2.5 rounded-2xl btn-magic text-white font-black">🔤 فونیکس</Link>
        <Link href="/numbers" className="px-5 py-2.5 rounded-2xl bg-white border font-black">🔢 اعداد</Link>
        <Link href="/tutor" className="px-5 py-2.5 rounded-2xl bg-white border font-black">🦉 معلم هوشمند</Link>
      </div>
    </div>
  );
}

const KIDS_PLAYLIST: { text: string; label: string; emoji: string }[] = [
  ...KIDS_ALPHABET.map((k) => ({ text: k.word, label: `${k.letter} — ${k.word} (${k.fa})`, emoji: k.emoji })),
  ...KIDS_NUMBERS.map((k) => ({ text: k.en, label: `${faNum(k.n)} — ${k.en} (${k.fa})`, emoji: "🔢" })),
  ...KIDS_COLORS.map((k) => ({ text: k.en, label: `${k.en} (${k.fa})`, emoji: "🎨" })),
  ...KIDS_DAYS.map((k) => ({ text: k.en, label: `${k.en} (${k.fa})`, emoji: "📅" })),
  ...KIDS_MONTHS.map((k) => ({ text: k.en, label: `${k.en} (${k.fa})`, emoji: "🗓️" })),
  ...KIDS_SHAPES.map((k) => ({ text: k.en, label: `${k.en} (${k.fa})`, emoji: k.emoji })),
  ...KIDS_FAMILY.map((k) => ({ text: k.en, label: `${k.en} (${k.fa})`, emoji: "👨‍👩‍👧" })),
  ...KIDS_PHRASES.map((k) => ({ text: k.en, label: `${k.en} (${k.fa})`, emoji: "💬" })),
  ...KIDS_POEMS.map((k) => ({ text: k.lines.join(". "), label: k.title, emoji: "🎵" })),
];

function KidsAutoplay() {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [loop, setLoop] = useState(false);
  const idxRef = useRef(0);
  const playingRef = useRef(false);
  const loopRef = useRef(false);
  useEffect(() => { idxRef.current = idx; }, [idx]);
  useEffect(() => { playingRef.current = playing; }, [playing]);
  useEffect(() => { loopRef.current = loop; }, [loop]);

  const stop = useCallback(() => {
    try { window.speechSynthesis?.cancel(); } catch {}
    playingRef.current = false;
    setPlaying(false);
  }, []);

  function playIndex(i: number) {
    const s = typeof window !== "undefined" ? window.speechSynthesis : null;
    if (!s) return;
    s.cancel();
    const u = new SpeechSynthesisUtterance(KIDS_PLAYLIST[i].text);
    u.lang = "en-US";
    u.rate = 0.8;
    // Let the browser pick the default voice for the language; assigning an
    // explicit voice can fail on some browsers (synthesis-failed).
    u.onerror = () => { if (playingRef.current) { playingRef.current = false; setPlaying(false); } };
    u.onend = () => {
      if (!playingRef.current) return;
      let next = i + 1;
      if (next >= KIDS_PLAYLIST.length) {
        if (loopRef.current) next = 0;
        else { playingRef.current = false; setPlaying(false); idxRef.current = 0; setIdx(0); return; }
      }
      idxRef.current = next;
      setIdx(next);
      playIndex(next);
    };
    try { s.speak(u); } catch { if (playingRef.current) { playingRef.current = false; setPlaying(false); } }
  }

  const togglePlay = () => {
    const s = typeof window !== "undefined" ? window.speechSynthesis : null;
    if (!s) return;
    if (playing) {
      try { s.pause(); } catch {}
      playingRef.current = false;
      setPlaying(false);
    } else {
      if (s.paused) {
        try { s.resume(); } catch {}
        playingRef.current = true;
        setPlaying(true);
      } else {
        playingRef.current = true;
        setPlaying(true);
        playIndex(idxRef.current);
      }
    }
  };

  const replay = () => {
    playIndex(idxRef.current);
    if (!playing) { playingRef.current = true; setPlaying(true); }
  };

  const goNext = () => { stop(); const n = Math.min(KIDS_PLAYLIST.length - 1, idxRef.current + 1); idxRef.current = n; setIdx(n); };
  const goPrev = () => { stop(); const n = Math.max(0, idxRef.current - 1); idxRef.current = n; setIdx(n); };

  useEffect(() => () => { try { window.speechSynthesis?.cancel(); } catch {} }, []);

  const item = KIDS_PLAYLIST[idx];
  return (
    <div className="mt-6 rounded-2xl border-2 border-indigo-200 bg-indigo-50 p-4 text-center">
      <div className="font-black text-sm text-indigo-700 mb-2">🎧 پخش خودکار (برای کودکان)</div>
      <div className="text-5xl mb-1">{item.emoji}</div>
      <div className="font-en font-black text-xl" dir="ltr">{item.text}</div>
      <div className="text-xs text-slate-500 mt-1">{item.label}</div>
      <div className="mt-3 flex gap-2 justify-center flex-wrap">
        <button onClick={goPrev} className="px-3 py-2 rounded-xl bg-white border font-black text-sm">⏮️ قبلی</button>
        <button onClick={togglePlay} className="px-4 py-2 rounded-xl btn-magic text-white font-black text-sm">{playing ? "⏸️ توقف" : "▶️ پخش"}</button>
        <button onClick={replay} className="px-3 py-2 rounded-xl bg-white border font-black text-sm">🔁 تکرار</button>
        <button onClick={goNext} className="px-3 py-2 rounded-xl bg-white border font-black text-sm">⏭️ بعدی</button>
        <button onClick={() => setLoop((v) => !v)} className={`px-3 py-2 rounded-xl border font-black text-sm ${loop ? "bg-indigo-200 border-indigo-400" : "bg-white"}`}>{loop ? "🔂 تکرار همه: روشن" : "🔂 تکرار همه: خاموش"}</button>
      </div>
      <div className="mt-2 text-[11px] text-slate-400 font-bold">{faNum(idx + 1)} از {faNum(KIDS_PLAYLIST.length)}</div>
    </div>
  );
}

function Section({ title, count, children, id }: { title: string; count: number; children: React.ReactNode; id?: string }) {
  return (
    <div id={id} className="mt-10 scroll-mt-24">
      <h2 className="font-black text-xl text-center">{title} <span className="text-slate-400 text-sm">({faNum(count)})</span></h2>
      <div className="mt-4">{children}</div>
    </div>
  );
}