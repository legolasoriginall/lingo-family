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

## Auth

Every request needs a non-empty bearer token. Send it as `Authorization: Bearer <token>` (also accepted: `X-Sync-Token` header). A token in the query string is not accepted.

- **Shared token (recommended):** set `SYNC_TOKEN=<secret>` on the server. Then every request must send that exact token. Enter the same value in the app's «توکن دسترسی» field.
- **Per-bucket token (no `SYNC_TOKEN`):** the first request claims a bucket with its token, and later requests must present the same token. The app sends a token automatically: the sync code if one is set, otherwise a random per-device secret stored in `lf_sync_secret`.
- Missing or wrong token → `401 { error: "unauthorized" }`.

## Contract

- `GET /sync` (headers: `X-Sync-Uid`, `Authorization: Bearer <token>`) → `{ snapshot, updatedAt }` or `{ snapshot: null }`.
- `PUT /sync` (body = snapshot JSON, same auth) → `{ ok: true }`.
- A family UID (stored in `lf_sync_uid`) isolates buckets. The same sync code gives the same UID and token on every device.

## Offline-first

Without an endpoint, everything stays local. Sync only runs when online and configured.