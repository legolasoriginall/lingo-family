"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { faNum } from "@/lib/stats";
import {
  KIDS_ALPHABET, KIDS_NUMBERS, KIDS_COLORS, KIDS_DAYS, KIDS_MONTHS,
  KIDS_SHAPES, KIDS_FAMILY, KIDS_PHRASES, KIDS_POEMS,
} from "@/lib/kids";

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

export function KidsAutoplay() {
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