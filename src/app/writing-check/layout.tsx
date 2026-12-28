import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "تصحیح‌گر هوشمند نوشته",
  description: "متن انگلیسی بنویس؛ گرامر، املا و نقطه‌گذاری را با امتیاز تصحیح می‌کند.",
  openGraph: { title: "تصحیح‌گر هوشمند نوشته | لینگو فمیلی", description: "متن انگلیسی بنویس؛ گرامر، املا و نقطه‌گذاری را با امتیاز تصحیح می‌کند." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
