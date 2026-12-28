import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "راهنمای صفر تا صد انگلیسی",
  description: "مسیر شروع از الفبا تا مکالمه با گام‌های ساده برای مبتدی‌ها.",
  openGraph: { title: "راهنمای صفر تا صد انگلیسی | لینگو فمیلی", description: "مسیر شروع از الفبا تا مکالمه با گام‌های ساده برای مبتدی‌ها." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
