import { SEED_BOOKS } from "@/lib/family-data";
import GrammarClient from "./GrammarClient";

export default function Page() {
  return <GrammarClient books={SEED_BOOKS} />;
}
