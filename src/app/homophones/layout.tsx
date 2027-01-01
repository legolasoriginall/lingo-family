import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۸۰ هم‌آوای انگلیسی",
  description: "واژه‌هایی که یک صدا دارند و املای متفاوت؛ با معنی و مثال.",
  openGraph: { title: "۸۰ هم‌آوای انگلیسی | لینگو فمیلی", description: "واژه‌هایی که یک صدا دارند و املای متفاوت؛ با معنی و مثال." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
