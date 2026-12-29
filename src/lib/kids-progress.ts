import { readStored, writeStored } from "./browser";

/** Existing kids key: total badges earned. Keep the format (plain number string) for compatibility. */
export const KIDS_BADGES_KEY = "lf_kids_badges";
/** New key: per-topic practice details for the parent dashboard. */
export const KIDS_STATS_KEY = "lf_kids_stats";
export const KIDS_ERRORS_KEY = "lf_kids_errors";

export const KIDS_MATCH_TOPICS = ["colors", "shapes", "numbers", "family", "days", "months", "ordinals", "phrases"] as const;
export type KidsMatchTopic = (typeof KIDS_MATCH_TOPICS)[number];

export type KidsTopicStat = {
  correct: number;
  wrong: number;
  rounds: number;
  seconds: number;
  best: number;
  lastAt: string;
};

export type KidsQuizStat = KidsTopicStat & {
  best: number;
  bestTotal: number;
};

export type KidsStats = {
  v: 1;
  quiz: KidsQuizStat;
  match: Record<KidsMatchTopic, KidsTopicStat>;
};

export type KidsTopicSummary = {
  id: string;
  kind: "quiz" | "match";
  label: string;
  shortLabel: string;
  emoji: string;
  href: string;
  correct: number;
  wrong: number;
  rounds: number;
  seconds: number;
  stars: number;
  total: number;
  accuracy: number | null;
};

export type KidsStatsSummary = {
  correct: number;
  wrong: number;
  answered: number;
  accuracy: number | null;
  rounds: number;
  quizRounds: number;
  matchRounds: number;
  seconds: number;
};

export const KIDS_WEAK_MIN_ATTEMPTS = 3;
export const KIDS_WEAK_ACCURACY = 80;

const MATCH_META: Record<KidsMatchTopic, { label: string; shortLabel: string; emoji: string }> = {
  colors: { label: "رنگ‌ها — بازی تطبیق", shortLabel: "رنگ‌ها (تطبیق)", emoji: "🎨" },
  shapes: { label: "شکل‌ها — بازی تطبیق", shortLabel: "شکل‌ها (تطبیق)", emoji: "🔺" },
  numbers: { label: "اعداد — بازی تطبیق", shortLabel: "اعداد (تطبیق)", emoji: "🔢" },
  family: { label: "خانواده — بازی تطبیق", shortLabel: "خانواده (تطبیق)", emoji: "👨‍👩‍👧" },
  days: { label: "روزهای هفته — بازی تطبیق", shortLabel: "روزها (تطبیق)", emoji: "📅" },
  months: { label: "ماه‌های سال — بازی تطبیق", shortLabel: "ماه‌ها (تطبیق)", emoji: "📆" },
  ordinals: { label: "اعداد ترتیبی — بازی تطبیق", shortLabel: "ترتیبی (تطبیق)", emoji: "🏅" },
  phrases: { label: "مکالمه — بازی تطبیق", shortLabel: "مکالمه (تطبیق)", emoji: "🗣️" },
};

const toCount = (value: unknown): number => {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
};

const toText = (value: unknown): string => (typeof value === "string" ? value : "");

function normalizeTopic(value: unknown): KidsTopicStat {
  const v = value && typeof value === "object" ? (value as Record<string, unknown>) : {};
  return {
    correct: toCount(v.correct),
    wrong: toCount(v.wrong),
    rounds: toCount(v.rounds),
    seconds: toCount(v.seconds),
    best: toCount(v.best),
    lastAt: toText(v.lastAt),
  };
}

export function emptyKidsStats(): KidsStats {
  const match = {} as Record<KidsMatchTopic, KidsTopicStat>;
  for (const id of KIDS_MATCH_TOPICS) match[id] = { correct: 0, wrong: 0, rounds: 0, seconds: 0, best: 0, lastAt: "" };
  return {
    v: 1,
    quiz: { correct: 0, wrong: 0, rounds: 0, seconds: 0, lastAt: "", best: 0, bestTotal: 0 },
    match,
  };
}

