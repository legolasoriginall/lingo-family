import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

// Lazy database connection: the app fully works without DATABASE_URL
// (API routes fall back to the built-in Family and Friends content).
// Setting DATABASE_URL enables XP leaderboards, progress sync and seeding.
const databaseUrl = process.env.DATABASE_URL;

type Db = ReturnType<typeof drizzle>;

const globalForDb = globalThis as typeof globalThis & {
  __lfPool?: Pool;
  __lfDb?: Db;
};

function buildDb(): Db {
  if (!databaseUrl) throw new Error("DATABASE_URL is not set");
  if (!globalForDb.__lfPool) {
    globalForDb.__lfPool = new Pool({ connectionString: databaseUrl });
  }
  if (!globalForDb.__lfDb) {
    globalForDb.__lfDb = drizzle(globalForDb.__lfPool);
  }
  return globalForDb.__lfDb;
}

/** Returns the db client, or null when no DATABASE_URL is configured. */
export function getDb(): Db | null {
  try {
    return buildDb();
  } catch {
    return null;
  }
}

function lazyDb(): Db {
  const db = getDb();
  if (!db) throw new Error("DATABASE_URL is not set");
  return db;
}

/**
 * Drop-in lazy client: property access connects on first use and throws
 * inside your try/catch when no database is configured, so existing
 * routes automatically fall back to seed data.
 */
export const db: Db = new Proxy({} as Db, {
  get(_target, prop) {
    return (lazyDb() as unknown as Record<string | symbol, unknown>)[prop];
  },
});

export const pool: Pool | null = globalForDb.__lfPool ?? null;
