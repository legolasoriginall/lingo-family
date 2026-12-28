import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "مکالمه‌های کوتاه روزمره",
  description: "گفت‌وگوهای کوتاه انگلیسی با ترجمهٔ فارسی و پخش صدا.",
  openGraph: { title: "مکالمه‌های کوتاه روزمره | لینگو فمیلی", description: "گفت‌وگوهای کوتاه انگلیسی با ترجمهٔ فارسی و پخش صدا." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
