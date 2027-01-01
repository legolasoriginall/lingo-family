"use client";

export default function ErrorBoundary({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <div className="text-5xl mb-4">🦊</div>
      <h2 className="text-xl font-black text-slate-800">یک خطای غیرمنتظره رخ داد</h2>
      <p className="text-sm text-slate-500 mt-2 max-w-md">لطفاً دوباره تلاش کن. اگر تکرار شد، صفحه را بارگذاری مجدد کن.</p>
      <button onClick={reset} className="mt-4 px-5 py-2.5 rounded-2xl btn-magic text-white font-black text-sm">تلاش دوباره</button>
    </div>
  );
}