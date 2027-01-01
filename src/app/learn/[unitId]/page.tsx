import { notFound } from "next/navigation";
import LearnClient from "./LearnClient";
import { buildLesson, loadBookForUnit, allLessonIds, lessonId } from "@/lib/lesson";

export async function generateStaticParams() {
  return (await allLessonIds()).map((unitId) => ({ unitId }));
}

export async function generateMetadata({ params }: { params: Promise<{ unitId: string }> }) {
  const { unitId } = await params;
  const book = await loadBookForUnit(unitId);
  const d = book ? buildLesson(book, unitId) : null;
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
  const book = await loadBookForUnit(unitId);
  const data = book ? buildLesson(book, unitId) : null;
  if (!book || !data) notFound();

  const nid = Number(unitId);
  const isSeedMode = nid >= 100;
  const starterIds = book.units.map((u) => String(lessonId(book.level, u.position)));
  const starterIdx = starterIds.indexOf(unitId);
  const prevId = isSeedMode ? undefined : starterIdx > 0 ? starterIds[starterIdx - 1] : undefined;
  const nextId = isSeedMode ? undefined : starterIdx >= 0 && starterIdx < starterIds.length - 1 ? starterIds[starterIdx + 1] : undefined;
  const pos = data.unit.position;
  const seedNav = isSeedMode
    ? {
        prev: pos > 1 ? book.level * 100 + (pos - 1) : undefined,
        next: pos < book.units.length ? book.level * 100 + (pos + 1) : undefined,
        bookSlug: book.slug,
      }
    : null;

  return <LearnClient unitId={unitId} initial={data} prevId={prevId} nextId={nextId} seedNav={seedNav} />;
}
