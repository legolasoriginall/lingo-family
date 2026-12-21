"use client";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    try {
      const saved = localStorage.getItem("lf_theme");
      const prefers = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
      const d = saved ? saved === "dark" : !!prefers;
      setDark(d);
      document.documentElement.classList.toggle("dark", d);
    } catch {}
  }, []);
  const toggle = () => {
    const nd = !dark;
    setDark(nd);
    try {
      localStorage.setItem("lf_theme", nd ? "dark" : "light");
      document.documentElement.classList.toggle("dark", nd);
    } catch {}
  };
  return (
    <button onClick={toggle} aria-label="تغییر تم" title={dark ? "حالت روز ☀️" : "حالت شب 🌙"}
      className="w-10 h-10 grid place-items-center rounded-2xl bg-white border border-indigo-100 shadow text-lg hover:scale-110 transition">
      {dark ? "☀️" : "🌙"}
    </button>
  );
}

export function ThemeInit() {
  return (
    <script dangerouslySetInnerHTML={{ __html: `(function(){try{var s=localStorage.getItem('lf_theme');var d=s?s==='dark':matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark')}catch(e){}})` }} />
  );
}

export function GlobalKeys() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      if (e.key === "/") { e.preventDefault(); window.location.href = "/search"; }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return null;
}
