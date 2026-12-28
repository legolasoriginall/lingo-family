import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "مأموریت روزانه",
  description: "واژه، جمله، اصطلاح، نکته و چالش پنج سؤالی هر روز با جایزه و استریک.",
  openGraph: { title: "مأموریت روزانه | لینگو فمیلی", description: "واژه، جمله، اصطلاح، نکته و چالش پنج سؤالی هر روز با جایزه و استریک." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
