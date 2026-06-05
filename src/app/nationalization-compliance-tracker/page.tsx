import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, MapPin, Target, Search, Layers, Users, Gauge } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import CTASection from "@/components/sections/CTASection";
import StickyCTA from "@/components/layout/StickyCTA";
import { SITE_URL } from "@/lib/structured-data";

const PATH = "/nationalization-compliance-tracker";

// ─── Metadata ─────────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  // `absolute` bypasses the root layout's "%s | Clavo AI" template (avoids a doubled suffix).
  title: { absolute: "Nationalization Compliance Tracker for the GCC | Clavo AI" },
  description:
    "Clavo AI is the nationalization intelligence platform for the GCC — track Emiratization and Saudization, see which roles cause your compliance gap, and close it before penalties.",
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    siteName: "Clavo AI",
    title: "Nationalization Compliance Tracker for the GCC | Clavo AI",
    description:
      "Track nationalization compliance across the UAE, Saudi Arabia, Bahrain, Qatar, Kuwait & Oman — see where and why you're non-compliant, and how to close the gap.",
    url: PATH,
    images: [{ url: "/og-clavo-ai.png", width: 1536, height: 1024, alt: "Clavo AI — Nationalization Intelligence Platform" }],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nationalization Compliance Tracker for the GCC | Clavo AI",
    description:
      "The nationalization intelligence platform for the GCC — Emiratization, Saudization, penalty/gap visibility, and government-ready reports.",
    images: ["/og-clavo-ai.png"],
  },
};

// ─── Content data ─────────────────────────────────────────────────────────────
const SIGNALS = [
  { icon: MapPin, title: "Where you're non-compliant", body: "Pinpoints the country, entity, and quota that's short — not one blended number that hides the real exposure." },
  { icon: Search, title: "Why the gap exists", body: "Breaks the gap down by role family and headcount mix, so you understand what's actually moving the ratio." },
  { icon: Layers, title: "Which roles drive the gap", body: "Ranks the positions widening your gap, so workforce planning targets the roles that matter first." },
  { icon: Users, title: "Which candidates close it", body: "Surfaces national talent in your pipeline whose hire would improve your nationalization ratio." },
  { icon: Target, title: "How to close it in time", body: "Turns the gap into a prioritized hiring plan you can act on before review windows — not after." },
];

const COUNTRIES = [
  { flag: "🇦🇪", country: "United Arab Emirates", program: "Emiratization", system: "MOHRE · Nafis" },
  { flag: "🇸🇦", country: "Saudi Arabia", program: "Saudization (Nitaqat)", system: "HRSD · Qiwa" },
  { flag: "🇧🇭", country: "Bahrain", program: "Bahrainization", system: "LMRA" },
  { flag: "🇶🇦", country: "Qatar", program: "Qatarization", system: "Ministry of Labour" },
  { flag: "🇰🇼", country: "Kuwait", program: "Kuwaitization", system: "Public Authority for Manpower" },
  { flag: "🇴🇲", country: "Oman", program: "Omanization", system: "Ministry of Labour" },
];

const FAQ = [
  { q: "What is a nationalization compliance tracker?", a: "A nationalization compliance tracker is software that monitors your workforce against GCC nationalization programs in real time — showing your current rate per country and entity, the gap to target, and the hiring activity that moves it. Clavo AI goes further as a nationalization intelligence platform: it explains where and why you're non-compliant and which hires close the gap." },
  { q: "Which GCC countries does Clavo support?", a: "Clavo is built for all six GCC states: the United Arab Emirates (Emiratization), Saudi Arabia (Saudization / Nitaqat), Bahrain (Bahrainization), Qatar (Qatarization), Kuwait (Kuwaitization), and Oman (Omanization), in a single multi-country view." },
  { q: "How is this different from an ATS or HRIS?", a: "An ATS tracks applications and an HRIS stores headcount. Neither connects your nationalization position to the specific roles and candidates that change it. Clavo links compliance to hiring intelligence — so the number comes with a plan to improve it." },
  { q: "Does it show why we're non-compliant, not just the number?", a: "Yes. Clavo breaks the gap down by role family and headcount mix and ranks the positions widening it, so you can see the cause — not just the score." },
  { q: "Can it identify which candidates improve our nationalization ratio?", a: "Yes. Clavo highlights national talent already in your pipeline whose hire would improve your ratio, connecting AI screening and interviews to your compliance goals." },
  { q: "Does it support Emiratization and Saudization tracking?", a: "Yes — Emiratization (UAE) and Saudization / Nitaqat (Saudi Arabia) are first-class, alongside the other four GCC programs." },
  { q: "Can it export government-ready reports?", a: "Clavo is designed to produce structured, export-ready reporting aligned to GCC labor-platform formats. It is a workforce-intelligence tool, not a legal or government filing service — final submissions remain with your team." },
  { q: "Is the data real-time?", a: "Your nationalization position updates as your workforce and pipeline change, so the dashboard reflects your current state rather than a periodic snapshot." },
];

