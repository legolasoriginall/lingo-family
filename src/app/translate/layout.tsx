import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "تمرین ترجمهٔ فارسی به انگلیسی",
  description: "۲۱۷۲ جمله با تصحیح فوری، راهنمای حرف اول و بازخورد کلمه‌به‌کلمه.",
  openGraph: { title: "تمرین ترجمهٔ فارسی به انگلیسی | لینگو فمیلی", description: "۲۱۷۲ جمله با تصحیح فوری، راهنمای حرف اول و بازخورد کلمه‌به‌کلمه." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
