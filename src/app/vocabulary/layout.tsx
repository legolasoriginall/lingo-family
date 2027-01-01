import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۴۵۴ واژهٔ موضوعی در ۵۳ بسته",
  description: "واژه‌نامهٔ موضوعی با تلفظ و مثال: حیوانات، آشپزخانه، سفر، فضا و…",
  openGraph: { title: "۴۵۴ واژهٔ موضوعی در ۵۳ بسته | لینگو فمیلی", description: "واژه‌نامهٔ موضوعی با تلفظ و مثال: حیوانات، آشپزخانه، سفر، فضا و…" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
