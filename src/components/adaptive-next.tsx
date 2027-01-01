"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getDone } from "@/lib/client";
import { getLeitner } from "@/lib/advanced";
import { dailySeed } from "@/lib/advanced";

type Rec = { href: string; title: string; reason: string; emoji: string };

function recommend(): Rec {
  let doneCount = 0;
  try { doneCount = Object.keys(getDone()).length; } catch {}
  let due = 0;
  try {
    const l = getLeitner();
    const now = Date.now();
    for (const k of Object.keys(l)) if (!l[k] || now >= (l[k]?.next ?? 0)) due++;
  } catch {}
  let dailyDone = false;
  try { dailyDone = localStorage.getItem("lf_daily_done") === dailySeed(); } catch {}
  if (doneCount === 0) {
    return { href: "/beginner", title: "از صفر شروع کن", reason: "هنوز درسی کامل نکرده‌ای — با راهنمای صفر تا صد آغاز کن.", emoji: "🌱" };
  }
  if (due > 0) {
    return { href: "/flashcards", title: "مرور فلش‌کارت‌های سررسیده", reason: `${due} کارت منتظر مرور است — همین حالا ۵ دقیقه مرور کن.`, emoji: "🃏" };
  }
  if (!dailyDone) {
    return { href: "/daily", title: "چالش روزانه امروز", reason: "چالش امروز را کامل کن تا XP بگیری.", emoji: "📅" };
  }
  if (doneCount < 6) {
    return { href: "/books", title: "ادامهٔ درس‌ها", reason: `${doneCount} درس کامل شده — درس بعدی را بخوان.`, emoji: "📚" };
  }
  return { href: "/mock-exam", title: "آزمون آزمایشی", reason: "درس‌های کافی خوانده‌ای — خودت را بسنج.", emoji: "🎯" };
}

export function AdaptiveNext() {
  const [rec, setRec] = useState<Rec | null>(null);
  useEffect(() => { setRec(recommend()); }, []);
  if (!rec) return null;
  return (
    <section className="max-w-4xl mx-auto px-4 mt-10">
      <div className="rounded-3xl bg-gradient-to-l from-indigo-600 to-fuchsia-600 text-white p-6 shadow-xl flex items-center justify-between gap-4 flex-wrap">
        <div>
          <div className="text-xs font-black opacity-80">🧠 پیشنهاد هوشمند برای الان</div>
          <div className="font-black text-xl mt-1">{rec.emoji} {rec.title}</div>
          <div className="text-sm opacity-90 mt-1">{rec.reason}</div>
        </div>
        <Link href={rec.href} className="px-6 py-3 rounded-2xl bg-white text-indigo-700 font-black shadow">برو →</Link>
      </div>
    </section>
  );
}