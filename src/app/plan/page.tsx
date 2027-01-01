import { SEED_BOOKS } from "@/lib/family-data";
import { build30DayPlan } from "@/lib/plan30";
import PlanClient from "./PlanClient";

export default function Page() {
  return <PlanClient days={build30DayPlan(SEED_BOOKS)} />;
}
