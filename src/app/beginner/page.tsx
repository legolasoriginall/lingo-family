import { SEED_BOOKS } from "@/lib/family-data";
import BeginnerClient from "./BeginnerClient";

export default function Page() {
  return <BeginnerClient books={SEED_BOOKS} />;
}
