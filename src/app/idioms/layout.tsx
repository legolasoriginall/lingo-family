import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۲۴۴ اصطلاح و فعل عبارتی",
  description: "اصطلاح‌های انگلیسی با معنی فارسی، ترجمهٔ کلمه‌به‌کلمه و مثال صوتی.",
  openGraph: { title: "۲۴۴ اصطلاح و فعل عبارتی | لینگو فمیلی", description: "اصطلاح‌های انگلیسی با معنی فارسی، ترجمهٔ کلمه‌به‌کلمه و مثال صوتی." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
