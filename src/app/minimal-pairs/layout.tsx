import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۵۲ جفت صدای مشابه",
  description: "p/b، v/w، th/s و… برای فارسی‌زبانان با جای زبان و تمرین شنیداری.",
  openGraph: { title: "۵۲ جفت صدای مشابه | لینگو فمیلی", description: "p/b، v/w، th/s و… برای فارسی‌زبانان با جای زبان و تمرین شنیداری." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
