"use client";
import { readStored, writeStored } from "@/lib/browser";
import { COURSE_STEPS, COURSE_STAGES } from "@/lib/course";
import { PAGES_EXPORT } from "@/lib/asset";

export type Accent = "en-US" | "en-GB";
export const ACCENT_KEY = "lf_accent";

export const ACCENTS: { id: Accent; flag: string; label: string; short: string }[] = [
  { id: "en-US", flag: "🇺🇸", label: "آمریکایی", short: "US" },
  { id: "en-GB", flag: "🇬🇧", label: "بریتانیایی", short: "UK" },
];

/** Default accent used by automatic / programmatic pronunciation. */
export function getAccent(): Accent {
  try {
    return readStored(ACCENT_KEY) === "en-GB" ? "en-GB" : "en-US";
  } catch { return "en-US"; }
}

export function setAccent(accent: Accent) {
  writeStored(ACCENT_KEY, accent);
}

function normLang(lang: string | undefined): string {
  return (lang || "").toLowerCase().replace(/_/g, "-");
}

function pickVoice(s: SpeechSynthesis, lang: Accent): SpeechSynthesisVoice | null {
  try {
    const voices = s.getVoices();
    if (!voices.length) return null;
    const target = normLang(lang);
    // Only accept voices whose locale matches the requested accent; otherwise
    // fall back to any English voice while still setting u.lang to the accent.
    const exact = voices.filter((x) => normLang(x.lang) === target);
    const pool = exact.length ? exact : voices.filter((x) => normLang(x.lang).startsWith("en"));
    if (!pool.length) return null;
    const femaleOrNatural = (v: SpeechSynthesisVoice) => {
      const n = v.name.toLowerCase();
      return /female|samantha|karen|zira|aria|jenny|libby|sonia|serena|kate|hazel|susan|victoria|amy|emma|google/i.test(n);
    };
    return pool.find((x) => femaleOrNatural(x) && !/compact|novelty/i.test(x.name.toLowerCase()))
      || pool.find((x) => /natural|enhanced|premium/i.test(x.name.toLowerCase()))
      || pool[0];
  } catch { return null; }
}

export type SpeakOptions = { rate?: number; pitch?: number };

export function speak(text: string, lang?: Accent | string, options?: SpeakOptions) {
  try {
    const s = window.speechSynthesis;
    if (!s) return;
    const accent: Accent = (lang === "en-GB" || lang === "en-US") ? lang : getAccent();
    s.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = accent;
    u.rate = options?.rate ?? 0.9;
    u.pitch = options?.pitch ?? 1.05;
    const v = pickVoice(s, accent);
    if (v) {
      u.voice = v;
      s.speak(u);
    } else {
      // voices load asynchronously on some browsers — retry once when ready
      let done = false;
      const timer = setTimeout(() => { if (!done) { done = true; try { s.speak(u); } catch {} } }, 800);
      s.onvoiceschanged = () => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        const vv = pickVoice(s, accent);
        if (vv) u.voice = vv;
        try { s.speak(u); } catch {}
      };
    }
  } catch {}
}

export function stopSpeak() {
  try { window.speechSynthesis?.cancel(); } catch {}
}

export function getProfile() {
  try {
    const raw = localStorage.getItem("lf_profile");
    if (raw) return JSON.parse(raw);
  } catch {}
  return { name: "زبان‌آموز", emoji: "🦊", xp: 0, streak: 1 };
}
export function addXP(amount: number, activity: string = "study") {
  try {
    const p = getProfile();
    p.xp = (p.xp || 0) + amount;
    const today = new Date().toDateString();
    if (p.lastDay !== today) { p.streak = (p.streak || 0) + 1; p.lastDay = today; }
    localStorage.setItem("lf_profile", JSON.stringify(p));
    try {
      const d = JSON.parse(localStorage.getItem("lf_daily") || "{}");
      const k = new Date().toISOString().slice(0, 10);
      d[k] = (d[k] || 0) + amount;
      localStorage.setItem("lf_daily", JSON.stringify(d));
    } catch {}
    // sync server (fire & forget; skipped on the static Pages export)
    if (!PAGES_EXPORT) fetch("/api/activity", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ activity, xp: amount }) }).catch(() => {});
    return p;
  } catch { return null; }
}

