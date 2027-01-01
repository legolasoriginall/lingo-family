import { TRANSLATE_SENTENCES } from "@/lib/practice-data";
import TranslateClient from "./TranslateClient";

export default function Page() {
  return <TranslateClient TRANSLATE_SENTENCES={TRANSLATE_SENTENCES} />;
}
