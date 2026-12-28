import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۱۲۰ کلمهٔ ربط",
  description: "however، although، therefore و… با معنی، مثال و دسته‌بندی.",
  openGraph: { title: "۱۲۰ کلمهٔ ربط | لینگو فمیلی", description: "however، although، therefore و… با معنی، مثال و دسته‌بندی." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
