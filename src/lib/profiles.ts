// Multi-profile (multiple children) support on a single device.
// Profile data is stored as a snapshot of all `lf_*` keys under `lf_profile_<id>`.
// Switches keep a backup of the live data and roll back if any write fails.

const PROFILES_KEY = "lf_profiles";
const ACTIVE_KEY = "lf_active_profile";
const SNAP_PREFIX = "lf_profile_";
const BACKUP_KEY = "lf_profiles_backup";

export type Profile = { id: string; name: string; emoji: string; createdAt: number };
type Snapshot = Record<string, string>;
type ProfileBackup = { from: string; to: string; at: number; snap: Snapshot };

function isDataKey(k: string): boolean {
  return k.startsWith("lf_") && k !== PROFILES_KEY && k !== ACTIVE_KEY && k !== BACKUP_KEY && !k.startsWith(SNAP_PREFIX);
}

function readRaw(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

/** Write and read back. A failed or partial write returns false. */
function writeRaw(key: string, value: string): boolean {
  try {
    localStorage.setItem(key, value);
    return localStorage.getItem(key) === value;
  } catch {
    return false;
  }
}

function removeRaw(key: string): boolean {
  try {
    localStorage.removeItem(key);
    return localStorage.getItem(key) === null;
  } catch {
    return false;
  }
}

export function listProfiles(): Profile[] {
  try {
    const raw = localStorage.getItem(PROFILES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((p) => p && typeof p === "object" && typeof p.id === "string")
      .map((p) => ({
        id: p.id,
        name: typeof p.name === "string" && p.name ? p.name : "پروفایل",
        emoji: typeof p.emoji === "string" && p.emoji ? p.emoji : "🦊",
        createdAt: Number.isFinite(Number(p.createdAt)) ? Number(p.createdAt) : 0,
      }));
  } catch {
    return [];
  }
}

function saveProfiles(list: Profile[]): boolean {
  return writeRaw(PROFILES_KEY, JSON.stringify(list));
}

export function activeProfileId(): string {
  try {
    return localStorage.getItem(ACTIVE_KEY) || "";
  } catch {
    return "";
  }
}

export function activeProfile(): Profile | null {
  const id = activeProfileId();
  return listProfiles().find((p) => p.id === id) || null;
}

function listDataKeys(): string[] {
  const keys: string[] = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && isDataKey(k)) keys.push(k);
    }
  } catch {}
  return keys;
}

function snapshotCurrent(): Snapshot {
  const out: Snapshot = {};
  for (const k of listDataKeys()) {
    const v = readRaw(k);
    if (v !== null) out[k] = v;
  }
  return out;
}

function parseSnapshotObject(value: unknown): Snapshot | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const out: Snapshot = {};
  for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
    if (!isDataKey(k) || typeof v !== "string") return null;
    out[k] = v;
  }
  return out;
}

function parseSnapshot(raw: string | null): Snapshot | null {
  if (raw === null) return null;
  try {
    return parseSnapshotObject(JSON.parse(raw));
  } catch {
    return null;
  }
}

function saveSnapshot(id: string, snap: Snapshot): boolean {
  return writeRaw(SNAP_PREFIX + id, JSON.stringify(snap));
}

function readBackup(): ProfileBackup | null {
  const raw = readRaw(BACKUP_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    const from = typeof parsed.from === "string" ? parsed.from : "";
    const to = typeof parsed.to === "string" ? parsed.to : "";
    const snap = parseSnapshotObject(parsed.snap);
    if (!snap) return null;
    return { from, to, at: Number(parsed.at) || 0, snap };
  } catch {
    return null;
  }
}

function writeBackup(backup: ProfileBackup): boolean {
  return writeRaw(BACKUP_KEY, JSON.stringify(backup));
}

function matchesSnapshot(snap: Snapshot): boolean {
  const keys = listDataKeys();
  if (keys.length !== Object.keys(snap).length) return false;
  for (const k of keys) {
    if (!(k in snap) || readRaw(k) !== snap[k]) return false;
  }
  return true;
}

/** Try to put the live data back to `backup`. Returns true when verified. */
function rollbackTo(backup: Snapshot): boolean {
  for (let attempt = 0; attempt < 2; attempt++) {
    const backupKeys = new Set(Object.keys(backup));
    // Remove keys that only exist in the failed target first, to free space.
    for (const k of listDataKeys()) {
      if (!backupKeys.has(k)) removeRaw(k);
    }
    for (const [k, v] of Object.entries(backup)) {
      if (readRaw(k) !== v) writeRaw(k, v);
    }
    if (matchesSnapshot(backup)) return true;
  }
  return false;
}

/** Restore a profile snapshot. On any failed write or remove, roll back to `backup`. */
function restoreSnapshotSafe(target: Snapshot, backup: Snapshot): boolean {
  if (parseSnapshotObject(target) === null || parseSnapshotObject(backup) === null) return false;
  try {
    for (const [k, v] of Object.entries(target)) {
      if (readRaw(k) !== v && !writeRaw(k, v)) throw new Error("write failed");
    }
    const targetKeys = new Set(Object.keys(target));
    for (const k of listDataKeys()) {
      if (!targetKeys.has(k) && !removeRaw(k)) throw new Error("remove failed");
    }
  } catch {
    rollbackTo(backup);
    return false;
  }
  if (matchesSnapshot(target)) return true;
  rollbackTo(backup);
  return false;
}

