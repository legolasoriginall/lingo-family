"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { SEED_BOOKS } from "@/lib/family-data";
import { seededPick, dailySeed } from "@/lib/advanced";
import { speak } from "@/lib/client";

export function ShareButton({ text, title = "لینگو فمیلی 🦊" }: { text: string; title?: string }) {
  const [msg, setMsg] = useState("");
  const share = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      const nav = navigator as Navigator & { share?: (d: { title: string; text: string; url: string }) => Promise<void> };
      if (nav.share) { await nav.share({ title, text, url }); return; }
      throw new Error("no-share");
    } catch {
      try {
        await navigator.clipboard.writeText(`${text}\n${url}`);
        setMsg("✅ کپی شد! بفرست برای دوستت");
      } catch { setMsg("😅 نشد — اسکرین‌شات بگیر!"); }
      setTimeout(() => setMsg(""), 2500);
    }
  };
  return (
    <span className="inline-flex flex-col items-center gap-1">
      <button onClick={share} className="px-5 py-2.5 rounded-2xl bg-sky-500 text-white font-black text-sm shadow hover:scale-105 transition">📤 اشتراک نتیجه</button>
      {msg && <span className="text-[11px] font-bold text-slate-500">{msg}</span>}
    </span>
  );
}

export function WordOfDay() {
  const w = useMemo(() => {
    const all: { en: string; fa: string; ph: string; exEn: string; emoji: string; book: string }[] = [];
    SEED_BOOKS.forEach((b) => b.units.forEach((u) => u.vocab.forEach((v) => all.push({ ...v, book: b.titleFa }))));
    return seededPick(all, 1, dailySeed() + "-word")[0];
  }, []);
  if (!w) return null;
  return (
    <div className="mt-6 max-w-md bg-white/85 border border-amber-200 rounded-3xl p-4 flex items-center gap-4 shadow card-hover">
      <span className="text-5xl anim-floaty">{w.emoji}</span>
      <div className="flex-1">
        <div className="text-[11px] font-black text-amber-600">🌟 کلمه امروز ({dailySeed()})</div>
        <div className="font-en font-black text-2xl text-indigo-700" dir="ltr" style={{ textAlign: "left" }}>{w.en}</div>
        <div className="font-black">{w.fa} <span className="text-[11px] text-slate-400 font-bold">• {w.book}</span></div>
      </div>
      <div className="flex flex-col gap-1.5">
        <button onClick={() => speak(w.en, "en-US")} className="px-3 py-1.5 rounded-xl bg-blue-50 text-xs font-black">🇺🇸</button>
        <Link href="/dictionary" className="px-3 py-1.5 rounded-xl bg-indigo-50 text-xs font-black text-center">📖</Link>
      </div>
    </div>
  );
}
