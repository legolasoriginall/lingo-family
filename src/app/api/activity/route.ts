import { NextResponse } from "next/server";
import { db } from "@/db";
import { profiles, studyLogs, progress } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { evaluateAchievements } from "@/lib/achievements";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { activity = "study", xp = 10, unitId, score, total, name } = body;
    let pid: number | null = null;
    let newBadges: string[] = [];
    try {
      const all = await db.select().from(profiles).limit(1);
      if (all.length === 0) {
        const [p] = await db.insert(profiles).values({ name: name || "زبان‌آموز", emoji: "🦊", xp, streak: 1, lastStudy: new Date().toISOString().slice(0, 10) }).returning();
        pid = p.id;
      } else {
        pid = all[0].id;
        const today = new Date().toISOString().slice(0, 10);
        const last = all[0].lastStudy;
        let streak = all[0].streak || 0;
        if (last !== today) {
          const y = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
          streak = last === y ? streak + 1 : 1;
        }
        await db.update(profiles).set({ xp: (all[0].xp || 0) + xp, streak, lastStudy: today }).where(eq(profiles.id, pid));
      }
      await db.insert(studyLogs).values({ profileId: pid, activity, xp, meta: { unitId, score, total } });
      if (unitId) {
        const ex = await db.select().from(progress).where(eq(progress.unitId, Number(unitId)));
        const mine = ex.find((e) => e.profileId === pid);
        if (mine) await db.update(progress).set({ score: score ?? mine.score, total: total ?? mine.total, xp: (mine.xp || 0) + xp, done: true }).where(eq(progress.id, mine.id));
        else await db.insert(progress).values({ profileId: pid!, unitId: Number(unitId), score: score ?? 0, total: total ?? 0, xp, done: true });
      }
      if (pid !== null) newBadges = await evaluateAchievements(pid);
    } catch {}
    return NextResponse.json({ ok: true, newBadges });
  } catch (e) {
    return NextResponse.json({ ok: false, error: String(e) }, { status: 500 });
  }
}

export async function GET() {
  try {
    const all = await db.select().from(profiles).orderBy(desc(profiles.xp)).limit(1);
    const logs = await db.select().from(studyLogs).orderBy(desc(studyLogs.id)).limit(30);
    const totalXp = logs.reduce((s, l) => s + (l.xp || 0), 0);
    return NextResponse.json({ profile: all[0] ?? null, totalXp, logs });
  } catch {
    return NextResponse.json({ profile: null, totalXp: 0, logs: [] });
  }
}
