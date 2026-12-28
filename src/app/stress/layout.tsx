import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "تکیه و آهنگ صدا",
  description: "قواعد تکیهٔ واژه و آهنگ جمله با مثال و علامت‌گذاری.",
  openGraph: { title: "تکیه و آهنگ صدا | لینگو فمیلی", description: "قواعد تکیهٔ واژه و آهنگ جمله با مثال و علامت‌گذاری." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
