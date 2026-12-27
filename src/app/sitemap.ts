import type { MetadataRoute } from "next";
import { SEED_BOOKS } from "@/lib/family-data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://legolasoriginall.github.io/lingo-family";
  const urls: MetadataRoute.Sitemap = [
    { url: base + "/", changeFrequency: "weekly", priority: 1 },
    { url: base + "/books", changeFrequency: "weekly", priority: 0.9 },
    { url: base + "/flashcards", changeFrequency: "monthly", priority: 0.7 },
    { url: base + "/games", changeFrequency: "monthly", priority: 0.7 },
    { url: base + "/dictionary", changeFrequency: "monthly", priority: 0.7 },
    { url: base + "/placement", changeFrequency: "monthly", priority: 0.8 },
    { url: base + "/progress", changeFrequency: "monthly", priority: 0.6 },
    { url: base + "/phonics", changeFrequency: "monthly", priority: 0.8 },
    { url: base + "/pronunciation", changeFrequency: "monthly", priority: 0.8 },
    { url: base + "/search", changeFrequency: "monthly", priority: 0.5 },
    { url: base + "/tutor", changeFrequency: "weekly", priority: 0.9 },
    { url: base + "/plan", changeFrequency: "weekly", priority: 0.9 },
    { url: base + "/roadmap", changeFrequency: "weekly", priority: 0.9 },
    { url: base + "/journey", changeFrequency: "weekly", priority: 0.9 },
    { url: base + "/beginner", changeFrequency: "weekly", priority: 0.8 },
    { url: base + "/can-do", changeFrequency: "weekly", priority: 0.9 },
    { url: base + "/us-vs-uk", changeFrequency: "monthly", priority: 0.85 },
    { url: base + "/connected-speech", changeFrequency: "monthly", priority: 0.85 },
    { url: base + "/academic-words", changeFrequency: "monthly", priority: 0.85 },
    { url: base + "/phrases", changeFrequency: "monthly", priority: 0.8 },
    { url: base + "/idioms", changeFrequency: "monthly", priority: 0.8 },
    { url: base + "/phrasal-verbs", changeFrequency: "monthly", priority: 0.85 },
    { url: base + "/confusing-words", changeFrequency: "monthly", priority: 0.8 },
    { url: base + "/collocations", changeFrequency: "monthly", priority: 0.85 },
    { url: base + "/prepositions", changeFrequency: "monthly", priority: 0.85 },
    { url: base + "/linking-words", changeFrequency: "monthly", priority: 0.8 },
    { url: base + "/verb-patterns", changeFrequency: "monthly", priority: 0.85 },
    { url: base + "/sentence-builders", changeFrequency: "monthly", priority: 0.9 },
    { url: base + "/word-formation", changeFrequency: "monthly", priority: 0.9 },
    { url: base + "/spelling", changeFrequency: "monthly", priority: 0.85 },
    { url: base + "/minimal-pairs", changeFrequency: "monthly", priority: 0.85 },
    { url: base + "/writing-templates", changeFrequency: "monthly", priority: 0.9 },
    { url: base + "/reading", changeFrequency: "monthly", priority: 0.9 },
    { url: base + "/review", changeFrequency: "weekly", priority: 0.8 },
    { url: base + "/vocabulary", changeFrequency: "monthly", priority: 0.85 },
    { url: base + "/situations", changeFrequency: "monthly", priority: 0.85 },
    { url: base + "/writing", changeFrequency: "weekly", priority: 0.8 },
    { url: base + "/writing-check", changeFrequency: "weekly", priority: 0.85 },
    { url: base + "/listening", changeFrequency: "weekly", priority: 0.8 },
    { url: base + "/grammar", changeFrequency: "monthly", priority: 0.8 },
    { url: base + "/tips", changeFrequency: "weekly", priority: 0.8 },
    { url: base + "/strategies", changeFrequency: "weekly", priority: 0.85 },
    { url: base + "/leaderboard", changeFrequency: "weekly", priority: 0.6 },
    { url: base + "/mistakes", changeFrequency: "monthly", priority: 0.8 },
    { url: base + "/parents", changeFrequency: "monthly", priority: 0.7 },
    { url: base + "/numbers", changeFrequency: "monthly", priority: 0.8 },
    { url: base + "/stories", changeFrequency: "weekly", priority: 0.85 },
    { url: base + "/tenses", changeFrequency: "monthly", priority: 0.85 },
    { url: base + "/dialogues", changeFrequency: "monthly", priority: 0.8 },
    { url: base + "/irregular", changeFrequency: "monthly", priority: 0.85 },
    { url: base + "/wh-questions", changeFrequency: "monthly", priority: 0.8 },
    { url: base + "/adjectives", changeFrequency: "monthly", priority: 0.8 },
    { url: base + "/daily", changeFrequency: "daily", priority: 0.95 },
    { url: base + "/dictation", changeFrequency: "weekly", priority: 0.9 },
    { url: base + "/translate", changeFrequency: "weekly", priority: 0.9 },
    { url: base + "/worksheets", changeFrequency: "weekly", priority: 0.85 },
    { url: base + "/core-words", changeFrequency: "weekly", priority: 0.95 },
    { url: base + "/speaking", changeFrequency: "weekly", priority: 0.9 },
    { url: base + "/listening-comprehension", changeFrequency: "weekly", priority: 0.9 },
    { url: base + "/mock-exam", changeFrequency: "weekly", priority: 0.9 },
    { url: base + "/gap-fill", changeFrequency: "weekly", priority: 0.9 },
    { url: base + "/study-planner", changeFrequency: "weekly", priority: 0.9 },
    { url: base + "/transform", changeFrequency: "weekly", priority: 0.9 },
    { url: base + "/error-log", changeFrequency: "weekly", priority: 0.9 },
  ];
  SEED_BOOKS.forEach((b) => {
    urls.push({ url: `${base}/books/${b.slug}`, changeFrequency: "monthly", priority: 0.85 });
    b.units.forEach((u) => urls.push({ url: `${base}/learn/${b.level * 100 + u.position}`, changeFrequency: "monthly", priority: 0.75 }));
  });
  return urls;
}
