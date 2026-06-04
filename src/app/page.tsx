import React from "react";
import JsonLd from "@/components/seo/JsonLd";
import { softwareApplicationSchema } from "@/lib/structured-data";
import ResponsiveHeroBanner from "@/components/ui/ResponsiveHeroBanner";
import ScrollSection from "@/components/ScrollSection";
import FeaturesSection from "@/components/FeaturesSection";
import ForensicIntelligenceSection from "@/components/sections/ForensicIntelligenceSection";
import TrustBar from "@/components/sections/TrustBar";
import DemoSection from "@/components/sections/DemoSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import CTASection from "@/components/sections/CTASection";
import StickyCTA from "@/components/layout/StickyCTA";

// ── Cinematic section wrapper ─────────────────────────────────────────────────
// Adds a top + bottom #030608 fade over every section so the whole page
// reads as one continuous dark scene instead of stacked boxes.
function CinematicWrap({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ position: "relative" }}>
      {children}
      <div
        aria-hidden="true"
        style={{
          position: "absolute", top: 0, left: 0, right: 0,
          height: "160px",
          background: "linear-gradient(to bottom, #030608, transparent)",
          pointerEvents: "none", zIndex: 10,
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute", bottom: 0, left: 0, right: 0,
          height: "160px",
          background: "linear-gradient(to top, #030608, transparent)",
          pointerEvents: "none", zIndex: 10,
        }}
      />
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────────────

export const metadata = {
  title: {
    absolute: "Clavo AI | Hiring Intelligence Platform for GCC Teams",
  },
  description:
    "Clavo AI helps hiring teams screen CVs, run AI interviews, generate 360 candidate reports, and make faster, smarter hiring decisions across GCC and Asia.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main style={{ margin: 0, padding: 0, background: "#030608" }}>
      <JsonLd data={softwareApplicationSchema} />
      {/* ── Hero Banner — handles its own bottom fade internally ─────────── */}
      <ResponsiveHeroBanner
        logoUrl="/clavo-logo-transparent.png"
        navLinks={[
          { label: "Pricing",     href: "/pricing" },
          { label: "Why Clavo",   href: "/about" },
          { label: "Free Report", href: "https://compliance.clavo-ai.com", external: true },
          { label: "Contact",     href: "/contact" },
          { label: "Privacy",     href: "/privacy" },
          { label: "Terms",       href: "/terms" },
        ]}
        ctaButtonText="Book Demo"
        ctaButtonHref="/book-demo"
        badgeLabel="New"
        badgeText="Multi-Country GCC Compliance Intelligence"
        title="#1 AI Hiring Intelligence"
        titleLine2="& Compliance Platform in GCC."
        description="Screen 500 CVs in 90 seconds. Conduct AI interviews 24/7. Track nationalization across 6 GCC countries. Map talent markets in real time. Smart notes for every interview. One platform. Zero penalty risk."
        primaryButtonText="Book Demo"
        primaryButtonHref="/book-demo"
        secondaryButtonText="Claim Your Free National Compliance Report"
        secondaryButtonHref="https://compliance.clavo-ai.com"
        partnersTitle="Trusted by innovative teams around the world"
        partners={[]}
      />

      {/* ── ScrollSection — handles its own top/bottom fades internally ───── */}
      <ScrollSection />

      {/* ── Features — Tabbed Spotlight ──────────────────────────────────── */}
      <CinematicWrap><FeaturesSection /></CinematicWrap>

      {/* ── Trust Bar ───────────────────────────────────────────────────── */}
      <CinematicWrap><TrustBar /></CinematicWrap>

      {/* ── Forensic Hiring Intelligence dashboard ───────────────────────── */}
      <CinematicWrap><ForensicIntelligenceSection /></CinematicWrap>

      {/* ── Demo Video ──────────────────────────────────────────────────── */}
      <CinematicWrap><DemoSection /></CinematicWrap>



      {/* ── Early Access Program ─────────────────────────────────────────── */}
      <CinematicWrap><TestimonialsSection /></CinematicWrap>

      {/* ── Final CTA ───────────────────────────────────────────────────── */}
      <CinematicWrap><CTASection /></CinematicWrap>

      {/* ── Sticky CTA — appears after 900px scroll ───────────────────────── */}
      <StickyCTA />
    </main>
  );
}
