"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getProfile } from "@/lib/client";
import { PAGES_EXPORT } from "@/lib/asset";

type Row = { name: string; emoji: string; xp: number; streak: number; you?: boolean };

const RIVALS: { name: string; emoji: string }[] = [
  { name: "سارا", emoji: "🦄" },
  { name: "امیر", emoji: "🐯" },
  { name: "نیلوفر", emoji: "🐼" },
  { name: "کیان", emoji: "🦁" },
  { name: "مریم", emoji: "🐨" },
  { name: "آرش", emoji: "🦊" },
  { name: "هستی", emoji: "🐰" },
  { name: "دانیال", emoji: "🐸" },
  { name: "ترمه", emoji: "🐧" },
];

function weekKey() {
  const d = new Date();
  const start = new Date(d.getFullYear(), 0, 1);
  const week = Math.ceil(((d.getTime() - start.getTime()) / 86400000 + start.getDay() + 1) / 7);
  return `${d.getFullYear()}-${week}`;
}

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

/** Offline board: the learner plus deterministic practice rivals for this week. */
function localBoard(user: { name: string; emoji: string; xp: number; streak: number }): Row[] {
  const wk = weekKey();
  const rows: Row[] = RIVALS.map((r, i) => {
    const h = hash(`${wk}-${r.name}`);
    return { ...r, xp: 130 + (RIVALS.length - i) * 55 + (h % 90), streak: 2 + (h % 26) };
  });
  rows.push({ name: user.name || "تو", emoji: user.emoji || "🦊", xp: user.xp || 0, streak: user.streak || 1, you: true });
  return rows.sort((a, b) => b.xp - a.xp).slice(0, 12);
}

export default function Leaderboard() {
  const [board, setBoard] = useState<Row[]>([]);
  const [online, setOnline] = useState(false);

  useEffect(() => {
    // جدول آفلاین را بعد از mount بساز تا رندر سرور و کلاینت یکی بماند.
    const p = getProfile();
    setBoard(localBoard({ name: p.name, emoji: p.emoji, xp: p.xp || 0, streak: p.streak || 1 }));
    if (!PAGES_EXPORT) {
      fetch("/api/leaderboard").then((r) => r.json()).then((d) => {
        if (Array.isArray(d?.board) && d.board.length > 0) { setBoard(d.board); setOnline(true); }
      }).catch(() => {});
    }
  }, []);

  const medals = ["🥇", "🥈", "🥉"];
  const me = board.find((p) => p.you);
  const rank = me ? board.indexOf(me) + 1 : 0;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🏆 جدول قهرمانان هفته</h1>
      <p className="text-center text-slate-500 text-sm mt-1">هر روز درس بخوان و XP جمع کن تا اول شوی!</p>
      {me && (
        <div className="mt-4 rounded-2xl bg-indigo-50 border border-indigo-200 p-3 text-center text-xs font-black text-indigo-800">
          رتبهٔ تو این هفته: {rank} از {board.length} • {me.xp} XP • 🔥 {me.streak} روز پیاپی
          {me.xp === 0 && <span className="block mt-1 font-bold text-indigo-600">با یک بازی یا یک درس شروع کن تا روی جدول بیایی!</span>}
        </div>
      )}
      <div className="mt-5 space-y-2.5">
        {board.map((p, i) => (
          <div key={`${p.name}-${i}`} className={`flex items-center gap-3 rounded-2xl p-3.5 border shadow ${p.you ? "bg-indigo-600 text-white border-indigo-600" : "bg-white"}`}>
            <span className="text-2xl w-10 text-center">{medals[i] || `${i + 1}`}</span>
            <span className="text-3xl">{p.emoji}</span>
            <div className="flex-1"><div className="font-black text-sm">{p.name} {p.you && "(تو ✨)"}</div><div className={`text-[11px] font-bold ${p.you ? "text-white/70" : "text-slate-400"}`}>🔥 {p.streak} روز پیاپی</div></div>
            <div className="font-en font-black">{p.xp} <span className="text-[10px]">XP</span></div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-center text-[11px] text-slate-400 font-bold">
        {online ? "جدول آنلاین هفته" : "🔒 این جدول روی دستگاه خودت ساخته می‌شود؛ رقبا برای انگیزه‌اند و هر هفته عوض می‌شوند."}
      </p>
      <div className="mt-4 flex justify-center gap-2 flex-wrap">
        <Link href="/games" className="px-7 py-3 rounded-2xl btn-magic text-white font-black inline-block">جمع کردن XP بیشتر 🎮</Link>
        <Link href="/daily" className="px-6 py-3 rounded-2xl bg-white border font-black inline-block">مأموریت امروز 🗓️</Link>
      </div>
    </div>
  );
}
