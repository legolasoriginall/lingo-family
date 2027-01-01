import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "تمرین دیکتهٔ شنیداری",
  description: "۲۳۸۶ جمله را بشنو و بنویس؛ تصحیح کلمه‌به‌کلمه با دو لهجه و سه سرعت.",
  openGraph: { title: "تمرین دیکتهٔ شنیداری | لینگو فمیلی", description: "۲۳۸۶ جمله را بشنو و بنویس؛ تصحیح کلمه‌به‌کلمه با دو لهجه و سه سرعت." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