function ensureDefault() {
  let list = listProfiles();
  if (list.length === 0) {
    // Capture the current state as the default profile before changing anything.
    const snap = snapshotCurrent();
    const id = "p-" + Date.now().toString(36);
    if (!saveSnapshot(id, snap)) return;
    const def: Profile = { id, name: "پروفایل اصلی", emoji: "🦊", createdAt: Date.now() };
    list = [def];
    if (!saveProfiles(list)) {
      removeRaw(SNAP_PREFIX + id);
      return;
    }
    writeRaw(ACTIVE_KEY, id);
  }
  const active = activeProfileId();
  if ((!active || !list.some((p) => p.id === active)) && list.length) {
    writeRaw(ACTIVE_KEY, list[0].id);
  }
}

export function createProfile(name: string, emoji = "⭐"): Profile | null {
  ensureDefault();
  const list = listProfiles();
  const cur = activeProfileId();
  if (!cur || !list.some((p) => p.id === cur)) return null;

  const current = snapshotCurrent();
  // Save the current child first. If this fails, do not create anything.
  if (!saveSnapshot(cur, current)) return null;

  let id = "";
  do {
    id = "p-" + Math.random().toString(36).slice(2, 9);
  } while (id === cur || list.some((p) => p.id === id));
  const prof: Profile = { id, name: name.trim() || "پروفایل جدید", emoji, createdAt: Date.now() };

  if (!saveSnapshot(id, {})) return null;
  const oldListRaw = readRaw(PROFILES_KEY);
  const nextList = [...list, prof];
  if (!saveProfiles(nextList)) {
    removeRaw(SNAP_PREFIX + id);
    return null;
  }

  const backup: ProfileBackup = { from: cur, to: id, at: Date.now(), snap: current };
  if (!writeBackup(backup)) {
    if (oldListRaw !== null) writeRaw(PROFILES_KEY, oldListRaw);
    removeRaw(SNAP_PREFIX + id);
    return null;
  }

  if (!restoreSnapshotSafe({}, current)) {
    if (oldListRaw !== null) writeRaw(PROFILES_KEY, oldListRaw);
    removeRaw(SNAP_PREFIX + id);
    return null;
  }

  if (!writeRaw(ACTIVE_KEY, id)) {
    restoreSnapshotSafe(current, {});
    if (oldListRaw !== null) writeRaw(PROFILES_KEY, oldListRaw);
    removeRaw(SNAP_PREFIX + id);
    return null;
  }
  return prof;
}

export function switchProfile(id: string): boolean {
  ensureDefault();
  const list = listProfiles();
  if (!list.some((p) => p.id === id)) return false;
  const cur = activeProfileId();
  if (cur === id) return true;
  if (!cur) return false;

  // Validate the target before touching the live data.
  const target = parseSnapshot(readRaw(SNAP_PREFIX + id));
  if (!target) return false;

  const current = snapshotCurrent();
  // Keep the current child's latest state safe under their own snapshot.
  if (!saveSnapshot(cur, current)) return false;

  // Back up the live data before restoring the target profile.
  const backup: ProfileBackup = { from: cur, to: id, at: Date.now(), snap: current };
  if (!writeBackup(backup)) return false;

  if (!restoreSnapshotSafe(target, current)) return false;
  if (!writeRaw(ACTIVE_KEY, id)) {
    restoreSnapshotSafe(current, target);
    return false;
  }
  return true;
}

/** Undo the last successful profile switch, keeping the newer profile's data. */
export function undoLastProfileSwitch(): boolean {
  const backup = readBackup();
  if (!backup || !backup.from) return false;
  const cur = activeProfileId();
  if (cur !== backup.to) return false;
  const list = listProfiles();
  if (!list.some((p) => p.id === backup.from)) return false;

  const current = snapshotCurrent();
  // Preserve what was done in the newer profile before leaving it.
  if (cur && !saveSnapshot(cur, current)) return false;

  const reverse: ProfileBackup = { from: cur, to: backup.from, at: Date.now(), snap: current };
  if (!writeBackup(reverse)) return false;

  if (!restoreSnapshotSafe(backup.snap, current)) return false;
  if (!writeRaw(ACTIVE_KEY, backup.from)) {
    restoreSnapshotSafe(current, backup.snap);
    return false;
  }
  return true;
}

export function deleteProfile(id: string): boolean {
  const list = listProfiles();
  if (list.length <= 1) return false;
  if (!list.some((p) => p.id === id)) return false;

  if (activeProfileId() === id) {
    const next = list.find((p) => p.id !== id);
    if (!next || !switchProfile(next.id)) return false;
  }

  // Save the new list first. A failed save leaves the profile and its snapshot intact.
  const fresh = listProfiles().filter((p) => p.id !== id);
  if (!saveProfiles(fresh)) return false;
  removeRaw(SNAP_PREFIX + id);

  const backup = readBackup();
  if (backup && (backup.from === id || backup.to === id)) removeRaw(BACKUP_KEY);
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
  try {
    ensureDefault();
  } catch {}
}
