import { SEED_BOOKS } from "@/lib/family-data";
import MockExamClient from "./MockExamClient";

export default function Page() {
  return <MockExamClient books={SEED_BOOKS} />;
}
