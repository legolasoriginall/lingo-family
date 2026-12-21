import { NextResponse } from "next/server";
import { db } from "@/db";
import { profiles } from "@/db/schema";
import { desc } from "drizzle-orm";

const BOTS = [
  { name: "سارا", emoji: "🦄", xp: 2450, streak: 21 },
  { name: "امیر", emoji: "🦁", xp: 1980, streak: 14 },
  { name: "نیلا", emoji: "🐬", xp: 1640, streak: 12 },
  { name: "کیان", emoji: "🐯", xp: 1210, streak: 9 },
  { name: "دنیا", emoji: "🦋", xp: 860, streak: 7 },
  { name: "آریا", emoji: "🐼", xp: 540, streak: 5 },
];

export async function GET() {
  try {
    const real = await db.select().from(profiles).orderBy(desc(profiles.xp)).limit(5);
    const combined = [
      ...real.map((r) => ({ name: r.name, emoji: r.emoji, xp: r.xp, streak: r.streak, you: true })),
      ...BOTS,
    ].sort((a, b) => b.xp - a.xp).slice(0, 10);
    return NextResponse.json({ board: combined });
  } catch {
    return NextResponse.json({ board: BOTS });
  }
}
