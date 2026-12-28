import type { Metadata } from "next";
import Link from "next/link";
import { SEED_BOOKS } from "@/lib/family-data";
import { faNum } from "@/lib/fa-num";
import { ResponsiveImg } from "@/components/responsive-img";
import { asset } from "@/lib/asset";

export function generateStaticParams() {
  return SEED_BOOKS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const b = SEED_BOOKS.find((x) => x.slug === slug);
  if (!b) return { title: "کتاب پیدا نشد" };
  const title = `${b.titleFa} — ${b.titleEn}`;
  const description = `${b.descFa} ${faNum(b.units.length)} درس، ${faNum(b.units.length * 8)} واژهٔ تصویری و ${faNum(b.units.length * 5)} آزمون برای ${b.age}.`;
  return { title, description, openGraph: { title: `${title} | لینگو فمیلی`, description } };
}

export default async function BookDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const b = SEED_BOOKS.find((x) => x.slug === slug);
  if (!b) return <div className="p-10 text-center font-black">کتاب پیدا نشد 😢 <Link href="/books" className="text-indigo-600">بازگشت</Link></div>;
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="rounded-[2rem] overflow-hidden text-white relative" style={{ background: `linear-gradient(135deg, ${b.color}, #0f172a)` }}>
        <div className="grid md:grid-cols-[300px_1fr]">
          <ResponsiveImg src={b.cover} alt={b.titleFa} variant="cover" priority sizes="(min-width: 768px) 300px, 100vw" className="w-full h-64 md:h-full object-cover" />
          <div className="p-8">
            <Link href="/books" className="text-xs font-bold text-white/70">← بازگشت به کتابخانه</Link>
            <h1 className="mt-2 text-3xl font-black">{b.titleFa}</h1>
            <div className="font-en text-sm text-white/60 font-bold">{b.titleEn} • {b.cefr}</div>
            <p className="mt-3 text-sm leading-8 text-white/85">{b.descFa}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs font-black">
              <span className="bg-white/20 px-3 py-1.5 rounded-full">📖 {faNum(b.units.length)} درس</span>
              <span className="bg-white/20 px-3 py-1.5 rounded-full">🔤 {faNum(b.units.length * 8)} واژه</span>
              <span className="bg-white/20 px-3 py-1.5 rounded-full">🎂 {b.age}</span>
              <span className="bg-white/20 px-3 py-1.5 rounded-full">💡 {b.tagline}</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 text-sm font-black">
              <a href={asset(`/books/pdf/${b.slug}.pdf`)} download className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-white text-indigo-700">
                📥 دانلود PDF کتاب
              </a>
              <Link href={`/books/${b.slug}/full`} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-white/20 text-white border border-white/30">
                📖 کتاب کامل (چاپ)
              </Link>
            </div>
          </div>
        </div>
      </div>

      <h2 className="mt-8 font-black text-xl">🗺️ نقشه درس‌ها — قدم‌به‌قدم جلو برو</h2>
      <div className="mt-4 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {b.units.map((u) => {
          const sid = b.level * 100 + u.position;
          return (
            <Link key={u.position} href={`/learn/${sid}`} className="shine bg-white rounded-3xl overflow-hidden border shadow card-hover group">
              <div className="relative">
                <ResponsiveImg src={u.image} alt={u.titleFa} variant="photo" sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw" className="h-36 w-full object-cover group-hover:scale-105 transition duration-500" />
                <span className="absolute top-3 right-3 w-9 h-9 rounded-2xl grid place-items-center text-white font-black shadow" style={{ background: b.color }}>{faNum(u.position)}</span>
                <span className="absolute bottom-3 right-3 text-[11px] font-black bg-white/90 px-3 py-1 rounded-full">🧠 {u.themeFa}</span>
              </div>
              <div className="p-5">
                <div className="font-black">{faNum(u.position)}. {u.titleFa}</div>
                <div className="font-en text-[11px] text-slate-400 font-bold">{u.titleEn}</div>
                <div className="mt-2 text-[12px] text-slate-500 leading-6">📖 {u.sFaTitle} • ✏️ گرامر: {u.gFa}</div>
                <div className="mt-3 flex gap-1.5 text-[11px] font-bold">
                  {u.vocab.slice(0, 4).map((v) => (
                    <span key={v.en} className="bg-slate-50 border px-2 py-1 rounded-lg">{v.emoji} <span className="font-en">{v.en}</span></span>
                  ))}
                  <span className="px-2 py-1">+{faNum(u.vocab.length - 4)}</span>
                </div>
                <div className="mt-4 flex gap-2">
                  <span className="flex-1 text-center px-4 py-2.5 rounded-2xl text-white text-sm font-black" style={{ background: b.color }}>شروع درس ✨</span>
                  <span className="px-4 py-2.5 rounded-2xl bg-amber-50 text-sm font-black">📝 {faNum(u.questions.length)} تست</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mt-8 rounded-3xl bg-amber-50 border border-amber-200 p-6 text-sm leading-8">
        <b>👩‍🏫 راهنمای والدین:</b> هر درس حدود ۲۰ دقیقه طول می‌کشد: اول فلش‌کارت‌ها را با کودک مرور کنید، بعد داستان را با صدای بلند بخوانید، سپس بخش گرامر را با مثال‌ها تمرین کنید و در آخر آزمون بدهید. اگر نمره بالای ۸۰٪ شد، درس بعد را باز کنید! 🎉
      </div>
    </div>
  );
}
