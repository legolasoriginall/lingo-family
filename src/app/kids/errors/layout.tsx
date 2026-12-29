import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "دفترچهٔ اشتباهات کودک",
  description: "واژه‌هایی که در آزمون و بازی کودکان اشتباه شدند، برای تمرین هدفمند.",
  openGraph: { title: "دفترچهٔ اشتباهات کودک | لینگو فمیلی", description: "تمرین هدفمند واژه‌های اشتباه‌شده." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}