import { STUDY_TIPS, TIP_CATS as BASE_TIP_CATS } from "./study-tips";
import { TIPS_KIDS_GOALS_CORE, KIDS_GOALS_TIP_CATS } from "./tips-kids-goals-core";
import { TIPS_ROUND33 } from "./tips-round33";
import { TIPS_ROUND34 } from "./tips-round34";
import { TIPS_ROUND35 } from "./tips-round35";
import { TIPS_ROUND36 } from "./tips-round36";
import { TIPS_ROUND37 } from "./tips-round37";
import { TIPS_ROUND38 } from "./tips-round38";
import { TIPS_ROUND39 } from "./tips-round39";
import { TIPS_ROUND40 } from "./tips-round40";
import { TIPS_ROUND41 } from "./tips-round41";
import { TIPS_ROUND42, ROUND42_TIP_CATS } from "./tips-round42";
import { TIPS_ROUND43, ROUND43_TIP_CATS } from "./tips-round43";
import { TIPS_ROUND45, ROUND45_TIP_CATS } from "./tips-round45";

export const EXTRA_TIP_CATS = [
  ...KIDS_GOALS_TIP_CATS,
  ...ROUND42_TIP_CATS,
  ...ROUND43_TIP_CATS,
  ...ROUND45_TIP_CATS,
] as const;

export const TIP_CATS = [...BASE_TIP_CATS, ...EXTRA_TIP_CATS] as const;

export const ALL_TIPS = [
  ...STUDY_TIPS,
  ...TIPS_KIDS_GOALS_CORE,
  ...TIPS_ROUND33,
  ...TIPS_ROUND34,
  ...TIPS_ROUND35,
  ...TIPS_ROUND36,
  ...TIPS_ROUND37,
  ...TIPS_ROUND38,
  ...TIPS_ROUND39,
  ...TIPS_ROUND40,
  ...TIPS_ROUND41,
  ...TIPS_ROUND42,
  ...TIPS_ROUND43,
  ...TIPS_ROUND45,
];

export function uniqueTips(tips: typeof ALL_TIPS) {
  const seen = new Set<string>();
  const out: typeof ALL_TIPS = [];
  for (const t of tips) {
    const key = t.t + "\u0001" + t.d;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(t);
  }
  return out;
}

export const TIPS = uniqueTips(ALL_TIPS);
