import { KIDS_ALPHABET, KIDS_COLORS, KIDS_NUMBERS, KIDS_FAMILY } from "./kids";
import { VIDEO_LESSONS_MORE } from "./video-lessons-more";
import { VIDEO_LESSONS_ROUND44 } from "./video-lessons-round44";

// ... (existing base lessons remain unchanged) ...

// قسمت‌های تازه (دور ۴۳ و ۴۴)
VIDEO_LESSONS.push(...VIDEO_LESSONS_MORE, ...VIDEO_LESSONS_ROUND44);

export const VIDEO_TOTAL_STEPS = VIDEO_LESSONS.reduce((n, v) => n + v.steps.length, 0);
