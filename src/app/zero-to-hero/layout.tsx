import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "دورهٔ کامل صفر تا صد (A1 تا C2)",
  description: "۳۰ درس از پایه تا تسلط با نکته، مثال، تمرین و آزمون کوتاه برای هر درس.",
  openGraph: { title: "دورهٔ کامل صفر تا صد (A1 تا C2) | لینگو فمیلی", description: "۳۰ درس از پایه تا تسلط با نکته، مثال، تمرین و آزمون کوتاه برای هر درس." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
