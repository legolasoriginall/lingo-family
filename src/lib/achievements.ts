import { db } from "@/db";
import { profiles, progress, placementResults, profileAchievements, studyLogs } from "@/db/schema";
import { and, eq, sql } from "drizzle-orm";

export type Medal = { key: string; emoji: string; title: string; desc: string };

export const MEDALS: Medal[] = [
  { key: "first-step", emoji: "🐣", title: "قدم اول", desc: "تمام کردن اولین درس" },
  { key: "reader-5", emoji: "📖", title: "کتاب‌خوان", desc: "تمام کردن ۵ درس" },
  { key: "scholar-15", emoji: "🎓", title: "دانش‌آموز", desc: "تمام کردن ۱۵ درس" },
  { key: "master-30", emoji: "🏅", title: "استاد کوچک", desc: "تمام کردن ۳۰ درس" },
  { key: "legend-60", emoji: "👑", title: "افسانه", desc: "تمام کردن ۶۰ درس" },
  { key: "streak-3", emoji: "🔥", title: "۳ روز پیاپی", desc: "مطالعه ۳ روز پشت سر هم" },
  { key: "streak-7", emoji: "⚡", title: "هفته آتشین", desc: "مطالعه ۷ روز پشت سر هم" },
  { key: "streak-14", emoji: "🌋", title: "غیرقابل توقف", desc: "مطالعه ۱۴ روز پشت سر هم" },
  { key: "xp-500", emoji: "⭐", title: "ستاره", desc: "رسیدن به ۵۰۰ XP" },
  { key: "xp-2000", emoji: "💎", title: "الماس", desc: "رسیدن به ۲۰۰۰ XP" },
  { key: "xp-5000", emoji: "🏆", title: "قهرمان", desc: "رسیدن به ۵۰۰۰ XP" },
  { key: "placed", emoji: "🎯", title: "تعیین سطح", desc: "انجام آزمون تعیین سطح" },
  { key: "daily-hero", emoji: "📅", title: "قهرمان روزانه", desc: "کسب XP از چالش روزانه" },
  { key: "tutor-friend", emoji: "🦉", title: "دوست معلم", desc: "یادگیری با معلم هوشمند" },
  { key: "game-master", emoji: "🎮", title: "استاد بازی", desc: "کسب ۱۰۰ XP از بازی‌ها" },
];

/** Checks all medal rules for a profile, stores newly earned ones, returns their keys. Never throws. */
export async function evaluateAchievements(profileId: number): Promise<string[]> {
  try {
    const [prof] = await db.select().from(profiles).where(eq(profiles.id, profileId));
    if (!prof) return [];
    const done = await db.select().from(progress).where(eq(progress.profileId, profileId));
    const doneCount = done.filter((d) => d.done).length;
    const placed = await db.select({ id: placementResults.id }).from(placementResults).where(eq(placementResults.profileId, profileId)).limit(1);
    const daily = await db.select({ id: studyLogs.id }).from(studyLogs).where(and(eq(studyLogs.profileId, profileId), eq(studyLogs.activity, "daily"))).limit(1);
    const tutored = await db.select({ id: studyLogs.id }).from(studyLogs).where(and(eq(studyLogs.profileId, profileId), eq(studyLogs.activity, "tutor"))).limit(1);
    const gameRows = await db.select({ s: sql`sum(${studyLogs.xp})` }).from(studyLogs).where(and(eq(studyLogs.profileId, profileId), eq(studyLogs.activity, "game")));
    const gameXp = Number(gameRows[0]?.s) || 0;
    const earned = await db.select().from(profileAchievements).where(eq(profileAchievements.profileId, profileId));
    const has = new Set(earned.map((e) => e.key));

    const want: string[] = [];
    if (doneCount >= 1) want.push("first-step");
    if (doneCount >= 5) want.push("reader-5");
    if (doneCount >= 15) want.push("scholar-15");
    if (doneCount >= 30) want.push("master-30");
    if (doneCount >= 60) want.push("legend-60");
    if ((prof.streak || 0) >= 3) want.push("streak-3");
    if ((prof.streak || 0) >= 7) want.push("streak-7");
    if ((prof.streak || 0) >= 14) want.push("streak-14");
    if ((prof.xp || 0) >= 500) want.push("xp-500");
    if ((prof.xp || 0) >= 2000) want.push("xp-2000");
    if ((prof.xp || 0) >= 5000) want.push("xp-5000");
    if (placed.length > 0) want.push("placed");
    if (daily.length > 0) want.push("daily-hero");
    if (tutored.length > 0) want.push("tutor-friend");
    if (gameXp >= 100) want.push("game-master");

    const fresh = want.filter((k) => !has.has(k));
    for (const k of fresh) {
      try {
        await db.insert(profileAchievements).values({ profileId, key: k });
      } catch {}
    }
    return fresh;
  } catch {
    return [];
  }
}
