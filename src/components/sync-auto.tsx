"use client";

import { useEffect } from "react";
import { isSyncConfigured, syncNow } from "@/lib/sync";

export function SyncAuto() {
  useEffect(() => {
    const run = () => {
      if (isSyncConfigured() && (typeof navigator === "undefined" || navigator.onLine)) {
        syncNow().catch(() => {});
      }
    };
    run();
    const onOnline = () => run();
    window.addEventListener("online", onOnline);
    return () => window.removeEventListener("online", onOnline);
  }, []);
  return null;
}