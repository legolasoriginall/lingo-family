import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "مرجع گرامر انگلیسی",
  description: "گرامر ۹۰ درس Family and Friends با توضیح فارسی، مثال و آزمون.",
  openGraph: { title: "مرجع گرامر انگلیسی | لینگو فمیلی", description: "گرامر ۹۰ درس Family and Friends با توضیح فارسی، مثال و آزمون." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
