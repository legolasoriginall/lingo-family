import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "بازی‌های واژگان",
  description: "چالش روزانه، به‌هم‌ریختگی، حافظه، املا و مسابقهٔ سرعتی با امتیاز.",
  openGraph: { title: "بازی‌های واژگان | لینگو فمیلی", description: "چالش روزانه، به‌هم‌ریختگی، حافظه، املا و مسابقهٔ سرعتی با امتیاز." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
