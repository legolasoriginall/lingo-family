import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۶۰ مأموریت «من می‌توانم» A1 تا C2",
  description: "مأموریت‌های سطح‌بندی‌شده در پنج مهارت با چک‌لیست، نمونه جمله و امتیاز.",
  openGraph: { title: "۶۰ مأموریت «من می‌توانم» A1 تا C2 | لینگو فمیلی", description: "مأموریت‌های سطح‌بندی‌شده در پنج مهارت با چک‌لیست، نمونه جمله و امتیاز." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
