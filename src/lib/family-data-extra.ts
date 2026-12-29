import type { UnitExtra } from "./family-extra-starter";
import { EXTRA_STARTER } from "./family-extra-starter";
import { EXTRA_LEVEL1 } from "./family-extra-1";
import { EXTRA_LEVEL2 } from "./family-extra-2";
import { EXTRA_LEVEL3 } from "./family-extra-3";
import { EXTRA_LEVEL4 } from "./family-extra-4";
import { EXTRA_LEVEL5 } from "./family-extra-5";
import { EXTRA_LEVEL6 } from "./family-extra-6";

/** مکمل هر درس کتاب‌های فمیلی: +۴ واژه و +۲ عبارت (درس ماه‌های سطح ۲: +۶ واژه). */
export const FAMILY_EXTRAS: Record<string, Record<number, UnitExtra>> = {
  "starter": EXTRA_STARTER,
  "level-1": EXTRA_LEVEL1,
  "level-2": EXTRA_LEVEL2,
  "level-3": EXTRA_LEVEL3,
  "level-4": EXTRA_LEVEL4,
  "level-5": EXTRA_LEVEL5,
  "level-6": EXTRA_LEVEL6,
};