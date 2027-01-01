import { mergeStructuredValue } from "./sync-merge";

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
const BASE_KEY = "lf_sync_base";
const SNAPSHOT_VERSION = 2;
// Keys that describe this device's sync identity and must not travel in a snapshot.
const BOOKKEEPING = new Set([ENDPOINT_KEY, TOKEN_KEY, LAST_SYNC_KEY, UID_KEY, CHOICE_KEY, CODE_KEY, SECRET_KEY, BASE_KEY, "lf_profiles_backup"]);

type Store = Record<string, string>;

function isDataKey(k: string): boolean {
  return k.startsWith("lf_") && !BOOKKEEPING.has(k) && !k.startsWith("lf_sync_");
}

function readLocalStore(): Store {
  const store: Store = {};
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || !isDataKey(k)) continue;
      const v = localStorage.getItem(k);
      if (v !== null) store[k] = v;
    }
  } catch {}
  return store;
}

/** Last store that was confirmed on the server. Used for three-way merges. */
function readBaseStore(): Store | null {
  try {
    const raw = localStorage.getItem(BASE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    return parsed as Store;
  } catch {
    return null;
  }
}

function saveBaseStore(store: Store): void {
  try {
    localStorage.setItem(BASE_KEY, JSON.stringify(store));
  } catch {}
}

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

/** Random base36 id using the browser CSPRNG when available. */
function randomId(prefix: string): string {
  try {
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    return prefix + Array.from(bytes, (b) => b.toString(36).padStart(2, "0")).join("");
  } catch {
    return prefix + Math.random().toString(36).slice(2, 12) + Math.random().toString(36).slice(2, 12);
  }
}

/** Stable per-browser sync id. Generated once and stored in localStorage. */
export function getSyncUid(): string {
  try {
    let uid = localStorage.getItem(UID_KEY);
    if (!uid) {
      uid = randomId("u-");
      localStorage.setItem(UID_KEY, uid);
    }
    return uid;
  } catch {
    return "default";
  }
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
  const uid = randomId("u-");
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
      s = randomId("t-");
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
  return { app: "lingo-family", v: SNAPSHOT_VERSION, at: new Date().toISOString(), store: readLocalStore() };
}

function isValidSnapshot(snap: unknown): snap is ProgressSnapshot {
  const s = snap as Partial<ProgressSnapshot> | null;
  if (!s || s.app !== "lingo-family" || typeof s.store !== "object" || s.store === null) return false;
  return typeof s.at === "string" && Number.isFinite(new Date(s.at).getTime());
}

/** Merge a remote snapshot into local storage with a three-way merge.
 *  - Changes made only on this device stay local.
 *  - Changes made only on the other device are applied.
 *  - When both changed the same key, per-key rules merge progress (unions,
 *    higher scores, newer reviews, counters added over the last synced base).
 *  - Keys with no merge rule keep the remote value when both sides changed.
 */
export function mergeSnapshot(snap: ProgressSnapshot): boolean {
  if (!isValidSnapshot(snap)) return false;
  try {
    const remote: Store = {};
    for (const [k, v] of Object.entries(snap.store)) {
      if (!isDataKey(k)) continue;
      remote[k] = typeof v === "string" ? v : JSON.stringify(v);
    }
    const local = readLocalStore();
    const base = readBaseStore();
    const keys = new Set([...Object.keys(local), ...Object.keys(remote), ...(base ? Object.keys(base) : [])]);
    for (const k of keys) {
      const hasL = k in local, hasR = k in remote, hasB = base !== null && k in base;
      const l = local[k], r = remote[k], b = base?.[k];
      let next: string | undefined;
      let remove = false;
      const localChanged = base === null ? true : hasL !== hasB || (hasL && l !== b);
      const remoteChanged = base === null ? true : hasR !== hasB || (hasR && r !== b);

      if (base === null) {
        if (!hasL && hasR) next = r;
        else if (hasL && hasR && l !== r) next = mergeStructuredValue(k, l, r, undefined) ?? r;
      } else if (!localChanged) {
        if (remoteChanged) {
          if (hasR) next = r;
          else if (hasL) remove = true;
        }
      } else if (remoteChanged) {
        if (!hasR) {
          // Remote deleted the key while this device changed it: keep local progress.
        } else if (!hasL) {
          next = r;
        } else if (l !== r) {
          next = mergeStructuredValue(k, l, r, hasB ? b : undefined) ?? r;
        }
      }

      if (remove) localStorage.removeItem(k);
      else if (next !== undefined && next !== l) localStorage.setItem(k, next);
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

function authHeaders(): Record<string, string> {
  const h: Record<string, string> = { "Content-Type": "application/json", "X-Sync-Uid": getSyncUid() };
  const t = getSyncAuthToken();
  if (t) h["Authorization"] = `Bearer ${t}`;
  return h;
}

/** Upload current progress to the configured endpoint. Returns true on success. */
export async function pushProgress(): Promise<boolean> {
  const { endpoint } = getSyncConfig();
  if (!endpoint) return false;
  if (typeof navigator !== "undefined" && navigator.onLine === false) return false;
  try {
    const snap = collectSnapshot();
    const res = await fetch(endpoint, {
      method: "PUT",
      headers: authHeaders(),
      body: JSON.stringify(snap),
    });
    if (!res.ok) return false;
    localStorage.setItem(LAST_SYNC_KEY, snap.at);
    saveBaseStore(snap.store);
    return true;
  } catch {
    return false;
  }
}

/** Download progress from the configured endpoint and merge it into local storage. */
export async function pullProgress(): Promise<boolean> {
  const { endpoint } = getSyncConfig();
  if (!endpoint) return false;
  if (typeof navigator !== "undefined" && navigator.onLine === false) return false;
  try {
    const res = await fetch(endpoint, { method: "GET", headers: authHeaders() });
    if (!res.ok) return false;
    const body = (await res.json()) as { snapshot?: ProgressSnapshot | null; updatedAt?: string };
    const snap = body?.snapshot ?? null;
    if (!snap) return true; // no remote data yet; pull succeeded
    return mergeSnapshot(snap);
  } catch {
    return false;
  }
}

/** Pull first, then push the merged result, so one device never wipes the other's progress. */
export async function syncNow(): Promise<{ pushed: boolean; pulled: boolean }> {
  const pulled = await pullProgress();
  const pushed = await pushProgress();
  return { pushed, pulled };
}