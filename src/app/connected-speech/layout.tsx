import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۵۰ قاعدهٔ گفتار پیوسته و آهنگ",
  description: "وصل، حذف، همگونی و تکیه در انگلیسی با IPA و توضیح آمریکایی و بریتانیایی.",
  openGraph: { title: "۵۰ قاعدهٔ گفتار پیوسته و آهنگ | لینگو فمیلی", description: "وصل، حذف، همگونی و تکیه در انگلیسی با IPA و توضیح آمریکایی و بریتانیایی." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
