import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۱۰۶ تفاوت آمریکایی و بریتانیایی",
  description: "واژه، املا، گرامر، تلفظ و فرهنگ با جملهٔ نمونه و شنیدن دو لهجه.",
  openGraph: { title: "۱۰۶ تفاوت آمریکایی و بریتانیایی | لینگو فمیلی", description: "واژه، املا، گرامر، تلفظ و فرهنگ با جملهٔ نمونه و شنیدن دو لهجه." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
