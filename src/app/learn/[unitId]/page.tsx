import { notFound } from "next/navigation";
import LearnClient from "./LearnClient";
import { getLessonById, allLessonIds } from "@/lib/lesson";

export function generateStaticParams() {
  return allLessonIds().map((unitId) => ({ unitId }));
}

export async function generateMetadata({ params }: { params: Promise<{ unitId: string }> }) {
  const { unitId } = await params;
  const d = getLessonById(unitId);
  if (!d) return { title: "درس پیدا نشد | لینگو فمیلی" };
  return {
    title: `${d.unit.titleFa} | لینگو فمیلی`,
    description: `${d.unit.titleEn} — ${d.book.titleFa}: واژه، داستان مصور، گرامر و آزمون`,
  };
}

export default async function LearnPage({ params }: { params: Promise<{ unitId: string }> }) {
  const { unitId } = await params;
  const data = getLessonById(unitId);
  if (!data) notFound();
  return <LearnClient unitId={unitId} initial={data} />;
}
