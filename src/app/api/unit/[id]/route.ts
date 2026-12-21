import { NextResponse } from "next/server";
import { db } from "@/db";
import { books, units, vocab, questions } from "@/db/schema";
import { eq } from "drizzle-orm";
import { SEED_BOOKS } from "@/lib/family-data";

export async function GET(_: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const nid = Number(id);
  try {
    const us = await db.select().from(units).where(eq(units.id, nid));
    if (us.length === 0) throw new Error("no unit");
    const u = us[0];
    const bs = await db.select().from(books).where(eq(books.id, u.bookId));
    const vs = await db.select().from(vocab).where(eq(vocab.unitId, u.id));
    const qs = await db.select().from(questions).where(eq(questions.unitId, u.id));
    return NextResponse.json({ unit: u, book: bs[0] ?? null, vocab: vs, questions: qs });
  } catch {
    // fallback: decode seed id = level*100 + position
    for (const b of SEED_BOOKS) {
      for (const u of b.units) {
        const sid = b.level * 100 + u.position;
        if (sid === nid) {
          return NextResponse.json({
            unit: {
              id: sid, bookId: b.level + 1, position: u.position, titleEn: u.titleEn, titleFa: u.titleFa,
              themeFa: u.themeFa, grammarTitleEn: u.gEn, grammarTitleFa: u.gFa, grammarExplainFa: u.gExplain,
              grammarExamples: u.gEx, storyTitleEn: u.sEnTitle, storyTitleFa: u.sFaTitle,
              storyEn: u.storyEn, storyFa: u.storyFa, storyImage: u.image, keyPhrases: u.phrases,
            },
            book: { id: b.level + 1, slug: b.slug, titleEn: b.titleEn, titleFa: b.titleFa, level: b.level, cefr: b.cefr, color: b.color, cover: b.cover, descFa: b.descFa, ageRange: b.age, tagline: b.tagline },
            vocab: u.vocab.map((v, i) => ({ id: sid * 100 + i, unitId: sid, wordEn: v.en, fa: v.fa, phonetic: v.ph, exampleEn: v.exEn, exampleFa: v.exFa, emoji: v.emoji, pos: v.pos })),
            questions: u.questions.map((q, i) => ({ id: sid * 1000 + i, unitId: sid, kind: q.kind, qEn: q.qEn, qFa: q.qFa, options: q.options, answer: q.answer, explainFa: q.explainFa })),
            seeded: false,
          });
        }
      }
    }
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }
}
