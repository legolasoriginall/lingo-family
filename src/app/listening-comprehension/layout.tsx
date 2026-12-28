import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "شنیدن و درک مطلب",
  description: "۷۲ متن از A1 تا C2 را فقط بشنو و به ۲۱۶ پرسش پاسخ بده.",
  openGraph: { title: "شنیدن و درک مطلب | لینگو فمیلی", description: "۷۲ متن از A1 تا C2 را فقط بشنو و به ۲۱۶ پرسش پاسخ بده." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
