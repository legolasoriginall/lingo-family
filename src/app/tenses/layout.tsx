import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۱۲ زمان انگلیسی",
  description: "فرمول مثبت، منفی و سؤالی، کاربرد، مثال و اشتباه رایج هر زمان.",
  openGraph: { title: "۱۲ زمان انگلیسی | لینگو فمیلی", description: "فرمول مثبت، منفی و سؤالی، کاربرد، مثال و اشتباه رایج هر زمان." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
