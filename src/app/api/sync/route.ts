import { NextResponse } from "next/server";
import { db } from "@/db";
import { syncSnapshots } from "@/db/schema";
import { eq } from "drizzle-orm";

function uidFrom(req: Request): string {
  const url = new URL(req.url);
  const q = url.searchParams.get("uid");
  if (q) return q.slice(0, 64);
  const h = req.headers.get("x-sync-uid");
  if (h) return h.slice(0, 64);
  return "default";
}

function tokenFrom(req: Request): string {
  const url = new URL(req.url);
  const q = url.searchParams.get("token");
  if (q) return q.slice(0, 128);
  const auth = req.headers.get("authorization") || "";
  const m = auth.match(/^Bearer\s+(.+)$/i);
  if (m) return m[1].trim().slice(0, 128);
  const h = req.headers.get("x-sync-token");
  if (h) return h.slice(0, 128);
  return "";
}

export async function GET(req: Request) {
  const uid = uidFrom(req);
  const token = tokenFrom(req);
  try {
    const rows = await db.select().from(syncSnapshots).where(eq(syncSnapshots.uid, uid)).limit(1);
    if (rows.length === 0) return NextResponse.json({ snapshot: null });
    const row = rows[0];
    // If a token is stored, require a matching token to read.
    if (row.token && row.token !== token) {
      return NextResponse.json({ snapshot: null, error: "unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ snapshot: row.snapshot, updatedAt: row.updatedAt });
  } catch {
    return NextResponse.json({ snapshot: null });
  }
}

export async function PUT(req: Request) {
  const uid = uidFrom(req);
  const token = tokenFrom(req);
  try {
    const body = await req.json();
    const snapshot = body && typeof body === "object" ? body : null;
    if (!snapshot) return NextResponse.json({ ok: false }, { status: 400 });
    const existing = await db.select().from(syncSnapshots).where(eq(syncSnapshots.uid, uid)).limit(1);
    if (existing.length === 0) {
      await db.insert(syncSnapshots).values({ uid, token: token || null, snapshot });
    } else {
      const row = existing[0];
      // If a token is already stored, require a matching token to overwrite.
      if (row.token && row.token !== token) {
        return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
      }
      // Store token if newly provided and none stored yet.
      const newToken = row.token || token || null;
      await db.update(syncSnapshots).set({ token: newToken, snapshot, updatedAt: new Date() }).where(eq(syncSnapshots.uid, uid));
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ ok: false, error: String(e) }, { status: 500 });
  }
}