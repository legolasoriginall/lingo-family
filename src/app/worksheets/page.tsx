import { WORKSHEET_BOOK_SOURCES, WORKSHEET_PACK_SOURCES, WORKSHEET_SOURCES } from "@/lib/practice-data";
import WorksheetsClient from "./WorksheetsClient";

export default function Page() {
  return (
    <WorksheetsClient
      WORKSHEET_SOURCES={WORKSHEET_SOURCES}
      WORKSHEET_BOOK_SOURCES={WORKSHEET_BOOK_SOURCES}
      WORKSHEET_PACK_SOURCES={WORKSHEET_PACK_SOURCES}
    />
  );
}
