import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "پنل مدیریت",
  description: "ابزار مدیریت محتوا و پر کردن دیتابیس لینگو فمیلی.",
  openGraph: { title: "پنل مدیریت | لینگو فمیلی", description: "ابزار مدیریت محتوا و پر کردن دیتابیس لینگو فمیلی." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
