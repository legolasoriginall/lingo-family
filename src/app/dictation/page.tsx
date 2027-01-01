import { DICTATION_SENTENCES } from "@/lib/practice-data";
import DictationClient from "./DictationClient";

export default function Page() {
  return <DictationClient DICTATION_SENTENCES={DICTATION_SENTENCES} />;
}
