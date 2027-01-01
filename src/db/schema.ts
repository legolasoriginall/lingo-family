import { pgTable, serial, text, integer, boolean, timestamp, date, jsonb, index } from "drizzle-orm/pg-core";

export const books = pgTable("books", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  titleEn: text("title_en").notNull(),
  titleFa: text("title_fa").notNull(),
  level: integer("level").notNull(),
  cefr: text("cefr").notNull(),
  color: text("color").notNull(),
  cover: text("cover").notNull(),
  descFa: text("desc_fa").notNull(),
  ageRange: text("age_range").notNull(),
  tagline: text("tagline").notNull(),
});

export const units = pgTable("units", {
  id: serial("id").primaryKey(),
  bookId: integer("book_id").notNull(),
  position: integer("position").notNull(),
  titleEn: text("title_en").notNull(),
  titleFa: text("title_fa").notNull(),
  themeFa: text("theme_fa").notNull(),
  grammarTitleEn: text("grammar_title_en").notNull(),
  grammarTitleFa: text("grammar_title_fa").notNull(),
  grammarExplainFa: text("grammar_explain_fa").notNull(),
  grammarExamples: jsonb("grammar_examples").$type<{ en: string; fa: string }[]>().notNull(),
  storyTitleEn: text("story_title_en").notNull(),
  storyTitleFa: text("story_title_fa").notNull(),
  storyEn: text("story_en").notNull(),
  storyFa: text("story_fa").notNull(),
  storyImage: text("story_image").notNull(),
  keyPhrases: jsonb("key_phrases").$type<{ en: string; fa: string }[]>().notNull(),
}, (t) => [index("units_book_idx").on(t.bookId)]);

export const vocab = pgTable("vocab", {
  id: serial("id").primaryKey(),
  unitId: integer("unit_id").notNull(),
  wordEn: text("word_en").notNull(),
  fa: text("fa").notNull(),
  phonetic: text("phonetic").notNull(),
  exampleEn: text("example_en").notNull(),
  exampleFa: text("example_fa").notNull(),
  emoji: text("emoji").notNull(),
  pos: text("pos").notNull(),
}, (t) => [index("vocab_unit_idx").on(t.unitId)]);

export const questions = pgTable("questions", {
  id: serial("id").primaryKey(),
  unitId: integer("unit_id").notNull(),
  kind: text("kind").notNull(),
  qEn: text("q_en").notNull(),
  qFa: text("q_fa").notNull(),
  options: jsonb("options").$type<string[]>().notNull(),
  answer: integer("answer").notNull(),
  explainFa: text("explain_fa").notNull(),
}, (t) => [index("questions_unit_idx").on(t.unitId)]);

export const profiles = pgTable("profiles", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  emoji: text("emoji").notNull().default("🦊"),
  xp: integer("xp").notNull().default(0),
  streak: integer("streak").notNull().default(0),
  lastStudy: date("last_study"),
  levelFa: text("level_fa").notNull().default("تعیین نشده"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const progress = pgTable("progress", {
  id: serial("id").primaryKey(),
  profileId: integer("profile_id").notNull(),
  unitId: integer("unit_id").notNull(),
  score: integer("score").notNull().default(0),
  total: integer("total").notNull().default(0),
  xp: integer("xp").notNull().default(0),
  done: boolean("done").notNull().default(false),
  mastered: integer("mastered").notNull().default(0),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (t) => [index("progress_profile_idx").on(t.profileId)]);

export const studyLogs = pgTable("study_logs", {
  id: serial("id").primaryKey(),
  profileId: integer("profile_id"),
  activity: text("activity").notNull(),
  xp: integer("xp").notNull().default(0),
  meta: jsonb("meta").$type<Record<string, unknown>>(),
  createdAt: timestamp("created_at").defaultNow(),
}, (t) => [index("study_logs_profile_idx").on(t.profileId)]);

export const profileAchievements = pgTable("profile_achievements", {
  id: serial("id").primaryKey(),
  profileId: integer("profile_id").notNull(),
  key: text("key").notNull(),
  earnedAt: timestamp("earned_at").defaultNow(),
}, (t) => [index("profile_achievements_profile_idx").on(t.profileId)]);

export const placementResults = pgTable("placement_results", {
  id: serial("id").primaryKey(),
  profileId: integer("profile_id"),
  score: integer("score").notNull().default(0),
  total: integer("total").notNull().default(0),
  cefr: text("cefr").notNull().default(""),
  bookSlug: text("book_slug").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow(),
}, (t) => [index("placement_results_profile_idx").on(t.profileId)]);

export const syncSnapshots = pgTable("sync_snapshots", {
  id: serial("id").primaryKey(),
  uid: text("uid").notNull().unique(),
  token: text("token"),
  snapshot: jsonb("snapshot").$type<Record<string, unknown>>().notNull(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (t) => [index("sync_snapshots_uid_idx").on(t.uid)]);

export const wordProgress = pgTable("word_progress", {
  id: serial("id").primaryKey(),
  profileId: integer("profile_id"),
  wordEn: text("word_en").notNull(),
  box: integer("box").notNull().default(0),
  nextReview: timestamp("next_review"),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (t) => [index("word_progress_profile_idx").on(t.profileId)]);

export type Book = typeof books.$inferSelect;
export type Unit = typeof units.$inferSelect;
export type Vocab = typeof vocab.$inferSelect;
export type Question = typeof questions.$inferSelect;
