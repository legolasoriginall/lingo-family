import Link from "next/link";

export default function Offline() {
  return (
    <div className="max-w-md mx-auto px-4 py-16 text-center">
      <div className="bg-white rounded-[2rem] p-10 border shadow">
        <div className="text-7xl">📴</div>
        <h1 className="mt-4 font-black text-2xl">اینترنت قطع است!</h1>
        <p className="mt-2 text-sm text-slate-500 leading-7">
          اشکالی ندارد 🦊 — صفحه‌هایی که قبلاً باز کرده‌ای (کتاب‌ها، فلش‌کارت‌ها و بازی‌ها) از حافظه گوشی باز می‌شوند. وقتی آنلاین شدی دوباره امتحان کن.
        </p>
        <div className="mt-5 flex justify-center gap-2 flex-wrap">
          <Link href="/" className="px-6 py-2.5 rounded-2xl btn-magic text-white font-black text-sm">تلاش دوباره 🔄</Link>
          <Link href="/flashcards" className="px-6 py-2.5 rounded-2xl bg-indigo-50 text-indigo-700 font-black text-sm">فلش‌کارت آفلاین 🃏</Link>
        </div>
      </div>
    </div>
  );
}
