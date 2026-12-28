import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "جدول قهرمانان هفته",
  description: "برترین‌های هفته بر اساس امتیاز و استریک.",
  openGraph: { title: "جدول قهرمانان هفته | لینگو فمیلی", description: "برترین‌های هفته بر اساس امتیاز و استریک." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
