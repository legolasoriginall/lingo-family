import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۲۴۷ فعل عبارتی پرکاربرد",
  description: "معنی فارسی، مثال و حالت تمرین برای فعل‌های عبارتی رایج.",
  openGraph: { title: "۲۴۷ فعل عبارتی پرکاربرد | لینگو فمیلی", description: "معنی فارسی، مثال و حالت تمرین برای فعل‌های عبارتی رایج." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
