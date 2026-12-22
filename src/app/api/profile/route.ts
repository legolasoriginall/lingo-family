import { NextResponse } from "next/server";
import { db } from "@/db";
import { profiles } from "@/db/schema";
import { desc, eq } from "drizzle-orm";

/** First-profile read/update so name+emoji sync across devices when DB is configured. */
export async function GET() {
  try {
    const all = await db.select().from(profiles).orderBy(desc(profiles.xp)).limit(1);
    return NextResponse.json({ profile: all[0] ?? null });
  } catch {
    return NextResponse.json({ profile: null });
  }
}

export async function POST(req: Request) {
  try {
    const { name, emoji } = await req.json();
    try {
      const all = await db.select().from(profiles).limit(1);
      if (all.length === 0) {
        const [p] = await db.insert(profiles).values({
          name: String(name || "زبان‌آموز").slice(0, 40),
          emoji: String(emoji || "🦊").slice(0, 8),
          xp: 0, streak: 0, lastStudy: new Date().toISOString().slice(0, 10),
        }).returning();
        return NextResponse.json({ ok: true, profile: p });
      }
      const patch: Partial<{ name: string; emoji: string }> = {};
      if (typeof name === "string" && name.trim()) patch.name = name.trim().slice(0, 40);
      if (typeof emoji === "string" && emoji.trim()) patch.emoji = emoji.trim().slice(0, 8);
      if (Object.keys(patch).length > 0) await db.update(profiles).set(patch).where(eq(profiles.id, all[0].id));
      const [p] = await db.select().from(profiles).where(eq(profiles.id, all[0].id));
      return NextResponse.json({ ok: true, profile: p });
    } catch {}
    return NextResponse.json({ ok: true, synced: false });
  } catch (e) {
    return NextResponse.json({ ok: false, error: String(e) }, { status: 500 });
  }
}
