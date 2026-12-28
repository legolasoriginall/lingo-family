import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "راهبردهای یادگیری زبان",
  description: "راهبردهای عملی برای حفظ واژه، تمرین گفتار و ادامهٔ مسیر.",
  openGraph: { title: "راهبردهای یادگیری زبان | لینگو فمیلی", description: "راهبردهای عملی برای حفظ واژه، تمرین گفتار و ادامهٔ مسیر." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
