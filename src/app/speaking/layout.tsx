import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "تمرین گفتار و تلفظ",
  description: "جمله را بلند بگو؛ میکروفون می‌شنود و کلمه‌به‌کلمه با اصل مقایسه می‌کند.",
  openGraph: { title: "تمرین گفتار و تلفظ | لینگو فمیلی", description: "جمله را بلند بگو؛ میکروفون می‌شنود و کلمه‌به‌کلمه با اصل مقایسه می‌کند." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
