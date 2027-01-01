"use client";

import { useEffect, useState } from "react";
import { listProfiles, activeProfileId, switchProfile, createProfile, deleteProfile, ensureProfileInit, type Profile } from "@/lib/profiles";

export function ProfileSwitcher() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  const refresh = () => {
    ensureProfileInit();
    setProfiles(listProfiles());
    setActive(activeProfileId());
  };

  useEffect(() => { refresh(); }, []);

  const onSwitch = (id: string) => {
    if (id === active) { setOpen(false); return; }
    if (!switchProfile(id)) { refresh(); return; }
    setActive(id);
    setOpen(false);
    window.location.reload();
  };

  const onCreate = () => {
    const name = prompt("نام پروفایل جدید (مثلاً نام کودک):");
    if (!name) return;
    const p = createProfile(name);
    if (!p) { refresh(); return; }
    refresh();
    setActive(p.id);
    setOpen(false);
    window.location.reload();
  };

  const cur = profiles.find((p) => p.id === active);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-black border border-indigo-100"
        title="پروفایل‌ها"
      >
        <span>{cur?.emoji || "🦊"}</span>
        <span className="hidden sm:inline">{cur?.name || "پروفایل"}</span>
        <span>▾</span>
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-200 z-50 p-2">
          {profiles.map((p) => (
            <button
              key={p.id}
              onClick={() => onSwitch(p.id)}
              className={`w-full text-right px-3 py-2 rounded-xl text-sm font-bold flex items-center justify-between ${p.id === active ? "bg-indigo-100 text-indigo-700" : "hover:bg-slate-50"}`}
            >
              <span>{p.emoji} {p.name}</span>
              {profiles.length > 1 && p.id !== active && (
                <span
                  onClick={(e) => { e.stopPropagation(); if (confirm("حذف این پروفایل؟")) { deleteProfile(p.id); refresh(); } }}
                  className="text-rose-400 text-xs px-1"
                >✕</span>
              )}
            </button>
          ))}
          <button onClick={onCreate} className="w-full mt-1 px-3 py-2 rounded-xl text-sm font-black bg-emerald-50 text-emerald-700 hover:bg-emerald-100">
            ➕ پروفایل جدید
          </button>
        </div>
      )}
    </div>
  );
}