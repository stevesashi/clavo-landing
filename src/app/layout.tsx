import type { Metadata } from "next";
import { Inter, Caveat, Instrument_Serif } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import ConditionalNavbar from "@/components/layout/ConditionalNavbar";
import IntroWrapper from "@/components/IntroWrapper";
import SmoothScroll from "@/components/SmoothScroll";
import JsonLd from "@/components/seo/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/structured-data";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

// Caveat — the handwritten font used by CreativePricing and sketch UI elements
const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-handwritten",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://clavo-ai.com"),
  title: {
    template: "%s | Clavo AI",
    default: "Clavo AI | Hiring Intelligence Platform",
  },
  description:
    "Clavo AI helps hiring teams screen CVs, run AI interviews, generate 360 candidate reports, and make faster, smarter hiring decisions across GCC and Asia.",
  openGraph: {
    title: "Clavo AI | Hiring Intelligence Platform for GCC Teams",
    description:
      "Screen CVs, run AI interviews, and turn every hiring decision into structured intelligence with Clavo AI.",
    url: "https://clavo-ai.com",
    siteName: "Clavo AI",
    images: [
      {
        url: "/og-clavo-ai.png",
        width: 1536,
        height: 1024,
        alt: "Clavo AI — Hiring Intelligence Platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Clavo AI | Hiring Intelligence Platform",
    description:
      "AI-powered CV screening, interviews, and 360 hiring intelligence for modern recruiting teams.",
    images: ["/og-clavo-ai.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // `dark` class enables Tailwind dark: variants site-wide (class-based dark mode)
    <html
      lang="en"
      className={`${inter.variable} ${caveat.variable} ${instrumentSerif.variable} dark relative`}
    >
      <head>
        {/* Preload hero background — eliminates the scanline reveal on first paint */}
        <link
          rel="preload"
          as="image"
          href="/solar-bg2.webp"
          type="image/webp"
          fetchPriority="high"
        />
      </head>
      <body>
        <JsonLd data={[organizationSchema, websiteSchema]} />
        <SmoothScroll />
        <ConditionalNavbar />
        <IntroWrapper>{children}</IntroWrapper>
        <Analytics />
      </body>
    </html>
  );
}