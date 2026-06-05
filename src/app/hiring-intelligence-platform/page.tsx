import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight, Check, X, Workflow, Brain, Activity, ShieldCheck,
  Sparkles, AlertTriangle, Target, IdCard,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import CTASection from "@/components/sections/CTASection";
import StickyCTA from "@/components/layout/StickyCTA";
import { SITE_URL } from "@/lib/structured-data";

const PATH = "/hiring-intelligence-platform";

// ─── Metadata ─────────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: { absolute: "Hiring Intelligence Platform for GCC Teams | Clavo AI" },
  description:
    "Clavo AI is a hiring intelligence platform — not an ATS. Understand candidates with hiring signals, candidate intelligence, compliance impact, and fit before the interview.",
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    siteName: "Clavo AI",
    title: "Hiring Intelligence Platform for GCC Teams | Clavo AI",
    description:
      "Most platforms help you process candidates. Clavo helps you understand them — hiring signals, candidate intelligence, hidden risk, and fit before the interview.",
    url: PATH,
    images: [{ url: "/og-clavo-ai.png", width: 1536, height: 1024, alt: "Clavo AI — Hiring Intelligence Platform" }],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hiring Intelligence Platform for GCC Teams | Clavo AI",
    description:
      "The intelligence layer before hiring decisions — candidate intelligence, hidden risk, compliance impact, and fit before the interview.",
    images: ["/og-clavo-ai.png"],
  },
};

// ─── Content data ─────────────────────────────────────────────────────────────
const ATS_DOES = [
  "Tracks what stage a candidate is in",
  "Stores applications and résumés",
  "Moves people through a pipeline",
  "Tells you where a candidate is",
];
const CLAVO_DOES = [
  "Reads fit, signals, and trajectory",
  "Surfaces hidden mis-hire risk",
  "Shows compliance impact of a hire",
  "Tells you who a candidate is",
];

const SIGNALS = [
  { icon: Activity, title: "Hiring signals", body: "Behavioral and performance signals a résumé never shows — extracted and structured for every candidate." },
  { icon: Brain, title: "Candidate intelligence", body: "A clear read on each person instead of a stack of PDFs to interpret by hand." },
  { icon: ShieldCheck, title: "Compliance impact", body: "How a given hire moves your GCC nationalization position — before you commit." },
  { icon: Sparkles, title: "Talent insights", body: "Strengths, trajectory, and how a candidate maps to the role you're actually hiring for." },
  { icon: AlertTriangle, title: "Hidden risk", body: "Flags the mis-hire risk a polished CV hides, so surprises don't show up after the offer." },
  { icon: Target, title: "Fit before interview", body: "A defensible fit read before you spend interview time — so panels focus on the right people." },
];

const FAQ = [
  { q: "What is a hiring intelligence platform?", a: "A hiring intelligence platform is the layer that helps you understand candidates before a decision — turning résumés, screens, and interviews into structured signals about fit, risk, and impact. It sits before and alongside your hiring workflow, rather than replacing it." },
  { q: "Is Clavo an ATS?", a: "No. An ATS is a system of record that tracks where a candidate is in your pipeline. Clavo is an intelligence layer that tells you who the candidate is — fit, signals, and risk. Clavo works alongside your existing ATS, not instead of it." },
  { q: "How is it different from a sourcing tool or a video-interview platform?", a: "Sourcing tools fill the top of the funnel and video tools record conversations. Neither interprets the candidate for you. Clavo turns screening and interviews into decision-ready intelligence — the read, not just the recording." },
  { q: "What candidate intelligence does Clavo surface?", a: "Hiring signals, a structured candidate read, talent insights, hidden mis-hire risk, fit before the interview, and the compliance impact of a hire — across the GCC." },
  { q: "Can it show fit before the interview?", a: "Yes. Clavo produces a fit read from screening so panels can prioritize the right candidates before spending interview time." },
  { q: "How does hiring intelligence connect to nationalization compliance?", a: "Every hire affects your GCC nationalization position. Clavo links candidate decisions to your Emiratization and Saudization standing, so compliance impact is visible at the point of decision. See the nationalization compliance tracker for detail." },
  { q: "What is the Talent Passport?", a: "The Talent Passport is the portable, structured profile Clavo builds for each candidate — the intelligence rolled up into one verified view you can trust across roles." },
  { q: "Does it replace recruiters?", a: "No. Clavo augments human judgment with intelligence — recruiters and hiring managers still make the call, with a clearer picture to make it." },
];

