import Link from "next/link";

export default function LessonNotFound() {
  return (
    <div className="max-w-md mx-auto px-4 py-16 text-center">
      <div className="bg-white rounded-[2rem] p-8 border shadow anim-pop">
        <div className="text-6xl">📖❓</div>
        <h1 className="mt-3 font-black text-xl">این درس پیدا نشد!</h1>
        <p className="mt-2 text-sm text-slate-500 leading-7">احتمالاً لینک قدیمی است. از کتابخانه یک درس تازه انتخاب کن:</p>
        <div className="mt-4 flex gap-2 justify-center flex-wrap">
          <Link href="/books" className="px-6 py-2.5 rounded-2xl btn-magic text-white font-black text-sm">📚 انتخاب درس</Link>
          <Link href="/placement" className="px-6 py-2.5 rounded-2xl bg-amber-100 text-amber-800 font-black text-sm">🎯 تعیین سطح</Link>
        </div>
      </div>
    </div>
  );
}
