"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { SEED_BOOKS } from "@/lib/family-data";
import { getProfile, getDone } from "@/lib/client";

export default function Progress() {
  const [profile, setProfile] = useState<{ name: string; emoji: string; xp: number; streak: number }>({ name: "زبان‌آموز", emoji: "🦊", xp: 0, streak: 0 });
  const [done, setDone] = useState<Record<string, { score: number; total: number }>>({});
  const [name, setName] = useState("");

  useEffect(() => {
    setProfile(getProfile());
    setDone(getDone());
    fetch("/api/seed", { method: "POST" }).catch(() => {});
  }, []);

  const totalUnits = SEED_BOOKS.reduce((s, b) => s + b.units.length, 0);
  const doneCount = Object.keys(done).length;
  const pct = Math.round((doneCount / totalUnits) * 100);
  const xp = profile.xp || doneCount * 40;
  const level = xp > 2000 ? "🏆 قهرمان" : xp > 1000 ? "🌟 حرفه‌ای" : xp > 400 ? "🚀 فعال" : xp > 100 ? "🌱 در حال رشد" : "🐣 تازه‌کار";

  const saveName = () => {
    if (!name.trim()) return;
    const p = { ...profile, name: name.trim() };
    localStorage.setItem("lf_profile", JSON.stringify(p));
    setProfile(p); setName("");
  };

  const badges = [
    { e: "🔥", t: "۷ روز پیاپی", ok: (profile.streak || 0) >= 1 },
    { e: "📖", t: "۵ درس", ok: doneCount >= 5 },
    { e: "🎯", t: "نمره کامل", ok: Object.values(done).some((d) => d.score === d.total && d.total > 0) },
    { e: "🃏", t: "۱۰۰ XP", ok: xp >= 100 },
    { e: "🏆", t: "اتمام یک کتاب", ok: doneCount >= 6 },
    { e: "🌟", t: "۱۰۰۰ XP", ok: xp >= 1000 },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">📊 داشبورد پیشرفت من</h1>
      <div className="mt-6 grid md:grid-cols-3 gap-4">
        <div className="rounded-3xl btn-magic text-white p-6 text-center">
          <div className="text-5xl">{profile.emoji}</div>
          <div className="font-black text-xl mt-1">{profile.name}</div>
          <div className="text-xs bg-white/20 inline-block px-3 py-1 rounded-full mt-1 font-black">{level}</div>
          <div className="mt-3 flex gap-2 justify-center">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="...اسمت" className="px-3 py-1.5 rounded-xl text-sm text-slate-900 w-28" />
            <button onClick={saveName} className="px-3 py-1.5 rounded-xl bg-white/25 text-xs font-black">ثبت ✏️</button>
          </div>
        </div>
        <div className="bg-white rounded-3xl p-6 border shadow text-center">
          <div className="font-black text-sm text-slate-500">⭐ مجموع XP</div>
          <div className="font-en font-black text-5xl text-indigo-600">{xp}</div>
          <div className="mt-2 h-3 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-l from-amber-400 to-orange-500" style={{ width: `${Math.min(100, (xp / 2000) * 100)}%` }} /></div>
          <div className="text-[11px] font-bold text-slate-400 mt-1">تا قهرمان: {Math.max(0, 2000 - xp)} XP مانده</div>
        </div>
        <div className="bg-white rounded-3xl p-6 border shadow text-center">
          <div className="font-black text-sm text-slate-500">🔥 استریک و تکمیل</div>
          <div className="text-4xl font-black">{profile.streak || 1} روز 🔥</div>
          <div className="mt-2 text-sm font-black">{doneCount} از {totalUnits} درس ({pct}٪)</div>
          <div className="mt-2 h-3 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-l from-emerald-400 to-teal-500" style={{ width: `${pct}%` }} /></div>
        </div>
      </div>

      <h2 className="mt-8 font-black text-xl">🏅 مدال‌های من</h2>
      <div className="mt-3 grid grid-cols-3 md:grid-cols-6 gap-3">
        {badges.map((b) => (
          <div key={b.t} className={`rounded-3xl p-4 text-center border ${b.ok ? "bg-amber-50 border-amber-300 shadow" : "bg-slate-50 opacity-50 grayscale"}`}>
            <div className="text-4xl">{b.e}</div><div className="text-[11px] font-black mt-1">{b.t}</div>
            <div className="text-[10px] font-bold">{b.ok ? "✅ گرفته شد" : "🔒 قفل"}</div>
          </div>
        ))}
      </div>

      <h2 className="mt-8 font-black text-xl">📚 پیشرفت هر کتاب</h2>
      <div className="mt-3 grid md:grid-cols-2 gap-4">
        {SEED_BOOKS.map((b) => {
          const ids = b.units.map((u) => b.level * 100 + u.position);
          const d = ids.filter((id) => done[String(id)]).length;
          const p = Math.round((d / ids.length) * 100);
          return (
            <Link key={b.slug} href={`/books/${b.slug}`} className="bg-white rounded-3xl p-4 border shadow flex gap-4 items-center card-hover">
              <img src={b.cover} className="w-20 h-20 rounded-2xl object-cover" alt={b.titleFa} />
              <div className="flex-1">
                <div className="font-black text-sm">{b.titleFa}</div>
                <div className="text-[11px] text-slate-500 font-bold">{d} از {ids.length} درس</div>
                <div className="mt-1.5 h-2.5 bg-slate-100 rounded-full overflow-hidden"><div className="h-full rounded-full" style={{ width: `${p}%`, background: b.color }} /></div>
              </div>
              <div className="font-en font-black text-xl" style={{ color: b.color }}>{p}٪</div>
            </Link>
          );
        })}
      </div>

      <div className="mt-8 rounded-3xl bg-slate-900 text-white p-6">
        <div className="font-black">🧠 تحلیل هوشمند + پیشنهاد بعدی</div>
        <p className="text-sm text-slate-300 mt-2 leading-7">
          {doneCount === 0 ? "هنوز درسی را کامل نکرده‌ای! پیشنهاد: از استارتر درس ۱ شروع کن — فقط ۱۰ دقیقه طول می‌کشد. بعد از آزمون، XP می‌گیری و نمودارت بالا می‌رود." :
            doneCount < 6 ? `عالی! ${doneCount} درس را تمام کرده‌ای. برای تثبیت، امروز فلش‌کارت‌های همان درس‌ها را مرور کن و بعد درس بعدی را شروع کن.` :
              `فوق‌العاده! ${doneCount} درس کامل شده. حالا وقتش است یک کتاب را ۱۰۰٪ کنی تا مدال 🏆 را بگیری. روزی ۱۵ دقیقه کافی است!`}
        </p>
        <div className="mt-3 flex gap-2 flex-wrap">
          <Link href="/flashcards" className="px-5 py-2 rounded-2xl bg-amber-400 text-slate-900 text-sm font-black">مرور فلش‌کارت 🃏</Link>
          <Link href="/books" className="px-5 py-2 rounded-2xl bg-white/10 text-sm font-black border border-white/20">ادامه درس 📚</Link>
        </div>
      </div>
    </div>
  );
}
