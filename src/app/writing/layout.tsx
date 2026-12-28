import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "تمرین نوشتن با تصحیح فوری",
  description: "۱۰۰ موضوع از پایه تا پیشرفته با تصحیح لحظه‌ای و امتیاز.",
  openGraph: { title: "تمرین نوشتن با تصحیح فوری | لینگو فمیلی", description: "۱۰۰ موضوع از پایه تا پیشرفته با تصحیح لحظه‌ای و امتیاز." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
