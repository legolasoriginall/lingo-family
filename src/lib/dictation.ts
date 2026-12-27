/** مقایسهٔ کلمه‌به‌کلمهٔ متن تایپ‌شده با جملهٔ اصلی (برای دیکته و ترجمه). */

export type DiffStatus = "ok" | "wrong" | "missing" | "extra";

export type DiffToken = {
  /** کلمهٔ جملهٔ اصلی (یا کلمهٔ اضافه‌ای که کاربر نوشته) */
  text: string;
  status: DiffStatus;
  /** در حالت wrong: چیزی که کاربر به‌جای آن نوشته */
  typed?: string;
};

export type DiffResult = {
  tokens: DiffToken[];
  correct: number;
  total: number;
  extra: number;
  pct: number;
  perfect: boolean;
};

export function tokenize(s: string): string[] {
  return (s || "").trim().split(/\s+/).filter(Boolean);
}

/** کلمه را برای مقایسه یکسان می‌کند: حروف کوچک + حذف نقطه‌گذاری دو سر کلمه. */
export function normToken(t: string): string {
  const low = (t || "").toLowerCase().replace(/[’‘`]/g, "'");
  const stripped = low.replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, "");
  return stripped || low;
}

type Op = { kind: "equal" | "sub" | "del" | "ins"; ti?: number; yi?: number };

/** هم‌ترازی دو دنبالهٔ کلمه با کمترین ویرایش (جایگزینی/حذف/افزودن). */
function align(t: string[], y: string[]): Op[] {
  const m = t.length;
  const n = y.length;
  const d: number[][] = Array.from({ length: m + 1 }, (_, i) =>
    Array.from({ length: n + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
  );
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = t[i - 1] === y[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
    }
  }
  const ops: Op[] = [];
  let i = m;
  let j = n;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && d[i][j] === d[i - 1][j - 1] + (t[i - 1] === y[j - 1] ? 0 : 1)) {
      ops.push({ kind: t[i - 1] === y[j - 1] ? "equal" : "sub", ti: i - 1, yi: j - 1 });
      i--;
      j--;
    } else if (i > 0 && d[i][j] === d[i - 1][j] + 1) {
      ops.push({ kind: "del", ti: i - 1 });
      i--;
    } else {
      ops.push({ kind: "ins", yi: j - 1 });
      j--;
    }
  }
  return ops.reverse();
}

export function diffWords(target: string, typed: string): DiffResult {
  const tRaw = tokenize(target);
  const yRaw = tokenize(typed);
  const t = tRaw.map(normToken);
  const y = yRaw.map(normToken);
  const tokens: DiffToken[] = [];
  let correct = 0;
  let extra = 0;

  for (const op of align(t, y)) {
    if (op.kind === "equal") {
      tokens.push({ text: tRaw[op.ti!], status: "ok" });
      correct++;
    } else if (op.kind === "sub") {
      tokens.push({ text: tRaw[op.ti!], status: "wrong", typed: yRaw[op.yi!] });
    } else if (op.kind === "del") {
      tokens.push({ text: tRaw[op.ti!], status: "missing" });
    } else {
      tokens.push({ text: yRaw[op.yi!], status: "extra" });
      extra++;
    }
  }

  const total = tRaw.length;
  const pct = total ? Math.round((correct / total) * 100) : 0;
  return {
    tokens,
    correct,
    total,
    extra,
    pct,
    perfect: total > 0 && correct === total && extra === 0,
  };
}
