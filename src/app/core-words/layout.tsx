import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "۶۱۲ واژهٔ طلایی انگلیسی",
  description: "شش باند واژه از پایه تا پیشرفته با تلفظ، معنی، مثال و برنامهٔ ۷۰ روزه.",
  openGraph: { title: "۶۱۲ واژهٔ طلایی انگلیسی | لینگو فمیلی", description: "شش باند واژه از پایه تا پیشرفته با تلفظ، معنی، مثال و برنامهٔ ۷۰ روزه." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
