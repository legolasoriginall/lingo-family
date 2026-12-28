import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "اینترنت قطع است",
  description: "صفحه‌های ذخیره‌شده در گوشی بدون اینترنت هم باز می‌شوند.",
};

export default function Offline() {
  return (
    <div className="max-w-md mx-auto px-4 py-16 text-center">
      <div className="bg-white rounded-[2rem] p-10 border shadow">
        <div className="text-7xl">📴</div>
        <h1 className="mt-4 font-black text-2xl">اینترنت قطع است!</h1>
        <p className="mt-2 text-sm text-slate-500 leading-7">
          اشکالی ندارد 🦊 — صفحه‌هایی که قبلاً باز کرده‌ای (کتاب‌ها، فلش‌کارت‌ها و بازی‌ها) از حافظه گوشی باز می‌شوند. وقتی آنلاین شدی دوباره امتحان کن.
        </p>
        <div className="mt-5 grid grid-cols-2 gap-2 text-xs font-black">
          {[["/", "تلاش دوباره 🔄"], ["/books", "کتاب‌ها 📚"], ["/flashcards", "فلش‌کارت 🃏"], ["/games", "بازی 🎮"], ["/dictionary", "دیکشنری 📖"], ["/core-words", "واژه‌های طلایی 💎"]].map(([href, label]) => (
            <Link key={href} href={href} className={`px-4 py-3 rounded-2xl ${href === "/" ? "btn-magic text-white" : "bg-indigo-50 text-indigo-700"}`}>{label}</Link>
          ))}
        </div>
      </div>
    </div>
  );
}
