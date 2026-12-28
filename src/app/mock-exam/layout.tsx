import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "آزمون آزمایشی CEFR",
  description: "آزمون ۲۰ سؤالی در شش سطح A1 تا C2 با نمره، بازخورد مهارتی و پیشنهاد مطالعه.",
  openGraph: { title: "آزمون آزمایشی CEFR | لینگو فمیلی", description: "آزمون ۲۰ سؤالی در شش سطح A1 تا C2 با نمره، بازخورد مهارتی و پیشنهاد مطالعه." },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
