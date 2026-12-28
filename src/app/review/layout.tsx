import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "آزمون جامع و مرور",
  description: "آزمون ترکیبی از همهٔ ۹۰ درس با انتخاب کتاب و تعداد سؤال.",
  openGraph: { title: "آزمون جامع و مرور | لینگو فمیلی", description: "آزمون ترکیبی از همهٔ ۹۰ درس با انتخاب کتاب و تعداد سؤال." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
