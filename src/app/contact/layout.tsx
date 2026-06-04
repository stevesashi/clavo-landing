import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — GCC Recruitment Platform",
  description:
    "Get in touch with Clavo AI about AI recruitment software, hiring intelligence, and Emiratization and Saudization compliance for the GCC.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
