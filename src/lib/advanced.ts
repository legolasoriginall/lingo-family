// Advanced helpers: Leitner 5-box SRS, pronunciation scoring, daily XP, search, daily challenge
export type LeitnerBox = Record<string, { box: number; next: number; at?: number }>;

const DAY = 86400000;
export const LEITNER_GAPS = [0, 1, 3, 7, 14, 30]; // days per box 0..5

export function getLeitner(): LeitnerBox {
  try { return JSON.parse(localStorage.getItem("lf_leitner") || "{}"); } catch { return {}; }
}
export function setLeitner(b: LeitnerBox) {
  try { localStorage.setItem("lf_leitner", JSON.stringify(b)); } catch {}
}
export function leitnerReview(key: string, known: boolean): number {
  const b = getLeitner();
  const cur = b[key]?.box ?? 0;
  const nb = known ? Math.min(5, cur + 1) : 0;
  const now = Date.now();
  b[key] = { box: nb, next: now + LEITNER_GAPS[nb] * DAY, at: now };
  setLeitner(b);
  return nb;
}
export function isDue(key: string): boolean {
  const b = getLeitner();
  const e = b[key];
  if (!e) return true;
  return Date.now() >= e.next;
}
export function boxOf(key: string): number { return getLeitner()[key]?.box ?? 0; }

// --- pronunciation similarity (word-level F1-ish via Levenshtein on normalized strings) ---
export function normEn(s: string): string {
  return (s || "").toLowerCase().replace(/[^a-z' ]/g, " ").replace(/\s+/g, " ").trim();
}
export function levenshtein(a: string, b: string): number {
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  const d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}
export function pronunciationScore(target: string, heard: string): { pct: number; tip: string } {
  const t = normEn(target), h = normEn(heard);
  if (!h) return { pct: 0, tip: "صدایی شنیده نشد؛ بلندتر و واضح‌تر بگو 🎤" };
  const dist = levenshtein(t, h);
  const pct = Math.max(0, Math.round((1 - dist / Math.max(t.length, 1)) * 100));
  const tw = t.split(" "), hw = new Set(h.split(" "));
  const missed = tw.filter((w) => w.length > 2 && !hw.has(w)).slice(0, 3);
  const tip = pct >= 90 ? "فوق‌العاده! تلفظت مثل native شد 🌟" : pct >= 70 ? `خیلی خوب! فقط این کلمه‌ها را واضح‌تر بگو: ${missed.join(", ") || "—"} 💪` : `اشکالی ندارد! اول گوش بده، بعد شمرده بگو. کلمات جاافتاده: ${missed.join(", ") || "—"} 👂`;
  return { pct, tip };
}

// --- daily XP tracking ---
export function getDaily(): Record<string, number> {
  try { return JSON.parse(localStorage.getItem("lf_daily") || "{}"); } catch { return {}; }
}
export function bumpDaily(amount: number) {
  try {
    const d = getDaily();
    const k = new Date().toISOString().slice(0, 10);
    d[k] = (d[k] || 0) + amount;
    localStorage.setItem("lf_daily", JSON.stringify(d));
  } catch {}
}
export function weeklySeries(): { label: string; xp: number }[] {
  const d = getDaily();
  const out: { label: string; xp: number }[] = [];
  const days = ["ی", "د", "س", "چ", "پ", "ج", "ش"];
  for (let i = 6; i >= 0; i--) {
    const dt = new Date(Date.now() - i * DAY);
    const k = dt.toISOString().slice(0, 10);
    out.push({ label: days[(dt.getDay() + 1) % 7] + " " + dt.getDate(), xp: d[k] || 0 });
  }
  return out;
}

// --- deterministic daily challenge seed ---
export function dailySeed(): string { return new Date().toISOString().slice(0, 10); }
export function seededPick<T>(arr: T[], n: number, seedStr: string): T[] {
  let h = 2166136261;
  for (const ch of seedStr) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  const a = [...arr];
  const rnd = () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a.slice(0, n);
}
export function dailyDone(): boolean {
  try { return localStorage.getItem("lf_daily_done") === dailySeed(); } catch { return false; }
}
export function markDailyDone() {
  try { localStorage.setItem("lf_daily_done", dailySeed()); } catch {}
}