// ─── JSON-LD ──────────────────────────────────────────────────────────────────
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Hiring Intelligence Platform", item: `${SITE_URL}${PATH}` },
  ],
};

// ─── Shared styles ────────────────────────────────────────────────────────────
const eyebrow = "text-[11px] font-semibold uppercase tracking-[0.2em] text-[#d4a017]";
const card = "rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6";
const goldText = { backgroundImage: "linear-gradient(135deg, #f0a500 0%, #fbbf24 45%, #c084fc 100%)" };

export default function HiringIntelligencePlatformPage() {
  return (
    <main
      className="relative min-h-screen overflow-x-hidden"
      style={{ background: "linear-gradient(180deg, #030608 0%, #050b14 40%, #030608 100%)" }}
    >
      <JsonLd data={[faqSchema, breadcrumbSchema]} />

      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full blur-3xl" style={{ background: "rgba(212,160,23,0.06)" }} />
        <div className="absolute right-1/4 top-1/2 h-96 w-96 rounded-full blur-3xl" style={{ background: "rgba(139,92,246,0.05)" }} />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="pt-28 text-xs text-white/40">
          <Link href="/" className="transition-colors hover:text-white/70">Home</Link>
          <span className="px-2">/</span>
          <span className="text-white/60">Hiring Intelligence Platform</span>
        </nav>

        {/* ── HERO ──────────────────────────────────────────────────────── */}
        <section className="pb-16 pt-10 text-center">
          <p className={eyebrow}>The intelligence layer before hiring decisions</p>
          <h1 className="mx-auto mt-4 max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hiring Intelligence Platform{" "}
            <span className="bg-clip-text text-transparent" style={goldText}>for GCC Teams</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/55 sm:text-lg">
            Most hiring platforms help companies <em>process</em> candidates. Clavo helps companies{" "}
            <strong className="text-white/80">understand</strong> them — the signals, the risk, and the
            fit, before the decision is made.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/book-demo" className="inline-flex items-center gap-2 rounded-full bg-[#d4a017] px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#f0a500]">
              Book a demo <ArrowRight size={16} />
            </Link>
            <a href="#ats-vs-clavo" className="inline-flex items-center gap-2 rounded-full border border-white/[0.15] px-6 py-3 text-sm font-medium text-white/80 transition-colors hover:bg-white/[0.05]">
              See the difference
            </a>
          </div>
        </section>

        {/* ── PROBLEM ───────────────────────────────────────────────────── */}
        <section className="border-t border-white/[0.06] py-16">
          <p className={`text-center ${eyebrow}`}>The problem</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Hiring tools process candidates. They don&apos;t understand them.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-center text-white/50">
            Your ATS moves applicants through stages. Sourcing fills the funnel. Video tools record the
            interview. None of them tell you who&apos;s actually a fit, what the risk is, or the
            compliance impact — before you commit.
          </p>
        </section>

        {/* ── ATS vs CLAVO — the differentiator (visually prominent) ─────── */}
        <section id="ats-vs-clavo" className="scroll-mt-24 border-t border-white/[0.06] py-20">
          <p className={`text-center ${eyebrow}`}>ATS vs Clavo</p>
          <h2 className="mx-auto mt-4 max-w-4xl text-center text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            An ATS tells you <span className="text-white/50">where</span> a candidate is.
            <br className="hidden sm:block" />{" "}
            Clavo tells you <span className="bg-clip-text text-transparent" style={goldText}>who</span> they are.
          </h2>

          <div className="mt-12 grid items-stretch gap-4 md:grid-cols-[1fr_auto_1fr]">
            {/* ATS = Workflow */}
            <div className="rounded-3xl border border-white/[0.07] bg-white/[0.015] p-8">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.05] text-white/50"><Workflow size={18} /></span>
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/35">ATS</p>
                  <p className="text-lg font-semibold text-white/70">Workflow</p>
                </div>
              </div>
              <ul className="space-y-3">
                {ATS_DOES.map((t) => (
                  <li key={t} className="flex items-start gap-2.5 text-sm text-white/45">
                    <X size={15} className="mt-0.5 shrink-0 text-white/25" />{t}
                  </li>
                ))}
              </ul>
            </div>

            {/* divider */}
            <div className="flex items-center justify-center">
              <span className="rounded-full border border-white/[0.12] bg-[#030608] px-3 py-1 text-[11px] font-mono uppercase tracking-widest text-white/40">vs</span>
            </div>

            {/* Clavo = Intelligence (prominent, gold) */}
            <div
              className="relative rounded-3xl border-2 p-8"
              style={{ borderColor: "rgba(212,160,23,0.35)", background: "linear-gradient(160deg, rgba(212,160,23,0.06), rgba(192,132,252,0.04))", boxShadow: "0 0 60px rgba(212,160,23,0.10)" }}
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#d4a017]/15 text-[#d4a017]"><Brain size={18} /></span>
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#d4a017]/80">Clavo</p>
                  <p className="text-lg font-semibold text-white">Intelligence</p>
                </div>
              </div>
              <ul className="space-y-3">
                {CLAVO_DOES.map((t) => (
                  <li key={t} className="flex items-start gap-2.5 text-sm text-white/85">
                    <Check size={15} className="mt-0.5 shrink-0 text-[#d4a017]" />{t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* "Clavo is NOT" strip */}
          <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 text-center">
            <p className="text-sm text-white/55">
              Clavo is <span className="font-semibold text-white/80">not</span> an ATS, a job board, a
              sourcing tool, or a video-interview platform.
            </p>
            <p className="mt-2 text-sm text-white/80">
              It&apos;s the <span className="text-[#d4a017]">intelligence layer</span> that sits before the
              decision — and works alongside the tools you already run.
            </p>
          </div>
        </section>

        {/* ── CANDIDATE INTELLIGENCE (6 signals) ───────────────────────── */}
        <section className="border-t border-white/[0.06] py-16">
          <p className={`text-center ${eyebrow}`}>Candidate intelligence</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
            See what a résumé can&apos;t tell you
          </h2>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SIGNALS.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className={card}>
                  <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#d4a017]/10 text-[#d4a017]"><Icon size={17} /></span>
                  <h3 className="text-sm font-semibold text-white">{s.title}</h3>
                  <p className="mt-2 text-sm text-white/50">{s.body}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── TALENT PASSPORT ──────────────────────────────────────────── */}
        <section className="border-t border-white/[0.06] py-16">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <p className={eyebrow}>Talent Passport</p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Every candidate becomes a Talent Passport
              </h2>
              <p className="mt-5 text-white/55">
                The intelligence rolls up into one portable, structured profile per candidate — a
                verified view of fit, signals, and risk you can trust across roles, instead of
                re-reading a résumé every time.
              </p>
            </div>
            <div className={`${card} flex items-center gap-4`}>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#d4a017]/12 text-[#d4a017]"><IdCard size={22} /></span>
              <p className="text-sm text-white/60">
                One profile. Every signal. A candidate read your whole panel can act on — the output of
                Clavo&apos;s hiring intelligence.
              </p>
            </div>
          </div>
        </section>

        {/* ── NATIONALIZATION INTELLIGENCE ─────────────────────────────── */}
        <section className="border-t border-white/[0.06] py-16">
          <p className={`text-center ${eyebrow}`}>Nationalization Intelligence</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Hiring intelligence that knows your compliance impact
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-center text-white/50">
            Every hire moves your GCC nationalization position. Clavo connects candidate decisions to
            your Emiratization and Saudization standing — so compliance impact is part of the picture,
            not an afterthought.
          </p>
          <p className="mt-8 text-center">
            <Link href="/nationalization-compliance-tracker" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#d4a017] transition-colors hover:text-[#f0a500]">
              Explore the Nationalization Compliance Tracker <ArrowRight size={15} />
            </Link>
          </p>
        </section>

        {/* ── FAQ ───────────────────────────────────────────────────────── */}
        <section className="border-t border-white/[0.06] py-16">
          <p className={`text-center ${eyebrow}`}>FAQ</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Hiring intelligence — answered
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
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm">
            <Link href="/about" className="text-white/60 transition-colors hover:text-white">Our approach</Link>
            <span className="text-white/20">·</span>
            <Link href="/pricing" className="text-white/60 transition-colors hover:text-white">See plans</Link>
            <span className="text-white/20">·</span>
            <Link href="/book-demo" className="text-[#d4a017] transition-colors hover:text-[#f0a500]">Book a demo</Link>
          </div>
        </section>
      </div>

      {/* ── CTA (reused) ─────────────────────────────────────────────────── */}
      <CTASection />
      <StickyCTA />
    </main>
  );
}
