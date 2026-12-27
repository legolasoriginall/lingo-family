import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import type { Viewport } from "next";
import { PwaRegister, InstallPwa, PwaInstallButton } from "@/components/pwa";
import { OfflineBadge } from "@/components/offline";
import { ThemeToggle, ThemeInit, GlobalKeys } from "@/components/theme";
import { AccentToggle } from "@/components/speak";
import { asset } from "@/lib/asset";
import { STATS, faNum } from "@/lib/stats";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#4f46e5",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: { default: "لینگو فمیلی | آموزش حرفه‌ای زبان انگلیسی کودکان", template: "%s | لینگو فمیلی" },
  description: `آموزش انگلیسی از صفر تا صد: ${faNum(STATS.lessons)} درس Family and Friends، ${faNum(STATS.words)} واژه، ${faNum(STATS.tenses)} زمان، ${faNum(STATS.phrasalAll)} فعل عبارتی، ${faNum(STATS.collocations)} هم‌نشینی، ${faNum(STATS.prepositions)} حرف اضافه، ${faNum(STATS.tips)} نکته، معلم هوشمند و آزمون تعیین سطح`,
  keywords: ["آموزش انگلیسی کودکان", "Family and Friends", "فمیلی فرندز", "فلش‌کارت انگلیسی", "داستان انگلیسی کودکان"],
  openGraph: {
    title: "لینگو فمیلی 🦊 — انگلیسی را مثل بازی یاد بگیر",
    description: `${faNum(STATS.books)} کتاب Family and Friends • ${faNum(STATS.stories)} داستان • ${faNum(STATS.words)} واژه • ${faNum(STATS.tips)} نکته • ${faNum(STATS.phrasalAll)} فعل عبارتی • معلم هوشمند`,
    type: "website",
    locale: "fa_IR",
  },
  twitter: { card: "summary_large_image", title: "لینگو فمیلی 🦊", description: "آموزش انگلیسی کودکان با Family and Friends" },
  manifest: asset("/manifest.webmanifest"),
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "لینگو فمیلی" },
  icons: {
    icon: [
      { url: asset("/icons/icon-192.png"), sizes: "192x192", type: "image/png" },
      { url: asset("/icons/icon-512.png"), sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: asset("/icons/apple-touch-icon.png"), sizes: "180x180" }],
  },
};

