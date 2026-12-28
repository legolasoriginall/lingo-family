import { notFound } from "next/navigation";
import LearnClient from "./LearnClient";
import { getLessonById, allLessonIds } from "@/lib/lesson";

export function generateStaticParams() {
  return allLessonIds().map((unitId) => ({ unitId }));
}

export async function generateMetadata({ params }: { params: Promise<{ unitId: string }> }) {
  const { unitId } = await params;
  const d = getLessonById(unitId);
  // The root layout adds " | لینگو فمیلی" through its title template,
  // so the page title must not repeat the site name.
  if (!d) return { title: "درس پیدا نشد" };
  const title = `${d.unit.titleFa} — ${d.unit.titleEn} (${d.book.titleFa})`;
  const description = `درس «${d.unit.titleFa}» از ${d.book.titleFa}: واژه‌های تصویری، داستان مصور با ترجمه، گرامر و آزمون.`;
  return {
    title,
    description,
    openGraph: { title: `${title} | لینگو فمیلی`, description },
  };
}

export default async function LearnPage({ params }: { params: Promise<{ unitId: string }> }) {
  const { unitId } = await params;
  const data = getLessonById(unitId);
  if (!data) notFound();
  return <LearnClient unitId={unitId} initial={data} />;
}
