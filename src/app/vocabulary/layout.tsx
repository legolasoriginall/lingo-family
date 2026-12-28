import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۴۸۳ واژهٔ موضوعی در ۴۷ بسته",
  description: "واژه‌نامهٔ موضوعی با تلفظ و مثال: حیوانات، آشپزخانه، سفر، فضا و…",
  openGraph: { title: "۴۸۳ واژهٔ موضوعی در ۴۷ بسته | لینگو فمیلی", description: "واژه‌نامهٔ موضوعی با تلفظ و مثال: حیوانات، آشپزخانه، سفر، فضا و…" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
