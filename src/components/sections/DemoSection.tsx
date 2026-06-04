"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Calendar, ArrowRight, ExternalLink } from "lucide-react";

const SPRING = { type: "spring", stiffness: 220, damping: 26 } as const;
const VIEWPORT = { once: false, amount: 0.3 } as const;

const EMBED_URL =
  "https://app.supademo.com/embed/cmp2c7nzr16aeoztgv8zgw34y?embed_v=2&utm_source=embed";
const DEMO_URL =
  "https://app.supademo.com/demo/cmp2c7nzr16aeoztgv8zgw34y?utm_source=link";

export default function DemoSection() {
  const shouldReduce = useReducedMotion();

  return (
    <section
      aria-labelledby="demo-heading"
      className="relative overflow-hidden py-28 px-4"
      style={{
        background:
          "radial-gradient(ellipse 80% 50% at 80% 30%, rgba(124,58,237,0.10) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 20% 80%, rgba(167,139,250,0.06) 0%, transparent 50%), #030608",
      }}
    >
      {/* Ambient orb */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div
          className="rounded-full"
          style={{
            width: 700,
            height: 700,
            background:
              "radial-gradient(circle, rgba(124,58,237,0.07) 0%, rgba(6,182,212,0.04) 50%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Header */}
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={SPRING}
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-purple-400/60">
            Product Demo
          </p>
          <h2
            id="demo-heading"
            className="text-4xl font-extrabold text-white sm:text-5xl md:text-6xl lg:text-7xl"
            style={{ lineHeight: 1.1, letterSpacing: "-0.02em" }}
          >
            See Clavo{" "}
            <span className="bg-gradient-to-r from-purple-300 to-cyan-300 bg-clip-text text-transparent">
              in action
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-white/42">
            Watch how Clavo screens CVs, runs AI interviews, and turns every
            hiring decision into structured intelligence.
          </p>
        </motion.div>

        {/* Supademo iframe — glassmorphism card */}
        <motion.div
          className="relative overflow-hidden rounded-3xl"
          style={{
            background: "rgba(8,4,22,0.88)",
            border: "1px solid rgba(124,58,237,0.30)",
            boxShadow:
              "0 0 0 1px rgba(212,175,55,0.07), 0 0 100px rgba(124,58,237,0.20), 0 0 50px rgba(212,175,55,0.06), 0 0 40px rgba(6,182,212,0.06), 0 12px 80px rgba(0,0,0,0.85)",
          }}
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={VIEWPORT}
          transition={{ ...SPRING, delay: 0.1 }}
        >
          {/* Top edge gold-purple glow line */}
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 z-10 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(212,175,55,0.45) 20%, rgba(124,58,237,0.85) 50%, rgba(212,175,55,0.45) 80%, transparent)",
            }}
          />

          {/* Gold corner halos */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 h-20 w-20"
            style={{
              background:
                "radial-gradient(circle at 0% 0%, rgba(212,175,55,0.12) 0%, transparent 70%)",
            }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 h-20 w-20"
            style={{
              background:
                "radial-gradient(circle at 100% 0%, rgba(212,175,55,0.12) 0%, transparent 70%)",
            }}
          />

          {/* Inner glassmorphism padding + nested rounded container */}
          <div className="p-3 sm:p-4">
            <div
              className="overflow-hidden rounded-2xl"
              style={{ background: "rgba(3,3,10,0.92)" }}
            >
              {/* Official Supademo embed structure — aspect-ratio 1.60 (16:10), max 80svh */}
              <div
                style={{
                  position: "relative",
                  boxSizing: "content-box",
                  maxHeight: "80svh",
                  width: "100%",
                  aspectRatio: "1.60",
                  padding: "40px 0",
                }}
              >
                <iframe
                  src={EMBED_URL}
                  loading="lazy"
                  title="Clavo AI Product Walkthrough"
                  allow="clipboard-write"
                  allowFullScreen
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    border: "none",
                  }}
                />
              </div>
            </div>
          </div>

          {/* Bottom edge glow */}
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(124,58,237,0.35) 40%, rgba(6,182,212,0.25) 60%, transparent)",
            }}
          />
        </motion.div>

        {/* Fallback — always visible for blocked-embed scenarios */}
        <motion.p
          className="mt-3 text-center text-xs text-white/25"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={VIEWPORT}
          transition={{ ...SPRING, delay: 0.35 }}
        >
          Demo not loading?{" "}
          <a
            href={DEMO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 transition-colors hover:text-white/50"
          >
            Open in new tab →
          </a>
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ ...SPRING, delay: 0.25 }}
        >
          {/* Primary — Book a Live Demo */}
          <motion.a
            href="/book-demo"
            aria-label="Book a live demo with the Clavo AI team"
            className="group relative inline-flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-400"
            style={{
              background: "linear-gradient(135deg, #7c3aed 0%, #0891b2 100%)",
              boxShadow: "0 0 20px rgba(124,58,237,0.4)",
              touchAction: "manipulation",
            }}
            whileHover={
              shouldReduce
                ? {}
                : { scale: 1.05, boxShadow: "0 0 32px rgba(124,58,237,0.6)" }
            }
            whileTap={shouldReduce ? {} : { scale: 0.97 }}
            transition={{ type: "spring", stiffness: 340, damping: 22 }}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full"
              style={{
                background:
                  "linear-gradient(160deg, rgba(255,255,255,0.14) 0%, transparent 60%)",
              }}
            />
            <Calendar size={15} aria-hidden="true" className="relative" />
            <span className="relative">Book a Live Demo</span>
          </motion.a>

          {/* Secondary — open full demo externally */}
          <motion.a
            href={DEMO_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Clavo interactive demo in a new tab"
            className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white/65 backdrop-blur transition-all duration-200 hover:border-white/20 hover:bg-white/[0.08] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/40"
            style={{ touchAction: "manipulation" }}
            whileHover={shouldReduce ? {} : { scale: 1.03 }}
            whileTap={shouldReduce ? {} : { scale: 0.97 }}
            transition={{ type: "spring", stiffness: 340, damping: 22 }}
          >
            <ExternalLink size={15} aria-hidden="true" />
            Open Full Demo
            <ArrowRight
              size={14}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
