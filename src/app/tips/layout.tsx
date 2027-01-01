import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۳۹۰۱ نکتهٔ یادگیری زبان",
  description: "نکته‌های کوتاه در ۱۷۸ دسته از تلفظ و واژه تا کلاس و خودآموزی.",
  openGraph: { title: "۳۹۰۱ نکتهٔ یادگیری زبان | لینگو فمیلی", description: "نکته‌های کوتاه در ۱۷۸ دسته از تلفظ و واژه تا کلاس و خودآموزی." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
