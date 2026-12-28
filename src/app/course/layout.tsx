import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "دورهٔ ۱۲۰ گامی از صفر تا C1",
  description: "دوازده مرحله و ۱۲۰ گام با هدف سنجش‌پذیر، تمرین و پیگیری پیشرفت.",
  openGraph: { title: "دورهٔ ۱۲۰ گامی از صفر تا C1 | لینگو فمیلی", description: "دوازده مرحله و ۱۲۰ گام با هدف سنجش‌پذیر، تمرین و پیگیری پیشرفت." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
