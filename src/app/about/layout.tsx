import type { Metadata } from "next";

// Server layout shim — adds SEO metadata + canonical to the client `about` page
// without changing its content or design.
export const metadata: Metadata = {
  title: "About — AI Recruitment Software for the GCC",
  description:
    "Learn how Clavo AI builds hiring intelligence and a GCC recruitment platform with built-in Emiratization and Saudization compliance and nationalization tracking.",
  alternates: { canonical: "/about" },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
