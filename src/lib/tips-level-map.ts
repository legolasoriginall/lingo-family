import type { StudyTip } from "./study-tips";

/**
 * نقشهٔ سطح برای نکته‌ها: دسته‌های «🌱 نکته‌های سطح A1» تا «👑 نکته‌های سطح C1 و C2»
 * سطح خودشان را دارند؛ بقیه نکته‌هایی که واژهٔ سطح دارند (مثل «در A1…»، «برای B1»)
 * از متنشان سطح می‌گیرند. نکته‌ای که سطح ندارد در «همه» می‌ماند.
 */
export type TipLevel = "همه" | "A1" | "A2" | "B1" | "B2" | "C1-C2";

export const TIP_LEVELS: { key: TipLevel; fa: string }[] = [
  { key: "همه", fa: "همه" },
  { key: "A1", fa: "A1 — پایه" },
  { key: "A2", fa: "A2 — روزمره" },
  { key: "B1", fa: "B1 — مکالمه" },
  { key: "B2", fa: "B2 — روان" },
  { key: "C1-C2", fa: "C1–C2 — پیشرفته" },
];

const CAT_LEVEL: Record<string, TipLevel> = {
  "🌱 نکته‌های سطح A1": "A1",
  "🌿 نکته‌های سطح A2": "A2",
  "🚀 نکته‌های سطح B1": "B1",
  "🏆 نکته‌های سطح B2": "B2",
  "👑 نکته‌های سطح C1 و C2": "C1-C2",
};

/** سطح هر نکته: اول از دسته، بعد از واژه‌های سطح در عنوان/توضیح. */
export function tipLevelOf(t: StudyTip): TipLevel {
  const c = CAT_LEVEL[t.cat];
  if (c) return c;
  const text = t.t + " " + t.d;
  const m = text.match(/\b(A1|A2|B1|B2|C1|C2)\b/);
  if (m) return m[1].startsWith("C") ? "C1-C2" : (m[1] as TipLevel);
  return "همه";
}
