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
const SNAPSHOT_VERSION = 2;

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
  } catch {}
}

export function isSyncConfigured(): boolean {
  return !!getSyncConfig().endpoint;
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

export function collectSnapshot(): ProgressSnapshot {
  const store: Record<string, string> = {};
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith("lf_")) {
        // Exclude sync bookkeeping keys from the payload.
        if (k === ENDPOINT_KEY || k === TOKEN_KEY || k === LAST_SYNC_KEY) continue;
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
      if (typeof v === "string") localStorage.setItem(k, v);
      else if (v !== null) localStorage.setItem(k, JSON.stringify(v));
    }
    localStorage.setItem(LAST_SYNC_KEY, snap.at);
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
  if (token) h["Authorization"] = `Bearer ${token}`;
  return h;
}

/** Upload current progress to the configured endpoint. Returns true on success. */
export async function pushProgress(): Promise<boolean> {
  const { endpoint, token } = getSyncConfig();
  if (!endpoint) return false;
  if (typeof navigator !== "undefined" && !navigator.onLine) return false;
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
  if (typeof navigator !== "undefined" && !navigator.onLine) return false;
  try {
    const res = await fetch(endpoint, { method: "GET", headers: authHeaders(token) });
    if (!res.ok) return false;
    const snap = (await res.json()) as ProgressSnapshot;
    if (!snap || snap.app !== "lingo-family") return false;
    const last = getLastSyncAt();
    // Apply if remote is newer (or we have never synced).
    if (!last || new Date(snap.at).getTime() > new Date(last).getTime()) {
      const ok = applySnapshot(snap);
      if (ok) localStorage.setItem(LAST_SYNC_KEY, snap.at);
      return ok;
    }
    return true;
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