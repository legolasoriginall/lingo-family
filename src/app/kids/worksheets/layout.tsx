import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "کاربرگ کودکان (چاپی)",
  description: "کاربرگ‌های چاپی برای رنگ‌ها، شکل‌ها، اعداد و خانواده — قابل چاپ و ذخیرهٔ PDF.",
  openGraph: { title: "کاربرگ کودکان (چاپی) | لینگو فمیلی", description: "کاربرگ‌های چاپی برای رنگ‌ها، شکل‌ها، اعداد و خانواده." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}