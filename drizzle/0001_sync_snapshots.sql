CREATE TABLE IF NOT EXISTS "sync_snapshots" (
	"id" serial PRIMARY KEY NOT NULL,
	"uid" text NOT NULL,
	"token" text,
	"snapshot" jsonb NOT NULL,
	"updated_at" timestamp DEFAULT now(),
	CONSTRAINT "sync_snapshots_uid_unique" UNIQUE("uid")
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "sync_snapshots_uid_idx" ON "sync_snapshots" USING btree ("uid");
