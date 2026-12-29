"use client";

import { useEffect, useState } from "react";
import { getLeitner, isDue } from "@/lib/advanced";

const KEY = "lf_reminder_enabled";

function dueCount() {
  const leitner = getLeitner();
  return Object.keys(leitner).filter(isDue).length;
}

function maybeNotify() {
  if (typeof Notification === "undefined" || Notification.permission !== "granted") return;
  const h = Number(localStorage.getItem("lf_reminder_hour") || 9);
  if (new Date().getHours() !== h) return;
  const today = new Date().toISOString().slice(0, 10);
  if (localStorage.getItem("lf_reminder_last") === today) return;
  const n = dueCount();
  if (n <= 0) return;
  try {
    new Notification("Lingo Family", {
      body: `${n} واژهٔ سررسیده برای مرور داری. همین حالا مرور کن!`,
      icon: "/icons/icon-192.png",
    });
    localStorage.setItem("lf_reminder_last", today);
  } catch {}
}

export function DailyReminder() {
  const [enabled, setEnabled] = useState(false);
  const [hour, setHour] = useState(9);

  useEffect(() => {
    setEnabled(localStorage.getItem(KEY) === "1");
    const h = Number(localStorage.getItem("lf_reminder_hour") || 9);
    setHour(h);
    if (localStorage.getItem(KEY) === "1") maybeNotify();
    const id = setInterval(maybeNotify, 60 * 60 * 1000);
    return () => clearInterval(id);
  }, []);

  function changeHour(v: number) {
    setHour(v);
    try { localStorage.setItem("lf_reminder_hour", String(v)); } catch {}
  }

  async function toggle() {
    if (!enabled) {
      if (typeof Notification === "undefined") return;
      const perm = await Notification.requestPermission();
      if (perm !== "granted") return;
      localStorage.setItem(KEY, "1");
      setEnabled(true);
      maybeNotify();
    } else {
      localStorage.setItem(KEY, "0");
      setEnabled(false);
    }
  }

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <button onClick={toggle} className="px-4 py-2 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 font-black text-sm">
        {enabled ? "🔔 یادآوری روزانه فعال" : "🔕 فعال‌سازی یادآوری روزانه"}
      </button>
      {enabled && (
        <label className="text-sm font-black text-slate-600">
          ساعت: 
          <select value={hour} onChange={(e) => changeHour(Number(e.target.value))} className="ml-1 border rounded-lg px-2 py-1">
            {Array.from({ length: 24 }, (_, i) => i).map((h) => (
              <option key={h} value={h}>{h}:00</option>
            ))}
          </select>
        </label>
      )}
    </div>
  );
}