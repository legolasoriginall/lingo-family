import type { SeedBook } from "./family-types";
import { bookFromJson } from "./family-json";
import bookJson from "../../content/family/level-6.json";

export const LEVEL6_BOOK: SeedBook = bookFromJson(bookJson);
