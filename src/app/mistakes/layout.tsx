import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۱۵۸ اشتباه رایج فارسی‌زبان‌ها",
  description: "غلط را ببین، درست را یاد بگیر؛ با دلیل فارسی و نکته.",
  openGraph: { title: "۱۵۸ اشتباه رایج فارسی‌زبان‌ها | لینگو فمیلی", description: "غلط را ببین، درست را یاد بگیر؛ با دلیل فارسی و نکته." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
