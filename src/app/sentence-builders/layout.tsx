import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۸۳ الگوی جمله از A1 تا C1",
  description: "ترتیب کلمات، شرطی، مجهول، موصولی و وارونگی با فرمول و مثال.",
  openGraph: { title: "۸۳ الگوی جمله از A1 تا C1 | لینگو فمیلی", description: "ترتیب کلمات، شرطی، مجهول، موصولی و وارونگی با فرمول و مثال." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
