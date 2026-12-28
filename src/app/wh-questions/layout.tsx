import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "کلمات پرسشی انگلیسی",
  description: "what، where، when، why و how با معنی و مثال.",
  openGraph: { title: "کلمات پرسشی انگلیسی | لینگو فمیلی", description: "what، where، when، why و how با معنی و مثال." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
