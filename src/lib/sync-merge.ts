// Per-key merge rules for cloud sync snapshots.
// The goal is to keep progress from both devices when the same key changed on
// both sides, instead of letting one snapshot overwrite the other.

type Raw = string | undefined;
type Obj = Record<string, unknown>;

function parse(raw: Raw): unknown {
  if (raw === undefined) return undefined;
  try {
    return JSON.parse(raw);
  } catch {
    return raw;
  }
}

function asObj(v: unknown): Obj | null {
  return v && typeof v === "object" && !Array.isArray(v) ? (v as Obj) : null;
}

function asArr(v: unknown): unknown[] | null {
  return Array.isArray(v) ? v : null;
}

function toNum(v: unknown): number {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}

function maxDate(a: unknown, b: unknown): string {
  const av = typeof a === "string" ? a : "";
  const bv = typeof b === "string" ? b : "";
  if (!av) return bv;
  if (!bv) return av;
  const at = Date.parse(av);
  const bt = Date.parse(bv);
  if (Number.isFinite(at) && Number.isFinite(bt)) return at >= bt ? av : bv;
  return av >= bv ? av : bv;
}

// Add the growth from both sides over the last synced base. Without a base,
// keep the higher value so the same progress is not counted twice.
function mergeCount(lv: unknown, rv: unknown, bv: unknown): number {
  const l = toNum(lv);
  const r = toNum(rv);
  if (typeof bv === "number" && Number.isFinite(bv)) return Math.max(l, r, l + r - bv);
  return Math.max(l, r);
}

function canonical(v: unknown): string {
  if (v && typeof v === "object") return JSON.stringify(v);
  return typeof v + ":" + String(v);
}

function unionPrimitives(a: unknown[], b: unknown[]): unknown[] {
  const out: unknown[] = [];
  const seen = new Set<string>();
  for (const item of [...a, ...b]) {
    const key = canonical(item);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(item);
  }
  return out;
}

function unionObjects(a: unknown[], b: unknown[]): unknown[] {
  const out: unknown[] = [];
  const seen = new Set<string>();
  for (const item of [...a, ...b]) {
    const key = canonical(item);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(item);
  }
  return out;
}

function mergeScoreMap(lRaw: unknown, rRaw: unknown): string | null {
  const lo = asObj(lRaw);
  const ro = asObj(rRaw);
  if (!lo || !ro) return null;
  const out: Obj = { ...lo };
  for (const [key, rv] of Object.entries(ro)) {
    const lv = out[key] as { score?: unknown; total?: unknown } | undefined;
    const r = rv as { score?: unknown; total?: unknown } | null;
    if (!r || typeof r !== "object") continue;
    if (!lv) {
      out[key] = rv;
      continue;
    }
    const ls = toNum(lv.score), rs = toNum(r.score);
    const lt = toNum(lv.total), rt = toNum(r.total);
    if (rs > ls || (rs === ls && rt >= lt)) out[key] = rv;
  }
  return JSON.stringify(out);
}

function mergeLeitner(lRaw: unknown, rRaw: unknown): string | null {
  const lo = asObj(lRaw);
  const ro = asObj(rRaw);
  if (!lo || !ro) return null;
  type Entry = { box: number; next: number; at?: number };
  const out: Record<string, Entry> = { ...(lo as Record<string, Entry>) };
  for (const [key, rvRaw] of Object.entries(ro)) {
    const rv = rvRaw as Entry;
    const lv = out[key];
    if (!lv) {
      out[key] = rv;
      continue;
    }
    if (typeof lv.at === "number" || typeof rv.at === "number") {
      // Newer review wins, so a recent mistake is not hidden by an older success.
      out[key] = (toNum(rv.at)) >= (toNum(lv.at)) ? rv : lv;
    } else {
      out[key] = {
        box: Math.max(toNum(lv.box), toNum(rv.box)),
        next: Math.max(toNum(lv.next), toNum(rv.next)),
      };
    }
  }
  return JSON.stringify(out);
}

function mergeProfile(lRaw: unknown, rRaw: unknown, bRaw: unknown): string | null {
  const lo = asObj(lRaw);
  const ro = asObj(rRaw);
  if (!lo || !ro) return null;
  const bo = asObj(bRaw);
  const out: Obj = {};
  for (const key of new Set([...Object.keys(lo), ...Object.keys(ro)])) {
    const lv = lo[key], rv = ro[key], bv = bo?.[key];
    if (key === "xp") out[key] = mergeCount(lv, rv, bv);
    else if (key === "streak") out[key] = Math.max(toNum(lv), toNum(rv));
    else if (key === "lastDay") out[key] = maxDate(lv, rv);
    else if (lv === undefined) out[key] = rv;
    else if (rv === undefined) out[key] = lv;
    else if (bo && lv !== bv && rv === bv) out[key] = lv;
    else out[key] = rv;
  }
  return JSON.stringify(out);
}

