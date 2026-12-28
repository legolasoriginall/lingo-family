import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "تلفظ کامل انگلیسی",
  description: "قواعد تلفظ، آواها و تمرین صدا با دو لحجهٔ آمریکایی و بریتانیایی.",
  openGraph: { title: "تلفظ کامل انگلیسی | لینگو فمیلی", description: "قواعد تلفظ، آواها و تمرین صدا با دو لحجهٔ آمریکایی و بریتانیایی." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
