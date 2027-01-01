"use client";

import { useEffect, useState } from "react";
import { PAGES_EXPORT } from "@/lib/asset";
import { getSyncConfig, setSyncConfig, isSyncConfigured, syncNow, getLastSyncAt, getSyncUid, getSyncCode, linkWithSyncCode, regenerateSyncUid, hasSyncConfigChoice } from "@/lib/sync";

export function CloudSync() {
  const [endpoint, setEndpoint] = useState("");
  const [token, setToken] = useState("");
  const [status, setStatus] = useState<string>("");
  const [busy, setBusy] = useState(false);
  const [last, setLast] = useState<string | null>(null);
  const [syncCode, setSyncCode] = useState("");
  const [userCode, setUserCode] = useState("");
  const [codeInput, setCodeInput] = useState("");
  const [codeError, setCodeError] = useState("");
  const [confirmRegen, setConfirmRegen] = useState(false);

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
    setUserCode(getSyncCode());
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

  const link = () => {
    const r = linkWithSyncCode(codeInput);
    if (!r.ok || !r.uid) {
      setCodeError(r.error || "کد نامعتبر است");
      return;
    }
    setCodeError("");
    setSyncCode(r.uid);
    setUserCode(getSyncCode());
    setCodeInput("");
    setConfirmRegen(false);
    setStatus("✅ با کد وصل شد — حالا همگام‌سازی کن");
  };

  const regen = () => {
    const uid = regenerateSyncUid();
    setSyncCode(uid);
    setUserCode("");
    setConfirmRegen(false);
    setStatus("♻️ کد دستگاه عوض شد — کد جدید را جایی نگه دار");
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
          <code data-testid="sync-code" className="px-3 py-1.5 rounded-xl bg-white/10 text-xs font-mono break-all">{userCode || syncCode}</code>
          <button onClick={() => { try { navigator.clipboard.writeText(userCode || syncCode); setStatus("📋 کد کپی شد"); } catch {} }} className="px-3 py-1.5 rounded-xl bg-white/15 text-xs font-black">کپی</button>
        </div>
        {userCode && <p className="text-[10px] text-emerald-300 mt-1 leading-5">این دستگاه با کد انتخابی تو وصل است. همین کد را در دستگاه دیگر وارد کن.</p>}
        {!userCode && <p className="text-[10px] text-slate-400 mt-1 leading-5">این کد فقط در همین مرورگر ذخیره است. اگر حافظهٔ مرورگر پاک شود، این کد را از دست می‌دهی. یک کد قابل‌یادآوری پایین‌تر انتخاب کن تا هر وقت لازم شد، پیشرفتت را برگردانی.</p>}

        <div className="mt-3 rounded-2xl bg-white/5 p-3">
          <div className="text-xs font-black">🔗 اتصال با کد (بازیابی پیشرفت)</div>
          <p className="text-[10px] text-slate-400 mt-1 leading-5">کد دلخواه خودت را وارد کن (حداقل ۴ نویسه، مثل <span dir="ltr">ali-home</span>). هر دستگاهی که همین کد را وارد کند، به همان فضای ابری وصل می‌شود. کد را جایی یادداشت کن؛ با همین کد بعد از پاک شدن حافظه، به پیشرفتت برمی‌گردی.</p>
          <div className="mt-2 flex gap-2 flex-wrap">
            <input value={codeInput} onChange={(e) => { setCodeInput(e.target.value); setCodeError(""); }} placeholder="کد را اینجا وارد کن" aria-label="کد اتصال" className="px-3 py-2 rounded-xl text-sm text-slate-900 flex-1 min-w-[180px]" />
            <button onClick={link} className="px-4 py-2 rounded-2xl bg-white/15 text-sm font-black">اتصال</button>
          </div>
          {codeError && <div className="mt-1 text-[11px] font-bold text-rose-300" role="alert">{codeError}</div>}
          <p className="text-[10px] text-slate-400 mt-2 leading-5">با اتصال، پیشرفت فعلی این دستگاه پاک نمی‌شود؛ بعد از زدن «همگام‌سازی» با فضای ابری آن کد ادغام می‌شود.</p>
        </div>

        <div className="mt-3">
          {!confirmRegen ? (
            <button onClick={() => setConfirmRegen(true)} className="px-3 py-1.5 rounded-xl bg-white/10 text-xs font-black">♻️ کد جدید بساز</button>
          ) : (
            <div className="rounded-2xl bg-rose-500/20 p-3" role="alertdialog" aria-label="هشدار ساخت کد جدید">
              <p className="text-[11px] font-bold leading-5">⚠️ اگر کد جدید بسازی، این دستگاه به فضای قبلی وصل نمی‌ماند. پیشرفت محلی پاک نمی‌شود، ولی برای دیدن پیشرفت قبلی باید کد قبلی را داشته باشی. فقط وقتی این کار را بکن که کد فعلی را گم کرده‌ای.</p>
              <div className="mt-2 flex gap-2 flex-wrap">
                <button onClick={regen} className="px-3 py-1.5 rounded-xl bg-rose-500 text-xs font-black">بله، کد جدید بساز</button>
                <button onClick={() => setConfirmRegen(false)} className="px-3 py-1.5 rounded-xl bg-white/15 text-xs font-black">لغو</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}