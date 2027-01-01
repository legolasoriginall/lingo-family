import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۸۰ متن خواندنی A1 تا C2",
  description: "متن‌های کوتاه با ترجمه، واژه‌های کلیدی و ۲۴۰ پرسش درک مطلب.",
  openGraph: { title: "۸۰ متن خواندنی A1 تا C2 | لینگو فمیلی", description: "متن‌های کوتاه با ترجمه، واژه‌های کلیدی و ۲۴۰ پرسش درک مطلب." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
