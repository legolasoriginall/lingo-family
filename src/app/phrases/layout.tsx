import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۲۵۱ جملهٔ کاربردی",
  description: "جمله‌های روزمره در ۲۰ دسته با تلفظ و ترجمه.",
  openGraph: { title: "۲۵۱ جملهٔ کاربردی | لینگو فمیلی", description: "جمله‌های روزمره در ۲۰ دسته با تلفظ و ترجمه." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
