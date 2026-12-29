import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "تمرین تلفظ با صدا",
  description: "تشخیص گفتار مرورگر برای تمرین تلفظ کلمات انگلیسی.",
  openGraph: { title: "تمرین تلفظ با صدا | لینگو فمیلی", description: "تمرین تلفظ با تشخیص گفتار مرورگر." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}