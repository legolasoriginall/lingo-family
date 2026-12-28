import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "داشبورد پیشرفت من",
  description: "امتیاز، استریک، مدال‌ها و درصد تسلط هر کتاب.",
  openGraph: { title: "داشبورد پیشرفت من | لینگو فمیلی", description: "امتیاز، استریک، مدال‌ها و درصد تسلط هر کتاب." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
