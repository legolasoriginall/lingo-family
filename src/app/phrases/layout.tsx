import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۲۲۱ جملهٔ کاربردی",
  description: "جمله‌های روزمره در ۱۷ دسته با تلفظ و ترجمه.",
  openGraph: { title: "۲۲۱ جملهٔ کاربردی | لینگو فمیلی", description: "جمله‌های روزمره در ۱۷ دسته با تلفظ و ترجمه." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
