import { SEED_BOOKS } from "@/lib/family-data";
import ZeroToHeroClient from "./ZeroToHeroClient";

export default function Page() {
  return <ZeroToHeroClient books={SEED_BOOKS} />;
}
