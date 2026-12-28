import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۱۰۶ پیشوند، پسوند و ریشه",
  description: "ساخت واژه با پیشوند و پسوند و ریشه‌های پرکاربرد با مثال.",
  openGraph: { title: "۱۰۶ پیشوند، پسوند و ریشه | لینگو فمیلی", description: "ساخت واژه با پیشوند و پسوند و ریشه‌های پرکاربرد با مثال." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
