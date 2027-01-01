// Minimal example backend for Lingo Family cloud sync.
// Stores progress snapshots (lf_* keys) in a local JSON file.
// Run:  node examples/sync-server.mjs
// Then set endpoint in the app to:  http://localhost:8787/sync
//
// No dependencies: uses only Node built-in modules.

import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const PORT = Number(process.env.PORT || 8787);
const STORE_FILE = process.env.STORE_FILE || path.join(process.cwd(), "sync-store.json");
const SHARED_TOKEN = (process.env.SYNC_TOKEN || "").trim().slice(0, 128);

function loadStore() {
  try {
    return JSON.parse(fs.readFileSync(STORE_FILE, "utf8"));
  } catch {
    return {};
  }
}

function saveStore(store) {
  fs.writeFileSync(STORE_FILE, JSON.stringify(store, null, 2));
}

function uidFrom(req, url) {
  const q = url.searchParams.get("uid");
  if (q) return q.slice(0, 64);
  const h = req.headers["x-sync-uid"];
  if (h) return String(h).slice(0, 64);
  return "default";
}

function tokenFrom(req) {
  const auth = req.headers["authorization"] || "";
  const m = String(auth).match(/^Bearer\s+(.+)$/i);
  if (m) return m[1].trim().slice(0, 128);
  const h = req.headers["x-sync-token"];
  if (h) return String(h).slice(0, 128);
  return "";
}

function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

// Every request needs a non-empty token. If SYNC_TOKEN is set, the token must
// equal it. Otherwise the first request claims the bucket with its token.
function hasSyncAuth(token) {
  return SHARED_TOKEN ? safeEqual(token, SHARED_TOKEN) : !!token;
}

function isAuthorized(token, storedToken) {
  if (!hasSyncAuth(token)) return false;
  if (SHARED_TOKEN) return true;
  return !storedToken || safeEqual(storedToken, token);
}

const MAX_BODY = 1_000_000;

function send(res, status, body) {
  res.writeHead(status, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, PUT, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Sync-Uid, X-Sync-Token",
  });
  res.end(JSON.stringify(body));
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);

  // CORS preflight
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, PUT, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Sync-Uid, X-Sync-Token",
    });
    res.end();
    return;
  }

  if (url.pathname !== "/sync") {
    send(res, 404, { error: "not found" });
    return;
  }

  const uid = uidFrom(req, url);
  const token = tokenFrom(req);
  const store = loadStore();

  if (req.method === "GET") {
    const entry = store[uid] || null;
    if (!isAuthorized(token, entry && entry.token)) {
      send(res, 401, { snapshot: null, error: "unauthorized" });
      return;
    }
    send(res, 200, entry ? { snapshot: entry.snapshot, updatedAt: entry.updatedAt } : { snapshot: null });
    return;
  }

  if (req.method === "PUT") {
    if (!hasSyncAuth(token)) {
      send(res, 401, { ok: false, error: "unauthorized" });
      return;
    }
    let data = "";
    let tooLarge = false;
    req.on("data", (chunk) => {
      if (tooLarge) return;
      data += chunk;
      if (data.length > MAX_BODY) tooLarge = true;
    });
    req.on("end", () => {
      if (tooLarge) {
        send(res, 413, { ok: false, error: "snapshot too large" });
        return;
      }
      try {
        const snapshot = JSON.parse(data || "{}");
        if (!snapshot || typeof snapshot !== "object") {
          send(res, 400, { ok: false, error: "invalid snapshot" });
          return;
        }
        const existing = store[uid] || null;
        if (!isAuthorized(token, existing && existing.token)) {
          send(res, 401, { ok: false, error: "unauthorized" });
          return;
        }
        store[uid] = { snapshot, token: existing?.token || token || null, updatedAt: new Date().toISOString() };
        saveStore(store);
        send(res, 200, { ok: true });
      } catch (e) {
        send(res, 500, { ok: false, error: String(e) });
      }
    });
    return;
  }

  send(res, 405, { error: "method not allowed" });
});

server.listen(PORT, () => {
  console.log(`Lingo sync server listening on http://localhost:${PORT}/sync`);
  console.log(`Store file: ${STORE_FILE}`);
  console.log(SHARED_TOKEN
    ? "Auth: shared SYNC_TOKEN (clients must send Authorization: Bearer <SYNC_TOKEN>)"
    : "Auth: per-bucket token (first request claims the bucket; no SYNC_TOKEN set)");
});