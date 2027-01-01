# Cloud Sync Backend (single approach)

Lingo Family is offline-first. Progress lives in `localStorage` (`lf_*` keys).
Cloud sync is **optional** and only needs a tiny HTTP backend that stores one JSON snapshot per family UID.

## The single backend: `examples/sync-server.mjs`

Zero dependencies (Node built-ins only). Run:

```bash
node examples/sync-server.mjs
# listens on http://localhost:8787/sync
# store file: ./sync-store.json (override with STORE_FILE=...)
```

Then in the app → "همگام‌سازی ابری" → endpoint = `http://localhost:8787/sync`.

## Contract

- `GET /sync` (headers: `X-Sync-Uid`, optional `Authorization: Bearer <token>`) → `{ snapshot, updatedAt }` or `{ snapshot: null }`.
- `PUT /sync` (body = snapshot JSON) → `{ ok: true }`.
- A family UID (per-device, stored in `lf_sync_uid`) isolates buckets.
- An optional token locks a bucket so a known UID alone cannot read/overwrite it.

## Offline-first

Without an endpoint, everything stays local. Sync only runs when online and configured.