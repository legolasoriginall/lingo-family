import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "پایهٔ کودکان — الفبا، اعداد، رنگ‌ها و…",
  description: "الفبا با تلفظ، اعداد، اعداد ترتیبی، رنگ‌ها، روزها و ماه‌ها، شکل‌ها، خانواده، مکالمهٔ پایه و شعرهای کوتاه — همه در یک‌جا.",
  openGraph: { title: "پایهٔ کودکان — الفبا، اعداد، رنگ‌ها و… | لینگو فمیلی", description: "الفبا با تلفظ، اعداد، اعداد ترتیبی، رنگ‌ها، روزها و ماه‌ها، شکل‌ها، خانواده، مکالمهٔ پایه و شعرهای کوتاه — همه در یک‌جا." },
};
export default function L({ children }: { children: React.ReactNode }) { return children; }
