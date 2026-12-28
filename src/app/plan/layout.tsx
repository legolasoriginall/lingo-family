import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "برنامهٔ ۳۰ روزه صفر تا صد",
  description: "برنامهٔ روزبه‌روز برای شروع انگلیسی از پایه.",
  openGraph: { title: "برنامهٔ ۳۰ روزه صفر تا صد | لینگو فمیلی", description: "برنامهٔ روزبه‌روز برای شروع انگلیسی از پایه." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
