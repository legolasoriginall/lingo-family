"use client";
import { useState } from "react";
import { useStoredValue, writeStored } from "@/lib/browser";
import { asset } from "@/lib/asset";

export type OfflineBook = { slug: string; level: number; cover: string; units: { position: number; image: string }[] };

export function OfflineDownload({ books }: { books: OfflineBook[] }) {
  const [st, setSt] = useState<"idle" | "busy" | "done">("idle");
  const [pct, setPct] = useState(0);
  const ready = useStoredValue("lf_offline_ready") === "1";

  const start = async () => {
    setSt("busy");
    setPct(0);
    const toolPages = [
      "/daily", "/core-words", "/gap-fill", "/transform", "/error-log", "/study-planner",
      "/speaking", "/listening-comprehension", "/mock-exam", "/dictation", "/translate",
      "/worksheets", "/plan", "/roadmap", "/journey", "/beginner", "/kids", "/coloring",
      "/video-lessons", "/can-do", "/us-vs-uk", "/connected-speech", "/stress",
      "/academic-words", "/phrases", "/grammar", "/tips", "/idioms", "/phrasal-verbs",
      "/confusing-words", "/collocations", "/prepositions", "/linking-words", "/verb-patterns",
      "/sentence-builders", "/word-formation", "/spelling", "/minimal-pairs", "/homophones",
      "/writing-templates", "/reading", "/review", "/vocabulary", "/situations", "/small-talk",
      "/functions", "/methods", "/course", "/writing", "/writing-check", "/listening",
      "/search", "/phonics", "/pronunciation", "/tutor", "/mistakes", "/parents",
      "/tenses", "/wh-questions", "/adjectives", "/irregular", "/dialogues", "/zero-to-hero",
      "/core-words", "/media", "/books", "/flashcards", "/games", "/dictionary",
      "/placement", "/progress",
    ];
    const urls: string[] = [
      "/", "/offline", "/books", "/flashcards", "/games",
      "/dictionary", "/placement", "/phonics", "/pronunciation", "/tutor", "/progress",
      "/manifest.webmanifest",
      ...toolPages,
    ].map(asset);
    books.forEach((b) => {
      urls.push(asset(`/books/${b.slug}`));
      urls.push(asset(b.cover));
      b.units.forEach((u) => {
        urls.push(asset(`/learn/${b.level * 100 + u.position}`));
        urls.push(asset(u.image));
      });
    });
    // Resized WebP variants that the pages actually request (by screen width).
    const webp = (p: string, widths: number[]) =>
      widths.forEach((w) => urls.push(asset(String(p).replace(/\.(jpe?g|png)$/i, `-${w}.webp`))));
    books.forEach((b) => webp(b.cover, [320, 480, 720]));
    ["hero-kids", "story-family", "story-school", "story-adventure"].forEach((n) => webp(`/images/${n}.jpg`, [480, 800, 1200]));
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
    try {
      if ("serviceWorker" in navigator) {
        const reg = await navigator.serviceWorker.ready;
        (reg.active || navigator.serviceWorker.controller)?.postMessage({ type: "CACHE_URLS", urls });
      }
    } catch {}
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
