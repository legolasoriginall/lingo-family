// Cloud sync backend for Lingo Family.
// Uses the sync_snapshots table when DATABASE_URL is set; otherwise falls back
// to an in-memory Map so tests and local dev work without a database.
// Mirrors examples/sync-server.mjs contract. Not available in static export.

import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { syncSnapshots } from "@/db/schema";
import { mergeSnapshotStores } from "@/lib/sync-merge";

type Entry = { snapshot: unknown; token: string | null; updatedAt: string };

const memStore: Map<string, Entry> = (globalThis as any).__lf_sync_store ?? new Map();
(globalThis as any).__lf_sync_store = memStore;

export function __resetSyncStore(): void {
  memStore.clear();
}

function uidFrom(req: Request, url: URL): string {
  const q = url.searchParams.get("uid");
  if (q) return q.slice(0, 64);
  const h = req.headers.get("x-sync-uid");
  if (h) return h.slice(0, 64);
  return "default";
}

function tokenFrom(req: Request): string {
  const auth = req.headers.get("authorization") || "";
  const m = auth.match(/^Bearer\s+(.+)$/i);
  if (m) return m[1].trim().slice(0, 128);
  const h = req.headers.get("x-sync-token");
  if (h) return h.slice(0, 128);
  return "";
}

function sharedToken(): string {
  return (process.env.SYNC_TOKEN || "").trim().slice(0, 128);
}

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

// Every request needs a non-empty token. If SYNC_TOKEN is set on the server,
// the request token must equal it. Otherwise the first request claims the
// bucket with its token, and later requests must present the same token.
function hasSyncAuth(token: string): boolean {
  const shared = sharedToken();
  return shared ? safeEqual(token, shared) : !!token;
}

function isAuthorized(token: string, storedToken: string | null | undefined): boolean {
  if (!hasSyncAuth(token)) return false;
  if (sharedToken()) return true;
  return !storedToken || safeEqual(storedToken, token);
}

const MAX_BODY = 1_000_000;

// When the sync_snapshots table has not been created yet (for example an
// existing database that only ran the baseline migration), the route falls
// back to the in-memory store instead of failing with a 500.
export function isMissingTableError(err: unknown): boolean {
  const e = err as { code?: string; message?: string } | null;
  if (!e) return false;
  if (e.code === "42P01") return true;
  return /relation .*sync_snapshots.* does not exist/i.test(String(e.message ?? ""));
}

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, PUT, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Sync-Uid, X-Sync-Token",
};

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: cors });
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const uid = uidFrom(req, url);
  const token = tokenFrom(req);

  const db = getDb();
  if (db) {
    try {
      const rows = await db.select().from(syncSnapshots).where(eq(syncSnapshots.uid, uid)).limit(1);
      const row = rows[0] ?? null;
      if (!isAuthorized(token, row?.token)) {
        return Response.json({ snapshot: null, error: "unauthorized" }, { status: 401, headers: cors });
      }
      return Response.json(
        row
          ? { snapshot: row.snapshot, updatedAt: row.updatedAt ? new Date(row.updatedAt).toISOString() : null }
          : { snapshot: null },
        { headers: cors }
      );
    } catch (err) {
      if (!isMissingTableError(err)) throw err;
    }
  }

  const entry = memStore.get(uid) ?? null;
  if (!isAuthorized(token, entry?.token)) {
    return Response.json({ snapshot: null, error: "unauthorized" }, { status: 401, headers: cors });
  }
  return Response.json(entry ? { snapshot: entry.snapshot, updatedAt: entry.updatedAt } : { snapshot: null }, { headers: cors });
}

export async function PUT(req: Request) {
  const url = new URL(req.url);
  const uid = uidFrom(req, url);
  const token = tokenFrom(req);
  if (!hasSyncAuth(token)) {
    return Response.json({ ok: false, error: "unauthorized" }, { status: 401, headers: cors });
  }
  if (Number(req.headers.get("content-length") || 0) > MAX_BODY) {
    return Response.json({ ok: false, error: "snapshot too large" }, { status: 413, headers: cors });
  }
  let snapshot: unknown;
  try {
    snapshot = await req.json();
  } catch {
    return Response.json({ ok: false, error: "invalid snapshot" }, { status: 400, headers: cors });
  }
  if (!snapshot || typeof snapshot !== "object") {
    return Response.json({ ok: false, error: "invalid snapshot" }, { status: 400, headers: cors });
  }

  const db = getDb();
  if (db) {
    try {
      const rows = await db.select().from(syncSnapshots).where(eq(syncSnapshots.uid, uid)).limit(1);
      const existing = rows[0] ?? null;
      if (!isAuthorized(token, existing?.token)) {
        return Response.json({ ok: false, error: "unauthorized" }, { status: 401, headers: cors });
      }
      const now = new Date();
      if (existing) {
        const merged = mergeSnapshotStores(existing.snapshot, snapshot);
        await db
          .update(syncSnapshots)
          .set({
            snapshot: merged as Record<string, unknown>,
            updatedAt: now,
            token: existing.token ?? (token || null),
          })
          .where(eq(syncSnapshots.uid, uid));
      } else {
        await db.insert(syncSnapshots).values({
          uid,
          token: token || null,
          snapshot: snapshot as Record<string, unknown>,
          updatedAt: now,
        });
      }
      return Response.json({ ok: true }, { headers: cors });
    } catch (err) {
      if (!isMissingTableError(err)) throw err;
    }
  }

  const existing = memStore.get(uid) ?? null;
  if (!isAuthorized(token, existing?.token)) {
    return Response.json({ ok: false, error: "unauthorized" }, { status: 401, headers: cors });
  }
  const merged = existing ? mergeSnapshotStores(existing.snapshot, snapshot) : snapshot;
  memStore.set(uid, { snapshot: merged, token: existing?.token ?? (token || null), updatedAt: new Date().toISOString() });
  return Response.json({ ok: true }, { headers: cors });
}