import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "آزمایشگاه تبدیل جمله",
  description: "۶۰ تمرین در مجهول‌سازی، نقل قول، شرطی، بازنویسی و ترکیب جمله.",
  openGraph: { title: "آزمایشگاه تبدیل جمله | لینگو فمیلی", description: "۶۰ تمرین در مجهول‌سازی، نقل قول، شرطی، بازنویسی و ترکیب جمله." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
