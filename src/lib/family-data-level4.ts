import type { SeedBook } from "./family-types";
import { bookFromJson } from "./family-json";
import bookJson from "../../content/family/level-4.json";

export const LEVEL4_BOOK: SeedBook = bookFromJson(bookJson);
