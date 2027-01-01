import type { SeedBook } from "./family-types";
import { bookFromJson } from "./family-json";
import bookJson from "../../content/family/level-3.json";

export const LEVEL3_BOOK: SeedBook = bookFromJson(bookJson);
