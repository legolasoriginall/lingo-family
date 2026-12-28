import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۲۲۱ واژهٔ آکادمیک و حرفه‌ای",
  description: "واژه‌های آکادمیک در ۸ زمینه با تعریف انگلیسی، مثال، هم‌نشینی و خانوادهٔ واژه.",
  openGraph: { title: "۲۲۱ واژهٔ آکادمیک و حرفه‌ای | لینگو فمیلی", description: "واژه‌های آکادمیک در ۸ زمینه با تعریف انگلیسی، مثال، هم‌نشینی و خانوادهٔ واژه." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
