"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { PAGES_EXPORT } from "@/lib/asset";

type Health = { ok: boolean; db: string; seeded?: boolean; tables?: Record<string, number> };

const TABLE_FA: Record<string, string> = {
  books: "📚 کتاب‌ها", units: "📖 درس‌ها", vocab: "🔤 واژه‌ها", questions: "📝 تست‌ها",
  profiles: "👤 پروفایل‌ها", studyLogs: "📊 لاگ مطالعه", achievements: "🏅 مدال‌ها",
  placements: "🎯 تعیین سطح‌ها", wordProgress: "🃏 لایتنر سروری",
};

export default function Admin() {
  const [h, setH] = useState<Health | null>(PAGES_EXPORT ? { ok: false, db: "static" } : null);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const load = () => {
    if (PAGES_EXPORT) return;
    fetch("/api/health").then((r) => r.json()).then((d) => setH(d)).catch(() => setH({ ok: false, db: "unreachable" }));
  };
  useEffect(load, []);

  const seed = async () => {
    setBusy(true); setMsg("");
    try {
      const r = await fetch("/api/seed", { method: "POST" });
      const d = await r.json();
      setMsg(d.ok ? (d.seeded === false ? `ℹ️ قبلاً سید شده (${d.units ?? "?"} درس)` : `✅ سید شد: ${d.books} کتاب، ${d.units} درس، ${d.vocab} واژه، ${d.questions} تست`) : `❌ ${d.error || "خطا"}`);
      load();
    } catch { setMsg("❌ ارتباط با سرور برقرار نشد"); }
    setBusy(false);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🛠️ مدیریت دیتابیس</h1>
      <p className="text-center text-slate-500 text-sm mt-1">وضعیت زنده بانک اطلاعاتی + سید امن (فقط اگر خالی باشد)</p>
      <div className="mt-6 bg-white rounded-3xl p-6 border shadow">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="font-black">🩺 وضعیت: {h === null ? "در حال بررسی..." : h.db === "connected" ? "🟢 متصل" : h.db === "seed-mode" ? "🟡 حالت بدون دیتابیس" : h.db === "static" ? "⚪ نسخهٔ استاتیک (بدون سرور)" : "🔴 نامشخص"}</div>
          <button onClick={load} className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-black">🔄 رفرش</button>
        </div>
        {h?.tables && (
          <div className="mt-4 grid grid-cols-3 gap-2">
            {Object.entries(h.tables).map(([k, v]) => (
              <div key={k} className="rounded-2xl bg-slate-50 border p-3 text-center">
                <div className="font-en font-black text-2xl text-indigo-600">{v}</div>
                <div className="text-[11px] font-bold text-slate-500">{TABLE_FA[k] || k}</div>
              </div>
            ))}
          </div>
        )}
        {h && <div className="mt-3 text-xs font-black">سید محتوا: {h.seeded ? "✅ کامل (۶/۹۰/۷۲۰/۴۵۰)" : h.db === "connected" ? "⚠️ ناقص — دکمه سید را بزن" : "—"}</div>}
        <div className="mt-4 flex gap-2 flex-wrap">
          <button onClick={seed} disabled={busy || PAGES_EXPORT} className="px-5 py-2.5 rounded-2xl btn-magic text-white text-sm font-black disabled:opacity-40">{busy ? "⏳..." : "🌱 سید دیتابیس (امن)"}</button>
          <Link href="/progress" className="px-5 py-2.5 rounded-2xl bg-white border text-sm font-black">📊 داشبورد</Link>
        </div>
        {msg && <div className="mt-3 text-sm font-black">{msg}</div>}
        <p className="mt-3 text-[11px] text-slate-400 leading-5">سید امن است: اگر دیتابیس پر باشد هیچ چیز پاک نمی‌شود. برای بازسازی کامل از <span className="font-en" dir="ltr">POST /api/seed?force=1</span> یا <span className="font-en" dir="ltr">npx tsx scripts/seed-db.ts --force</span> استفاده کن (پیشرفت کاربران ریست می‌شود).</p>
      </div>
    </div>
  );
}
