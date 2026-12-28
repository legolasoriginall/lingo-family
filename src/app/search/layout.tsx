import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "جست‌وجوی سراسری",
  description: "جست‌وجو در واژه‌ها، درس‌ها، گرامر، اصطلاح‌ها و موقعیت‌ها با یک کلید.",
  openGraph: { title: "جست‌وجوی سراسری | لینگو فمیلی", description: "جست‌وجو در واژه‌ها، درس‌ها، گرامر، اصطلاح‌ها و موقعیت‌ها با یک کلید." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
