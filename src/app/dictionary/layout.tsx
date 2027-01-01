import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "دیکشنری تصویری فمیلی",
  description: "جست‌وجوی فارسی و انگلیسی در ۱۷۱۶ واژهٔ کتاب‌ها و بسته‌های موضوعی با تلفظ.",
  openGraph: { title: "دیکشنری تصویری فمیلی | لینگو فمیلی", description: "جست‌وجوی فارسی و انگلیسی در ۱۷۱۶ واژهٔ کتاب‌ها و بسته‌های موضوعی با تلفظ." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
