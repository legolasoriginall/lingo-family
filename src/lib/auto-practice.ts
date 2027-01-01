// Auto-generated workbook practice from unit data — no extra content files needed.
export type VocabItem = { wordEn: string; fa: string; exampleEn: string; emoji?: string };
export type AutoQ = { kind: string; qEn: string; qFa: string; options: string[]; answer: number; explainFa: string };

function pickOthers<T>(arr: T[], n: number, exclude: number): T[] {
  const idx = arr.map((_, i) => i).filter((i) => i !== exclude);
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[idx[i], idx[j]] = [idx[j], idx[i]]; }
  return idx.slice(0, n).map((i) => arr[i]);
}

/** Builds EN→FA + FA→EN quizzes from a unit's vocab (shuffled, default max 10). */
export function buildVocabQuiz(vocab: VocabItem[], limit = 10): AutoQ[] {
  const out: AutoQ[] = [];
  vocab.forEach((v, i) => {
    const othersFa = pickOthers(vocab, 3, i).map((x) => x.fa);
    const faWrongs = Array.from(new Set(othersFa.filter((x) => x !== v.fa))).slice(0, 3);
    const faOptions = shuffle([v.fa, ...faWrongs]);
    if (faOptions.length >= 2) {
      out.push({
        kind: "تکمیلی • واژه", qEn: `What does \"${v.wordEn}\" mean?`, qFa: `معنی «${v.wordEn}» چیست؟`,
        options: faOptions, answer: faOptions.indexOf(v.fa), explainFa: `${v.wordEn} یعنی ${v.fa}.`,
      });
    }
    const othersEn = pickOthers(vocab, 3, i).map((x) => x.wordEn);
    const enWrongs = Array.from(new Set(othersEn.filter((x) => x !== v.wordEn))).slice(0, 3);
    const enOptions = shuffle([v.wordEn, ...enWrongs]);
    if (enOptions.length >= 2) {
      out.push({
        kind: "تکمیلی • واژه", qEn: `How do you say «${v.fa}» in English?`, qFa: `«${v.fa}» به انگلیسی؟`,
        options: enOptions, answer: enOptions.indexOf(v.wordEn), explainFa: `${v.fa} یعنی ${v.wordEn}. مثال: ${v.exampleEn}`,
      });
    }
  });
  return shuffle(out).slice(0, Math.max(1, Math.round(limit)));
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/** Splits a story into practicable sentences (3–14 words). */
export function storySentences(storyEn: string): string[] {
  return storyEn.split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter((s) => {
    const w = s.split(/\s+/).length;
    return w >= 3 && w <= 14;
  });
}

export function normSentence(s: string): string {
  return s.toLowerCase().replace(/[^a-z' ]/g, "").replace(/\s+/g, " ").trim();
}
