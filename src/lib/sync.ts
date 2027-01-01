export type ProgressSnapshot = {
  app: "lingo-family";
  v: number;
  at: string; // ISO timestamp
  store: Record<string, string>;
};

const ENDPOINT_KEY = "lf_sync_endpoint";
const TOKEN_KEY = "lf_sync_token";
const LAST_SYNC_KEY = "lf_sync_last";
const UID_KEY = "lf_sync_uid";
const CHOICE_KEY = "lf_sync_choice";
const CODE_KEY = "lf_sync_code";
const SECRET_KEY = "lf_sync_secret";
const SNAPSHOT_VERSION = 2;
// Keys that describe this device's sync identity and must not travel in a snapshot.
const BOOKKEEPING = new Set([ENDPOINT_KEY, TOKEN_KEY, LAST_SYNC_KEY, UID_KEY, CHOICE_KEY, CODE_KEY, SECRET_KEY]);

export function getSyncConfig(): { endpoint: string; token: string } {
  try {
    return {
      endpoint: localStorage.getItem(ENDPOINT_KEY) || "",
      token: localStorage.getItem(TOKEN_KEY) || "",
    };
  } catch {
    return { endpoint: "", token: "" };
  }
}

export function setSyncConfig(endpoint: string, token: string): void {
  try {
    if (endpoint) localStorage.setItem(ENDPOINT_KEY, endpoint.trim());
    else localStorage.removeItem(ENDPOINT_KEY);
    if (token) localStorage.setItem(TOKEN_KEY, token.trim());
    else localStorage.removeItem(TOKEN_KEY);
    // Remember that the user (or auto-default) has made a sync choice.
    // This prevents CloudSync from re-enabling the default endpoint after disable.
    localStorage.setItem(CHOICE_KEY, "1");
  } catch {}
}

/** True once a sync choice was made (configured or explicitly disabled). */
export function hasSyncConfigChoice(): boolean {
  try {
    return localStorage.getItem(CHOICE_KEY) === "1";
  } catch {
    return false;
  }
}

export function isSyncConfigured(): boolean {
  return !!getSyncConfig().endpoint;
}

/** Normalize a user-typed sync code: lowercase, English digits, no spaces/dashes. */
export function normalizeSyncCode(code: string): string {
  return (code || "")
    .trim()
    .toLowerCase()
    .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[\s\-_]+/g, "");
}

export function isValidSyncCode(code: string): boolean {
  const c = normalizeSyncCode(code);
  return c.length >= 4 && c.length <= 64;
}

// cyrb53: small deterministic hash. The same code always gives the same bucket.
function cyrb53(str: string, seed = 0): number {
  let h1 = 0xdeadbeef ^ seed;
  let h2 = 0x41c6ce57 ^ seed;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return 4294967296 * (2097151 & h2) + (h1 >>> 0);
}

/** Derive a stable sync id from a user-provided code. */
export function deriveSyncUid(code: string): string {
  const c = normalizeSyncCode(code);
  const a = cyrb53(c, 1).toString(36).padStart(11, "0");
  const b = cyrb53(c, 2).toString(36).padStart(11, "0");
  return "c-" + a + b;
}

/** Stable per-browser sync id. Generated once and stored in localStorage. */
export function getSyncUid(): string {
  try {
    let uid = localStorage.getItem(UID_KEY);
    if (!uid) {
      uid = "u-" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
      localStorage.setItem(UID_KEY, uid);
    }
    return uid;
  } catch {
    return "default";
  }
}

/** Replace the sync id (used to link devices to the same bucket). */
export function setSyncUid(uid: string): void {
  try {
    const v = (uid || "").trim();
    if (v) localStorage.setItem(UID_KEY, v);
    else localStorage.removeItem(UID_KEY);
  } catch {}
}

/** The user-chosen sync code for this device, or "" when the id was random. */
export function getSyncCode(): string {
  try {
    return localStorage.getItem(CODE_KEY) || "";
  } catch {
    return "";
  }
}

