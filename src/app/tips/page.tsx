import { ALL_TIPS, ALL_TIP_CATS } from "@/lib/study-tips-all";
import TipsClient from "./TipsClient";

export default function TipsPage() {
  return <TipsClient tips={ALL_TIPS} cats={ALL_TIP_CATS} />;
}
