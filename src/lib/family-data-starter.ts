import type { SeedBook } from "./family-types";
import { bookFromJson } from "./family-json";
import bookJson from "../../content/family/starter.json";

export const STARTER_BOOK: SeedBook = bookFromJson(bookJson);
