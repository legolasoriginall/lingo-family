"use client";
function pickVoice(s: SpeechSynthesis, lang: string): SpeechSynthesisVoice | null {
  try {
    const voices = s.getVoices();
    if (!voices.length) return null;
    return voices.find((x) => x.lang?.startsWith("en") && x.name.toLowerCase().includes("female"))
      || voices.find((x) => x.lang?.startsWith("en"))
      || null;
  } catch { return null; }
}

export function speak(text: string, lang: string = "en-US") {
  try {
    const s = window.speechSynthesis;
    if (!s) return;
    s.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = 0.9;
    u.pitch = 1.05;
    const v = pickVoice(s, lang);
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
        const vv = pickVoice(s, lang);
        if (vv) u.voice = vv;
        try { s.speak(u); } catch {}
      };
    }
  } catch {}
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
    // sync server (fire & forget)
    fetch("/api/activity", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ activity, xp: amount }) }).catch(() => {});
    return p;
  } catch { return null; }
}

/** Sync one Leitner review to the server word bank (fire & forget, never blocks UI). */
export function syncWord(wordEn: string, known: boolean) {
  try {
    fetch("/api/words", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ wordEn, known }) }).catch(() => {});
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
export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
