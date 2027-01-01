// Adaptive difficulty helper: derives a difficulty level from recent test scores.
export type Difficulty = "easy" | "normal" | "hard";

export const ADAPTIVE_HISTORY_KEY = "lf_adaptive_scores";

type ScoreEntry = { score: number; total: number; at?: number };

function readHistory(): ScoreEntry[] {
  try {
    const raw = localStorage.getItem(ADAPTIVE_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((x): x is ScoreEntry => !!x && typeof x === "object" && Number(x.total) > 0)
      .map((x) => ({ score: Number(x.score) || 0, total: Number(x.total) || 0, at: Number(x.at) || 0 }))
      .sort((a, b) => a.at - b.at)
      .slice(-10);
  } catch {
    return [];
  }
}

function recentScores(): ScoreEntry[] {
  const doneScores: ScoreEntry[] = [];
  try {
    const raw = localStorage.getItem("lf_done");
    if (raw) {
      const done: Record<string, { score: number; total: number }> = JSON.parse(raw);
      const entries = Object.values(done).filter((e) => e && Number(e.total) > 0);
      for (const entry of entries.slice(-10)) {
        doneScores.push({ score: Number(entry.score) || 0, total: Number(entry.total) || 0 });
      }
    }
  } catch {}
  return [...doneScores, ...readHistory()].slice(-10);
}

/** Save a recent test score so the next challenge adjusts to it. */
export function recordAdaptiveScore(score: number, total: number): void {
  try {
    if (!Number.isFinite(score) || !Number.isFinite(total) || total <= 0) return;
    const list = readHistory();
    list.push({
      score: Math.max(0, Math.min(total, Math.round(score))),
      total: Math.max(1, Math.round(total)),
      at: Date.now(),
    });
    localStorage.setItem(ADAPTIVE_HISTORY_KEY, JSON.stringify(list.slice(-10)));
  } catch {}
}

export function getAdaptiveLevel(): Difficulty {
  const recent = recentScores();
  if (!recent.length) return "normal";
  const pct = recent.reduce((s, e) => s + (e.total ? e.score / e.total : 0), 0) / recent.length;
  if (pct >= 0.85) return "hard";
  if (pct < 0.55) return "easy";
  return "normal";
}

export function difficultyLabel(d: Difficulty): string {
  return d === "easy" ? "آسان" : d === "hard" ? "سخت" : "متوسط";
}

/** Adjust a base question count: fewer for easy, more for hard. */
export function adaptiveQuestionCount(base: number, level: Difficulty = getAdaptiveLevel()): number {
  const n = Math.max(1, Math.round(base));
  if (n === 1) return 1;
  if (level === "easy") return Math.max(1, Math.round(n * 0.6));
  if (level === "hard") return Math.max(1, Math.round(n * 1.4));
  return n;
}

export function adjustChoices<T>(items: T[], level: Difficulty): T[] {
  // For "easy", show fewer distractors by returning the subset unchanged contract;
  // callers decide how to use the level. This helper keeps the level visible.
  void level;
  return items;
}
