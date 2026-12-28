import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "آزمون تعیین سطح رایگان",
  description: "آزمون کوتاه برای تعیین سطح CEFR و انتخاب کتاب مناسب.",
  openGraph: { title: "آزمون تعیین سطح رایگان | لینگو فمیلی", description: "آزمون کوتاه برای تعیین سطح CEFR و انتخاب کتاب مناسب." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
