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

function send(res, status, body) {
  res.writeHead(status, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, PUT, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Sync-Uid",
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
      "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Sync-Uid",
    });
    res.end();
    return;
  }

  if (url.pathname !== "/sync") {
    send(res, 404, { error: "not found" });
    return;
  }

  const uid = uidFrom(req, url);
  const store = loadStore();

  if (req.method === "GET") {
    const entry = store[uid] || null;
    send(res, 200, entry ? { snapshot: entry.snapshot, updatedAt: entry.updatedAt } : { snapshot: null });
    return;
  }

  if (req.method === "PUT") {
    let data = "";
    req.on("data", (chunk) => (data += chunk));
    req.on("end", () => {
      try {
        const snapshot = JSON.parse(data || "{}");
        if (!snapshot || typeof snapshot !== "object") {
          send(res, 400, { ok: false, error: "invalid snapshot" });
          return;
        }
        store[uid] = { snapshot, updatedAt: new Date().toISOString() };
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
});