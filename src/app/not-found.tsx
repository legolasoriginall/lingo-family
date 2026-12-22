import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-md mx-auto px-4 py-16 text-center">
      <div className="bg-white rounded-[2rem] p-8 border shadow anim-pop">
        <div className="text-6xl">🦊🔍</div>
        <h1 className="mt-3 font-black text-xl">این صفحه پیدا نشد!</h1>
        <p className="mt-2 text-sm text-slate-500 leading-7">شاید آدرس اشتباه است یا صفحه جابه‌جا شده. از این‌جا ادامه بده:</p>
        <div className="mt-4 flex gap-2 justify-center flex-wrap">
          <Link href="/" className="px-6 py-2.5 rounded-2xl btn-magic text-white font-black text-sm">🏠 خانه</Link>
          <Link href="/books" className="px-6 py-2.5 rounded-2xl bg-indigo-100 text-indigo-700 font-black text-sm">📚 کتاب‌ها</Link>
        </div>
      </div>
    </div>
  );
}
