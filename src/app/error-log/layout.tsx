import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "دفتر اشتباهات من",
  description: "اشتباه‌های خودت را ذخیره کن و با مرور فاصله‌دار تا تسلط تمرین کن.",
  openGraph: { title: "دفتر اشتباهات من | لینگو فمیلی", description: "اشتباه‌های خودت را ذخیره کن و با مرور فاصله‌دار تا تسلط تمرین کن." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