/** Sync one Leitner review to the server word bank (fire & forget, never blocks UI). */
export function syncWord(wordEn: string, known: boolean) {
  try {
    if (!PAGES_EXPORT) fetch("/api/words", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ wordEn, known }) }).catch(() => {});
  } catch {}
}
export function markUnitDone(unitId: number, score: number, total: number) {
  try {
    const raw = localStorage.getItem("lf_done");
    const done: Record<string, { score: number; total: number }> = raw ? JSON.parse(raw) : {};
    const prev = done[String(unitId)];
    if (!prev || score >= prev.score) done[String(unitId)] = { score, total };
    localStorage.setItem("lf_done", JSON.stringify(done));
  } catch {}
}
export function getDone(): Record<string, { score: number; total: number }> {
  try { return JSON.parse(localStorage.getItem("lf_done") || "{}"); } catch { return {}; }
}

export const COURSE_PROGRESS_KEY = "lf-course-progress-v1";
export const BEGINNER_STEPS_KEY = "lf-beginner-steps-v1";
export function getBeginnerSteps(): Record<string, boolean> {
  try { return JSON.parse(localStorage.getItem(BEGINNER_STEPS_KEY) || "{}"); } catch { return {}; }
}
export function nextBeginnerStepNumber(): number {
  try {
    const done = getBeginnerSteps();
    for (let i = 1; i <= 12; i++) { if (!done[String(i)]) return i; }
    return 12;
  } catch { return 1; }
}
export function getCourseProgress(): Record<string, boolean> {
  try { return JSON.parse(localStorage.getItem(COURSE_PROGRESS_KEY) || "{}"); } catch { return {}; }
}
export function nextCourseStageNumber(): number {
  try {
    const done = getCourseProgress();
    const first = COURSE_STEPS.find((s) => !done[s.id]);
    return first ? first.stage : COURSE_STAGES.length;
  } catch { return 1; }
}
/** Mark a whole stage (and all its course steps) done/undone in both stores. */
export function setStageProgress(stage: number, done: boolean): void {
  try {
    const b = getBeginnerSteps();
    if (done) b[String(stage)] = true; else delete b[String(stage)];
    localStorage.setItem(BEGINNER_STEPS_KEY, JSON.stringify(b));
    const c = getCourseProgress();
    for (const s of COURSE_STEPS) {
      if (s.stage === stage) {
        if (done) c[s.id] = true; else delete c[s.id];
      }
    }
    localStorage.setItem(COURSE_PROGRESS_KEY, JSON.stringify(c));
  } catch { /* ignore */ }
}
/** Write one course step and recompute its stage tick in both stores. */
export function setStepProgress(id: string, done: boolean): void {
  try {
    const c = getCourseProgress();
    if (done) c[id] = true; else delete c[id];
    localStorage.setItem(COURSE_PROGRESS_KEY, JSON.stringify(c));
    const step = COURSE_STEPS.find((s) => s.id === id);
    if (step) syncStageFromSteps(step.stage);
  } catch { /* ignore */ }
}
/** Recompute the stage tick from its course steps in both stores. */
export function syncStageFromSteps(stage: number): void {
  try {
    const c = getCourseProgress();
    const steps = COURSE_STEPS.filter((s) => s.stage === stage);
    const all = steps.length > 0 && steps.every((s) => !!c[s.id]);
    const b = getBeginnerSteps();
    if (all) b[String(stage)] = true; else delete b[String(stage)];
    localStorage.setItem(BEGINNER_STEPS_KEY, JSON.stringify(b));
  } catch { /* ignore */ }
}
export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
