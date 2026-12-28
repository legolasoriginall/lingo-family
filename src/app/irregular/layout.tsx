import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۱۵۲ فعل بی‌قاعده",
  description: "سه شکل فعل، معنی و الگوی صرف با تمرین.",
  openGraph: { title: "۱۵۲ فعل بی‌قاعده | لینگو فمیلی", description: "سه شکل فعل، معنی و الگوی صرف با تمرین." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
