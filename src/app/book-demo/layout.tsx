import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Demo — Hiring Intelligence Platform",
  description:
    "Book a demo of Clavo AI's hiring intelligence platform: AI CV screening, AI video interviews, and built-in Emiratization and Saudization compliance for GCC teams.",
  alternates: { canonical: "/book-demo" },
};

export default function BookDemoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
