import { SEED_BOOKS } from "@/lib/family-data";
import ListeningClient from "./ListeningClient";

export default function Page() {
  return <ListeningClient books={SEED_BOOKS} />;
}