/** Parse saved stats defensively so old or partly written data never breaks the page. */
export function parseKidsStats(raw: string | null): KidsStats {
  const stats = emptyKidsStats();
  if (!raw) return stats;
  try {
    const parsed = JSON.parse(raw) as Partial<KidsStats> | null;
    if (!parsed || typeof parsed !== "object") return stats;
    const quiz = parsed.quiz && typeof parsed.quiz === "object" ? (parsed.quiz as Partial<KidsQuizStat>) : {};
    stats.quiz = {
      ...normalizeTopic(quiz),
      best: toCount(quiz.best),
      bestTotal: toCount(quiz.bestTotal),
    };
    const match = parsed.match && typeof parsed.match === "object" ? (parsed.match as Record<string, unknown>) : {};
    for (const id of KIDS_MATCH_TOPICS) stats.match[id] = normalizeTopic(match[id]);
  } catch {}
  return stats;
}

export function parseKidsBadges(raw: string | null): number {
  return toCount(raw);
}

function saveKidsStats(stats: KidsStats): void {
  writeStored(KIDS_STATS_KEY, JSON.stringify(stats));
}

export function loadKidsStats(): KidsStats {
  return parseKidsStats(readStored(KIDS_STATS_KEY));
}

export function getKidsBadges(): number {
  return parseKidsBadges(readStored(KIDS_BADGES_KEY));
}

/** Add one badge while keeping the existing lf_kids_badges number-string format. */
export function bumpKidsBadges(): number {
  const next = getKidsBadges() + 1;
  writeStored(KIDS_BADGES_KEY, String(next));
  return next;
}

/** Record one answer from the colors multiple-choice quiz. Pass final after the last question. durationSec adds practice time for the completed round. */
export function recordKidsQuizAnswer(correct: boolean, final?: { score: number; total: number }, durationSec?: number): KidsStats {
  const stats = loadKidsStats();
  if (correct) stats.quiz.correct += 1;
  else stats.quiz.wrong += 1;
  stats.quiz.lastAt = new Date().toISOString();
  if (final) {
    const score = toCount(final.score);
    const total = toCount(final.total);
    stats.quiz.rounds += 1;
    if (durationSec && durationSec > 0) stats.quiz.seconds += Math.round(durationSec);
    if (stats.quiz.bestTotal === 0 || score > stats.quiz.best || (score === stats.quiz.best && total > stats.quiz.bestTotal)) {
      stats.quiz.best = score;
      stats.quiz.bestTotal = total;
    }
  }
  saveKidsStats(stats);
  return stats;
}

/** Record one try in a matching round. finishedRound is true when the last pair is matched. durationSec adds practice time for the completed round. */
export function recordKidsMatchAnswer(topic: KidsMatchTopic, correct: boolean, finishedRound: boolean, durationSec?: number): KidsStats {
  const stats = loadKidsStats();
  const item = stats.match[topic];
  if (correct) item.correct += 1;
  else item.wrong += 1;
  if (finishedRound) {
    item.rounds += 1;
    if (durationSec && durationSec > 0) {
      item.seconds += Math.round(durationSec);
      if (item.best === 0 || durationSec < item.best) item.best = Math.round(durationSec);
    }
  }
  item.lastAt = new Date().toISOString();
  saveKidsStats(stats);
  return stats;
}

export function kidsStatsSummary(stats: KidsStats): KidsStatsSummary {
  let correct = stats.quiz.correct;
  let wrong = stats.quiz.wrong;
  let quizRounds = stats.quiz.rounds;
  let matchRounds = 0;
  let seconds = stats.quiz.seconds;
  for (const id of KIDS_MATCH_TOPICS) {
    correct += stats.match[id].correct;
    wrong += stats.match[id].wrong;
    matchRounds += stats.match[id].rounds;
    seconds += stats.match[id].seconds;
  }
  const answered = correct + wrong;
  return {
    correct,
    wrong,
    answered,
    accuracy: answered ? Math.round((correct / answered) * 100) : null,
    rounds: quizRounds + matchRounds,
    quizRounds,
    matchRounds,
    seconds,
  };
}

