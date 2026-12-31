"use client";

import { useRef } from "react";

/** Shared export/import backup controls for learning data stored in localStorage. */
export function BackupRestore({ className }: { className?: string }) {
  const inputRef = useRef<HTMLInputElement>(null);

  const downloadBackup = () => {
    try {
      const store: Record<string, string> = {};
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith("lf_")) {
          const v = localStorage.getItem(k);
          if (v !== null) store[k] = v;
        }
      }
      const data = { app: "lingo-family", v: 2, at: new Date().toISOString(), store };
      const blob = new Blob([JSON.stringify(data)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `lingo-family-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    } catch {}
  };

  const restoreBackup = (f: File | undefined) => {
    if (!f) return;
    const rd = new FileReader();
    rd.onload = () => {
      try {
        const data = JSON.parse(String(rd.result));
        if (!data || data.app !== "lingo-family" || typeof data.store !== "object") {
          alert("❌ فایل پشتیبان معتبر نیست");
          return;
        }
        for (const [k, v] of Object.entries(data.store as Record<string, unknown>)) {
          try {
            if (!k.startsWith("lf_")) continue;
            if (typeof v === "string") localStorage.setItem(k, v);
            else if (v !== null) localStorage.setItem(k, JSON.stringify(v));
          } catch {}
        }
        alert("✅ پشتیبان بازیابی شد! صفحه برای اعمال همهٔ داده‌ها بارگذاری مجدد می‌شود.");
        window.location.reload();
      } catch {
        alert("❌ فایل پشتیبان معتبر نیست");
      }
    };
    rd.readAsText(f);
  };

  return (
    <div data-testid="backup-restore" className={className}>
      <button
        onClick={downloadBackup}
        className="px-6 py-2.5 rounded-2xl bg-emerald-100 text-emerald-700 text-sm font-black"
      >
        💾 دانلود پشتیبان
      </button>
      <label className="px-6 py-2.5 rounded-2xl bg-amber-100 text-amber-800 text-sm font-black cursor-pointer">
        📥 بازیابی
        <input
          ref={inputRef}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={(e) => {
            restoreBackup(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
      </label>
    </div>
  );
}