function mergeDateCounts(lRaw: unknown, rRaw: unknown, bRaw: unknown): string | null {
  const lo = asObj(lRaw);
  const ro = asObj(rRaw);
  if (!lo || !ro) return null;
  const bo = asObj(bRaw);
  const out: Obj = {};
  for (const key of new Set([...Object.keys(lo), ...Object.keys(ro), ...(bo ? Object.keys(bo) : [])])) {
    const val = mergeCount(lo[key], ro[key], bo?.[key]);
    if (val !== 0 || key in lo || key in ro) out[key] = val;
  }
  return JSON.stringify(out);
}

type CounterRules = {
  additive?: string[];
  maximum?: string[];
  dates?: string[];
};

function mergeCounterObject(lo: Obj, ro: Obj, bo: Obj | null, rules: CounterRules): Obj {
  const out: Obj = { ...lo, ...ro };
  const additive = new Set(rules.additive ?? []);
  const maximum = new Set(rules.maximum ?? []);
  const dates = new Set(rules.dates ?? []);
  for (const key of new Set([...Object.keys(lo), ...Object.keys(ro), ...(bo ? Object.keys(bo) : [])])) {
    if (additive.has(key)) out[key] = mergeCount(lo[key], ro[key], bo?.[key]);
    else if (maximum.has(key)) out[key] = Math.max(toNum(lo[key]), toNum(ro[key]));
    else if (dates.has(key)) out[key] = maxDate(lo[key], ro[key]);
    else if (!(key in out)) out[key] = ro[key] ?? lo[key];
  }
  return out;
}

function mergeLearnerProfile(lRaw: unknown, rRaw: unknown, bRaw: unknown): string | null {
  const lo = asObj(lRaw);
  const ro = asObj(rRaw);
  if (!lo || !ro) return null;
  const bo = asObj(bRaw);
  const out: Obj = { ...lo, ...ro };
  out.quizzes = mergeCount(lo.quizzes, ro.quizzes, bo?.quizzes);
  out.translations = mergeCount(lo.translations, ro.translations, bo?.translations);
  out.dictations = mergeCount(lo.dictations, ro.dictations, bo?.dictations);
  const ls = asObj(lo.skills);
  const rs = asObj(ro.skills);
  const bs = asObj(bo?.skills);
  const skills: Obj = {};
  if (ls || rs) {
    for (const skill of new Set([...Object.keys(ls ?? {}), ...Object.keys(rs ?? {}), ...Object.keys(bs ?? {})])) {
      const l = asObj(ls?.[skill]) ?? {};
      const r = asObj(rs?.[skill]) ?? {};
      const b = asObj(bs?.[skill]) ?? null;
      const skillOut = mergeCounterObject(l, r, b, { additive: ["total", "correct"], dates: ["lastAt"] });
      if (!l.lastAt && !r.lastAt && b?.lastAt) skillOut.lastAt = maxDate(b.lastAt, b.lastAt);
      skills[skill] = skillOut;
    }
    out.skills = skills;
  }
  const lr = asArr(lo.recent);
  const rr = asArr(ro.recent);
  if (lr || rr) {
    const merged = unionObjects(lr ?? [], rr ?? []).filter((x) => x && typeof x === "object") as Obj[];
    merged.sort((a, b) => String(a.date ?? "").localeCompare(String(b.date ?? "")));
    out.recent = merged.slice(-20);
  }
  return JSON.stringify(out);
}

