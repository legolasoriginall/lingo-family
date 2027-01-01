import type { SeedBook, SeedUnit } from "./family-types";

export type LessonVocab = {
  id: number; unitId: number; wordEn: string; fa: string; phonetic: string;
  exampleEn: string; exampleFa: string; emoji: string; pos: string;
};

export type LessonQuestion = {
  id: number; unitId: number; kind: string; qEn: string; qFa: string;
  options: string[]; answer: number; explainFa: string;
};

export type LessonData = {
  unit: {
    id: number; bookId: number; position: number; titleEn: string; titleFa: string;
    themeFa: string; grammarTitleEn: string; grammarTitleFa: string; grammarExplainFa: string;
    grammarExamples: { en: string; fa: string }[]; storyTitleEn: string; storyTitleFa: string;
    storyEn: string; storyFa: string; storyImage: string; keyPhrases: { en: string; fa: string }[];
  };
  book: {
    id: number; slug: string; titleEn: string; titleFa: string; level: number; cefr: string;
    color: string; cover: string; descFa: string; ageRange: string; tagline: string;
  };
  vocab: LessonVocab[];
  questions: LessonQuestion[];
};

export function lessonId(level: number, position: number): number {
  return level * 100 + position;
}

function buildFromUnit(b: SeedBook, u: SeedUnit): LessonData {
  const sid = lessonId(b.level, u.position);
  return {
    unit: {
      id: sid, bookId: b.level + 1, position: u.position,
      titleEn: u.titleEn, titleFa: u.titleFa, themeFa: u.themeFa,
      grammarTitleEn: u.gEn, grammarTitleFa: u.gFa, grammarExplainFa: u.gExplain,
      grammarExamples: u.gEx, storyTitleEn: u.sEnTitle, storyTitleFa: u.sFaTitle,
      storyEn: u.storyEn, storyFa: u.storyFa, storyImage: u.image, keyPhrases: u.phrases,
    },
    book: {
      id: b.level + 1, slug: b.slug, titleEn: b.titleEn, titleFa: b.titleFa,
      level: b.level, cefr: b.cefr, color: b.color, cover: b.cover,
      descFa: b.descFa, ageRange: b.age, tagline: b.tagline,
    },
    vocab: u.vocab.map((v, i) => ({
      id: sid * 100 + i, unitId: sid, wordEn: v.en, fa: v.fa, phonetic: v.ph,
      exampleEn: v.exEn, exampleFa: v.exFa, emoji: v.emoji, pos: v.pos,
    })),
    questions: u.questions.map((q, i) => ({
      id: sid * 1000 + i, unitId: sid, kind: q.kind, qEn: q.qEn, qFa: q.qFa,
      options: q.options, answer: q.answer, explainFa: q.explainFa,
    })),
  };
}

/** Build lesson data from one already-loaded book. */
export function buildLesson(book: SeedBook, id: number | string): LessonData | null {
  const nid = Number(id);
  if (!Number.isFinite(nid)) return null;
  const unit = book.units.find((u) => lessonId(book.level, u.position) === nid);
  return unit ? buildFromUnit(book, unit) : null;
}

/** Load only the book that contains this unit id (level = floor(id / 100)). */
export async function loadBookForUnit(id: number | string): Promise<SeedBook | null> {
  const nid = Number(id);
  if (!Number.isFinite(nid)) return null;
  const level = Math.floor(nid / 100);
  switch (level) {
    case 0: return (await import("./family-data-starter")).STARTER_BOOK;
    case 1: return (await import("./family-data-level1")).LEVEL1_BOOK;
    case 2: return (await import("./family-data-level2")).LEVEL2_BOOK;
    case 3: return (await import("./family-data-level3")).LEVEL3_BOOK;
    case 4: return (await import("./family-data-level4")).LEVEL4_BOOK;
    case 5: return (await import("./family-data-level5")).LEVEL5_BOOK;
    case 6: return (await import("./family-data-level6")).LEVEL6_BOOK;
    default: return null;
  }
}

/** Server-safe lesson lookup (no database needed) — same content as the API. */
export async function getLessonById(id: number | string): Promise<LessonData | null> {
  const book = await loadBookForUnit(id);
  return book ? buildLesson(book, id) : null;
}

export async function allLessonIds(): Promise<string[]> {
  const { SEED_BOOKS } = await import("./family-data");
  const out: string[] = [];
  for (const b of SEED_BOOKS) for (const u of b.units) out.push(String(lessonId(b.level, u.position)));
  return out;
}
