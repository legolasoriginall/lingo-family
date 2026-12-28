import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۱۰۳ قاعده و واژهٔ املا",
  description: "جمع‌بستن، ed و ing، حروف بی‌صدا و تفاوت بریتانیایی و آمریکایی.",
  openGraph: { title: "۱۰۳ قاعده و واژهٔ املا | لینگو فمیلی", description: "جمع‌بستن، ed و ing، حروف بی‌صدا و تفاوت بریتانیایی و آمریکایی." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
