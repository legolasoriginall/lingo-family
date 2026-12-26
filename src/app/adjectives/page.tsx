"use client";
import { useState } from "react";
import Link from "next/link";
import { speak } from "@/lib/client";

const ADJ: [string, string, string, string][] = [
  ["happy", "خوشحال", "😊", "sad"], ["sad", "ناراحت", "😢", "happy"],
  ["big", "بزرگ", "🦣", "small"], ["small", "کوچک", "🐭", "big"],
  ["hot", "داغ", "🔥", "cold"], ["cold", "سرد", "❄️", "hot"],
  ["fast", "سریع", "⚡", "slow"], ["slow", "آهسته", "🐢", "fast"],
  ["new", "نو", "🆕", "old"], ["old", "قدیمی", "📜", "new"],
  ["clean", "تمیز", "✨", "dirty"], ["dirty", "کثیف", "🧺", "clean"],
  ["loud", "بلند", "📢", "quiet"], ["quiet", "آرام", "🤫", "loud"],
  ["tall", "بلند", "🦒", "short"], ["short", "کوتاه", "📏", "tall"],
  ["hungry", "گرسنه", "😋", "full"], ["full", "سیر", "🍽️", "hungry"],
  ["wet", "خیس", "💧", "dry"], ["dry", "خشک", "🏜️", "wet"],
  ["light", "روشن", "💡", "dark"], ["dark", "تاریک", "🌑", "light"],
  ["first", "اول", "🥇", "last"], ["last", "آخر", "🏁", "first"],
  ["good", "خوب", "👍", "bad"], ["bad", "بد", "👎", "good"],
  ["strong", "قوی", "💪", "weak"], ["weak", "ضعیف", "🥀", "strong"],
  ["brave", "شجاع", "🦁", "scared"], ["scared", "ترسیده", "😨", "brave"],
];

export default function AdjectivesPage() {
  const [q, setQ] = useState("");
  const list = ADJ.filter(([en, fa]) => !q.trim() || en.includes(q.trim().toLowerCase()) || fa.includes(q.trim()));
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🌈 ۳۰ صفت پرکاربرد با متضاد</h1>
      <p className="text-center text-slate-500 text-sm mt-1">توصیف کن تا زنده حرف بزنی! هر صفت با متضادش — جفتی حفظ کن 🔊</p>
      <div className="mt-5 max-w-xl mx-auto">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="جست‌وجو... مثل happy یا خوشحال" className="w-full px-5 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold shadow text-sm" />
      </div>
      <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
        {list.map(([en, fa, e, opp]) => (
          <div key={en} className="bg-white rounded-2xl border p-3 text-center card-hover">
            <div className="text-3xl">{e}</div>
            <div className="font-en font-black text-indigo-700" dir="ltr">{en}</div>
            <div className="text-xs font-black">{fa}</div>
            <div className="text-[10px] font-bold text-slate-400 mt-0.5">↔ {opp}</div>
            <button onClick={() => speak(`${en}. ${opp}.`)} className="mt-1 text-[11px] font-black bg-blue-50 px-3 py-1 rounded-full">🔊 جفت</button>
          </div>
        ))}
      </div>
      {list.length === 0 && <p className="text-center text-slate-400 font-bold mt-8">صفتی پیدا نشد 🔍</p>}
      <div className="mt-8 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/tutor" className="px-6 py-3 rounded-2xl btn-magic text-white font-black">آزمون متضادها 🦉</Link>
        <Link href="/roadmap" className="px-6 py-3 rounded-2xl bg-white border font-black">🗺️ نقشه راه</Link>
      </div>
    </div>
  );
}
