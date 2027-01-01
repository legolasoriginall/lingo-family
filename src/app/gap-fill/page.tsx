import { PRACTICE_SENTENCES, TRANSLATE_SENTENCES } from "@/lib/practice-data";
import GapFillClient from "./GapFillClient";

export default function Page() {
  return <GapFillClient practice={PRACTICE_SENTENCES} translate={TRANSLATE_SENTENCES} />;
}
