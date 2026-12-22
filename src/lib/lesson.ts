import { SEED_BOOKS } from "./family-data";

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

/** Server-safe lesson lookup (no database needed) — same content as the API. */
export function getLessonById(id: number | string): LessonData | null {
  const nid = Number(id);
  if (!Number.isFinite(nid)) return null;
  for (const b of SEED_BOOKS) {
    for (const u of b.units) {
      if (lessonId(b.level, u.position) !== nid) continue;
      const sid = nid;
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
  }
  return null;
}

export function allLessonIds(): string[] {
  const out: string[] = [];
  for (const b of SEED_BOOKS) for (const u of b.units) out.push(String(lessonId(b.level, u.position)));
  return out;
}
