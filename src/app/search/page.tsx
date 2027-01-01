import { SEED_BOOKS } from "@/lib/family-data";
import SearchClient from "./SearchClient";

export default function Page() {
  return <SearchClient books={SEED_BOOKS} />;
}
