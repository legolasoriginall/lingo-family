import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "برنامه‌ساز هفتگی",
  description: "برنامهٔ هفت‌روزه بر اساس هدف، وقت روزانه و سطح تو.",
  openGraph: { title: "برنامه‌ساز هفتگی | لینگو فمیلی", description: "برنامهٔ هفت‌روزه بر اساس هدف، وقت روزانه و سطح تو." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
