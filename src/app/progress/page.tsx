import { SEED_BOOKS } from "@/lib/family-data";
import ProgressClient from "./ProgressClient";

export default function Page() {
  return <ProgressClient books={SEED_BOOKS} />;
}
