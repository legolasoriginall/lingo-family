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

export async function GET(req: Request) {
  const uid = uidFrom(req);
  try {
    const rows = await db.select().from(syncSnapshots).where(eq(syncSnapshots.uid, uid)).limit(1);
    if (rows.length === 0) return NextResponse.json({ snapshot: null });
    return NextResponse.json({ snapshot: rows[0].snapshot, updatedAt: rows[0].updatedAt });
  } catch {
    return NextResponse.json({ snapshot: null });
  }
}

export async function PUT(req: Request) {
  const uid = uidFrom(req);
  try {
    const body = await req.json();
    const snapshot = body && typeof body === "object" ? body : null;
    if (!snapshot) return NextResponse.json({ ok: false }, { status: 400 });
    const existing = await db.select().from(syncSnapshots).where(eq(syncSnapshots.uid, uid)).limit(1);
    if (existing.length === 0) {
      await db.insert(syncSnapshots).values({ uid, snapshot });
    } else {
      await db.update(syncSnapshots).set({ snapshot, updatedAt: new Date() }).where(eq(syncSnapshots.uid, uid));
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ ok: false, error: String(e) }, { status: 500 });
  }
}