import { SEED_BOOKS } from "@/lib/family-data";
import DictionaryClient from "./DictionaryClient";

export default function Page() {
  return <DictionaryClient books={SEED_BOOKS} />;
}
