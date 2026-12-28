import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "کاربرگ چاپی A4",
  description: "کاربرگ رونویسی، وصل‌کردن، جای خالی و دیکته با پاسخ‌نامه.",
  openGraph: { title: "کاربرگ چاپی A4 | لینگو فمیلی", description: "کاربرگ رونویسی، وصل‌کردن، جای خالی و دیکته با پاسخ‌نامه." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
