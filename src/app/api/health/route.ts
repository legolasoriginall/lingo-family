import { db } from "@/db";
import { books, units, vocab, questions, profiles, studyLogs, profileAchievements, placementResults, wordProgress } from "@/db/schema";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    if (!process.env.DATABASE_URL) return Response.json({ ok: true, db: "seed-mode" });
    await db.execute(sql`select 1`);
    const n = async (rows: { n: unknown }[]) => Number(rows[0]?.n) || 0;
    const tables = {
      books: await n(await db.select({ n: sql`count(*)` }).from(books)),
      units: await n(await db.select({ n: sql`count(*)` }).from(units)),
      vocab: await n(await db.select({ n: sql`count(*)` }).from(vocab)),
      questions: await n(await db.select({ n: sql`count(*)` }).from(questions)),
      profiles: await n(await db.select({ n: sql`count(*)` }).from(profiles)),
      studyLogs: await n(await db.select({ n: sql`count(*)` }).from(studyLogs)),
      achievements: await n(await db.select({ n: sql`count(*)` }).from(profileAchievements)),
      placements: await n(await db.select({ n: sql`count(*)` }).from(placementResults)),
      wordProgress: await n(await db.select({ n: sql`count(*)` }).from(wordProgress)),
    };
    const seeded = tables.books === 6 && tables.units === 90 && tables.vocab === 720 && tables.questions === 450;
    return Response.json({ ok: true, db: "connected", seeded, tables });
  } catch {
    return Response.json({ ok: true, db: "seed-mode" });
  }
}
