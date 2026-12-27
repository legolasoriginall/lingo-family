"use client";
import { useState } from "react";
import { SEED_BOOKS } from "@/lib/family-data";
import { useOnline, useStoredValue, writeStored } from "@/lib/browser";
import { asset } from "@/lib/asset";

export function OfflineBadge() {
  const online = useOnline();
  if (online) return null;
  return (
    <div className="no-print fixed bottom-4 right-4 z-40 anim-pop">
      <div className="bg-slate-900 text-white text-xs font-black rounded-full px-4 py-2.5 shadow-2xl border border-white/20 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
        📴 آفلاینی — درس‌های دانلودشده باز می‌شوند
      </div>
    </div>
  );
}

export function OfflineDownload() {
  const [st, setSt] = useState<"idle" | "busy" | "done">("idle");
  const [pct, setPct] = useState(0);
  const ready = useStoredValue("lf_offline_ready") === "1";

  const start = async () => {
    setSt("busy");
    setPct(0);
    const urls: string[] = [
      "/", "/offline", "/books", "/flashcards", "/games",
      "/dictionary", "/placement", "/phonics", "/pronunciation", "/tutor", "/progress",
      "/manifest.webmanifest",
    ].map(asset);
    SEED_BOOKS.forEach((b) => {
      urls.push(asset(`/books/${b.slug}`));
      urls.push(asset(b.cover));
      b.units.forEach((u) => {
        urls.push(asset(`/learn/${b.level * 100 + u.position}`));
        urls.push(asset(u.image));
      });
    });
    urls.push(
      asset("/images/hero-kids.jpg"),
      asset("/icons/icon-192.png"), asset("/icons/icon-512.png"),
      asset("/wasm/lingo_core.js"), asset("/wasm/lingo_core_bg.wasm")
    );
    let done = 0;
    const batch = 6;
    for (let i = 0; i < urls.length; i += batch) {
      await Promise.all(
        urls.slice(i, i + batch).map((u) =>
          fetch(u, { method: "GET" }).then((r) => r.arrayBuffer().catch(() => null)).catch(() => null)
        )
      );
      done = Math.min(urls.length, i + batch);
      setPct(Math.round((done / urls.length) * 100));
    }
    setSt("done");
    writeStored("lf_offline_ready", "1");
  };

  if (st === "done" || ready) {
    return (
      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black border border-emerald-200">
        ✅ برای آفلاین آماده است
      </span>
    );
  }
  if (st === "busy") {
    return (
      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border text-xs font-black min-w-[220px]">
        📥 در حال دانلود... {pct}٪
        <span className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
          <span className="block h-full bg-gradient-to-l from-emerald-400 to-teal-500 transition-all" style={{ width: `${pct}%` }} />
        </span>
      </span>
    );
  }
  return (
    <button onClick={start} className="btn-chunky inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border-2 border-indigo-100 hover:border-indigo-400 text-indigo-700 text-xs font-black shadow">
      📥 دانلود همه برای آفلاین
    </button>
  );
}
