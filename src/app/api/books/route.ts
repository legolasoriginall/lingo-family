import { NextResponse } from "next/server";
import { db } from "@/db";
import { books, units } from "@/db/schema";
import { SEED_BOOKS } from "@/lib/family-data";

export async function GET() {
  try {
    const all = await db.select().from(books);
    if (all.length === 0) {
      const mapped = SEED_BOOKS.map((b) => ({
        id: b.level + 1, slug: b.slug, titleEn: b.titleEn, titleFa: b.titleFa,
        level: b.level, cefr: b.cefr, color: b.color, cover: b.cover,
        descFa: b.descFa, ageRange: b.age, tagline: b.tagline, unitsCount: b.units.length, wordsCount: b.units.length * 8,
      }));
      return NextResponse.json({ books: mapped, seeded: false });
    }
    const allUnits = await db.select().from(units);
    const out = all.map((b) => {
      const us = allUnits.filter((u) => u.bookId === b.id);
      return { ...b, unitsCount: us.length, wordsCount: us.length * 8 };
    });
    return NextResponse.json({ books: out, seeded: true });
  } catch {
    const mapped = SEED_BOOKS.map((b) => ({
      id: b.level + 1, slug: b.slug, titleEn: b.titleEn, titleFa: b.titleFa,
      level: b.level, cefr: b.cefr, color: b.color, cover: b.cover,
      descFa: b.descFa, ageRange: b.age, tagline: b.tagline, unitsCount: b.units.length, wordsCount: b.units.length * 8,
    }));
    return NextResponse.json({ books: mapped, seeded: false });
  }
}
