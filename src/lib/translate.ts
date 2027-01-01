import { diffWords, tokenize, type DiffToken } from "./dictation";
import { normSentence } from "./practice-utils";
import { levenshtein } from "./advanced";

export type TranslationCheck = {
  /** آیا پاسخ قبول است؟ */
  ok: boolean;
  /** درصد شباهت کلمه‌به‌کلمه (۰ تا ۱۰۰) */
  pct: number;
  tokens: DiffToken[];
  /** کلمه‌های کلیدی که جا افتاده‌اند */
  missing: string[];
  /** پیام فارسی برای کودک */
  feedback: string;
  /** تشویق ستاره‌ای: ۳ = بی‌عیب، ۲ = نزدیک، ۱ = تلاش کن */
  stars: 0 | 1 | 2 | 3;
};

/** بررسی ترجمهٔ تایپ‌شده در برابر جملهٔ اصلی. */
export function checkTranslation(target: string, typed: string): TranslationCheck {
  const diff = diffWords(target, typed);
  const a = normSentence(target);
  const b = normSentence(typed);
  const sim = a && b ? Math.round((1 - levenshtein(a, b) / Math.max(a.length, b.length)) * 100) : 0;
  const pct = Math.max(diff.pct, sim >= 95 ? 95 : 0);

  const ok = diff.perfect || (diff.pct >= 90 && diff.extra === 0);
  const missing = diff.tokens
    .filter((t) => t.status === "missing" || t.status === "wrong")
    .map((t) => t.text)
    .slice(0, 4);

  let feedback: string;
  let stars: TranslationCheck["stars"];
  if (ok) {
    feedback = diff.perfect
      ? "🎉 عالی! کلمه‌به‌کلمه درست نوشتی."
      : "✅ قبول است! فقط یک کلمهٔ کوچک را دقت کن.";
    stars = diff.perfect ? 3 : 2;
  } else if (diff.pct >= 60) {
    feedback = `💪 نزدیک بودی! این کلمه‌ها را درست کن: ${missing.join("، ") || "ترتیب جمله"}`;
    stars = 1;
  } else if (diff.pct >= 25) {
    feedback = "🙂 بخش‌هایی را درست نوشتی. کلمه‌های قرمز و زرد را ببین و دوباره تلاش کن.";
    stars = 1;
  } else {
    feedback = "🙂 اشکالی ندارد! «راهنما» را ببین یا پاسخ درست را بخوان و یک بار دیگر بنویس.";
    stars = 0;
  }

  return { ok, pct: Math.min(100, pct), tokens: diff.tokens, missing, feedback, stars };
}

/** راهنما: تعداد کلمه‌ها و حرف اول هر کلمه (مثلاً «I h__ a c__»). */
export function maskSentence(target: string): string {
  return tokenize(target)
    .map((w) =>
      w.replace(/^([^A-Za-z]*)([A-Za-z])([A-Za-z]*)(.*)$/, (_m, pre: string, first: string, rest: string, tail: string) =>
        pre + first + "_".repeat(rest.length) + tail
      )
    )
    .join(" ");
}
