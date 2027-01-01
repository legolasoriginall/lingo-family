import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import type { Viewport } from "next";
import { PwaRegister, InstallPwa, PwaInstallButton } from "@/components/pwa";
import { UpdatePrompt } from "@/components/update-prompt";
import { ProfileSwitcher } from "@/components/profile-switcher";
import { SyncAuto } from "@/components/sync-auto";
import { OfflineBadge } from "@/components/offline";
import { ThemeToggle, ThemeInit, GlobalKeys } from "@/components/theme";
import { AccentToggle } from "@/components/speak";
import MobileNav from "@/components/mobile-nav";
import MoreMenu from "@/components/more-menu";
import { asset } from "@/lib/asset";
import { COUNTS } from "@/lib/counts";
import { faNum } from "@/lib/fa-num";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#4f46e5",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: { default: "لینگو فمیلی | آموزش حرفه‌ای زبان انگلیسی کودکان", template: "%s | لینگو فمیلی" },
  description: `آموزش انگلیسی از صفر تا صد: ${faNum(COUNTS.lessons)} درس Family and Friends، ${faNum(COUNTS.words)} واژه (${faNum(COUNTS.bookWords)} واژهٔ کتاب + ${faNum(COUNTS.packWords)} واژهٔ موضوعی)، ${faNum(COUNTS.tenses)} زمان، ${faNum(COUNTS.phrasalVerbs)} فعل عبارتی، ${faNum(COUNTS.collocations)} هم‌نشینی، ${faNum(COUNTS.prepositions)} حرف اضافه، ${faNum(COUNTS.tips)} نکته، معلم هوشمند و آزمون تعیین سطح`,
  keywords: ["آموزش انگلیسی کودکان", "Family and Friends", "فمیلی فرندز", "فلش‌کارت انگلیسی", "داستان انگلیسی کودکان"],
  openGraph: {
    title: "لینگو فمیلی 🦊 — انگلیسی را مثل بازی یاد بگیر",
    description: `${faNum(COUNTS.books)} کتاب Family and Friends • ${faNum(COUNTS.stories)} داستان • ${faNum(COUNTS.words)} واژه • ${faNum(COUNTS.tips)} نکته • ${faNum(COUNTS.phrasalVerbs)} فعل عبارتی • معلم هوشمند`,
    type: "website",
    locale: "fa_IR",
  },
  twitter: { card: "summary_large_image", title: "لینگو فمیلی 🦊", description: `${faNum(COUNTS.books)} کتاب Family and Friends • ${faNum(COUNTS.lessons)} درس • ${faNum(COUNTS.words)} واژه • ${faNum(COUNTS.phrasalVerbs)} فعل عبارتی • ${faNum(COUNTS.tips)} نکته` },
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "لینگو فمیلی" },
  icons: {
    icon: [
      { url: asset("/icons/icon-192.png"), sizes: "192x192", type: "image/png" },
      { url: asset("/icons/icon-512.png"), sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: asset("/icons/apple-touch-icon.png"), sizes: "180x180" }],
  },
};

