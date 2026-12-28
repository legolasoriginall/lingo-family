import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "فلش‌کارت هوشمند لایتنر",
  description: "۷۲۰ کارت واژهٔ کتاب‌ها با تکرار فاصله‌دار، تلفظ دو لحجه و جعبه‌های لایتنر.",
  openGraph: { title: "فلش‌کارت هوشمند لایتنر | لینگو فمیلی", description: "۷۲۰ کارت واژهٔ کتاب‌ها با تکرار فاصله‌دار، تلفظ دو لحجه و جعبه‌های لایتنر." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
