import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "تمرین شنیداری",
  description: "جمله را بشنو و واژهٔ درست را انتخاب کن؛ سه سطح و سه سرعت.",
  openGraph: { title: "تمرین شنیداری | لینگو فمیلی", description: "جمله را بشنو و واژهٔ درست را انتخاب کن؛ سه سطح و سه سرعت." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