const MORE_MENU_ITEMS = [
  { href: "/daily", label: "🗓️ مأموریت روزانه" },
  { href: "/core-words", label: "💎 واژه‌های طلایی" },
  { href: "/gap-fill", label: "🕳️ تمرین جای خالی" },
  { href: "/transform", label: "🔄 تبدیل جمله" },
  { href: "/error-log", label: "📓 دفتر اشتباهاتم" },
  { href: "/study-planner", label: "🧭 برنامه‌ساز هفتگی" },
  { href: "/speaking", label: "🎤 تمرین صحبت (تشخیص گفتار)" },
  { href: "/listening-comprehension", label: "🎧 درک مطلب شنیداری" },
  { href: "/mock-exam", label: "📋 آزمون آزمایشی CEFR" },
  { href: "/dictation", label: "🎧 تمرین دیکته" },
  { href: "/translate", label: "🔁 تمرین ترجمه" },
  { href: "/worksheets", label: "🖨️ کاربرگ چاپی" },
  { href: "/plan", label: "🗓️ برنامهٔ ۳۰ روزه" },
  { href: "/journey", label: "🧭 مسیر A1 تا C2" },
  { href: "/beginner", label: "🚀 راهنمای صفر تا صد" },
  { href: "/kids", label: "👶 پایهٔ کودکان" },
  { href: "/coloring", label: "🎨 رنگ‌آمیزی جادویی" },
  { href: "/video-lessons", label: "🎬 ویدیوهای آموزشی" },
  { href: "/can-do", label: "✅ مأموریت‌های A1 تا C2" },
  { href: "/roadmap", label: "🗺️ نقشه راه" },
  { href: "/tenses", label: `🕰️ ${faNum(COUNTS.tenses)} زمان انگلیسی` },
  { href: "/irregular", label: "📕 افعال بی‌قاعده" },
  { href: "/phrasal-verbs", label: "🧩 فعل‌های عبارتی" },
  { href: "/confusing-words", label: "🔀 کلمات گیج‌کننده" },
  { href: "/collocations", label: "🧱 هم‌نشینی‌ها" },
  { href: "/prepositions", label: "📍 حرف اضافه‌ها" },
  { href: "/linking-words", label: "🔗 کلمات ربط" },
  { href: "/verb-patterns", label: "🧩 الگوی فعل" },
  { href: "/sentence-builders", label: "🏗️ ساختار جمله" },
  { href: "/word-formation", label: "🧬 ساخت واژه" },
  { href: "/spelling", label: "🔤 املا و هجی" },
  { href: "/minimal-pairs", label: "🎧 تلفظ مشابه" },
  { href: "/homophones", label: "🎵 هم‌آواها" },
  { href: "/us-vs-uk", label: "🇺🇸🇬🇧 تفاوت آمریکایی و بریتانیایی" },
  { href: "/connected-speech", label: "🎙️ گفتار پیوسته" },
  { href: "/academic-words", label: "🎓 واژگان آکادمیک" },
  { href: "/writing-templates", label: "✉️ الگوهای نوشتاری" },
  { href: "/reading", label: "📖 خواندن درجه‌بندی‌شده" },
  { href: "/mistakes", label: "🚫 اشتباه‌های رایج" },
  { href: "/phrases", label: "💬 عبارت‌های کاربردی" },
  { href: "/idioms", label: "🧩 اصطلاح‌ها" },
  { href: "/grammar", label: "🧠 مرجع گرامر" },
  { href: "/tips", label: "💡 نکته‌های طلایی" },
  { href: "/strategies", label: "🎯 راهبردهای یادگیری" },
  { href: "/vocabulary", label: "🗂️ واژه‌نامهٔ موضوعی" },
  { href: "/situations", label: "🗣️ جمله‌های موقعیتی" },
  { href: "/small-talk", label: "💬 گفت‌وگوی روزمره" },
  { href: "/functions", label: "🎭 جمله‌های مؤدبانه" },
  { href: "/stress", label: "🎵 تکیه و آهنگ" },
  { href: "/methods", label: "🧠 روش‌های یادگیری" },
  { href: "/course", label: "🗺️ دورهٔ ۱۲۰ گامی" },
  { href: "/writing", label: "✍️ تمرین نوشتن" },
  { href: "/writing-check", label: "🪄 تصحیح‌گر نوشته" },
  { href: "/listening", label: "🎧 تمرین شنیداری" },
  { href: "/review", label: "📝 آزمون جامع" },
  { href: "/parents", label: "👪 راهنمای والدین" },
];

