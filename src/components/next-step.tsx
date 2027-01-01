"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Suggestion = { href: string; title: string; desc: string; emoji: string };

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const v = JSON.parse(raw);
    return v && typeof v === "object" ? (v as T) : fallback;
  } catch {
    return fallback;
  }
}

function suggest(): Suggestion {
  try {
    const profile = readJSON<{ xp?: number; streak?: number; lastDay?: string }>("lf_profile", {});
    const done = readJSON<Record<string, unknown>>("lf_done", {});
    const placement = readJSON<{ level?: string }>("lf_placement", {});
    const coreKnown = readJSON<Record<string, unknown>>("lf_core_known", {});
    const errorLog = readJSON<unknown[]>("lf_error_log", []);

    if (Object.keys(done).length === 0 && !placement.level) {
      return { href: "/placement", title: "تعیین سطح کن", desc: "۳ دقیقه تا پیدا کردن کتاب مناسب تو.", emoji: "🎯" };
    }
    if (Object.keys(coreKnown).length < 10) {
      return { href: "/core-words", title: "واژهٔ طلایی امروز", desc: "با ۵ واژهٔ جدید شروع کن.", emoji: "💎" };
    }
    if (Array.isArray(errorLog) && errorLog.length > 0) {
      return { href: "/error-log", title: "مرور اشتباهاتت", desc: "غلط‌های ذخیره‌شده را مرور فاصله‌دار کن.", emoji: "📓" };
    }
    if ((profile.streak || 0) < 1 || profile.lastDay !== new Date().toDateString()) {
      return { href: "/daily", title: "مأموریت روزانه", desc: "واژه، اصطلاح، نکته و چالش امروز را کامل کن.", emoji: "🗓️" };
    }
    return { href: "/flashcards", title: "مرور لایتنر", desc: "کارت‌های سررسیده را مرور کن.", emoji: "🃏" };
  } catch {
    return { href: "/books", title: "ادامهٔ کتاب‌ها", desc: "یک درس جدید بخوان.", emoji: "📚" };
  }
}

export function NextStep() {
  const [s, setS] = useState<Suggestion | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setS(suggest());
  }, []);
  if (!s) return null;
  return (
    <section className="max-w-7xl mx-auto px-4 mt-6">
      <Link href={s.href} className="rounded-2xl btn-magic text-white p-4 flex items-center gap-3 shadow card-hover">
        <span className="text-3xl">{s.emoji}</span>
        <span className="flex-1">
          <span className="block font-black text-sm">قدم پیشنهادی امروز</span>
          <span className="block font-black text-lg">{s.title}</span>
          <span className="block text-white/80 text-[12px] mt-0.5">{s.desc}</span>
        </span>
        <span className="font-black">➜</span>
      </Link>
    </section>
  );
}