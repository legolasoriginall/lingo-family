import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۱۵۲۷ نکتهٔ یادگیری زبان",
  description: "نکته‌های کوتاه در ۵۹ دسته از تلفظ و واژه تا کلاس و خودآموزی.",
  openGraph: { title: "۱۵۲۷ نکتهٔ یادگیری زبان | لینگو فمیلی", description: "نکته‌های کوتاه در ۵۹ دسته از تلفظ و واژه تا کلاس و خودآموزی." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
