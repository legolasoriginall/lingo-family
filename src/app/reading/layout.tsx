import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۷۲ متن خواندنی A1 تا C2",
  description: "متن‌های کوتاه با ترجمه، واژه‌های کلیدی و ۲۱۶ پرسش درک مطلب.",
  openGraph: { title: "۷۲ متن خواندنی A1 تا C2 | لینگو فمیلی", description: "متن‌های کوتاه با ترجمه، واژه‌های کلیدی و ۲۱۶ پرسش درک مطلب." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
