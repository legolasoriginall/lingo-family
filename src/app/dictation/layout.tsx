import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "تمرین دیکتهٔ شنیداری",
  description: "۱۵۸۱ جمله را بشنو و بنویس؛ تصحیح کلمه‌به‌کلمه با دو لحجه و سه سرعت.",
  openGraph: { title: "تمرین دیکتهٔ شنیداری | لینگو فمیلی", description: "۱۵۸۱ جمله را بشنو و بنویس؛ تصحیح کلمه‌به‌کلمه با دو لحجه و سه سرعت." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