const MOBILE_NAV_ITEMS = [
  { href: "/", label: "🏠 خانه", tone: "bg-indigo-50 text-indigo-800" },
  { href: "/daily", label: "🗓️ مأموریت روزانه", tone: "bg-amber-100 text-amber-900" },
  { href: "/core-words", label: "💎 واژه‌های طلایی", tone: "bg-violet-50 text-violet-800" },
  { href: "/gap-fill", label: "🕳️ تمرین جای خالی", tone: "bg-teal-50 text-teal-800" },
  { href: "/transform", label: "🔄 تبدیل جمله", tone: "bg-violet-50 text-violet-800" },
  { href: "/error-log", label: "📓 دفتر اشتباهاتم", tone: "bg-rose-50 text-rose-800" },
  { href: "/study-planner", label: "🧭 برنامه‌ساز هفتگی", tone: "bg-indigo-50 text-indigo-800" },
  { href: "/speaking", label: "🎤 تمرین صحبت", tone: "bg-rose-50 text-rose-800" },
  { href: "/listening-comprehension", label: "🎧 درک شنیداری", tone: "bg-cyan-50 text-cyan-800" },
  { href: "/mock-exam", label: "📋 آزمون CEFR", tone: "bg-indigo-50 text-indigo-800" },
  { href: "/dictation", label: "🎧 تمرین دیکته", tone: "bg-sky-50 text-sky-800" },
  { href: "/translate", label: "🔁 تمرین ترجمه", tone: "bg-teal-50 text-teal-800" },
  { href: "/worksheets", label: "🖨️ کاربرگ چاپی", tone: "bg-orange-50 text-orange-800" },
  { href: "/books", label: "📚 کتاب‌ها", tone: "bg-indigo-50 text-indigo-800" },
  { href: "/flashcards", label: "🃏 فلش‌کارت", tone: "bg-indigo-50 text-indigo-800" },
  { href: "/games", label: "🎮 بازی", tone: "bg-indigo-50 text-indigo-800" },
  { href: "/dictionary", label: "📖 دیکشنری", tone: "bg-indigo-50 text-indigo-800" },
  { href: "/placement", label: "🎯 تعیین سطح", tone: "bg-indigo-50 text-indigo-800" },
  { href: "/progress", label: "📊 پیشرفت", tone: "bg-indigo-50 text-indigo-800" },
  { href: "/plan", label: "🗓️ برنامهٔ ۳۰ روزه", tone: "bg-emerald-100 text-emerald-900" },
  { href: "/roadmap", label: "🗺️ نقشه راه", tone: "bg-amber-100 text-amber-900" },
  { href: "/journey", label: "🧭 مسیر A1 تا C2", tone: "bg-amber-100 text-amber-900" },
  { href: "/beginner", label: "🚀 راهنمای صفر تا صد", tone: "bg-emerald-100 text-emerald-900" },
  { href: "/kids", label: "👶 پایهٔ کودکان", tone: "bg-pink-100 text-pink-900" },
  { href: "/coloring", label: "🎨 رنگ‌آمیزی", tone: "bg-rose-100 text-rose-900" },
  { href: "/video-lessons", label: "🎬 ویدیوی آموزشی", tone: "bg-violet-100 text-violet-900" },
  { href: "/can-do", label: "✅ مأموریت‌های A1–C2", tone: "bg-violet-100 text-violet-900" },
  { href: "/us-vs-uk", label: "🇺🇸🇬🇧 تفاوت US/UK", tone: "bg-blue-50 text-blue-800" },
  { href: "/connected-speech", label: "🎙️ گفتار پیوسته", tone: "bg-rose-50 text-rose-800" },
  { href: "/stress", label: "🎵 تکیه و آهنگ", tone: "bg-rose-50 text-rose-800" },
  { href: "/academic-words", label: "🎓 واژهٔ آکادمیک", tone: "bg-teal-50 text-teal-800" },
  { href: "/phrases", label: "💬 عبارت‌های کاربردی", tone: "bg-indigo-50 text-indigo-800" },
  { href: "/grammar", label: "🧠 مرجع گرامر", tone: "bg-indigo-50 text-indigo-800" },
  { href: "/tips", label: "💡 نکته‌های طلایی", tone: "bg-indigo-50 text-indigo-800" },
  { href: "/idioms", label: "🧩 اصطلاح‌ها", tone: "bg-fuchsia-50 text-fuchsia-800" },
  { href: "/phrasal-verbs", label: "🧩 فعل‌های عبارتی", tone: "bg-fuchsia-50 text-fuchsia-800" },
  { href: "/confusing-words", label: "🔀 کلمات گیج‌کننده", tone: "bg-sky-50 text-sky-800" },
  { href: "/collocations", label: "🧱 هم‌نشینی‌ها", tone: "bg-orange-50 text-orange-800" },
  { href: "/prepositions", label: "📍 حرف اضافه‌ها", tone: "bg-sky-50 text-sky-800" },
  { href: "/linking-words", label: "🔗 کلمات ربط", tone: "bg-violet-50 text-violet-800" },
  { href: "/verb-patterns", label: "🧩 الگوی فعل", tone: "bg-rose-50 text-rose-800" },
  { href: "/sentence-builders", label: "🏗️ ساختار جمله", tone: "bg-indigo-50 text-indigo-800" },
  { href: "/word-formation", label: "🧬 ساخت واژه", tone: "bg-emerald-50 text-emerald-800" },
  { href: "/spelling", label: "🔤 املا و هجی", tone: "bg-amber-50 text-amber-900" },
  { href: "/minimal-pairs", label: "🎧 تلفظ مشابه", tone: "bg-violet-50 text-violet-800" },
  { href: "/homophones", label: "🎵 هم‌آواها", tone: "bg-fuchsia-50 text-fuchsia-800" },
  { href: "/writing-templates", label: "✉️ الگوهای نوشتاری", tone: "bg-sky-50 text-sky-800" },
  { href: "/reading", label: "📖 خواندن درجه‌بندی‌شده", tone: "bg-teal-50 text-teal-800" },
  { href: "/review", label: "📝 آزمون جامع", tone: "bg-slate-100 text-slate-700" },
  { href: "/vocabulary", label: "🗂️ واژه‌نامهٔ موضوعی", tone: "bg-lime-50 text-lime-900" },
  { href: "/situations", label: "🗣️ جمله‌های موقعیتی", tone: "bg-teal-50 text-teal-800" },
  { href: "/small-talk", label: "💬 گفت‌وگوی روزمره", tone: "bg-teal-50 text-teal-800" },
  { href: "/functions", label: "🎭 جمله‌های مؤدبانه", tone: "bg-violet-50 text-violet-800" },
  { href: "/methods", label: "🧠 روش‌های یادگیری", tone: "bg-amber-50 text-amber-900" },
  { href: "/course", label: "🗺️ دورهٔ ۱۲۰ گامی", tone: "bg-teal-50 text-teal-900" },
  { href: "/writing", label: "✍️ تمرین نوشتن", tone: "bg-yellow-50 text-yellow-900" },
  { href: "/writing-check", label: "🪄 تصحیح‌گر نوشته", tone: "bg-yellow-50 text-yellow-900" },
  { href: "/listening", label: "🎧 تمرین شنیداری", tone: "bg-indigo-50 text-indigo-800" },
  { href: "/search", label: "🔍 جست‌وجو", tone: "bg-indigo-50 text-indigo-800" },
  { href: "/phonics", label: "🔤 فونیکس", tone: "bg-indigo-50 text-indigo-800" },
  { href: "/pronunciation", label: "🔊 تلفظ", tone: "bg-cyan-50 text-cyan-800" },
  { href: "/tutor", label: "🦉 معلم هوشمند", tone: "bg-amber-100 text-amber-900" },
  { href: "/mistakes", label: "🚫 اشتباه‌های رایج", tone: "bg-rose-50 text-rose-800" },
  { href: "/parents", label: "👪 راهنمای والدین", tone: "bg-teal-50 text-teal-800" },
  { href: "/tenses", label: "🕰️ زمان‌های انگلیسی", tone: "bg-orange-50 text-orange-800" },
  { href: "/wh-questions", label: "❓ کلمات پرسشی", tone: "bg-cyan-50 text-cyan-800" },
  { href: "/adjectives", label: "🌈 صفت‌ها", tone: "bg-pink-50 text-pink-800" },
  { href: "/irregular", label: "📕 افعال بی‌قاعده", tone: "bg-red-50 text-red-800" },
  { href: "/dialogues", label: "💬 مکالمه‌های کوتاه", tone: "bg-lime-50 text-lime-900" },
];