function mergeKidsStats(lRaw: unknown, rRaw: unknown, bRaw: unknown): string | null {
  const lo = asObj(lRaw);
  const ro = asObj(rRaw);
  if (!lo || !ro) return null;
  const bo = asObj(bRaw);
  const out: Obj = { ...lo, ...ro };
  const rules: CounterRules = {
    additive: ["correct", "wrong", "rounds", "seconds"],
    maximum: ["best"],
    dates: ["lastAt"],
  };
  const mergeQuiz = (l: Obj, r: Obj, b: Obj | null): Obj => {
    const merged = mergeCounterObject(l, r, b, rules);
    const lb = toNum(l.best), rb = toNum(r.best);
    if (lb > rb) merged.bestTotal = toNum(l.bestTotal);
    else if (rb > lb) merged.bestTotal = toNum(r.bestTotal);
    else merged.bestTotal = Math.max(toNum(l.bestTotal), toNum(r.bestTotal));
    return merged;
  };
  out.quiz = mergeQuiz(asObj(lo.quiz) ?? {}, asObj(ro.quiz) ?? {}, asObj(bo?.quiz));
  const lm = asObj(lo.match);
  const rm = asObj(ro.match);
  const bm = asObj(bo?.match);
  if (lm || rm) {
    const match: Obj = {};
    for (const topic of new Set([...Object.keys(lm ?? {}), ...Object.keys(rm ?? {}), ...Object.keys(bm ?? {})])) {
      match[topic] = mergeCounterObject(
        asObj(lm?.[topic]) ?? {},
        asObj(rm?.[topic]) ?? {},
        asObj(bm?.[topic]),
        rules,
      );
    }
    out.match = match;
  }
  return JSON.stringify(out);
}

function mergeKidsBadges(lRaw: Raw, rRaw: Raw, bRaw: Raw): string | null {
  const l = Number(lRaw), r = Number(rRaw);
  if (!Number.isFinite(l) || !Number.isFinite(r)) return null;
  const b = Number(bRaw);
  return String(Number.isFinite(b) ? Math.max(l, r, l + r - b) : Math.max(l, r));
}

function mergeKidsStreak(lRaw: unknown, rRaw: unknown): string | null {
  const lo = asObj(lRaw), ro = asObj(rRaw);
  if (!lo || !ro) return null;
  return JSON.stringify({
    ...lo,
    ...ro,
    streak: Math.max(toNum(lo.streak), toNum(ro.streak)),
    lastDate: maxDate(lo.lastDate, ro.lastDate),
  });
}

function mergeObjectArrayById(lRaw: unknown, rRaw: unknown, preferNewerField?: (a: Obj, b: Obj) => Obj): string | null {
  const la = asArr(lRaw), ra = asArr(rRaw);
  if (!la || !ra) return null;
  const out: Obj[] = [];
  const index = new Map<string, number>();
  const add = (item: unknown, fromRemote: boolean) => {
    if (!item || typeof item !== "object") return;
    const obj = item as Obj;
    const id = typeof obj.id === "string" ? obj.id : canonical(obj);
    const found = index.get(id);
    if (found === undefined) {
      index.set(id, out.length);
      out.push(obj);
      return;
    }
    if (fromRemote) {
      out[found] = preferNewerField ? preferNewerField(out[found], obj) : obj;
    }
  };
  for (const item of la) add(item, false);
  for (const item of ra) add(item, true);
  return JSON.stringify(out);
}

function mergeErrorLog(lRaw: unknown, rRaw: unknown): string | null {
  const la = asArr(lRaw), ra = asArr(rRaw);
  if (!la || !ra) return null;
  const score = (x: Obj) => toNum(x.reviews) * 1000 + toNum(x.box) * 10 + (x.mastered ? 1 : 0);
  return mergeObjectArrayById(lRaw, rRaw, (a, b) => (score(b) >= score(a) ? b : a));
}

function mergeHeroWords(lRaw: unknown, rRaw: unknown): string | null {
  const lo = asObj(lRaw), ro = asObj(rRaw);
  if (!lo || !ro) return null;
  const out: Obj = { ...lo };
  for (const [key, rvRaw] of Object.entries(ro)) {
    const rv = asObj(rvRaw);
    const lv = asObj(out[key]);
    if (!lv || !rv) {
      out[key] = rvRaw;
      continue;
    }
    const lIds = asArr(lv.lessonIds) ?? (lv.lessonId ? [lv.lessonId] : []);
    const rIds = asArr(rv.lessonIds) ?? (rv.lessonId ? [rv.lessonId] : []);
    const lessonIds = unionPrimitives(lIds, rIds).filter((x): x is string => typeof x === "string");
    out[key] = { ...lv, ...rv, lessonId: (rv.lessonId as string) || (lv.lessonId as string), lessonIds };
  }
  return JSON.stringify(out);
}

function mergeColoring(lRaw: unknown, rRaw: unknown): string | null {
  const lo = asObj(lRaw), ro = asObj(rRaw);
  if (!lo || !ro) return null;
  const out: Obj = { ...lo };
  for (const [scene, rvRaw] of Object.entries(ro)) {
    const rv = asObj(rvRaw);
    const lv = asObj(out[scene]);
    if (!rv) continue;
    if (!lv) {
      out[scene] = rv;
      continue;
    }
    out[scene] = { ...lv, ...rv };
  }
  return JSON.stringify(out);
}

