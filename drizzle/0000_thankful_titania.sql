CREATE TABLE "books" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"title_en" text NOT NULL,
	"title_fa" text NOT NULL,
	"level" integer NOT NULL,
	"cefr" text NOT NULL,
	"color" text NOT NULL,
	"cover" text NOT NULL,
	"desc_fa" text NOT NULL,
	"age_range" text NOT NULL,
	"tagline" text NOT NULL,
	CONSTRAINT "books_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "placement_results" (
	"id" serial PRIMARY KEY NOT NULL,
	"profile_id" integer,
	"score" integer DEFAULT 0 NOT NULL,
	"total" integer DEFAULT 0 NOT NULL,
	"cefr" text DEFAULT '' NOT NULL,
	"book_slug" text DEFAULT '' NOT NULL,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "profile_achievements" (
	"id" serial PRIMARY KEY NOT NULL,
	"profile_id" integer NOT NULL,
	"key" text NOT NULL,
	"earned_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "profiles" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"emoji" text DEFAULT '🦊' NOT NULL,
	"xp" integer DEFAULT 0 NOT NULL,
	"streak" integer DEFAULT 0 NOT NULL,
	"last_study" date,
	"level_fa" text DEFAULT 'تعیین نشده' NOT NULL,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "progress" (
	"id" serial PRIMARY KEY NOT NULL,
	"profile_id" integer NOT NULL,
	"unit_id" integer NOT NULL,
	"score" integer DEFAULT 0 NOT NULL,
	"total" integer DEFAULT 0 NOT NULL,
	"xp" integer DEFAULT 0 NOT NULL,
	"done" boolean DEFAULT false NOT NULL,
	"mastered" integer DEFAULT 0 NOT NULL,
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "questions" (
	"id" serial PRIMARY KEY NOT NULL,
	"unit_id" integer NOT NULL,
	"kind" text NOT NULL,
	"q_en" text NOT NULL,
	"q_fa" text NOT NULL,
	"options" jsonb NOT NULL,
	"answer" integer NOT NULL,
	"explain_fa" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "study_logs" (
	"id" serial PRIMARY KEY NOT NULL,
	"profile_id" integer,
	"activity" text NOT NULL,
	"xp" integer DEFAULT 0 NOT NULL,
	"meta" jsonb,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "sync_snapshots" (
	"id" serial PRIMARY KEY NOT NULL,
	"uid" text NOT NULL,
	"token" text,
	"snapshot" jsonb NOT NULL,
	"updated_at" timestamp DEFAULT now(),
	CONSTRAINT "sync_snapshots_uid_unique" UNIQUE("uid")
);
--> statement-breakpoint
CREATE TABLE "units" (
	"id" serial PRIMARY KEY NOT NULL,
	"book_id" integer NOT NULL,
	"position" integer NOT NULL,
	"title_en" text NOT NULL,
	"title_fa" text NOT NULL,
	"theme_fa" text NOT NULL,
	"grammar_title_en" text NOT NULL,
	"grammar_title_fa" text NOT NULL,
	"grammar_explain_fa" text NOT NULL,
	"grammar_examples" jsonb NOT NULL,
	"story_title_en" text NOT NULL,
	"story_title_fa" text NOT NULL,
	"story_en" text NOT NULL,
	"story_fa" text NOT NULL,
	"story_image" text NOT NULL,
	"key_phrases" jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "vocab" (
	"id" serial PRIMARY KEY NOT NULL,
	"unit_id" integer NOT NULL,
	"word_en" text NOT NULL,
	"fa" text NOT NULL,
	"phonetic" text NOT NULL,
	"example_en" text NOT NULL,
	"example_fa" text NOT NULL,
	"emoji" text NOT NULL,
	"pos" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "word_progress" (
	"id" serial PRIMARY KEY NOT NULL,
	"profile_id" integer,
	"word_en" text NOT NULL,
	"box" integer DEFAULT 0 NOT NULL,
	"next_review" timestamp,
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE INDEX "placement_results_profile_idx" ON "placement_results" USING btree ("profile_id");--> statement-breakpoint
CREATE INDEX "profile_achievements_profile_idx" ON "profile_achievements" USING btree ("profile_id");--> statement-breakpoint
CREATE INDEX "progress_profile_idx" ON "progress" USING btree ("profile_id");--> statement-breakpoint
CREATE INDEX "questions_unit_idx" ON "questions" USING btree ("unit_id");--> statement-breakpoint
CREATE INDEX "study_logs_profile_idx" ON "study_logs" USING btree ("profile_id");--> statement-breakpoint
CREATE INDEX "sync_snapshots_uid_idx" ON "sync_snapshots" USING btree ("uid");--> statement-breakpoint
CREATE INDEX "units_book_idx" ON "units" USING btree ("book_id");--> statement-breakpoint
CREATE INDEX "vocab_unit_idx" ON "vocab" USING btree ("unit_id");--> statement-breakpoint
CREATE INDEX "word_progress_profile_idx" ON "word_progress" USING btree ("profile_id");