// Minimal in-memory backend for Lingo Family cloud sync (dev/test, no DB).
// Mirrors examples/sync-server.mjs contract. Not available in static export.

type Entry = { snapshot: unknown; token: string | null; updatedAt: string };

const store: Map<string, Entry> = (globalThis as any).__lf_sync_store ?? new Map();
(globalThis as any).__lf_sync_store = store;

export function __resetSyncStore(): void {
  store.clear();
}

function uidFrom(req: Request, url: URL): string {
  const q = url.searchParams.get("uid");
  if (q) return q.slice(0, 64);
  const h = req.headers.get("x-sync-uid");
  if (h) return h.slice(0, 64);
  return "default";
}

function tokenFrom(req: Request, url: URL): string {
  const q = url.searchParams.get("token");
  if (q) return q.slice(0, 128);
  const auth = req.headers.get("authorization") || "";
  const m = auth.match(/^Bearer\s+(.+)$/i);
  if (m) return m[1].trim().slice(0, 128);
  const h = req.headers.get("x-sync-token");
  if (h) return h.slice(0, 128);
  return "";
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
  const token = tokenFrom(req, url);
  const entry = store.get(uid) ?? null;
  if (entry && entry.token && entry.token !== token) {
    return Response.json({ snapshot: null, error: "unauthorized" }, { status: 401, headers: cors });
  }
  return Response.json(entry ? { snapshot: entry.snapshot, updatedAt: entry.updatedAt } : { snapshot: null }, { headers: cors });
}

export async function PUT(req: Request) {
  const url = new URL(req.url);
  const uid = uidFrom(req, url);
  const token = tokenFrom(req, url);
  let snapshot: unknown;
  try {
    snapshot = await req.json();
  } catch {
    return Response.json({ ok: false, error: "invalid snapshot" }, { status: 400, headers: cors });
  }
  if (!snapshot || typeof snapshot !== "object") {
    return Response.json({ ok: false, error: "invalid snapshot" }, { status: 400, headers: cors });
  }
  const existing = store.get(uid) ?? null;
  if (existing && existing.token && existing.token !== token) {
    return Response.json({ ok: false, error: "unauthorized" }, { status: 401, headers: cors });
  }
  store.set(uid, { snapshot, token: existing?.token ?? (token || null), updatedAt: new Date().toISOString() });
  return Response.json({ ok: true }, { headers: cors });
}