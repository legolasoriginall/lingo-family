"use client";

import { useEffect, useState } from "react";

export function UpdatePrompt() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
    let refreshing = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (refreshing) return;
      refreshing = true;
      setShow(true);
    });
  }, []);

  if (!show) return null;
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 bg-indigo-700 text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3 text-sm font-black">
      <span>نسخهٔ جدید آماده است</span>
      <button
        onClick={() => window.location.reload()}
        className="px-3 py-1.5 rounded-xl bg-white text-indigo-700 text-xs font-black"
      >
        بارگذاری مجدد
      </button>
    </div>
  );
}