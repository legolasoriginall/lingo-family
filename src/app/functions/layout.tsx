import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "جمله‌های مؤدبانه در سه سطح",
  description: "۴۸ کارکرد زبانی با سه حالت رسمی، خنثی و خودمانی.",
  openGraph: { title: "جمله‌های مؤدبانه در سه سطح | لینگو فمیلی", description: "۴۸ کارکرد زبانی با سه حالت رسمی، خنثی و خودمانی." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