function Nav() {
  return (
    <header className="sticky top-0 z-50 glass border-b border-white/60 shadow-[0_8px_30px_-12px_rgba(79,70,229,.25)]">
      <div className="h-1 bg-gradient-to-l from-orange-400 via-fuchsia-500 to-indigo-600" />
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-3 group min-w-0">
          <span className="w-11 h-11 rounded-2xl btn-magic grid place-items-center text-2xl shadow-lg ring-2 ring-white/60 group-hover:scale-110 group-hover:rotate-6 transition-transform shrink-0">🦊</span>
          <span className="leading-tight min-w-0">
            <span className="block font-black text-lg whitespace-nowrap">لینگو فمیلی</span>
            <span className="hidden sm:block text-[11px] text-indigo-600 font-bold font-en tracking-wide whitespace-nowrap">LINGO FAMILY • Family and Friends</span>
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-1 text-sm font-bold whitespace-nowrap overflow-x-auto scrollbar-cute min-w-0 [&>*]:shrink-0">
          <Link className="px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/">خانه</Link>
          <Link className="px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/books">📚 کتاب‌ها</Link>
          <Link className="px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/flashcards">🃏 فلش‌کارت</Link>
          <Link className="px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/games">🎮 بازی</Link>
          <Link className="px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/dictionary">📖 دیکشنری</Link>
          <Link className="px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/placement">🎯 تعیین سطح</Link>
          <Link className="px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/progress">📊 پیشرفت</Link>
          <div className="relative group">
            <button className="px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700">✨ بیشتر ▾</button>
            <div className="absolute left-0 top-full pt-2 hidden group-hover:block group-focus-within:block z-50">
              <div className="bg-white border border-indigo-100 rounded-2xl shadow-2xl p-2 w-[27rem] text-right grid grid-cols-2 gap-0.5">
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/daily">🗓️ مأموریت روزانه</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/core-words">💎 ۵۰۰ واژهٔ طلایی</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/gap-fill">🕳️ تمرین جای خالی</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/transform">🔄 تبدیل جمله</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/error-log">📓 دفتر اشتباهاتم</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/study-planner">🧭programme</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/speaking">🎤 تمرین صحبت (تشخیص گفتار)</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/listening-comprehension">🎧 درک مطلب شنیداری</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/mock-exam">📋 آزمون آزمایشی CEFR</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/dictation">🎧 تمرین دیکته</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/translate">🔁 تمرین ترجمه</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/worksheets">🖨️ کاربرگ چاپی</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/plan">🗓️ برنامه ۳۰ روزه</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/journey">🧭 مسیر A1 تا C2</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/beginner">🚀 راهنمای صفر تا صد</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/can-do">✅ مأموریت‌های A1 تا C2</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/roadmap">🗺️ نقشه راه</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/tenses">🕰️ {faNum(STATS.tenses)} زمان انگلیسی</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/irregular">📕 افعال بی‌قاعده</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/phrasal-verbs">🧩 فعل‌های عبارتی</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/confusing-words">🔀 کلمات گیج‌کننده</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/collocations">🧱 هم‌نشینی‌ها</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/prepositions">📍 حرف اضافه‌ها</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/linking-words">🔗 کلمات ربط</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/verb-patterns">🧩 الگوی فعل</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/sentence-builders">🏗️ ساختار جمله</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/word-formation">🧬 ساخت واژه</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/spelling">🔤 املا و هجی</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/minimal-pairs">🎧 تلفظ مشابه</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/us-vs-uk">🇺🇸🇬🇧 تفاوت آمریکایی و بریتانیایی</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/connected-speech">🎙️ گفتار پیوسته</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/academic-words">🎓 واژگان آکادمیک</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/writing-templates">✉️ الگوهای نوشتاری</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/reading">📖 خواندن درجه‌بندی‌شده</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/mistakes">🚫 اشتباه‌های رایج</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/phrases">💬 عبارت‌های کاربردی</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/idioms">🧩 اصطلاح‌ها</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/grammar">🧠 مرجع گرامر</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/tips">💡 نکته‌های طلایی</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/vocabulary">🗂️ واژه‌نامهٔ موضوعی</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/situations">🗣️ جمله‌های موقعیتی</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/writing">✍️ تمرین نوشتن</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/writing-check">🪄 تصحیح‌گر نوشته</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/listening">🎧 تمرین شنیداری</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/review">📝 آزمون جامع</Link>
                <Link className="block px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/parents">👪 راهنمای والدین</Link>
              </div>
            </div>
          </div>
          <Link className="px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/search">🔍 جست‌وجو</Link>
          <Link className="px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/phonics">🔤 فونیکس</Link>
          <Link className="px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/pronunciation">🔊 تلفظ</Link>
          <Link className="px-3 py-2 rounded-xl hover:bg-gradient-to-l hover:from-amber-100 hover:to-orange-100 hover:text-orange-700" href="/tutor">🦉 معلم هوشمند</Link>
        </nav>
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <AccentToggle />
          <ThemeToggle />
          <Link href="/leaderboard" className="hidden lg:inline-flex px-3 py-2 rounded-xl bg-amber-100 text-amber-800 text-sm font-black">🏆 رتبه</Link>
          <Link href="/books" className="hidden sm:inline-flex px-4 py-2.5 rounded-2xl btn-magic text-white text-sm font-black">شروع یادگیری ✨</Link>
        </div>
      </div>
      <div className="md:hidden border-t border-indigo-50 overflow-x-auto scrollbar-cute">
        <div className="flex gap-1 px-3 py-2 text-[13px] font-bold whitespace-nowrap">
          <Link className="px-3 py-1.5 rounded-lg bg-indigo-50" href="/">خانه</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-amber-100" href="/daily">🗓️ مأموریت روزانه</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-violet-50" href="/core-words">💎 ۵۰۰ واژه</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-teal-50" href="/gap-fill">🕳️ جای خالی</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-violet-50" href="/transform">🔄 تبدیل جمله</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-rose-50" href="/error-log">📓 اشتباهاتم</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-indigo-50" href="/study-planner">🧭 برنامه‌ساز</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-rose-50" href="/speaking">🎤 صحبت</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-cyan-50" href="/listening-comprehension">🎧 درک شنیداری</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-indigo-50" href="/mock-exam">📋 آزمون آزمایشی</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-sky-50" href="/dictation">🎧 دیکته</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-teal-50" href="/translate">🔁 ترجمه</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-orange-50" href="/worksheets">🖨️ کاربرگ</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-indigo-50" href="/books">📚 کتاب‌ها</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-indigo-50" href="/flashcards">🃏 فلش‌کارت</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-indigo-50" href="/games">🎮 بازی</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-indigo-50" href="/dictionary">📖 دیکشنری</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-indigo-50" href="/placement">🎯 تعیین سطح</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-indigo-50" href="/progress">📊 پیشرفت</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-emerald-100" href="/plan">🗓️ برنامه ۳۰ روزه</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-amber-100" href="/roadmap">🗺️ نقشه راه</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-emerald-100" href="/beginner">🚀 صفر تا صد</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-violet-100" href="/can-do">✅ مأموریت‌ها</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-blue-50" href="/us-vs-uk">🇺🇸🇬🇧 US/UK</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-rose-50" href="/connected-speech">🎙️ گفتار پیوسته</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-teal-50" href="/academic-words">🎓 آکادمیک</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-indigo-50" href="/phrases">💬 عبارت‌ها</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-indigo-50" href="/grammar">🧠 گرامر</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-indigo-50" href="/tips">💡 نکته‌ها</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-fuchsia-50" href="/idioms">🧩 اصطلاح‌ها</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-fuchsia-50" href="/phrasal-verbs">🧩 فعل عبارتی</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-sky-50" href="/confusing-words">🔀 کلمات گیج‌کننده</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-orange-50" href="/collocations">🧱 هم‌نشینی</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-sky-50" href="/prepositions">📍 حرف اضافه</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-violet-50" href="/linking-words">🔗 کلمات ربط</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-rose-50" href="/verb-patterns">🧩 الگوی فعل</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-indigo-50" href="/sentence-builders">🏗️ ساختار جمله</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-emerald-50" href="/word-formation">🧬 ساخت واژه</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-amber-50" href="/spelling">🔤 املا و هجی</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-violet-50" href="/minimal-pairs">🎧 تلفظ مشابه</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-sky-50" href="/writing-templates">✉️ الگوهای نوشتاری</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-teal-50" href="/reading">📖 خواندن درجه‌بندی‌شده</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-slate-100" href="/review">📝 آزمون جامع</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-lime-50" href="/vocabulary">🗂️ واژه‌نامه</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-teal-50" href="/situations">🗣️ موقعیت‌ها</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-yellow-50" href="/writing">✍️ نوشتن</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-yellow-50" href="/writing-check">🪄 تصحیح‌گر</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-indigo-50" href="/listening">🎧 شنیداری</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-indigo-50" href="/search">🔍 جست‌وجو</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-indigo-50" href="/phonics">🔤 فونیکس</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-cyan-50" href="/pronunciation">🔊 تلفظ</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-amber-100" href="/tutor">🦉 معلم هوشمند</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-rose-50" href="/mistakes">🚫 اشتباه‌ها</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-teal-50" href="/parents">👪 والدین</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-orange-50" href="/tenses">🕰️ زمان‌ها</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-cyan-50" href="/wh-questions">❓ پرسشی</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-pink-50" href="/adjectives">🌈 صفت‌ها</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-red-50" href="/irregular">📕 افعال</Link>
          <Link className="px-3 py-1.5 rounded-lg bg-lime-50" href="/dialogues">💬 مکالمه</Link>
        </div>
      </div>
    </header>
  );
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css" />
        <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@700;800;900&display=swap" rel="stylesheet" />
        <ThemeInit />
      </head>
      <body className="min-h-screen">
        <Nav />
        <PwaRegister />
        <GlobalKeys />
        <main className="min-h-[70vh]">{children}</main>
        <InstallPwa />
        <footer className="mt-16 bg-slate-900 text-slate-200 relative overflow-hidden">
          <div className="h-1.5 bg-gradient-to-l from-orange-400 via-fuchsia-500 to-indigo-600" />
          <div className="orb w-96 h-96 bg-fuchsia-600/20 -top-20 -left-20 anim-drift" />
          <div className="orb w-80 h-80 bg-indigo-600/25 bottom-0 right-1/4 anim-drift" style={{ animationDelay: "3s" }} />
          <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-4 gap-8 relative">
            <div>
              <div className="flex items-center gap-2 text-xl font-black text-white"><span className="text-3xl">🦊</span> لینگو فمیلی</div>
              <p className="mt-3 text-sm leading-7 text-slate-400">مرجع حرفه‌ای آموزش انگلیسی کودکان با سری کامل Family and Friends — داستان مصور، تلفظ آمریکایی و بریتانیایی، بازی و آزمون هوشمند.</p>
              <div className="mt-4 flex gap-2 text-2xl"><span>🌍</span><span>🎧</span><span>📚</span><span>🏆</span></div>
            </div>
            <div>
              <div className="font-black text-white mb-3">📚 کتاب‌ها</div>
              <ul className="space-y-2 text-sm">
                <li><Link href="/books/starter">استارتر (۴ تا ۶ سال)</Link></li>
                <li><Link href="/books/level-1">سطح ۱ — مدرسه و خانه</Link></li>
                <li><Link href="/books/level-2">سطح ۲ — پارک و شهر</Link></li>
                <li><Link href="/books/level-3">سطح ۳ — سفر و طبیعت</Link></li>
                <li><Link href="/books/level-4">سطح ۴ — فضا و تاریخ</Link></li>
                <li><Link href="/books/level-5">سطح ۵ — جهان واقعی</Link></li>
              </ul>
            </div>
            <div>
              <div className="font-black text-white mb-3">🚀 یادگیری هوشمند</div>
              <ul className="space-y-2 text-sm">
                <li><Link href="/flashcards">فلش‌کارت با تکرار هوشمند</Link></li>
                <li><Link href="/games">بازی واژگان و املا</Link></li>
                <li><Link href="/placement">آزمون تعیین سطح رایگان</Link></li>
                <li><Link href="/dictionary">دیکشنری تصویری {faNum(STATS.words)} واژه</Link></li>
                <li><Link href="/progress">داشبورد پیشرفت و استریک</Link></li>
                <li><Link href="/plan">برنامه ۳۰ روزه صفر تا صد 🗓️</Link></li>
                <li><Link href="/daily">مأموریت روزانه 🗓️</Link></li>
                <li><Link href="/core-words">۵۰۰ واژهٔ طلایی از صفر 💎</Link></li>
                <li><Link href="/gap-fill">تمرین جای خالی (Cloze) 🕳️</Link></li>
                <li><Link href="/transform">آزمایشگاه تبدیل جمله ({faNum(STATS.transformItems)} تمرین) 🔄</Link></li>
                <li><Link href="/error-log">دفتر اشتباهات شخصی 📓</Link></li>
                <li><Link href="/study-planner">برنامه‌ساز هفتگی شخصی 🧭</Link></li>
                <li><Link href="/speaking">تمرین صحبت با تشخیص گفتار ({faNum(STATS.speakingSentences)} جمله) 🎤</Link></li>
                <li><Link href="/listening-comprehension">درک مطلب شنیداری A1–C2 🎧</Link></li>
                <li><Link href="/mock-exam">آزمون آزمایشی سطح‌بندی‌شده CEFR 📋</Link></li>
                <li><Link href="/dictation">تمرین دیکته ({faNum(STATS.dictationSentences)}) 🎧</Link></li>
                <li><Link href="/translate">تمرین ترجمه ({faNum(STATS.translateSentences)}) 🔁</Link></li>
                <li><Link href="/worksheets">کاربرگ چاپی ({faNum(STATS.worksheetSources)} درس و بسته) 🖨️</Link></li>
                <li><Link href="/roadmap">نقشه راه صفر تا صد 🗺️</Link></li>
                <li><Link href="/journey">مسیر کامل A1 تا C2 🧭</Link></li>
                <li><Link href="/can-do">{faNum(STATS.missions)} مأموریت «من می‌توانم» A1–C2 ✅</Link></li>
                <li><Link href="/us-vs-uk">{faNum(STATS.usUk)} تفاوت آمریکایی/بریتانیایی 🇺🇸🇬🇧</Link></li>
                <li><Link href="/connected-speech">{faNum(STATS.connectedSpeech)} قاعدهٔ گفتار پیوسته 🎙️</Link></li>
                <li><Link href="/academic-words">{faNum(STATS.academicWords)} واژهٔ آکادمیک 🎓</Link></li>
                <li><Link href="/tips">{faNum(STATS.tips)} نکته یادگیری زبان 💡</Link></li>
                <li><Link href="/phrases">کتابچه جمله‌های کاربردی 🗣️</Link></li>
                <li><Link href="/idioms">اصطلاح‌ها و فعل‌های عبارتی 🧩</Link></li>
                <li><Link href="/phrasal-verbs">فعل‌های عبارتی ({faNum(STATS.phrasalAll)}) 🧩</Link></li>
                <li><Link href="/confusing-words">کلمات گیج‌کننده 🔀</Link></li>
                <li><Link href="/collocations">هم‌نشینی‌ها ({faNum(STATS.collocations)}) 🧱</Link></li>
                <li><Link href="/prepositions">حرف اضافه‌ها ({faNum(STATS.prepositions)}) 📍</Link></li>
                <li><Link href="/linking-words">کلمات ربط ({faNum(STATS.linkingWords)}) 🔗</Link></li>
                <li><Link href="/verb-patterns">الگوهای فعل ({faNum(STATS.verbPatterns)}) 🧩</Link></li>
                <li><Link href="/sentence-builders">ساختار جمله ({faNum(STATS.sentenceBuilders)}) 🏗️</Link></li>
                <li><Link href="/word-formation">ساخت واژه ({faNum(STATS.wordForms)}) 🧬</Link></li>
                <li><Link href="/spelling">املای دشوار و قواعد هجی ({faNum(STATS.spelling)}) 🔤</Link></li>
                <li><Link href="/minimal-pairs">حداقل جفت‌های تلفظ ({faNum(STATS.minimalPairs)}) 🎧</Link></li>
                <li><Link href="/writing-templates">الگوهای نوشتاری ({faNum(STATS.writingTemplates)}) ✉️</Link></li>
                <li><Link href="/reading">متن‌های خواندنی A1–C2 ({faNum(STATS.readingPassages)}) 📖</Link></li>
                <li><Link href="/review">آزمون جامع و مرور 📝</Link></li>
                <li><Link href="/vocabulary">واژه‌نامهٔ موضوعی {faNum(STATS.packWords)} واژه 🗂️</Link></li>
                <li><Link href="/situations">جمله‌های موقعیتی روزمره 🗣️</Link></li>
                <li><Link href="/writing">تمرین نوشتن با تصحیح فوری ✍️</Link></li>
                <li><Link href="/writing-check">تصحیح‌گر هوشمند نوشته 🪄</Link></li>
                <li><Link href="/listening">تمرین شنیداری 🎧</Link></li>
                <li><Link href="/grammar">فهرست گرامر {faNum(STATS.lessons)} درس 🧠</Link></li>
                <li><Link href="/mistakes">{faNum(STATS.mistakes)} اشتباه رایج 🚫</Link></li>
                <li><Link href="/parents">راهنمای والدین 👪</Link></li>
                <li><Link href="/numbers">اعداد و رنگ‌ها 🔢</Link></li>
                <li><Link href="/stories">فهرست {faNum(STATS.stories)} داستان 📚</Link></li>
                <li><Link href="/tenses">{faNum(STATS.tenses)} زمان انگلیسی 🕰️</Link></li>
                <li><Link href="/irregular">{faNum(STATS.irregular)} فعل بی‌قاعده 📕</Link></li>
                <li><Link href="/wh-questions">کلمات پرسشی ❓</Link></li>
                <li><Link href="/adjectives">صفت‌های پرکاربرد 🌈</Link></li>
                <li><Link href="/dialogues">مکالمه‌های کوتاه 💬</Link></li>
                <li><Link href="/phonics">فونیکس و آهنگ‌ها 🔤</Link></li>
                <li><Link href="/pronunciation">تلفظ کامل 🔊</Link></li>
                <li><PwaInstallButton /></li>
              </ul>
            </div>
            <div>
              <div className="font-black text-white mb-3">💡 پیشنهاد مطالعه امروز</div>
              <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-fuchsia-600 p-4 text-sm leading-7">
                هر روز فقط <b>۱۵ دقیقه</b>: ۵ واژه جدید + ۱ بار گوش دادن به داستان + ۱ بازی. مغز با تکرار روزانه ۳ برابر بهتر حفظ می‌کند! 🧠✨
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 py-4 text-center text-xs text-slate-500">ساخته شده با ❤️ برای کودکان ایران • نسخه پرسرعت نسل جدید • ۱۴۰۵</div>
        </footer>
      </body>
    </html>
  );
}
