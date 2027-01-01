"use client";

import { useEffect } from "react";
import { isSyncConfigured, syncNow } from "@/lib/sync";

const SESSION_KEY = "lf_sync_auto_session";
const LAST_KEY = "lf_sync_auto_last";
const FIVE_MIN = 5 * 60 * 1000;

export function SyncAuto() {
  useEffect(() => {
    const run = () => {
      if (!isSyncConfigured()) return;
      if (typeof navigator !== "undefined" && !navigator.onLine) return;
      try {
        // Once per browser session.
        if (sessionStorage.getItem(SESSION_KEY) === "1") return;
        // Or at most every 5 minutes.
        const last = Number(localStorage.getItem(LAST_KEY) || "0");
        if (last && Date.now() - last < FIVE_MIN) return;
      } catch {}
      syncNow()
        .then(() => {
          try {
            sessionStorage.setItem(SESSION_KEY, "1");
            localStorage.setItem(LAST_KEY, String(Date.now()));
          } catch {}
        })
        .catch(() => {});
    };
    run();
    const onOnline = () => run();
    window.addEventListener("online", onOnline);
    return () => window.removeEventListener("online", onOnline);
  }, []);
  return null;
}