import type { MetadataRoute } from "next";
import { BASE_PATH } from "@/lib/asset";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  const b = BASE_PATH;
  return {
    name: "لینگو فمیلی — آموزش انگلیسی کودکان",
    short_name: "لینگو فمیلی",
    description: "آموزش حرفه‌ای زبان انگلیسی کودکان با کتاب‌های Family and Friends: داستان مصور، فلش‌کارت، بازی و آزمون",
    lang: "fa",
    dir: "rtl",
    id: `${b}/?source=pwa`,
    start_url: `${b}/?source=pwa`,
    scope: `${b}/`,
    display: "standalone",
    orientation: "any",
    background_color: "#eef2ff",
    theme_color: "#4f46e5",
    categories: ["education", "kids"],
    icons: [
      { src: `${b}/icons/icon-192.png`, sizes: "192x192", type: "image/png", purpose: "any" },
      { src: `${b}/icons/icon-512.png`, sizes: "512x512", type: "image/png", purpose: "any" },
      { src: `${b}/icons/maskable-512.png`, sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "📚 کتاب‌ها", url: `${b}/books?source=pwa`, icons: [{ src: `${b}/icons/icon-192.png`, sizes: "192x192" }] },
      { name: "🃏 فلش‌کارت", url: `${b}/flashcards?source=pwa`, icons: [{ src: `${b}/icons/icon-192.png`, sizes: "192x192" }] },
      { name: "🎮 بازی", url: `${b}/games?source=pwa`, icons: [{ src: `${b}/icons/icon-192.png`, sizes: "192x192" }] },
    ],
  };
}
