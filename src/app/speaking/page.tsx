import { PRACTICE_SENTENCES } from "@/lib/practice-data";
import SpeakingClient from "./SpeakingClient";

export default function Page() {
  return <SpeakingClient PRACTICE_SENTENCES={PRACTICE_SENTENCES} />;
}
