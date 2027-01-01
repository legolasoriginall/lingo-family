import type { SeedBook } from "./family-types";
import { bookFromJson } from "./family-json";
import bookJson from "../../content/family/level-2.json";

export const LEVEL2_BOOK: SeedBook = bookFromJson(bookJson);
