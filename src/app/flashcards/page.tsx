import { SEED_BOOKS } from "@/lib/family-data";
import FlashcardsClient from "./FlashcardsClient";

export default function Page() {
  return <FlashcardsClient books={SEED_BOOKS} />;
}
