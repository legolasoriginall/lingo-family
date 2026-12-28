import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۳۶ قالب نوشتاری آماده",
  description: "ایمیل، نامه، رزومه، پاراگراف و انشای آیلتس با ساختار و چک‌لیست.",
  openGraph: { title: "۳۶ قالب نوشتاری آماده | لینگو فمیلی", description: "ایمیل، نامه، رزومه، پاراگراف و انشای آیلتس با ساختار و چک‌لیست." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
