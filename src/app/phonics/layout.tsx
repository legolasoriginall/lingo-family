import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "فونیکس و آهنگ‌ها",
  description: "صدای حروف، ترکیب‌ها و قواعد خواندن با مثال و آهنگ.",
  openGraph: { title: "فونیکس و آهنگ‌ها | لینگو فمیلی", description: "صدای حروف، ترکیب‌ها و قواعد خواندن با مثال و آهنگ." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
