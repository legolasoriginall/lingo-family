import type { SeedBook } from "./family-types";
import { bookFromJson } from "./family-json";
import bookJson from "../../content/family/level-5.json";

export const LEVEL5_BOOK: SeedBook = bookFromJson(bookJson);
