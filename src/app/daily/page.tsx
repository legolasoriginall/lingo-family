import { SEED_BOOKS } from "@/lib/family-data";
import DailyClient from "./DailyClient";

export default function Page() {
  return <DailyClient books={SEED_BOOKS} />;
}
