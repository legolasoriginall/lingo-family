export type SeedVocab = { en: string; fa: string; ph: string; exEn: string; exFa: string; emoji: string; pos: string };
export type SeedQuestion = { kind: string; qEn: string; qFa: string; options: string[]; answer: number; explainFa: string };
export type SeedUnit = {
  position: number; titleEn: string; titleFa: string; themeFa: string;
  gEn: string; gFa: string; gExplain: string; gEx: { en: string; fa: string }[];
  sEnTitle: string; sFaTitle: string; storyEn: string; storyFa: string; image: string;
  phrases: { en: string; fa: string }[]; vocab: SeedVocab[]; questions: SeedQuestion[];
};
export type SeedBook = {
  slug: string; titleEn: string; titleFa: string; level: number; cefr: string;
  color: string; cover: string; descFa: string; age: string; tagline: string; units: SeedUnit[];
};

export type UnitExtra = { vocab: SeedVocab[]; phrases: { en: string; fa: string }[] };

const applied = new WeakSet<SeedBook>();

/** Merge the per-lesson extra words and phrases into a book. Safe to call more than once. */
export function applyUnitExtras(book: SeedBook, extras: Record<number, UnitExtra>): void {
  if (applied.has(book)) return;
  applied.add(book);
  for (const u of book.units) {
    const ex = extras[u.position];
    if (!ex) continue;
    u.vocab.push(...ex.vocab);
    u.phrases.push(...ex.phrases);
  }
}
