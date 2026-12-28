import { NextResponse } from "next/server";
import { db } from "@/db";
import { profiles, wordProgress } from "@/db/schema";
import { and, eq, lte } from "drizzle-orm";

const GAPS = [0, 1, 3, 7, 14, 30];

/** Server-side Leitner store for future cloud sync. Fire-and-forget friendly. */
export async function POST(req: Request) {
  try {
    const { wordEn = "", known = true } = await req.json();
    if (!wordEn) return NextResponse.json({ ok: false }, { status: 400 });
    try {
      const all = await db.select().from(profiles).limit(1);
      if (all.length === 0) return NextResponse.json({ ok: true, synced: false });
      const pid = all[0].id;
      const ex = await db.select().from(wordProgress).where(and(eq(wordProgress.profileId, pid), eq(wordProgress.wordEn, String(wordEn)))).limit(1);
      const cur = ex[0]?.box ?? 0;
      const nb = known ? Math.min(5, cur + 1) : 0;
      const next = new Date(Date.now() + GAPS[nb] * 86400000);
      if (ex[0]) await db.update(wordProgress).set({ box: nb, nextReview: next, updatedAt: new Date() }).where(eq(wordProgress.id, ex[0].id));
      else await db.insert(wordProgress).values({ profileId: pid, wordEn: String(wordEn), box: nb, nextReview: next });
      return NextResponse.json({ ok: true, box: nb });
    } catch {}
    return NextResponse.json({ ok: true, synced: false });
  } catch (e) {
    return NextResponse.json({ ok: false, error: String(e) }, { status: 500 });
  }
}

export async function GET() {
  try {
    const all = await db.select().from(profiles).limit(1);
    if (all.length === 0) return NextResponse.json({ due: [], total: 0 });
    const rows = await db.select().from(wordProgress).where(and(eq(wordProgress.profileId, all[0].id), lte(wordProgress.nextReview, new Date())));
    return NextResponse.json({ due: rows.map((r) => r.wordEn), total: rows.length });
  } catch {
    return NextResponse.json({ due: [], total: 0 });
  }
}