// ─── JSON-LD ──────────────────────────────────────────────────────────────────
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Nationalization Compliance Tracker", item: `${SITE_URL}${PATH}` },
  ],
};

// ─── Shared styles ────────────────────────────────────────────────────────────
const eyebrow = "text-[11px] font-semibold uppercase tracking-[0.2em] text-[#d4a017]";
const card = "rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6";
const goldText = {
  backgroundImage: "linear-gradient(135deg, #f0a500 0%, #fbbf24 45%, #c084fc 100%)",
};

export default function NationalizationComplianceTrackerPage() {
  return (
    <main
      className="relative min-h-screen overflow-x-hidden"
      style={{ background: "linear-gradient(180deg, #030608 0%, #050b14 40%, #030608 100%)" }}
    >
      <JsonLd data={[faqSchema, breadcrumbSchema]} />

      {/* Ambient glows */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full blur-3xl" style={{ background: "rgba(212,160,23,0.06)" }} />
        <div className="absolute right-1/4 top-1/2 h-96 w-96 rounded-full blur-3xl" style={{ background: "rgba(139,92,246,0.05)" }} />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="pt-28 text-xs text-white/40">
          <Link href="/" className="transition-colors hover:text-white/70">Home</Link>
          <span className="px-2">/</span>
          <span className="text-white/60">Nationalization Compliance Tracker</span>
        </nav>

        {/* ── HERO ──────────────────────────────────────────────────────── */}
        <section className="pb-16 pt-10 text-center">
          <p className={eyebrow}>Nationalization Intelligence + Hiring Intelligence</p>
          <h1 className="mx-auto mt-4 max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Nationalization Compliance Tracker{" "}
            <span className="bg-clip-text text-transparent" style={goldText}>for the GCC</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/55 sm:text-lg">
            Clavo AI is the nationalization intelligence platform for the UAE, Saudi Arabia, Bahrain,
            Qatar, Kuwait, and Oman. See where you stand, why the gap exists, and exactly how to close
            it — before penalty windows.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/book-demo" className="inline-flex items-center gap-2 rounded-full bg-[#d4a017] px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#f0a500]">
              Book a demo <ArrowRight size={16} />
            </Link>
            <a href="#dashboard" className="inline-flex items-center gap-2 rounded-full border border-white/[0.15] px-6 py-3 text-sm font-medium text-white/80 transition-colors hover:bg-white/[0.05]">
              See how it works
            </a>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[11px] text-white/40">
            <span>6 GCC countries</span><span>·</span><span>Emiratization &amp; Saudization</span><span>·</span><span>penalty &amp; gap visibility</span>
          </div>
        </section>

        {/* ── PROBLEM ───────────────────────────────────────────────────── */}
        <section className="border-t border-white/[0.06] py-16">
          <p className={`text-center ${eyebrow}`}>The problem</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Compliance tools tell you that you failed. Not why.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-center text-white/50">
            Across six GCC programs, every regulator counts headcount differently — and most teams
            stitch it together in spreadsheets. The gap only surfaces at review time, with no link
            between the number and the hiring decisions that move it.
          </p>
          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {[
              { t: "Fragmented by country", d: "Emiratization, Saudization, Bahrainization and more — each tracked in a different sheet, each with different rules." },
              { t: "Invisible until audit", d: "Exposure stays hidden until a review window, when there's little time left to act." },
              { t: "Disconnected from hiring", d: "The compliance number lives apart from the roles and candidates that could actually improve it." },
            ].map((x) => (
              <div key={x.t} className={card}>
                <h3 className="text-sm font-semibold text-white">{x.t}</h3>
                <p className="mt-2 text-sm text-white/50">{x.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── PENALTY / GAP VISIBILITY (5 signals) ─────────────────────── */}
        <section className="border-t border-white/[0.06] py-16">
          <p className={`text-center ${eyebrow}`}>Penalty &amp; gap visibility</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
            See the gap — and what&apos;s causing it
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-center text-white/50">
            Other tools stop at &ldquo;non-compliant.&rdquo; Clavo turns your GCC workforce compliance
            into five answers you can act on.
          </p>
          <div className="mt-10 grid gap-3 md:grid-cols-2 lg:grid-cols-5">
            {SIGNALS.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className={`${card} flex flex-col`}>
                  <div className="mb-3 flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#d4a017]/10 text-[#d4a017]"><Icon size={16} /></span>
                    <span className="text-[11px] font-mono text-white/30">0{i + 1}</span>
                  </div>
                  <h3 className="text-sm font-semibold text-white">{s.title}</h3>
                  <p className="mt-2 text-sm text-white/50">{s.body}</p>
                </div>
              );
            })}
          </div>
          <p className="mt-8 text-center">
            <Link href="/book-demo" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#d4a017] transition-colors hover:text-[#f0a500]">
              Map your gap with a demo <ArrowRight size={15} />
            </Link>
          </p>
        </section>

        {/* ── GCC COUNTRY COVERAGE (6 cards) ───────────────────────────── */}
        <section className="border-t border-white/[0.06] py-16">
          <p className={`text-center ${eyebrow}`}>Coverage</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Built for all six GCC nationalization programs
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-center text-white/50">
            One platform, one view — across every Gulf nationalization mandate and its labor system.
          </p>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {COUNTRIES.map((c) => (
              <div key={c.country} className={`${card} flex items-start gap-4`}>
                <span className="text-2xl leading-none" aria-hidden="true">{c.flag}</span>
                <div>
                  <h3 className="text-sm font-semibold text-white">{c.country}</h3>
                  <p className="mt-1 text-sm text-[#d4a017]">{c.program}</p>
                  <p className="mt-1 text-xs text-white/40">{c.system}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── NATIONALIZATION INTELLIGENCE DASHBOARD ───────────────────── */}
        <section id="dashboard" className="scroll-mt-24 border-t border-white/[0.06] py-16">
          <p className={`text-center ${eyebrow}`}>Nationalization Intelligence Platform</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Your nationalization command center
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-center text-white/50">
            Track your position across every GCC country, see the roles driving the gap, and act on
            the hires that close it — all in one place.
          </p>

          <div className={`${card} mt-10`} style={{ background: "rgba(255,255,255,0.02)" }}>
            <div className="mb-4 flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-widest text-white/35">Sample dashboard · illustrative</span>
              <Gauge size={16} className="text-[#d4a017]" />
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                "Live nationalization rate per country & entity",
                "Gap-to-target and the roles driving it",
                "Recommended national candidates in your pipeline",
                "Multi-country GCC dashboard in one view",
                "Benchmarking and pipeline forecasting",
                "Structured, export-ready reporting",
              ].map((t) => (
                <div key={t} className="flex items-start gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
                  <Check size={15} className="mt-0.5 shrink-0 text-[#d4a017]" />
                  <span className="text-sm text-white/70">{t}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[11px] text-white/30">
              Figures and tiles shown are illustrative product UI, not actual customer data or regulatory figures.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm">
            <Link href="/about" className="text-white/60 transition-colors hover:text-white">Our approach</Link>
            <span className="text-white/20">·</span>
            <Link href="/pricing" className="text-white/60 transition-colors hover:text-white">See plans</Link>
            <span className="text-white/20">·</span>
            <Link href="/book-demo" className="text-[#d4a017] transition-colors hover:text-[#f0a500]">Book a demo</Link>
          </div>
        </section>

        {/* ── FAQ ───────────────────────────────────────────────────────── */}
        <section className="border-t border-white/[0.06] py-16">
          <p className={`text-center ${eyebrow}`}>FAQ</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Nationalization compliance — answered
          </h2>
          <div className="mx-auto mt-10 max-w-3xl divide-y divide-white/[0.06]">
            {FAQ.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-sm font-medium text-white/90 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="text-[#d4a017] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-white/55">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>

      {/* ── CTA (reused) ─────────────────────────────────────────────────── */}
      <CTASection />
      <StickyCTA />
    </main>
  );
}
