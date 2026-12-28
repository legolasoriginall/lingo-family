"use client";
import { useState } from "react";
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
