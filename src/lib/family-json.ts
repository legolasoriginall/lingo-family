import { asset } from "./asset";
import type { SeedBook } from "./family-types";

/** Turn a book record from content/family/*.json into the typed SeedBook shape. */
export function bookFromJson(raw: unknown): SeedBook {
  const b = raw as SeedBook;
  return {
    ...b,
    cover: asset(b.cover),
    units: b.units.map((u) => ({ ...u, image: asset(u.image) })),
  };
}
