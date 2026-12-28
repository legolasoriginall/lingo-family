import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۷۹ الگوی فعل",
  description: "enjoy doing یا want to do؛ با مثال و نکتهٔ معنی.",
  openGraph: { title: "۷۹ الگوی فعل | لینگو فمیلی", description: "enjoy doing یا want to do؛ با مثال و نکتهٔ معنی." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
