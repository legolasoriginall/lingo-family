import type { SeedBook } from "./family-types";
import { bookFromJson } from "./family-json";
import bookJson from "../../content/family/level-1.json";

export const LEVEL1_BOOK: SeedBook = bookFromJson(bookJson);
