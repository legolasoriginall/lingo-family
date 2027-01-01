import { SEED_BOOKS } from "@/lib/family-data";
import PlacementClient from "./PlacementClient";

export default function Page() {
  return <PlacementClient books={SEED_BOOKS} />;
}
