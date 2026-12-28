import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "مسیر کامل A1 تا C2",
  description: "شش ایستگاه از اولین کلمه تا تسلط با چالش ۳۰ روزه.",
  openGraph: { title: "مسیر کامل A1 تا C2 | لینگو فمیلی", description: "شش ایستگاه از اولین کلمه تا تسلط با چالش ۳۰ روزه." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