const MENU_CATEGORIES = [
  "تمرین روزانه",
  "گرامر",
  "واژگان",
  "مهارت‌ها",
  "برنامه و پیشرفت",
  "ابزارها و منابع",
];

const DAILY_SET = new Set([
  "/daily", "/gap-fill", "/transform", "/error-log", "/mock-exam", "/translate",
  "/plan", "/journey", "/beginner", "/kids", "/coloring", "/video-lessons",
  "/can-do", "/roadmap", "/speaking", "/listening-comprehension", "/dictation",
  "/study-planner",
]);
const GRAMMAR_SET = new Set([
  "/tenses", "/irregular", "/phrasal-verbs", "/confusing-words", "/collocations",
  "/prepositions", "/linking-words", "/verb-patterns", "/sentence-builders",
  "/word-formation", "/spelling", "/minimal-pairs", "/homophones", "/us-vs-uk",
  "/connected-speech", "/writing-templates", "/mistakes", "/grammar", "/tips",
  "/strategies", "/functions", "/stress", "/wh-questions", "/adjectives",
  "/dialogues", "/academic-words",
]);
const VOCAB_SET = new Set([
  "/core-words", "/phrases", "/idioms", "/vocabulary", "/situations", "/small-talk",
]);
const SKILLS_SET = new Set([
  "/reading", "/writing", "/writing-check", "/listening", "/review", "/pronunciation",
  "/phonics",
]);
const PLAN_SET = new Set([
  "/progress", "/placement", "/course", "/worksheets",
]);

