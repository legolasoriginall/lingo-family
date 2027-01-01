"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useStoredValue } from "@/lib/browser";
import { KIDS_ERRORS_KEY, KIDS_STATS_KEY, loadKidErrors, removeKidError, clearKidErrors, loadKidsStats, summarizeKidsTopics, weakKidsTopics, type KidError, type KidsStats } from "@/lib/kids-progress";

export default function KidsErrorsPage() {
  const raw = useStoredValue(KIDS_ERRORS_KEY);
  const statsRaw = useStoredValue(KIDS_STATS_KEY);
  const [errors, setErrors] = useState<KidError[]>([]);
  const [stats, setStats] = useState<KidsStats | null>(null);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const topics = stats ? summarizeKidsTopics(stats) : [];
  const weak = stats ? weakKidsTopics(stats) : [];

  // هم‌گام‌سازی با حافظهٔ مرورگر بعد از mount (فقط سمت کلاینت) تا hydration خطا ندهد.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setErrors(raw ? loadKidErrors() : []); }, [raw]);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { try { setStats(loadKidsStats()); } catch {} }, [statsRaw]);

  const toggleReveal = (id: string) => setRevealed((p) => ({ ...p, [id]: !p[id] }));

  const handleRemove = (id: string) => setErrors(removeKidError(id));
  const handleClear = () => { clearKidErrors(); setErrors([]); };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">📓 دفترچهٔ اشتباهات کودک</h1>
      <p className="text-center text-slate-500 text-sm mt-1 leading-6">
        واژه‌هایی که در آزمون رنگ‌ها یا بازی تطبیق اشتباه شدند — برای تمرین هدفمند.
      </p>

      <div className="mt-4 flex gap-2 justify-center flex-wrap no-print">
        <Link href="/kids" className="px-5 py-2.5 rounded-2xl bg-white border font-black text-sm">👶 پایهٔ کودکان</Link>
        <button type="button" onClick={() => { const txt = topics.map((t) => `${t.shortLabel}: ⭐${t.stars} ${t.accuracy === null ? "-" : t.accuracy + "%"}`).join("\n"); navigator.clipboard?.writeText(txt); }} className="px-5 py-2.5 rounded-2xl bg-white border font-black text-sm">📋 کپی خلاصه</button>
        <button
          type="button"
          onClick={handleClear}
          disabled={!errors.length}
          className="px-5 py-2.5 rounded-2xl bg-rose-50 text-rose-700 border border-rose-200 font-black text-sm disabled:opacity-40"
        >
          🧹 پاک کردن همه
        </button>
      </div>

      <div className="mt-6 rounded-2xl border bg-white p-4">
        <div className="font-black text-sm text-slate-700 mb-2">📊 خلاصهٔ تمرین کودک</div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-black">
          {topics.map((t) => (
            <div key={t.id} className="rounded-xl border bg-slate-50 p-2 text-center">
              <div>{t.emoji} {t.shortLabel}</div>
              <div className="text-slate-500">⭐ {t.stars} • {t.accuracy === null ? "-" : t.accuracy + "%"}</div>
            </div>
          ))}
        </div>
        {weak.length > 0 && (
          <div className="mt-3 text-xs font-black text-amber-700">⚠️ نیاز به تمرین: {weak.map((w) => w.shortLabel).join("، ")}</div>
        )}
      </div>

      {errors.length === 0 ? (
        <div className="mt-8 rounded-3xl bg-emerald-50 border border-emerald-200 p-8 text-center">
          <div className="text-5xl">🌟</div>
          <div className="font-black text-lg mt-2">هنوز اشتباهی ثبت نشده!</div>
          <div className="text-sm text-slate-600 mt-1">وقتی در آزمون یا بازی اشتباه کنی، این‌جا ذخیره می‌شود.</div>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {errors.map((e) => (
            <div key={e.id} className="bg-white rounded-2xl border shadow p-4 flex items-center gap-3 flex-wrap">
              <div className="text-2xl">{e.kind === "quiz" ? "📝" : "🔗"}</div>
              <div className="flex-1 min-w-0">
                <div className="font-black text-sm">{e.en}</div>
                <div className="text-xs text-slate-500 font-bold">
                  {e.kind === "quiz" ? "آزمون رنگ‌ها" : `تطبیق: ${e.topic}`}
                </div>
                {revealed[e.id] && (
                  <div className="mt-1 text-sm font-black text-emerald-700">✅ پاسخ درست: {e.fa}</div>
                )}
                {e.chosen && revealed[e.id] && (
                  <div className="text-xs text-rose-600 font-bold">اشتباهت: {e.chosen}</div>
                )}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => toggleReveal(e.id)}
                  className="px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-black"
                >
                  {revealed[e.id] ? "پنهان" : "نمایش پاسخ"}
                </button>
                <button
                  type="button"
                  onClick={() => handleRemove(e.id)}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-600 text-xs font-black"
                >
                  حذف
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="no-print mt-6 text-center text-xs font-black text-slate-400">
        {errors.length} مورد ثبت شده
      </div>
    </div>
  );
}
