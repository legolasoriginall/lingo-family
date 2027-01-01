import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۹۸ موقعیت روزمره",
  description: "موقعیت‌های واقعی مانند رستوران و فرودگاه با جملهٔ انگلیسی و فارسی و پخش صدا.",
  openGraph: { title: "۹۸ موقعیت روزمره | لینگو فمیلی", description: "موقعیت‌های واقعی مانند رستوران و فرودگاه با جملهٔ انگلیسی و فارسی و پخش صدا." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
