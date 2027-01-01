// Adaptive difficulty helper: derives a difficulty level from recent test scores.
export type Difficulty = "easy" | "normal" | "hard";

export function getAdaptiveLevel(): Difficulty {
  try {
    const raw = localStorage.getItem("lf_done");
    if (!raw) return "normal";
    const done: Record<string, { score: number; total: number }> = JSON.parse(raw);
    const entries = Object.values(done);
    if (!entries.length) return "normal";
    const recent = entries.slice(-10);
    const pct = recent.reduce((s, e) => s + (e.total ? e.score / e.total : 0), 0) / recent.length;
    if (pct >= 0.85) return "hard";
    if (pct < 0.55) return "easy";
    return "normal";
  } catch {
    return "normal";
  }
}

export function difficultyLabel(d: Difficulty): string {
  return d === "easy" ? "آسان" : d === "hard" ? "سخت" : "متوسط";
}

export function adjustChoices<T>(items: T[], level: Difficulty): T[] {
  // For "easy", show fewer distractors by returning the subset unchanged contract;
  // callers decide how to use the level. This helper keeps the level visible.
  return items;
}