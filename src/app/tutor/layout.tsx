import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "استاد هوهو — معلم هوشمند",
  description: "معنی واژه، فعل عبارتی، وقت‌ها، گرامر، تصحیح جمله و آزمون در یک چت.",
  openGraph: { title: "استاد هوهو — معلم هوشمند | لینگو فمیلی", description: "معنی واژه، فعل عبارتی، وقت‌ها، گرامر، تصحیح جمله و آزمون در یک چت." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
