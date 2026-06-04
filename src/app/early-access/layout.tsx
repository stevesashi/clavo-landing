import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Early Access — Emiratization & Saudization Compliance Software",
  description:
    "Get early access to Clavo AI: AI recruitment software with a nationalization compliance tracker plus Emiratization and Saudization compliance for GCC hiring teams.",
  alternates: { canonical: "/early-access" },
};

export default function EarlyAccessLayout({ children }: { children: React.ReactNode }) {
  return children;
}
