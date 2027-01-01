import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۳۴۱ جملهٔ کاربردی",
  description: "جمله‌های روزمره در ۲۹ دسته با تلفظ و ترجمه.",
  openGraph: { title: "۳۴۱ جملهٔ کاربردی | لینگو فمیلی", description: "جمله‌های روزمره در ۲۹ دسته با تلفظ و ترجمه." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
