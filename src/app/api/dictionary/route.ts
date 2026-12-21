import { NextResponse } from "next/server";
import { db } from "@/db";
import { vocab, units, books } from "@/db/schema";
import { ilike, or } from "drizzle-orm";
import { SEED_BOOKS } from "@/lib/family-data";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get("q") || "").trim().toLowerCase();
  try {
    const allV = await db.select().from(vocab);
    const allU = await db.select().from(units);
    const allB = await db.select().from(books);
    let list = allV.map((v) => {
      const u = allU.find((x) => x.id === v.unitId);
      const b = allB.find((x) => x.id === u?.bookId);
      return { ...v, unitTitle: u ? `${u.titleEn} • ${u.titleFa}` : "", bookTitle: b?.titleFa || "" };
    });
    if (q) list = list.filter((v) => v.wordEn.toLowerCase().includes(q) || v.fa.includes(searchParams.get("q") || ""));
    return NextResponse.json({ results: list.slice(0, 60), total: list.length });
  } catch {
    const flat: unknown[] = [];
    for (const b of SEED_BOOKS) for (const u of b.units) for (const v of u.vocab) flat.push({ wordEn: v.en, fa: v.fa, phonetic: v.ph, exampleEn: v.exEn, exampleFa: v.exFa, emoji: v.emoji, pos: v.pos, unitTitle: `${u.titleEn} • ${u.titleFa}`, bookTitle: b.titleFa });
    const qq = q;
    const filtered = (flat as { wordEn: string; fa: string }[]).filter((v) => !qq || v.wordEn.toLowerCase().includes(qq) || v.fa.includes(searchParams.get("q") || ""));
    return NextResponse.json({ results: filtered.slice(0, 60), total: filtered.length });
  }
}
