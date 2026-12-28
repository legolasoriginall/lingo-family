import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "صفت‌های پرکاربرد انگلیسی",
  description: "صفت‌های رایج انگلیسی با معنی فارسی، مثال و تلفظ برای توصیف افراد و چیزها.",
  openGraph: { title: "صفت‌های پرکاربرد انگلیسی | لینگو فمیلی", description: "صفت‌های رایج انگلیسی با معنی فارسی، مثال و تلفظ برای توصیف افراد و چیزها." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
