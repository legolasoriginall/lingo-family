// Auto-generated workbook practice from unit data — no extra content files needed.
export type VocabItem = { wordEn: string; fa: string; exampleEn: string; emoji?: string };
export type AutoQ = { kind: string; qEn: string; qFa: string; options: string[]; answer: number; explainFa: string };

function pickOthers<T>(arr: T[], n: number, exclude: number): T[] {
  const idx = arr.map((_, i) => i).filter((i) => i !== exclude);
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[idx[i], idx[j]] = [idx[j], idx[i]]; }
  return idx.slice(0, n).map((i) => arr[i]);
}

/** Builds EN→FA + FA→EN quizzes from a unit's vocab (shuffled, max 10). */
export function buildVocabQuiz(vocab: VocabItem[]): AutoQ[] {
  const out: AutoQ[] = [];
  vocab.forEach((v, i) => {
    const othersFa = pickOthers(vocab, 3, i).map((x) => x.fa);
    out.push({
      kind: "تکمیلی • واژه", qEn: `What does "${v.wordEn}" mean?`, qFa: `معنی «${v.wordEn}» چیست؟`,
      options: shuffle([v.fa, ...othersFa]), answer: 0, explainFa: `${v.wordEn} یعنی ${v.fa}.`,
    });
    out[out.length - 1].answer = out[out.length - 1].options.indexOf(v.fa);
    const othersEn = pickOthers(vocab, 3, i).map((x) => x.wordEn);
    const opts = shuffle([v.wordEn, ...othersEn]);
    out.push({
      kind: "تکمیلی • واژه", qEn: `How do you say «${v.fa}» in English?`, qFa: `«${v.fa}» به انگلیسی؟`,
      options: opts, answer: opts.indexOf(v.wordEn), explainFa: `${v.fa} یعنی ${v.wordEn}. مثال: ${v.exampleEn}`,
    });
  });
  return shuffle(out).slice(0, 10);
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
