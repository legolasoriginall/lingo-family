"use client";

import { useEffect, useState } from "react";
import { PAGES_EXPORT } from "@/lib/asset";
import { getSyncConfig, setSyncConfig, isSyncConfigured, syncNow, getLastSyncAt, getSyncUid, setSyncUid, hasSyncConfigChoice } from "@/lib/sync";

export function CloudSync() {
  const [endpoint, setEndpoint] = useState("");
  const [token, setToken] = useState("");
  const [status, setStatus] = useState<string>("");
  const [busy, setBusy] = useState(false);
  const [last, setLast] = useState<string | null>(null);
  const [syncCode, setSyncCode] = useState("");
  const [codeInput, setCodeInput] = useState("");

  useEffect(() => {
    const cfg = getSyncConfig();
    let ep = cfg.endpoint;
    // Default to the built-in backend in dev, but only if the user has never
    // configured or disabled sync. Once disabled, the choice persists.
    if (!ep && !PAGES_EXPORT && !hasSyncConfigChoice()) {
      ep = "/api/sync";
      setSyncConfig(ep, cfg.token);
    }
    setEndpoint(ep);
    setToken(cfg.token);
    setLast(getLastSyncAt());
    setSyncCode(getSyncUid());
  }, []);

  const save = () => {
    setSyncConfig(endpoint, token);
    setStatus("✅ تنظیمات ذخیره شد");
  };

  const clear = () => {
    setSyncConfig("", "");
    setEndpoint("");
    setToken("");
    setStatus("🗑️ همگام‌سازی غیرفعال شد");
  };

  const doSync = async () => {
    setBusy(true);
    setStatus("⏳ در حال همگام‌سازی...");
    try {
      const r = await syncNow();
      setLast(getLastSyncAt());
      if (r.pushed || r.pulled) setStatus("✅ همگام‌سازی انجام شد");
      else if (!isSyncConfigured()) setStatus("⚠️ ابتدا endpoint را تنظیم کنید");
      else setStatus("⚠️ آفلاین یا خطای شبکه");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div data-testid="cloud-sync" className="rounded-3xl bg-slate-900 text-white p-6 mt-4">
      <div className="font-black text-lg">☁️ همگام‌سازی ابری (اختیاری)</div>
      <p className="text-xs text-slate-300 mt-1 leading-6">
        پیشرفت شما در localStorage ذخیره می‌شود (آفلاین). اگر یک endpoint (سرور/بک‌اند خودتان) دارید، آن را اینجا وارد کنید تا پیشرفت بین دستگاه‌ها همگام شود. بدون endpoint، همه‌چیز محلی می‌ماند.
      </p>
      <div className="mt-3 grid gap-2">
        <input
          value={endpoint}
          onChange={(e) => setEndpoint(e.target.value)}
          placeholder="https://your-server.com/api/progress"
          aria-label="آدرس endpoint همگام‌سازی"
          className="px-3 py-2 rounded-xl text-sm text-slate-900 w-full"
        />
        <input
          value={token}
          onChange={(e) => setToken(e.target.value)}
          placeholder="توکن دسترسی (اختیاری)"
          aria-label="توکن دسترسی"
          className="px-3 py-2 rounded-xl text-sm text-slate-900 w-full"
        />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button onClick={save} className="px-4 py-2 rounded-2xl bg-white/15 text-sm font-black">💾 ذخیره</button>
        <button onClick={doSync} disabled={busy} className="px-4 py-2 rounded-2xl bg-emerald-500 text-white text-sm font-black disabled:opacity-50">🔄 همگام‌سازی</button>
        <button onClick={clear} className="px-4 py-2 rounded-2xl bg-rose-500/30 text-sm font-black">🗑️ غیرفعال</button>
      </div>
      {status && <div className="mt-2 text-xs font-bold" role="status" aria-live="polite">{status}</div>}
      {last && <div className="mt-1 text-[10px] text-slate-400">آخرین sync: {last}</div>}
      <div className="mt-4 border-t border-white/10 pt-3">
        <div className="text-xs font-black">🔑 کد همگام‌سازی این دستگاه</div>
        <div className="mt-1 flex gap-2 items-center flex-wrap">
          <code className="px-3 py-1.5 rounded-xl bg-white/10 text-xs font-mono break-all">{syncCode}</code>
          <button onClick={() => { try { navigator.clipboard.writeText(syncCode); setStatus("📋 کد کپی شد"); } catch {} }} className="px-3 py-1.5 rounded-xl bg-white/15 text-xs font-black">کپی</button>
        </div>
        <p className="text-[10px] text-slate-400 mt-1 leading-5">برای همگام‌سازی دستگاه دیگر، همین کد را در آن دستگاه وارد کن (یا endpoint مشترک داشته باش).</p>
        <div className="mt-2 flex gap-2 flex-wrap">
          <input value={codeInput} onChange={(e) => setCodeInput(e.target.value)} placeholder="کد دستگاه دیگر" aria-label="کد همگام‌سازی دستگاه دیگر" className="px-3 py-2 rounded-xl text-sm text-slate-900 flex-1 min-w-[180px]" />
          <button onClick={() => { if (codeInput.trim()) { setSyncUid(codeInput.trim()); setSyncCode(codeInput.trim()); setCodeInput(""); setStatus("✅ کد تنظیم شد — حالا همگام‌سازی کن"); } }} className="px-4 py-2 rounded-2xl bg-white/15 text-sm font-black">اعمال کد</button>
        </div>
      </div>
    </div>
  );
}