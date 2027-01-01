import { SEED_BOOKS } from "@/lib/family-data";
import RoadmapClient from "./RoadmapClient";

export default function Page() {
  return <RoadmapClient books={SEED_BOOKS} />;
}
