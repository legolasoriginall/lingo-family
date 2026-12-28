import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۱۲۰ گفت‌وگوی روزمره",
  description: "پرسش و پاسخ‌های کوتاه روزمره در دوازده دسته از A1 تا B2.",
  openGraph: { title: "۱۲۰ گفت‌وگوی روزمره | لینگو فمیلی", description: "پرسش و پاسخ‌های کوتاه روزمره در دوازده دسته از A1 تا B2." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
