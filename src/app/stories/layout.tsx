import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۹۰ داستان مصور",
  description: "داستان‌های Family and Friends با متن انگلیسی، ترجمهٔ فارسی و تصویر.",
  openGraph: { title: "۹۰ داستان مصور | لینگو فمیلی", description: "داستان‌های Family and Friends با متن انگلیسی، ترجمهٔ فارسی و تصویر." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
