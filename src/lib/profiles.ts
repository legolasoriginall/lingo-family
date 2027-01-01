// Multi-profile (multiple children) support on a single device.
// Profile data is stored as a snapshot of all `lf_*` keys under `lf_profile_<id>`.

const PROFILES_KEY = "lf_profiles";
const ACTIVE_KEY = "lf_active_profile";
const SNAP_PREFIX = "lf_profile_";

export type Profile = { id: string; name: string; emoji: string; createdAt: number };

function isDataKey(k: string): boolean {
  return k.startsWith("lf_") && k !== PROFILES_KEY && k !== ACTIVE_KEY && !k.startsWith(SNAP_PREFIX);
}

export function listProfiles(): Profile[] {
  try { return JSON.parse(localStorage.getItem(PROFILES_KEY) || "[]"); } catch { return []; }
}

function saveProfiles(list: Profile[]) {
  try { localStorage.setItem(PROFILES_KEY, JSON.stringify(list)); } catch {}
}

export function activeProfileId(): string {
  try { return localStorage.getItem(ACTIVE_KEY) || ""; } catch { return ""; }
}

export function activeProfile(): Profile | null {
  const id = activeProfileId();
  return listProfiles().find((p) => p.id === id) || null;
}

function snapshotCurrent(): Record<string, string> {
  const out: Record<string, string> = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && isDataKey(k)) {
      const v = localStorage.getItem(k);
      if (v !== null) out[k] = v;
    }
  }
  return out;
}

function restoreSnapshot(snap: Record<string, string> | null) {
  // clear current data keys
  const toRemove: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && isDataKey(k)) toRemove.push(k);
  }
  toRemove.forEach((k) => { try { localStorage.removeItem(k); } catch {} });
  if (snap) {
    Object.entries(snap).forEach(([k, v]) => { try { localStorage.setItem(k, v); } catch {} });
  }
}

function ensureDefault() {
  let list = listProfiles();
  if (list.length === 0) {
    // capture current state as default profile
    const snap = snapshotCurrent();
    const id = "p-" + Date.now().toString(36);
    try { localStorage.setItem(SNAP_PREFIX + id, JSON.stringify(snap)); } catch {}
    const def: Profile = { id, name: "پروفایل اصلی", emoji: "🦊", createdAt: Date.now() };
    list = [def];
    saveProfiles(list);
    try { localStorage.setItem(ACTIVE_KEY, id); } catch {}
  }
  if (!activeProfileId() && list.length) {
    try { localStorage.setItem(ACTIVE_KEY, list[0].id); } catch {}
  }
}

export function createProfile(name: string, emoji = "⭐"): Profile {
  ensureDefault();
  const id = "p-" + Math.random().toString(36).slice(2, 9);
  const prof: Profile = { id, name: name.trim() || "پروفایل جدید", emoji, createdAt: Date.now() };
  // snapshot current into active, then start empty for new profile
  const cur = activeProfileId();
  if (cur) {
    try { localStorage.setItem(SNAP_PREFIX + cur, JSON.stringify(snapshotCurrent())); } catch {}
  }
  const list = listProfiles();
  list.push(prof);
  saveProfiles(list);
  // restore empty
  restoreSnapshot(null);
  try { localStorage.setItem(ACTIVE_KEY, id); } catch {}
  // save empty snapshot
  try { localStorage.setItem(SNAP_PREFIX + id, JSON.stringify({})); } catch {}
  return prof;
}

export function switchProfile(id: string): boolean {
  ensureDefault();
  const list = listProfiles();
  if (!list.find((p) => p.id === id)) return false;
  const cur = activeProfileId();
  if (cur && cur !== id) {
    try { localStorage.setItem(SNAP_PREFIX + cur, JSON.stringify(snapshotCurrent())); } catch {}
  }
  let snap: Record<string, string> | null = null;
  try {
    const raw = localStorage.getItem(SNAP_PREFIX + id);
    snap = raw ? JSON.parse(raw) : null;
  } catch { snap = null; }
  restoreSnapshot(snap);
  try { localStorage.setItem(ACTIVE_KEY, id); } catch {}
  return true;
}

export function deleteProfile(id: string): boolean {
  const list = listProfiles();
  if (list.length <= 1) return false;
  const idx = list.findIndex((p) => p.id === id);
  if (idx < 0) return false;
  try { localStorage.removeItem(SNAP_PREFIX + id); } catch {}
  list.splice(idx, 1);
  saveProfiles(list);
  if (activeProfileId() === id) {
    switchProfile(list[0].id);
  }
  return true;
}

export function renameProfile(id: string, name: string, emoji?: string) {
  const list = listProfiles();
  const p = list.find((x) => x.id === id);
  if (!p) return;
  p.name = name.trim() || p.name;
  if (emoji) p.emoji = emoji;
  saveProfiles(list);
}

// call on app load to ensure a default profile exists
export function ensureProfileInit() {
  try { ensureDefault(); } catch {}
}