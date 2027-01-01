import { SEED_BOOKS } from "@/lib/family-data";
import GamesClient from "./GamesClient";

export default function Page() {
  return <GamesClient books={SEED_BOOKS} />;
}
