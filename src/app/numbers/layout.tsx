import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "اعداد و رنگ‌ها به انگلیسی",
  description: "نام اعداد و رنگ‌ها با تلفظ و مثال برای کودکان.",
  openGraph: { title: "اعداد و رنگ‌ها به انگلیسی | لینگو فمیلی", description: "نام اعداد و رنگ‌ها با تلفظ و مثال برای کودکان." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
