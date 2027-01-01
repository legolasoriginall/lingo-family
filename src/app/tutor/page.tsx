import { SEED_BOOKS } from "@/lib/family-data";
import TutorClient from "./TutorClient";

export default function Page() {
  return <TutorClient books={SEED_BOOKS} />;
}
