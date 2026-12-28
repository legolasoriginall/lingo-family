import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۱۶۲ جملهٔ کاربردی",
  description: "جمله‌های روزمره در ۱۱ دسته با تلفظ و ترجمه.",
  openGraph: { title: "۱۶۲ جملهٔ کاربردی | لینگو فمیلی", description: "جمله‌های روزمره در ۱۱ دسته با تلفظ و ترجمه." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