function mergeProfileSnapshots(lRaw: unknown, rRaw: unknown, bRaw: unknown): string | null {
  const lo = asObj(lRaw), ro = asObj(rRaw);
  if (!lo || !ro) return null;
  const bo = asObj(bRaw);
  const out: Obj = {};
  for (const key of new Set([...Object.keys(lo), ...Object.keys(ro), ...(bo ? Object.keys(bo) : [])])) {
    const lv = lo[key], rv = ro[key], bv = bo?.[key];
    if (lv === undefined) {
      if (rv !== undefined) out[key] = rv;
      continue;
    }
    if (rv === undefined) {
      out[key] = lv;
      continue;
    }
    const l = String(lv), r = String(rv);
    if (l === r) {
      out[key] = l;
    } else {
      const merged = mergeStructuredValue(key, l, r, bv === undefined ? undefined : String(bv));
      out[key] = merged ?? r;
    }
  }
  return JSON.stringify(out);
}

function mergeMissionChecks(lRaw: unknown, rRaw: unknown, bRaw: unknown): string | null {
  const lo = asObj(lRaw), ro = asObj(rRaw);
  if (!lo || !ro) return null;
  const bo = asObj(bRaw);
  const out: Obj = {};
  for (const key of new Set([...Object.keys(lo), ...Object.keys(ro), ...(bo ? Object.keys(bo) : [])])) {
    const lv = lo[key], rv = ro[key], bv = bo?.[key];
    const lc = canonical(lv) !== canonical(bv);
    const rc = canonical(rv) !== canonical(bv);
    if (lc && !rc) out[key] = lv ?? [];
    else if (!lc && rc) out[key] = rv ?? [];
    else out[key] = unionPrimitives(asArr(lv) ?? [], asArr(rv) ?? []);
  }
  return JSON.stringify(out);
}

function mergeBoolMap(lRaw: unknown, rRaw: unknown, bRaw: unknown): string | null {
  const lo = asObj(lRaw), ro = asObj(rRaw);
  if (!lo || !ro) return null;
  const bo = asObj(bRaw);
  const out: Obj = {};
  for (const key of new Set([...Object.keys(lo), ...Object.keys(ro), ...(bo ? Object.keys(bo) : [])])) {
    const lv = lo[key], rv = ro[key], bv = bo?.[key];
    const lc = lv !== bv;
    const rc = rv !== bv;
    if (lc && !rc) out[key] = lv;
    else if (!lc && rc) out[key] = rv;
    else out[key] = Boolean(lv || rv);
  }
  return JSON.stringify(out);
}

function mergeMaxMap(lRaw: unknown, rRaw: unknown): string | null {
  const lo = asObj(lRaw), ro = asObj(rRaw);
  if (!lo || !ro) return null;
  const out: Obj = { ...lo };
  for (const [key, rv] of Object.entries(ro)) {
    out[key] = Math.max(toNum(out[key]), toNum(rv));
  }
  return JSON.stringify(out);
}

function mergeDailyTasks(lRaw: unknown, rRaw: unknown): string | null {
  const lo = asObj(lRaw), ro = asObj(rRaw);
  if (!lo || !ro) return null;
  const ld = typeof lo.date === "string" ? lo.date : "";
  const rd = typeof ro.date === "string" ? ro.date : "";
  if (ld && rd && ld !== rd) return JSON.stringify(ld > rd ? lo : ro);
  return JSON.stringify({
    ...lo,
    ...ro,
    date: ld || rd,
    done: unionPrimitives(asArr(lo.done) ?? [], asArr(ro.done) ?? []),
  });
}

const ARRAY_UNION_KEYS = new Set([
  "lf_core_known",
  "lf_30day",
  "lf_plan30",
  "lf_study_plan_done",
  "lf_video_watched",
  "lf_adaptive_scores",
]);

const BEST_NUMBER_KEYS = new Set([
  "lf_gapfill_best",
  "lf_speaking_best",
  "lf_writingcheck_best",
  "lf_writing_best",
  "lf_review_best",
  "lf_transform_best",
  "lf_daily_score",
  "lf_kids_freeze",
]);

const DATE_KEYS = new Set(["lf_daily_done", "lf_daily_bonus", "lf_reminder_last"]);

