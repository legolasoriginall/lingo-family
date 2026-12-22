/* Full content seed: 6 books / 90 units / 720 vocab / 450 questions. Idempotent. */
import "dotenv/config";
import { db } from "@/db";
import { books, units, vocab, questions } from "@/db/schema";
import { SEED_BOOKS } from "@/lib/family-data";
import { sql } from "drizzle-orm";

async function main() {
  const force = process.argv.includes("--force");
  const existing = await db.select({ id: books.id }).from(books).limit(1);
  if (existing.length > 0 && !force) {
    const u = await db.select({ id: units.id }).from(units);
    const v = await db.select({ id: vocab.id }).from(vocab);
    const q = await db.select({ id: questions.id }).from(questions);
    console.log(`already seeded: books=6 units=${u.length} vocab=${v.length} questions=${q.length} (use --force to reseed)`);
    return;
  }
  await db.execute(sql`DELETE FROM questions`);
  await db.execute(sql`DELETE FROM vocab`);
  await db.execute(sql`DELETE FROM units`);
  await db.execute(sql`DELETE FROM books`);
  let uCount = 0, vCount = 0, qCount = 0;
  for (const b of SEED_BOOKS) {
    const [book] = await db.insert(books).values({
      slug: b.slug, titleEn: b.titleEn, titleFa: b.titleFa, level: b.level,
      cefr: b.cefr, color: b.color, cover: b.cover, descFa: b.descFa, ageRange: b.age, tagline: b.tagline,
    }).returning();
    for (const u of b.units) {
      const [unit] = await db.insert(units).values({
        bookId: book.id, position: u.position, titleEn: u.titleEn, titleFa: u.titleFa,
        themeFa: u.themeFa, grammarTitleEn: u.gEn, grammarTitleFa: u.gFa,
        grammarExplainFa: u.gExplain, grammarExamples: u.gEx,
        storyTitleEn: u.sEnTitle, storyTitleFa: u.sFaTitle,
        storyEn: u.storyEn, storyFa: u.storyFa, storyImage: u.image, keyPhrases: u.phrases,
      }).returning();
      uCount++;
      for (const v of u.vocab) {
        await db.insert(vocab).values({ unitId: unit.id, wordEn: v.en, fa: v.fa, phonetic: v.ph, exampleEn: v.exEn, exampleFa: v.exFa, emoji: v.emoji, pos: v.pos });
        vCount++;
      }
      for (const q of u.questions) {
        await db.insert(questions).values({ unitId: unit.id, kind: q.kind, qEn: q.qEn, qFa: q.qFa, options: q.options, answer: q.answer, explainFa: q.explainFa });
        qCount++;
      }
    }
  }
  console.log(`seeded: books=${SEED_BOOKS.length} units=${uCount} vocab=${vCount} questions=${qCount}`);
}

main().then(() => process.exit(0)).catch((e) => { console.error(e); process.exit(1); });
