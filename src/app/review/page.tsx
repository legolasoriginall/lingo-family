import { SEED_BOOKS } from "@/lib/family-data";
import ReviewClient from "./ReviewClient";

export default function Page() {
  return <ReviewClient books={SEED_BOOKS} />;
}
