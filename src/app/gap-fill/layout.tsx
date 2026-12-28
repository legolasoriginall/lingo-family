import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "تمرین جای خالی",
  description: "واژهٔ درست را در بافت جمله انتخاب کن؛ با سرنخ، ترجمه و پخش صدا.",
  openGraph: { title: "تمرین جای خالی | لینگو فمیلی", description: "واژهٔ درست را در بافت جمله انتخاب کن؛ با سرنخ، ترجمه و پخش صدا." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
