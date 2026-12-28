import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۲۸ روش یادگیری زبان",
  description: "روش‌های مؤثر یادگیری با دلیل، گام‌ها، زمان لازم و اشتباه رایج.",
  openGraph: { title: "۲۸ روش یادگیری زبان | لینگو فمیلی", description: "روش‌های مؤثر یادگیری با دلیل، گام‌ها، زمان لازم و اشتباه رایج." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
