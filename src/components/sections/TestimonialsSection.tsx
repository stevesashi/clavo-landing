"use client";

import { useRef, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Flame, Users, Lock, Layers, Globe2 } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const SPRING = { type: "spring", stiffness: 220, damping: 26 } as const;
const VIEWPORT = { once: false, amount: 0.25 } as const;

// ── Founder benefit cards ─────────────────────────────────────────────────────
const FOUNDER_CARDS = [
  {
    icon: Users,
    color: "#a78bfa",
    title: "Private implementation support",
    body: "Your team gets dedicated onboarding from the Clavo team — not a help desk queue.",
  },
  {
    icon: Lock,
    color: "#f0a500",
    title: "Founder pricing locked in",
    body: "Secure $999/month as a founding company. Standard price is $1,499/month after the first 7 spots are filled.",
  },
  {
    icon: Layers,
    color: "#c084fc",
    title: "Product roadmap access",
    body: "Influence the features we build next. Founder companies get a direct line to the product team.",
  },
  {
    icon: Globe2,
    color: "#6ee7b7",
    title: "GCC compliance workflow setup",
    body: "We configure your Nafis, Nitaqat, and nationalization dashboards with you from day one.",
  },
];

// ── Root ──────────────────────────────────────────────────────────────────────
export default function TestimonialsSection() {
  const starsCanvasRef = useRef<HTMLCanvasElement>(null);
  const shouldReduce = useReducedMotion();

  useEffect(() => {
    const canvas = starsCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const stars = Array.from({ length: 12 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 1.5 + 0.5,
      speedY: (Math.random() - 0.5) * 0.15,
      speedX: (Math.random() - 0.5) * 0.1,
      opacity: Math.random() * 0.6 + 0.1,
      twinkleSpeed: Math.random() * 0.02 + 0.005,
      twinklePhase: Math.random() * Math.PI * 2,
    }));

    let animId: number;
    let frame = 0;
    let lastTime = 0;
    const frameInterval = 1000 / 30;

    const animate = (currentTime: number) => {
      frame++;
      if (currentTime - lastTime >= frameInterval) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        stars.forEach((s) => {
          s.y += s.speedY;
          s.x += s.speedX;
          if (s.y < 0) s.y = canvas.height;
          if (s.y > canvas.height) s.y = 0;
          if (s.x < 0) s.x = canvas.width;
          if (s.x > canvas.width) s.x = 0;
          const twinkle = Math.sin(frame * s.twinkleSpeed + s.twinklePhase);
          const currentOpacity = s.opacity * (0.5 + twinkle * 0.5);
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(200,180,255,${currentOpacity})`;
          ctx.fill();
          if (s.size > 1) {
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.size * 3, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(167,139,250,${currentOpacity * 0.15})`;
            ctx.fill();
          }
        });
        lastTime = currentTime;
      }
      animId = requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { animId = requestAnimationFrame(animate); }
        else { cancelAnimationFrame(animId); }
      },
      { threshold: 0.1 }
    );
    observer.observe(canvas);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section
      aria-labelledby="early-access-heading"
      className="relative overflow-hidden py-28 px-4"
    >
      {/* Background image */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", zIndex: 0 }}>
        <img
          src="/solar-bg3.jpg"
          alt=""
          style={{
            width: "100%", height: "100%",
            objectFit: "cover", objectPosition: "center",
            animation: "kenBurnsTestimonials 48s ease-in-out infinite",
          }}
        />
      </div>

      {/* Purple tint overlay */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 1,
        pointerEvents: "none",
        background: "linear-gradient(135deg, rgba(88,28,220,0.55) 0%, rgba(124,58,237,0.45) 40%, rgba(167,139,250,0.35) 70%, rgba(196,181,253,0.2) 100%)",
        mixBlendMode: "color" as React.CSSProperties["mixBlendMode"],
      }} />

      {/* Dark overlay */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 2,
        background: "linear-gradient(to bottom, rgba(3,6,8,0.88) 0%, rgba(3,6,8,0.75) 40%, rgba(3,6,8,0.75) 60%, rgba(3,6,8,0.88) 100%)",
        pointerEvents: "none",
      }} />

      {/* Glow pulse */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 3,
        pointerEvents: "none",
        background: "radial-gradient(ellipse at 30% 50%, rgba(139,92,246,0.10) 0%, transparent 55%)",
        animation: "glowPulseTestimonials 8s ease-in-out infinite",
      }} />

      {/* Floating star particles */}
      <canvas
        ref={starsCanvasRef}
        aria-hidden="true"
        style={{
          position: "absolute", inset: 0,
          width: "100%", height: "100%",
          pointerEvents: "none", zIndex: 5,
        }}
      />

      {/* Top seamless fade */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0,
        height: 200, zIndex: 4,
        background: "linear-gradient(to bottom, #030608, transparent)",
        pointerEvents: "none",
      }} />

      {/* Bottom seamless fade */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0,
        height: 200, zIndex: 4,
        background: "linear-gradient(to top, #030608, transparent)",
        pointerEvents: "none",
      }} />

      <div className="relative z-10 mx-auto max-w-5xl">

        {/* ── Section header ── */}
        <AnimatedSection>
          <div className="mb-14 text-center">

            {/* Badge */}
            <div
              className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-1.5"
              style={{ borderColor: "rgba(240,165,0,0.32)", background: "rgba(240,165,0,0.08)" }}
            >
              <Flame size={12} style={{ color: "#f0a500" }} aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#f0a500" }}>
                Early Access Program
              </span>
            </div>

            <h2
              id="early-access-heading"
              className="text-4xl font-extrabold text-white sm:text-5xl md:text-6xl"
              style={{ lineHeight: 1.1, letterSpacing: "-0.02em" }}
            >
              Now onboarding the{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: "linear-gradient(135deg, #f0a500 0%, #fbbf24 40%, #c084fc 100%)" }}
              >
                first 7 founder companies
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/45">
              Join Clavo AI before public rollout and help shape the GCC hiring intelligence platform built for AI screening, recruiter co-pilot workflows, and nationalization compliance.
            </p>
          </div>
        </AnimatedSection>

        {/* ── Benefit cards ── */}
        <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {FOUNDER_CARDS.map(({ icon: Icon, color, title, body }, i) => (
            <AnimatedSection key={title} delay={0.08 + i * 0.1} direction="scale">
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ ...SPRING, delay: 0.08 + i * 0.1 }}
                whileHover={shouldReduce ? {} : { y: -4 }}
                className="group relative flex gap-4 overflow-hidden rounded-2xl border border-white/[0.07] p-6 transition-colors duration-300 hover:border-white/[0.13]"
                style={{
                  background: "rgba(7,14,20,0.90)",
                  boxShadow: "0 4px 36px rgba(0,0,0,0.45)",
                }}
              >
                {/* Top edge accent */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px"
                  style={{ background: `linear-gradient(90deg, transparent, ${color}60 50%, transparent)` }}
                />

                {/* Hover glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: `radial-gradient(ellipse at 50% 0%, ${color}0d 0%, transparent 65%)` }}
                />

                {/* Icon */}
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{ background: `${color}18`, border: `1px solid ${color}30`, color }}
                  aria-hidden="true"
                >
                  <Icon size={18} />
                </div>

                {/* Copy */}
                <div>
                  <p className="mb-1.5 text-sm font-bold text-white/90">{title}</p>
                  <p className="text-sm leading-relaxed text-white/45">{body}</p>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* ── Supporting line ── */}
        <AnimatedSection delay={0.35}>
          <p className="mx-auto mb-10 max-w-2xl text-center text-sm leading-relaxed text-white/38">
            Founder companies receive priority onboarding, direct product feedback access, and early configuration support for their hiring workflows.
          </p>
        </AnimatedSection>

        {/* ── CTAs ── */}
        <AnimatedSection delay={0.45}>
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <a
              href="/book-demo"
              className="group inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-sm font-bold text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-400"
              style={{
                background: "linear-gradient(135deg, #7c3aed 0%, #6d28d9 55%, #7c3aed 100%)",
                boxShadow: "0 0 28px rgba(139,92,246,0.42), 0 0 60px rgba(139,92,246,0.12), 0 4px 24px rgba(0,0,0,0.5)",
                touchAction: "manipulation",
              }}
            >
              Book a Live Demo
              <ArrowRight size={15} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>

            <a
              href="/early-access"
              className="inline-flex items-center gap-2 rounded-full border px-8 py-4 text-sm font-semibold transition-all duration-200 hover:border-white/20 hover:bg-white/[0.06] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/40"
              style={{
                borderColor: "rgba(255,255,255,0.10)",
                background: "rgba(255,255,255,0.03)",
                color: "rgba(255,255,255,0.52)",
                touchAction: "manipulation",
              }}
            >
              Join Early Access
            </a>
          </div>
        </AnimatedSection>

      </div>
    </section>
  );
}