function catOf(href: string): string {
  if (DAILY_SET.has(href)) return "تمرین روزانه";
  if (GRAMMAR_SET.has(href)) return "گرامر";
  if (VOCAB_SET.has(href)) return "واژگان";
  if (SKILLS_SET.has(href)) return "مهارت‌ها";
  if (PLAN_SET.has(href)) return "برنامه و پیشرفت";
  return "ابزارها و منابع";
}

type AnyItem = { href: string; label: string; tone?: string };
function toGroups<T extends AnyItem>(items: T[]): { title: string; items: T[] }[] {
  const buckets = new Map<string, T[]>();
  for (const c of MENU_CATEGORIES) buckets.set(c, []);
  for (const it of items) {
    const c = catOf(it.href);
    if (!buckets.has(c)) buckets.set(c, []);
    buckets.get(c)!.push(it);
  }
  return MENU_CATEGORIES
    .filter((c) => (buckets.get(c)?.length ?? 0) > 0)
    .map((c) => ({ title: c, items: buckets.get(c)! }));
}

const MORE_MENU_GROUPS = toGroups(MORE_MENU_ITEMS);
const MOBILE_NAV_GROUPS = toGroups(MOBILE_NAV_ITEMS);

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
        <nav className="hidden md:flex items-center gap-1 text-sm font-bold whitespace-nowrap flex-wrap justify-end min-w-0 [&>*]:shrink-0">
          <Link className="inline-flex min-h-11 items-center px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/">خانه</Link>
          <Link className="inline-flex min-h-11 items-center px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/books">📚 کتاب‌ها</Link>
          <Link className="inline-flex min-h-11 items-center px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/flashcards">🃏 فلش‌کارت</Link>
          <Link className="inline-flex min-h-11 items-center px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/games">🎮 بازی</Link>
          <Link className="inline-flex min-h-11 items-center px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/dictionary">📖 دیکشنری</Link>
          <Link className="inline-flex min-h-11 items-center px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/placement">🎯 تعیین سطح</Link>
          <Link className="inline-flex min-h-11 items-center px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/progress">📊 پیشرفت</Link>
          <MoreMenu groups={MORE_MENU_GROUPS} />
          <Link className="inline-flex min-h-11 items-center px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/search">🔍 جست‌وجو</Link>
          <Link className="inline-flex min-h-11 items-center px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/phonics">🔤 فونیکس</Link>
          <Link className="inline-flex min-h-11 items-center px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-700" href="/pronunciation">🔊 تلفظ</Link>
          <Link className="inline-flex min-h-11 items-center px-3 py-2 rounded-xl hover:bg-gradient-to-l hover:from-amber-100 hover:to-orange-100 hover:text-orange-700" href="/tutor">🦉 معلم هوشمند</Link>
        </nav>
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <AccentToggle />
          <ThemeToggle />
          <Link href="/leaderboard" className="hidden lg:inline-flex items-center min-h-11 px-3 py-2 rounded-xl bg-amber-100 text-amber-800 text-sm font-black">🏆 رتبه</Link>
          <Link href="/books" className="hidden sm:inline-flex items-center min-h-11 px-4 py-2.5 rounded-2xl btn-magic text-white text-sm font-black">شروع یادگیری ✨</Link>
        </div>
      </div>
      <MobileNav groups={MOBILE_NAV_GROUPS} />
    </header>
  );
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <link rel="preload" href={asset("/fonts/Vazirmatn-Regular.woff2")} as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href={asset("/fonts/Nunito.woff2")} as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="stylesheet" href={asset("/fonts/vazirmatn.css")} />
        <link rel="stylesheet" href={asset("/fonts/nunito.css")} />
        <ThemeInit />
      </head>
      <body className="min-h-screen">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:right-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-white focus:text-indigo-700 focus:shadow-lg focus:font-black">پرش به محتوا</a>
        <Nav />
        <PwaRegister />
        <SyncAuto />
        <GlobalKeys />
        <main id="main-content" className="min-h-[70vh]" tabIndex={-1}>{children}</main>
        <InstallPwa />
        <UpdatePrompt />
        <ProfileSwitcher />
        <footer className="mt-16 bg-slate-900 text-slate-200 relative overflow-hidden" style={{ contentVisibility: "auto", containIntrinsicSize: "0 600px" }}>
          <div className="h-1.5 bg-gradient-to-l from-orange-400 via-fuchsia-500 to-indigo-600" />
          <div className="orb w-96 h-96 bg-fuchsia-600/20 -top-20 -left-20 anim-drift" />
          <div className="orb w-80 h-80 bg-indigo-600/25 bottom-0 right-1/4 anim-drift" style={{ animationDelay: "3s" }} />
          <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xl font-black text-white"><span className="text-3xl">🦊</span> لینگو فمیلی</div>
              <p className="mt-3 text-sm leading-7 text-slate-400">مرجع حرفه‌ای آموزش انگلیسی کودکان با سری کامل Family and Friends — داستان مصور، تلفظ آمریکایی و بریتانیایی، بازی و آزمون هوشمند.</p>
              <div className="mt-4 flex gap-2 text-2xl"><span>🌍</span><span>🎧</span><span>📚</span><span>🏆</span></div>
            </div>
            <div className="min-w-0">
              <div className="font-black text-white mb-3">📚 کتاب‌ها</div>
              <ul className="space-y-2 text-sm">
                <li><Link href="/books/starter">استارتر (۴ تا ۶ سال)</Link></li>
                <li><Link href="/books/level-1">سطح ۱ — مدرسه و خانه</Link></li>
                <li><Link href="/books/level-2">سطح ۲ — پارک و شهر</Link></li>
                <li><Link href="/books/level-3">سطح ۳ — سفر و طبیعت</Link></li>
                <li><Link href="/books/level-4">سطح ۴ — فضا و تاریخ</Link></li>
                <li><Link href="/books/level-5">سطح ۵ — جهان واقعی</Link></li>
                <li><Link href="/books/level-6">سطح ۶ — سطح طلایی</Link></li>
              </ul>
            </div>
            <div className="min-w-0">
              <div className="font-black text-white mb-3">🚀 یادگیری هوشمند</div>
              <ul className="space-y-2 text-sm">
                <li><Link href="/flashcards">فلش‌کارت با تکرار هوشمند</Link></li>
                <li><Link href="/games">بازی واژگان و املا</Link></li>
                <li><Link href="/coloring">رنگ‌آمیزی جادویی 🎨</Link></li>
                <li><Link href="/video-lessons">ویدیوهای آموزشی متحرک 🎬</Link></li>
                <li><Link href="/placement">آزمون تعیین سطح رایگان</Link></li>
                <li><Link href="/dictionary">دیکشنری تصویری {faNum(COUNTS.words)} واژه</Link></li>
                <li><Link href="/progress">داشبورد پیشرفت و استریک</Link></li>
                <li><Link href="/plan">برنامه ۳۰ روزه صفر تا صد 🗓️</Link></li>
                <li><Link href="/daily">مأموریت روزانه 🗓️</Link></li>
                <li><Link href="/core-words">واژه‌های طلایی از صفر 💎</Link></li>
                <li><Link href="/gap-fill">تمرین جای خالی (Cloze) 🕳️</Link></li>
                <li><Link href="/transform">آزمایشگاه تبدیل جمله ({faNum(COUNTS.transformItems)} تمرین) 🔄</Link></li>
                <li><Link href="/error-log">دفتر اشتباهات شخصی 📓</Link></li>
                <li><Link href="/study-planner">برنامه‌ساز هفتگی شخصی 🧭</Link></li>
                <li><Link href="/speaking">تمرین صحبت با تشخیص گفتار ({faNum(COUNTS.speakingSentences)} جمله) 🎤</Link></li>
                <li><Link href="/listening-comprehension">درک مطلب شنیداری A1–C2 🎧</Link></li>
                <li><Link href="/mock-exam">آزمون آزمایشی سطح‌بندی‌شده CEFR 📋</Link></li>
                <li><Link href="/dictation">تمرین دیکته ({faNum(COUNTS.dictationSentences)}) 🎧</Link></li>
                <li><Link href="/translate">تمرین ترجمه ({faNum(COUNTS.translateSentences)}) 🔁</Link></li>
                <li><Link href="/worksheets">کاربرگ چاپی ({faNum(COUNTS.worksheetSources)} درس و بسته) 🖨️</Link></li>
                <li><Link href="/roadmap">نقشه راه صفر تا صد 🗺️</Link></li>
                <li><Link href="/journey">مسیر کامل A1 تا C2 🧭</Link></li>
                <li><Link href="/can-do">{faNum(COUNTS.missions)} مأموریت «من می‌توانم» A1–C2 ✅</Link></li>
                <li><Link href="/us-vs-uk">{faNum(COUNTS.usUk)} تفاوت آمریکایی/بریتانیایی 🇺🇸🇬🇧</Link></li>
                <li><Link href="/connected-speech">{faNum(COUNTS.connectedSpeech)} قاعدهٔ گفتار پیوسته 🎙️</Link></li>
                <li><Link href="/academic-words">{faNum(COUNTS.academicWords)} واژهٔ آکادمیک 🎓</Link></li>
                <li><Link href="/tips">{faNum(COUNTS.tips)} نکته یادگیری زبان 💡</Link></li>
                <li><Link href="/strategies">{faNum(COUNTS.strategies)} راهبرد یادگیری 🎯</Link></li>
                <li><Link href="/phrases">کتابچه جمله‌های کاربردی 🗣️</Link></li>
                <li><Link href="/idioms">اصطلاح‌ها و فعل‌های عبارتی 🧩</Link></li>
                <li><Link href="/phrasal-verbs">فعل‌های عبارتی ({faNum(COUNTS.phrasalVerbs)}) 🧩</Link></li>
                <li><Link href="/confusing-words">کلمات گیج‌کننده 🔀</Link></li>
                <li><Link href="/collocations">هم‌نشینی‌ها ({faNum(COUNTS.collocations)}) 🧱</Link></li>
                <li><Link href="/prepositions">حرف اضافه‌ها ({faNum(COUNTS.prepositions)}) 📍</Link></li>
                <li><Link href="/linking-words">کلمات ربط ({faNum(COUNTS.linkingWords)}) 🔗</Link></li>
                <li><Link href="/verb-patterns">الگوهای فعل ({faNum(COUNTS.verbPatterns)}) 🧩</Link></li>
                <li><Link href="/sentence-builders">ساختار جمله ({faNum(COUNTS.sentenceBuilders)}) 🏗️</Link></li>
                <li><Link href="/word-formation">ساخت واژه ({faNum(COUNTS.wordForms)}) 🧬</Link></li>
                <li><Link href="/spelling">املای دشوار و قواعد هجی ({faNum(COUNTS.spelling)}) 🔤</Link></li>
                <li><Link href="/minimal-pairs">حداقل جفت‌های تلفظ ({faNum(COUNTS.minimalPairs)}) 🎧</Link></li>
                <li><Link href="/homophones">هم‌آواها ({faNum(COUNTS.homophones)}) 🎵</Link></li>
                <li><Link href="/writing-templates">الگوهای نوشتاری ({faNum(COUNTS.writingTemplates)}) ✉️</Link></li>
                <li><Link href="/reading">متن‌های خواندنی A1–C2 ({faNum(COUNTS.readingPassages)}) 📖</Link></li>
                <li><Link href="/review">آزمون جامع و مرور 📝</Link></li>
                <li><Link href="/vocabulary">واژه‌نامهٔ موضوعی {faNum(COUNTS.packWords)} واژه 🗂️</Link></li>
                <li><Link href="/situations">جمله‌های موقعیتی روزمره 🗣️</Link></li>
                <li><Link href="/writing">تمرین نوشتن با تصحیح فوری ✍️</Link></li>
                <li><Link href="/writing-check">تصحیح‌گر هوشمند نوشته 🪄</Link></li>
                <li><Link href="/listening">تمرین شنیداری 🎧</Link></li>
                <li><Link href="/grammar">فهرست گرامر {faNum(COUNTS.lessons)} درس 🧠</Link></li>
                <li><Link href="/mistakes">{faNum(COUNTS.mistakes)} اشتباه رایج 🚫</Link></li>
                <li><Link href="/parents">راهنمای والدین 👪</Link></li>
                <li><Link href="/numbers">اعداد و رنگ‌ها 🔢</Link></li>
                <li><Link href="/stories">فهرست {faNum(COUNTS.stories)} داستان 📚</Link></li>
                <li><Link href="/tenses">{faNum(COUNTS.tenses)} زمان انگلیسی 🕰️</Link></li>
                <li><Link href="/irregular">{faNum(COUNTS.irregular)} فعل بی‌قاعده 📕</Link></li>
                <li><Link href="/wh-questions">کلمات پرسشی ❓</Link></li>
                <li><Link href="/adjectives">صفت‌های پرکاربرد 🌈</Link></li>
                <li><Link href="/dialogues">مکالمه‌های کوتاه 💬</Link></li>
                <li><Link href="/phonics">فونیکس و آهنگ‌ها 🔤</Link></li>
                <li><Link href="/pronunciation">تلفظ کامل 🔊</Link></li>
                <li><PwaInstallButton /></li>
              </ul>
            </div>
            <div className="min-w-0">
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
