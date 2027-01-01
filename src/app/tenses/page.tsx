import { SEED_BOOKS } from "@/lib/family-data";
import TensesClient from "./TensesClient";

export default function Page() {
  return <TensesClient books={SEED_BOOKS} />;
}
