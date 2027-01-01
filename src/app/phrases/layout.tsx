import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۲۸۱ جملهٔ کاربردی",
  description: "جمله‌های روزمره در ۲۳ دسته با تلفظ و ترجمه.",
  openGraph: { title: "۲۸۱ جملهٔ کاربردی | لینگو فمیلی", description: "جمله‌های روزمره در ۲۳ دسته با تلفظ و ترجمه." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
