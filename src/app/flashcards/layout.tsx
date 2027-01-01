import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "فلش‌کارت هوشمند لایتنر",
  description: "کارت‌های واژهٔ کتاب‌ها، بسته‌ها و دورهٔ صفر تا صد با تکرار فاصله‌دار، تلفظ دو لهجه و جعبه‌های لایتنر.",
  openGraph: { title: "فلش‌کارت هوشمند لایتنر | لینگو فمیلی", description: "کارت‌های واژهٔ کتاب‌ها، بسته‌ها و دورهٔ صفر تا صد با تکرار فاصله‌دار، تلفظ دو لهجه و جعبه‌های لایتنر." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
