"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { PAGES_EXPORT } from "@/lib/asset";

export default function Leaderboard() {
  const [board, setBoard] = useState<{ name: string; emoji: string; xp: number; streak: number; you?: boolean; medals?: number }[]>([]);
  useEffect(() => { if (!PAGES_EXPORT) fetch("/api/leaderboard").then((r) => r.json()).then((d) => setBoard(d.board || [])).catch(() => {}); }, []);
  const medals = ["🥇", "🥈", "🥉"];
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🏆 جدول قهرمانان هفته</h1>
      <p className="text-center text-slate-500 text-sm mt-1">هر روز درس بخوان و XP جمع کن تا اول شوی!</p>
      <div className="mt-6 space-y-2.5">
        {board.map((p, i) => (
          <div key={i} className={`flex items-center gap-3 rounded-2xl p-3.5 border shadow ${p.you ? "bg-indigo-600 text-white border-indigo-600" : "bg-white"}`}>
            <span className="text-2xl w-10 text-center">{medals[i] || `${i + 1}`}</span>
            <span className="text-3xl">{p.emoji}</span>
            <div className="flex-1"><div className="font-black text-sm">{p.name} {p.you && "(تو ✨)"}</div><div className={`text-[11px] font-bold ${p.you ? "text-white/70" : "text-slate-400"}`}>🔥 {p.streak} روز پیاپی{(p.medals ?? 0) > 0 && ` • 🏅 ${p.medals} مدال`}</div></div>
            <div className="font-en font-black">{p.xp} <span className="text-[10px]">XP</span></div>
          </div>
        ))}
      </div>
      <div className="mt-6 text-center">
        <Link href="/games" className="px-7 py-3 rounded-2xl btn-magic text-white font-black inline-block">جمع کردن XP بیشتر 🎮</Link>
      </div>
    </div>
  );
}
