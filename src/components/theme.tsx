"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useMedia, useStoredValue, writeStored } from "@/lib/browser";

export function ThemeToggle() {
  const saved = useStoredValue("lf_theme");
  const prefersDark = useMedia("(prefers-color-scheme: dark)");
  const dark = saved ? saved === "dark" : prefersDark;

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <button onClick={() => writeStored("lf_theme", dark ? "light" : "dark")}
      aria-label="تغییر تم" title={dark ? "حالت روز ☀️" : "حالت شب 🌙"}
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
  const router = useRouter();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      if (e.key === "/") { e.preventDefault(); router.push("/search"); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);
  return null;
}