/** Link this device to a bucket by code. Same code → same bucket on any device. */
export function linkWithSyncCode(code: string): { ok: boolean; uid?: string; error?: string } {
  if (!isValidSyncCode(code)) return { ok: false, error: "کد باید حداقل ۴ نویسه باشد" };
  const c = normalizeSyncCode(code);
  const uid = deriveSyncUid(c);
  try {
    localStorage.setItem(CODE_KEY, c);
    localStorage.setItem(UID_KEY, uid);
  } catch {
    return { ok: false, error: "ذخیره در مرورگر ممکن نشد" };
  }
  return { ok: true, uid };
}

/** Replace the id with a fresh random one and forget the old code. */
export function regenerateSyncUid(): string {
  const uid = "u-" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
  try {
    localStorage.removeItem(CODE_KEY);
    localStorage.setItem(UID_KEY, uid);
  } catch {}
  return uid;
}

/** Random per-device token used when the user did not set a token or code. */
function deviceSecret(): string {
  try {
    let s = localStorage.getItem(SECRET_KEY);
    if (!s) {
      s = "t-" + Math.random().toString(36).slice(2, 12) + Math.random().toString(36).slice(2, 12);
      localStorage.setItem(SECRET_KEY, s);
    }
    return s;
  } catch {
    return "";
  }
}

/** Bearer token sent to the sync endpoint.
 *  Priority: explicit token → sync code → random per-device secret.
 *  The server rejects requests without a non-empty token. */
export function getSyncAuthToken(): string {
  const { token } = getSyncConfig();
  if (token) return token;
  const code = getSyncCode();
  if (code) return code;
  return deviceSecret();
}

export function collectSnapshot(): ProgressSnapshot {
  const store: Record<string, string> = {};
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith("lf_")) {
        // Exclude sync bookkeeping keys from the payload.
        if (BOOKKEEPING.has(k)) continue;
        const v = localStorage.getItem(k);
        if (v !== null) store[k] = v;
      }
    }
  } catch {}
  return { app: "lingo-family", v: SNAPSHOT_VERSION, at: new Date().toISOString(), store };
}

export function applySnapshot(snap: ProgressSnapshot): boolean {
  if (!snap || snap.app !== "lingo-family" || typeof snap.store !== "object") return false;
  try {
    for (const [k, v] of Object.entries(snap.store)) {
      if (!k.startsWith("lf_")) continue;
      if (BOOKKEEPING.has(k)) continue;
      if (typeof v === "string") localStorage.setItem(k, v);
      else if (v !== null) localStorage.setItem(k, JSON.stringify(v));
    }
    localStorage.setItem(LAST_SYNC_KEY, snap.at);
    return true;
  } catch {
    return false;
  }
}

/** Merge a remote snapshot into local storage instead of overwriting.
 *  - lf_core_known: union of arrays
 *  - lf_leitner: per-key max box, latest next
 *  - lf_done: per-key higher score
 *  - other keys: remote wins only if remote is newer
 */
