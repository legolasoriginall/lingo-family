import { NextResponse } from "next/server";
import { db } from "@/db";
import { books, units, vocab } from "@/db/schema";
import { eq } from "drizzle-orm";
import { SEED_BOOKS } from "@/lib/family-data";

export async function GET(_: Request, ctx: { params: Promise<{ slug: string }> }) {
  const { slug } = await ctx.params;
  try {
    const found = await db.select().from(books).where(eq(books.slug, slug));
    if (found.length === 0) throw new Error("not found");
    const b = found[0];
    const us = await db.select().from(units).where(eq(units.bookId, b.id));
    us.sort((a, c) => a.position - c.position);
    const allV = await db.select().from(vocab);
    const withCounts = us.map((u) => ({ ...u, vocabCount: allV.filter((v) => v.unitId === u.id).length, vocabPreview: allV.filter((v) => v.unitId === u.id).slice(0, 4) }));
    return NextResponse.json({ book: b, units: withCounts });
  } catch {
    const seed = SEED_BOOKS.find((x) => x.slug === slug);
    if (!seed) return NextResponse.json({ error: "not found" }, { status: 404 });
    const unitsMapped = seed.units.map((u, i) => ({
      id: seed.level * 100 + u.position, bookId: seed.level + 1, position: u.position,
      titleEn: u.titleEn, titleFa: u.titleFa, themeFa: u.themeFa,
      grammarTitleEn: u.gEn, grammarTitleFa: u.gFa, grammarExplainFa: u.gExplain,
      grammarExamples: u.gEx, storyTitleEn: u.sEnTitle, storyTitleFa: u.sFaTitle,
      storyEn: u.storyEn, storyFa: u.storyFa, storyImage: u.image, keyPhrases: u.phrases,
      vocabCount: u.vocab.length,
      vocabPreview: u.vocab.slice(0, 4).map((v) => ({ wordEn: v.en, fa: v.fa, emoji: v.emoji })),
    }));
    return NextResponse.json({
      book: { id: seed.level + 1, slug: seed.slug, titleEn: seed.titleEn, titleFa: seed.titleFa, level: seed.level, cefr: seed.cefr, color: seed.color, cover: seed.cover, descFa: seed.descFa, ageRange: seed.age, tagline: seed.tagline },
      units: unitsMapped, seeded: false,
    });
  }
}
