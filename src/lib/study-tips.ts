import { dailySeed, seededPick } from "./advanced";
import studyTipsJson from "../../content/tips/study-tips.json";

export type StudyTip = { e: string; cat: string; t: string; d: string };

export const TIP_CATS = ["🗣️ مکالمه", "🎧 شنیداری", "📖 واژه", "🧠 گرامر", "📝 آزمون", "🔥 عادت و انگیزه", "🔤 تلفظ", "🚀 صفر تا صد"] as const;

export const STUDY_TIPS: StudyTip[] = studyTipsJson as StudyTip[];

export function tipOfDay(): StudyTip {
  const list = seededPick(STUDY_TIPS, 1, dailySeed() + "-tip");
  return list[0] ?? STUDY_TIPS[0];
}

export function randomTip(): StudyTip {
  return STUDY_TIPS[Math.floor(Math.random() * STUDY_TIPS.length)];
}

export function tipsByCat(cat: string): StudyTip[] {
  return STUDY_TIPS.filter((t) => t.cat === cat);
}
