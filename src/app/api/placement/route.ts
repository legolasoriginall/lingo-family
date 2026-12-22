import { NextResponse } from "next/server";
import { db } from "@/db";
import { profiles, placementResults } from "@/db/schema";
import { eq } from "drizzle-orm";
import { evaluateAchievements } from "@/lib/achievements";

export async function POST(req: Request) {
  try {
    const { score = 0, total = 15, cefr = "", bookSlug = "" } = await req.json();
    let pid: number | null = null;
    try {
      const all = await db.select().from(profiles).limit(1);
      if (all.length === 0) {
        const [p] = await db.insert(profiles).values({ name: "زبان‌آموز", emoji: "🦊", xp: 40, streak: 1, levelFa: cefr, lastStudy: new Date().toISOString().slice(0, 10) }).returning();
        pid = p.id;
      } else {
        pid = all[0].id;
        if (cefr) await db.update(profiles).set({ levelFa: cefr }).where(eq(profiles.id, pid));
      }
      if (pid !== null) {
        await db.insert(placementResults).values({ profileId: pid, score: Number(score) || 0, total: Number(total) || 0, cefr: String(cefr), bookSlug: String(bookSlug) });
        const fresh = await evaluateAchievements(pid);
        return NextResponse.json({ ok: true, newBadges: fresh });
      }
    } catch {}
    return NextResponse.json({ ok: true, newBadges: [] });
  } catch (e) {
    return NextResponse.json({ ok: false, error: String(e) }, { status: 500 });
  }
}
