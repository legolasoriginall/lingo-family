import { SEED_BOOKS } from "@/lib/family-data";
import StoriesClient from "./StoriesClient";

export default function Page() {
  return <StoriesClient books={SEED_BOOKS} />;
}
