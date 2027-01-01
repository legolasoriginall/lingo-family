import type { Metadata } from "next";
import Link from "next/link";
import { SEED_BOOKS } from "@/lib/family-data";
import { COUNTS } from "@/lib/counts";
import { faNum } from "@/lib/fa-num";
import { OfflineDownload } from "@/components/offline-download";
import { ResponsiveImg } from "@/components/responsive-img";
import { asset } from "@/lib/asset";

const TITLE = "کتابخانه Family and Friends";
const DESCRIPTION = `هفت کتاب Family and Friends از استارتر تا سطح ۶: ${faNum(COUNTS.lessons)} درس با داستان مصور، ${faNum(COUNTS.bookWords)} واژهٔ تصویری و ${faNum(COUNTS.questions)} آزمون.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: `${TITLE} | لینگو فمیلی`, description: DESCRIPTION },
};

const OFFLINE_BOOKS = SEED_BOOKS.map((b) => ({
  slug: b.slug,
  level: b.level,
  cover: b.cover,
  units: b.units.map((u) => ({ position: u.position, image: u.image })),
}));

export default function BooksPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-black">📚 {TITLE}</h1>
        <p className="text-slate-500 mt-2 text-sm md:text-base">{faNum(COUNTS.books)} کتاب کامل • {faNum(COUNTS.lessons)} درس تصویری • {faNum(COUNTS.bookWords)} واژهٔ کتاب • {faNum(COUNTS.questions)} آزمون — سطحت را انتخاب کن و وارد ماجرا شو</p>
        <div className="mt-4 inline-flex gap-2 text-xs font-black flex-wrap justify-center">
          <Link href="/placement" className="px-4 py-2 rounded-full bg-indigo-600 text-white">🎯 نمی‌دانی از کجا؟ تعیین سطح</Link>
          <Link href="/dictionary" className="px-4 py-2 rounded-full bg-white border">📖 جست‌وجو در واژه‌ها</Link>
          <OfflineDownload books={OFFLINE_BOOKS} />
        </div>
      </div>
      <div className="mt-8 grid md:grid-cols-2 gap-6">
        {SEED_BOOKS.map((b, i) => (
          <div key={b.slug} className="shine bg-white rounded-[1.8rem] overflow-hidden border shadow-lg card-hover grid sm:grid-cols-[220px_1fr]">
            <div className="relative">
              <ResponsiveImg src={b.cover} alt={b.titleFa} variant="cover" sizes="(min-width: 640px) 220px, 100vw" className="w-full h-full min-h-[200px] object-cover" />
                                <span className="absolute top-3 right-3 text-xs font-black px-3 py-1 rounded-full text-white" style={{ background: b.color }}>{b.level === 0 ? "استارتر" : `سطح ${faNum(b.level)}`} • {b.cefr}</span>
            </div>
            <div className="p-6">
              <div className="font-black text-xl">{b.titleFa}</div>
              <div className="font-en text-xs text-slate-400 font-bold">{b.titleEn}</div>
              <p className="mt-2 text-[13px] text-slate-600 leading-7">{b.descFa}</p>
              <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-black">
                <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700">📖 {faNum(b.units.length)} درس</span>
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700">🔤 {faNum(b.units.length * 8)} واژه</span>
                <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-800">🎂 {b.age}</span>
              </div>
              <div className="mt-3 text-[12px] text-slate-500 font-bold">شامل: {b.units.slice(0, 3).map((u) => u.titleFa).join(" • ")} و...</div>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <Link href={`/books/${b.slug}`} className="inline-flex px-6 py-2.5 rounded-2xl text-white font-black text-sm" style={{ background: b.color }}>ورود به کتاب ←</Link>
                <a href={asset(`/books/pdf/${b.slug}.pdf`)} download className="inline-flex px-4 py-2.5 rounded-2xl bg-indigo-50 text-indigo-700 font-black text-sm">📥 PDF</a>
                <Link href={`/books/${b.slug}/full`} className="inline-flex px-4 py-2.5 rounded-2xl bg-white border font-black text-sm">📖 کتاب کامل</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-10 rounded-3xl bg-gradient-to-l from-indigo-600 to-fuchsia-600 text-white p-8 grid md:grid-cols-3 gap-6 text-center">
        <div><div className="text-3xl">🧠</div><div className="font-black mt-1">یادگیری عمیق</div><div className="text-xs text-white/70 mt-1">هر واژه با تصویر، مثال، تلفظ و بازی</div></div>
        <div><div className="text-3xl">⚡</div><div className="font-black mt-1">سرعت بالا</div><div className="text-xs text-white/70 mt-1">بهینه‌سازی کامل برای موبایل و اینترنت ضعیف</div></div>
        <div><div className="text-3xl">❤️</div><div className="font-black mt-1">بدون استرس</div><div className="text-xs text-white/70 mt-1">آزمون‌ها با توضیح فارسی و تشویق</div></div>
      </div>
    </div>
  );
}
