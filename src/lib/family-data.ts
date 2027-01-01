import type { SeedBook } from "./family-types";
import { STARTER_BOOK } from "./family-data-starter";
import { LEVEL1_BOOK } from "./family-data-level1";
import { LEVEL2_BOOK } from "./family-data-level2";
import { LEVEL3_BOOK } from "./family-data-level3";
import { LEVEL4_BOOK } from "./family-data-level4";
import { LEVEL5_BOOK } from "./family-data-level5";
import { LEVEL6_BOOK } from "./family-data-level6";

export type { SeedVocab, SeedQuestion, SeedUnit, SeedBook, UnitExtra } from "./family-types";

/** All 7 Family and Friends books, in level order. Each book already includes its extra words. */
export const SEED_BOOKS: SeedBook[] = [
  STARTER_BOOK,
  LEVEL1_BOOK,
  LEVEL2_BOOK,
  LEVEL3_BOOK,
  LEVEL4_BOOK,
  LEVEL5_BOOK,
  LEVEL6_BOOK,
];

/** Single book lookup by level. Use this when a page needs only one book. */
export function getBookByLevel(level: number): SeedBook | undefined {
  return SEED_BOOKS.find((b) => b.level === level);
}

/** Single book lookup by slug. */
export function getBookBySlug(slug: string): SeedBook | undefined {
  return SEED_BOOKS.find((b) => b.slug === slug);
}
