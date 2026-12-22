import { NextResponse } from "next/server";
import { db } from "@/db";
import { profiles, progress, placementResults, profileAchievements } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { MEDALS, evaluateAchievements } from "@/lib/achievements";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const all = await db.select().from(profiles).orderBy(desc(profiles.xp)).limit(1);
    if (all.length === 0) return NextResponse.json({ medals: MEDALS.map((m) => ({ ...m, earned: false })), profile: null, placed: null });
    const p = all[0];
    await evaluateAchievements(p.id);
    const earned = await db.select().from(profileAchievements).where(eq(profileAchievements.profileId, p.id));
    const has = new Set(earned.map((e) => e.key));
    const done = await db.select().from(progress).where(eq(progress.profileId, p.id));
    const placed = await db.select().from(placementResults).where(eq(placementResults.profileId, p.id)).orderBy(desc(placementResults.id)).limit(1);
    return NextResponse.json({
      medals: MEDALS.map((m) => ({ ...m, earned: has.has(m.key) })),
      profile: { name: p.name, emoji: p.emoji, xp: p.xp, streak: p.streak, lessons: done.filter((d) => d.done).length },
      placed: placed[0] ?? null,
    });
  } catch {
    return NextResponse.json({ medals: MEDALS.map((m) => ({ ...m, earned: false })), profile: null, placed: null });
  }
}
