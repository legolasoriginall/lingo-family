import { SEED_BOOKS } from "@/lib/family-data";
import JourneyClient from "./JourneyClient";

export default function Page() {
  return <JourneyClient books={SEED_BOOKS} />;
}