export function summarizeKidsTopics(stats: KidsStats): KidsTopicSummary[] {
  const starsFor = (source: KidsTopicStat): number => {
    const total = source.correct + source.wrong;
    const accuracy = total ? Math.round((source.correct / total) * 100) : 0;
    if (source.rounds <= 0 && total === 0) return 0;
    if (source.rounds >= 2 && accuracy >= 95) return 3;
    if (accuracy >= 80 && source.rounds >= 1) return 2;
    if (source.rounds >= 1 || total > 0) return 1;
    return 0;
  };
  const make = (
    id: string,
    kind: "quiz" | "match",
    emoji: string,
    label: string,
    shortLabel: string,
    href: string,
    source: KidsTopicStat
  ): KidsTopicSummary => {
    const total = source.correct + source.wrong;
    return {
      id,
      kind,
      emoji,
      label,
      shortLabel,
      href,
      correct: source.correct,
      wrong: source.wrong,
      rounds: source.rounds,
      seconds: source.seconds,
      stars: starsFor(source),
      total,
      accuracy: total ? Math.round((source.correct / total) * 100) : null,
    };
  };
  return [
    make("quiz:colors", "quiz", "📝", "رنگ‌ها — آزمون چندگزینه‌ای", "رنگ‌ها (آزمون)", "/kids#kids-quiz", stats.quiz),
    ...KIDS_MATCH_TOPICS.map((id) =>
      make(`match:${id}`, "match", MATCH_META[id].emoji, MATCH_META[id].label, MATCH_META[id].shortLabel, "/kids#kids-match", stats.match[id])
    ),
  ];
}

/** Topics with enough practice and accuracy below 80%, weakest first. */
export function weakKidsTopics(
  stats: KidsStats,
  minAttempts: number = KIDS_WEAK_MIN_ATTEMPTS,
  limit: number = 3
): KidsTopicSummary[] {
  return summarizeKidsTopics(stats)
    .filter((t) => t.accuracy !== null && t.total >= minAttempts && t.accuracy < KIDS_WEAK_ACCURACY)
    .sort((a, b) => (a.accuracy ?? 0) - (b.accuracy ?? 0) || b.wrong - a.wrong || b.total - a.total)
    .slice(0, limit);
}

export type KidError = {
  id: string;
  kind: "quiz" | "match";
  topic: string;
  en: string;
  fa: string;
  chosen?: string;
  at: string;
};

function readErrors(): KidError[] {
  try {
    const raw = (typeof localStorage !== "undefined") ? localStorage.getItem(KIDS_ERRORS_KEY) : null;
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => x && typeof x === "object") as KidError[] : [];
  } catch {
    return [];
  }
}

function writeErrors(list: KidError[]): void {
  try {
    if (typeof localStorage !== "undefined") localStorage.setItem(KIDS_ERRORS_KEY, JSON.stringify(list.slice(0, 60)));
  } catch {}
}

export function loadKidErrors(): KidError[] {
  return readErrors();
}

export function recordKidError(entry: Omit<KidError, "id" | "at">): KidError[] {
  const list = readErrors();
  const id = `${entry.kind}-${entry.topic}-${entry.en}-${entry.fa}`.replace(/\s+/g, "_");
  const exists = list.some((x) => x.id === id);
  if (!exists) {
    list.unshift({ ...entry, id, at: new Date().toISOString() });
  } else {
    const idx = list.findIndex((x) => x.id === id);
    if (idx >= 0) list[idx].at = new Date().toISOString();
  }
  writeErrors(list);
  return list;
}

export function removeKidError(id: string): KidError[] {
  const list = readErrors().filter((x) => x.id !== id);
  writeErrors(list);
  return list;
}

export function clearKidErrors(): void {
  try {
    if (typeof localStorage !== "undefined") localStorage.removeItem(KIDS_ERRORS_KEY);
  } catch {}
}