export function mergeSnapshot(snap: ProgressSnapshot): boolean {
  if (!snap || snap.app !== "lingo-family" || typeof snap.store !== "object") return false;
  try {
    for (const [k, v] of Object.entries(snap.store)) {
      if (!k.startsWith("lf_")) continue;
      if (BOOKKEEPING.has(k)) continue;
      if (k === "lf_core_known") {
        let local: string[] = [];
        try { local = JSON.parse(localStorage.getItem(k) || "[]"); } catch {}
        let remote: string[] = [];
        try { remote = JSON.parse(typeof v === "string" ? v : JSON.stringify(v)); } catch {}
        const merged = Array.from(new Set([...(Array.isArray(local) ? local : []), ...(Array.isArray(remote) ? remote : [])]));
        localStorage.setItem(k, JSON.stringify(merged));
      } else if (k === "lf_leitner") {
        let local: Record<string, { box: number; next: number }> = {};
        try { local = JSON.parse(localStorage.getItem(k) || "{}"); } catch {}
        let remote: Record<string, { box: number; next: number }> = {};
        try { remote = JSON.parse(typeof v === "string" ? v : JSON.stringify(v)); } catch {}
        const merged: Record<string, { box: number; next: number }> = { ...local };
        for (const [key, rv] of Object.entries(remote || {})) {
          const lv = merged[key];
          if (!lv) merged[key] = rv;
          else merged[key] = { box: Math.max(lv.box, rv.box), next: Math.max(lv.next, rv.next) };
        }
        localStorage.setItem(k, JSON.stringify(merged));
      } else if (k === "lf_done") {
        let local: Record<string, { score: number; total: number }> = {};
        try { local = JSON.parse(localStorage.getItem(k) || "{}"); } catch {}
        let remote: Record<string, { score: number; total: number }> = {};
        try { remote = JSON.parse(typeof v === "string" ? v : JSON.stringify(v)); } catch {}
        const merged: Record<string, { score: number; total: number }> = { ...local };
        for (const [key, rv] of Object.entries(remote || {})) {
          const lv = merged[key];
          if (!lv || (rv.score ?? 0) >= (lv.score ?? 0)) merged[key] = rv;
        }
        localStorage.setItem(k, JSON.stringify(merged));
      } else {
        // other keys: last-write-wins by remote timestamp (remote wins if newer)
        const last = getLastSyncAt();
        if (!last || new Date(snap.at).getTime() >= new Date(last).getTime()) {
          if (typeof v === "string") localStorage.setItem(k, v);
          else if (v !== null) localStorage.setItem(k, JSON.stringify(v));
        }
      }
    }
    const last = getLastSyncAt();
    if (!last || new Date(snap.at).getTime() > new Date(last).getTime()) {
      localStorage.setItem(LAST_SYNC_KEY, snap.at);
    }
    return true;
  } catch {
    return false;
  }
}

export function getLastSyncAt(): string | null {
  try {
    return localStorage.getItem(LAST_SYNC_KEY);
  } catch {
    return null;
  }
}

function authHeaders(token: string): Record<string, string> {
  const h: Record<string, string> = { "Content-Type": "application/json", "X-Sync-Uid": getSyncUid() };
  const t = token || getSyncAuthToken();
  if (t) h["Authorization"] = `Bearer ${t}`;
  return h;
}

/** Upload current progress to the configured endpoint. Returns true on success. */
export async function pushProgress(): Promise<boolean> {
  const { endpoint, token } = getSyncConfig();
  if (!endpoint) return false;
  if (typeof navigator !== "undefined" && navigator.onLine === false) return false;
  try {
    const snap = collectSnapshot();
    const res = await fetch(endpoint, {
      method: "PUT",
      headers: authHeaders(token),
      body: JSON.stringify(snap),
    });
    if (!res.ok) return false;
    localStorage.setItem(LAST_SYNC_KEY, snap.at);
    return true;
  } catch {
    return false;
  }
}

/** Download progress from the configured endpoint and apply if newer. Returns true on success. */
export async function pullProgress(): Promise<boolean> {
  const { endpoint, token } = getSyncConfig();
  if (!endpoint) return false;
  if (typeof navigator !== "undefined" && navigator.onLine === false) return false;
  try {
    const res = await fetch(endpoint, { method: "GET", headers: authHeaders(token) });
    if (!res.ok) return false;
    const body = (await res.json()) as { snapshot?: ProgressSnapshot | null; updatedAt?: string };
    const snap = body?.snapshot ?? null;
    if (!snap) return true; // no remote data yet; pull succeeded
    if (snap.app !== "lingo-family") return false;
    // Always merge (smart merge) instead of last-write-wins overwrite.
    const ok = mergeSnapshot(snap);
    return ok;
  } catch {
    return false;
  }
}

/** Push then pull: reconcile both directions. */
export async function syncNow(): Promise<{ pushed: boolean; pulled: boolean }> {
  const pushed = await pushProgress();
  const pulled = await pullProgress();
  return { pushed, pulled };
}