/** Merge one key that changed on both sides. Returns null when no rule exists. */
export function mergeStructuredValue(key: string, lRaw: Raw, rRaw: Raw, bRaw: Raw): string | null {
  const l = parse(lRaw);
  const r = parse(rRaw);
  const b = parse(bRaw);

  if (ARRAY_UNION_KEYS.has(key) || key.startsWith("lf_teach_") || key.startsWith("lf_miss_")) {
    const la = asArr(l), ra = asArr(r);
    if (la && ra) return JSON.stringify(unionPrimitives(la, ra));
    return null;
  }
  if (BEST_NUMBER_KEYS.has(key)) {
    const ln = Number(lRaw), rn = Number(rRaw);
    if (Number.isFinite(ln) && Number.isFinite(rn)) return String(Math.max(ln, rn));
    return null;
  }
  if (DATE_KEYS.has(key)) {
    return maxDate(typeof l === "string" ? l : lRaw, typeof r === "string" ? r : rRaw);
  }

  switch (key) {
    case "lf_done": return mergeScoreMap(l, r);
    case "lf_leitner": return mergeLeitner(l, r);
    case "lf_profile": return mergeProfile(l, r, b);
    case "lf_daily": return mergeDateCounts(l, r, b);
    case "lf_learner_profile": return mergeLearnerProfile(l, r, b);
    case "lf_kids_stats": return mergeKidsStats(l, r, b);
    case "lf_kids_badges": return mergeKidsBadges(lRaw, rRaw, bRaw);
    case "lf_kids_streak": return mergeKidsStreak(l, r);
    case "lf_kids_errors": return mergeObjectArrayById(l, r);
    case "lf_error_log": return mergeErrorLog(l, r);
    case "lf_hero_review_words": return mergeHeroWords(l, r);
    case "lf_coloring_v1": return mergeColoring(l, r);
    case "lf_mission_checks": return mergeMissionChecks(l, r, b);
    case "lf_missions": return mergeBoolMap(l, r, b);
    case "lf_mock_best": return mergeMaxMap(l, r);
    case "lf_daily_tasks": return mergeDailyTasks(l, r);
    case "lf_profiles": return mergeObjectArrayById(l, r);
    case "lf_tutor_chat": {
      const la = asArr(l), ra = asArr(r);
      if (la && ra) return JSON.stringify(unionObjects(la, ra).slice(-30));
      return null;
    }
  }
  if (key.startsWith("lf_profile_")) return mergeProfileSnapshots(l, r, b);
  return null;
}

/** True for keys whose values are merged across devices and must never be dropped on PUT. */
export function isProgressMergeKey(key: string): boolean {
  if (ARRAY_UNION_KEYS.has(key) || BEST_NUMBER_KEYS.has(key) || DATE_KEYS.has(key)) return true;
  if (key.startsWith("lf_teach_") || key.startsWith("lf_miss_") || key.startsWith("lf_profile_")) return true;
  return [
    "lf_done", "lf_leitner", "lf_profile", "lf_daily", "lf_learner_profile",
    "lf_kids_stats", "lf_kids_badges", "lf_kids_streak", "lf_kids_errors",
    "lf_error_log", "lf_hero_review_words", "lf_coloring_v1", "lf_mission_checks",
    "lf_missions", "lf_mock_best", "lf_daily_tasks", "lf_profiles", "lf_tutor_chat",
  ].includes(key);
}

/** Server-side merge for PUT: keep the union of progress from both snapshots.
 *  Settings and other keys keep the newer (incoming) value. */
export function mergeSnapshotStores(existingSnapshot: unknown, incomingSnapshot: unknown): unknown {
  const existing = asObj(existingSnapshot);
  const incoming = asObj(incomingSnapshot);
  if (!existing || !incoming) return incomingSnapshot;
  const eStore = asObj(existing.store);
  const iStore = asObj(incoming.store);
  if (!eStore || !iStore) return incomingSnapshot;
  const outStore: Obj = {};
  for (const [key, value] of Object.entries(eStore)) {
    if (!(key in iStore)) {
      if (isProgressMergeKey(key)) outStore[key] = value;
      continue;
    }
    const incomingValue = iStore[key];
    if (value === incomingValue) {
      outStore[key] = incomingValue;
    } else if (typeof value === "string" && typeof incomingValue === "string" && isProgressMergeKey(key)) {
      outStore[key] = mergeStructuredValue(key, value, incomingValue, undefined) ?? incomingValue;
    } else {
      outStore[key] = incomingValue;
    }
  }
  for (const [key, value] of Object.entries(iStore)) {
    if (!(key in outStore) && !(key in eStore)) outStore[key] = value;
  }
  return { ...existing, ...incoming, at: maxDate(existing.at, incoming.at), store: outStore };
}
