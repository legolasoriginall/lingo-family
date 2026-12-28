import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۳۲۱ هم‌نشینی پرکاربرد انگلیسی",
  description: "ترکیب‌های درست واژه‌ها مانند make a mistake و take a photo با معنی، مثال و نکتهٔ حفظی.",
  openGraph: { title: "۳۲۱ هم‌نشینی پرکاربرد انگلیسی | لینگو فمیلی", description: "ترکیب‌های درست واژه‌ها مانند make a mistake و take a photo با معنی، مثال و نکتهٔ حفظی." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
