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
        if (k === ENDPOINT_KEY || k === TOKEN_KEY || k === LAST_SYNC_KEY || k === UID_KEY || k === CHOICE_KEY) continue;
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
      if (k === UID_KEY || k === ENDPOINT_KEY || k === TOKEN_KEY || k === LAST_SYNC_KEY || k === CHOICE_KEY) continue;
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
      if (k === UID_KEY || k === ENDPOINT_KEY || k === TOKEN_KEY || k === LAST_SYNC_KEY || k === CHOICE_KEY) continue;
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
  if (token) h["Authorization"] = `Bearer ${token}`;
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