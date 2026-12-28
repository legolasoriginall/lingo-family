import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "نقشه راه صفر تا صد انگلیسی",
  description: "هشت مرحله از الفبا تا مکالمهٔ روان به‌همراه ۱۰۰ واژهٔ اول.",
  openGraph: { title: "نقشه راه صفر تا صد انگلیسی | لینگو فمیلی", description: "هشت مرحله از الفبا تا مکالمهٔ روان به‌همراه ۱۰۰ واژهٔ اول." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
