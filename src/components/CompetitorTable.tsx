"use client";
import { useRef, useEffect } from "react";
import { motion } from "framer-motion";

const features = [
  { name: "AI CV Screening",                    clavo: true,             ovi: true,       evalufy: "limited",    hirevue: true,               eightfold: true,      workable: true },
  { name: "AI Video / Voice Interviews",         clavo: true,             ovi: true,       evalufy: true,         hirevue: true,               eightfold: "limited", workable: "limited" },
  { name: "360° Candidate Reports",              clavo: true,             ovi: "limited",  evalufy: true,         hirevue: "limited",          eightfold: "limited", workable: "limited" },
  { name: "Recruiter Co-Pilot Workflow",         clavo: true,             ovi: "limited",  evalufy: false,        hirevue: false,              eightfold: true,      workable: "limited" },
  { name: "ATS / Pipeline Workflow",             clavo: true,             ovi: "limited",  evalufy: "limited",    hirevue: "limited",          eightfold: true,      workable: true },
  { name: "GCC / Arabic Localization",           clavo: true,             ovi: true,       evalufy: true,         hirevue: "limited",          eightfold: "limited", workable: "limited" },
  { name: "WhatsApp Candidate Workflows",        clavo: true,             ovi: "limited",  evalufy: false,        hirevue: false,              eightfold: false,     workable: "limited" },
  { name: "Nationalization Compliance Tracking", clavo: true,             ovi: false,      evalufy: false,        hirevue: false,              eightfold: false,     workable: false },
  { name: "Nafis / Qiwa / LMRA Inputs",         clavo: true,             ovi: false,      evalufy: false,        hirevue: false,              eightfold: false,     workable: false },
  { name: "Penalty / Gap Calculator",            clavo: true,             ovi: false,      evalufy: false,        hirevue: false,              eightfold: false,     workable: false },
  { name: "Government-Ready Report Export",      clavo: true,             ovi: false,      evalufy: false,        hirevue: false,              eightfold: false,     workable: false },
  { name: "Multi-Country GCC Dashboard",         clavo: true,             ovi: false,      evalufy: false,        hirevue: false,              eightfold: "limited", workable: false },
  { name: "Pricing",                             clavo: "$12K/year",      ovi: "$5.4K/year",           evalufy: "Custom",         hirevue: "$35K/year",                eightfold: "$50K/year",               workable: "$8.6K/year" },
  { name: "Best Fit",                            clavo: "Small–mid GCC hiring teams", ovi: "Lean AI screening teams", evalufy: "Assessments + video", hirevue: "Large enterprise", eightfold: "Global enterprise talent", workable: "General ATS / HR platform" },
];

const Cell = ({ value }: { value: boolean | string | number }) => {
  if (value === true) return <span style={{ color: "#a78bfa", fontSize: 18, fontWeight: 700 }}>✓</span>;
  if (value === "limited") return <span style={{ color: "#fbbf24", fontSize: 11, fontWeight: 600 }}>Partial</span>;
  if (value === false) return <span style={{ color: "rgba(255,255,255,0.2)", fontSize: 18 }}>—</span>;
  return <span style={{ color: "rgba(255,255,255,0.85)", fontSize: 13, fontWeight: 700 }}>{value}</span>;
};

export default function CompetitorTable() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const drops = Array.from({ length: 18 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      length: Math.random() * 28 + 10,
      speedY: Math.random() * 1.8 + 0.4,
      speedX: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.4 + 0.08,
      width: Math.random() * 1.2 + 0.4,
      gold: Math.random() > 0.4,
    }));

    let animId: number;
    let lastTime = 0;
    const frameInterval = 1000 / 30;

    const animate = (currentTime: number) => {
      if (currentTime - lastTime >= frameInterval) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drops.forEach(d => {
          d.y += d.speedY;
          d.x += d.speedX;
          if (d.y > canvas.height) {
            d.y = -d.length;
            d.x = Math.random() * canvas.width;
          }
          const hue = d.gold ? "240,165,0" : "167,139,250";
          const grad = ctx.createLinearGradient(d.x, d.y, d.x, d.y + d.length);
          grad.addColorStop(0, `rgba(${hue},${d.opacity})`);
          grad.addColorStop(0.5, `rgba(${hue},${d.opacity * 0.5})`);
          grad.addColorStop(1, `rgba(${hue},0)`);
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x, d.y + d.length);
          ctx.strokeStyle = grad;
          ctx.lineWidth = d.width;
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.width + 0.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${hue},${d.opacity * 1.4})`;
          ctx.fill();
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
    <section style={{ position: "relative", padding: "100px 0", background: "#030608", overflow: "hidden" }}>

      {/* Atmospheric glows */}
      <div aria-hidden="true" style={{ pointerEvents: "none", position: "absolute", inset: 0, zIndex: 1 }}>
        <div style={{
          position: "absolute", left: 0, top: "50%", transform: "translateY(-50%)",
          height: 480, width: 480, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(167,139,250,0.09) 0%, transparent 70%)",
          filter: "blur(40px)",
        }} />
        <div style={{
          position: "absolute", right: 0, top: "50%", transform: "translateY(-50%)",
          height: 480, width: 480, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(167,139,250,0.05) 0%, transparent 70%)",
          filter: "blur(40px)",
        }} />
        <div style={{
          position: "absolute", top: "50%", left: "20%", width: "60%",
          height: 1,
          background: "linear-gradient(to right, transparent, rgba(240,165,0,0.18), transparent)",
        }} />
      </div>

      {/* Falling ember particles */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 2 }}
      />

      {/* Top fade */}
      <div aria-hidden="true" style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 100, zIndex: 3,
        background: "linear-gradient(to bottom, #030608, transparent)", pointerEvents: "none",
      }} />
      {/* Bottom fade */}
      <div aria-hidden="true" style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: 160, zIndex: 3,
        background: "linear-gradient(to top, #030608, transparent)", pointerEvents: "none",
      }} />

      <div className="comp-outer" style={{ position: "relative", zIndex: 10, maxWidth: 1300, margin: "0 auto", padding: "0 32px" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, color: "#a78bfa", marginBottom: 14, textTransform: "uppercase" }}>
            Why Clavo
          </div>
          <h2 style={{ fontSize: "clamp(32px,4vw,52px)", fontWeight: 700, color: "#fff", lineHeight: 1.1, marginBottom: 16 }}>
            Built where <span style={{ color: "#c4b5fd" }}>global hiring AI</span> stops.
          </h2>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,0.55)", maxWidth: 720, margin: "0 auto", lineHeight: 1.7 }}>
            Enterprise hiring AI was built for global giants. Clavo AI is built for lean GCC teams that need AI hiring, nationalization tracking, and compliance-ready reporting without enterprise complexity.
          </p>
        </div>

        {/* Table — gold border + glow */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.7 }}
          style={{
            background: "rgba(255,255,255,0.025)",
            border: "1px solid rgba(240,165,0,0.35)",
            borderRadius: 20,
            overflow: "hidden",
            boxShadow: "0 0 0 1px rgba(240,165,0,0.10) inset, 0 0 50px rgba(240,165,0,0.12), 0 0 100px rgba(240,165,0,0.06), 0 8px 40px rgba(0,0,0,0.55)",
          }}
        >
          {/* Gold top-edge accent line */}
          <span aria-hidden="true" style={{
            display: "block", height: 1,
            background: "linear-gradient(90deg, transparent, rgba(240,165,0,0.65) 50%, transparent)",
          }} />

          <div style={{ overflowX: "auto", WebkitOverflowScrolling: "touch" } as React.CSSProperties}>
            <table className="comp-table" style={{ width: "100%", borderCollapse: "collapse", minWidth: 900 }}>
              <thead>
                <tr style={{ background: "rgba(240,165,0,0.06)", borderBottom: "1px solid rgba(240,165,0,0.18)" }}>
                  <th className="comp-feat-col" style={{ padding: "18px 20px", textAlign: "left", fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,0.5)", letterSpacing: 1, textTransform: "uppercase", width: "34%" }}>
                    Feature
                  </th>
                  <th className="comp-clavo-col" style={{ padding: "18px 12px", textAlign: "center", fontSize: 13, fontWeight: 800, color: "#f0a500", letterSpacing: 0.5, background: "rgba(240,165,0,0.08)", width: "11%" }}>
                    Clavo AI
                  </th>
                  <th style={{ padding: "18px 12px", textAlign: "center", fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.45)", width: "11%" }}>OVI</th>
                  <th style={{ padding: "18px 12px", textAlign: "center", fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.45)", width: "11%" }}>Evalufy</th>
                  <th style={{ padding: "18px 12px", textAlign: "center", fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.45)", width: "11%" }}>HireVue</th>
                  <th style={{ padding: "18px 12px", textAlign: "center", fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.45)", width: "11%" }}>Eightfold AI</th>
                  <th style={{ padding: "18px 12px", textAlign: "center", fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.45)", width: "11%" }}>Workable</th>
                </tr>
              </thead>
              <tbody>
                {features.map((f, i) => (
                  <tr
                    key={i}
                    style={{ borderBottom: i < features.length - 1 ? "1px solid rgba(255,255,255,0.035)" : "none" }}
                  >
                    <td className="comp-feat-col" style={{ padding: "15px 20px", fontSize: 13, color: "rgba(255,255,255,0.82)", fontWeight: 500 }}>
                      {f.name}
                    </td>
                    <td className="comp-clavo-col" style={{ padding: "15px 12px", textAlign: "center", background: "rgba(240,165,0,0.03)" }}>
                      <Cell value={f.clavo} />
                    </td>
                    <td style={{ padding: "15px 12px", textAlign: "center" }}><Cell value={f.ovi} /></td>
                    <td style={{ padding: "15px 12px", textAlign: "center" }}><Cell value={f.evalufy} /></td>
                    <td style={{ padding: "15px 12px", textAlign: "center" }}><Cell value={f.hirevue} /></td>
                    <td style={{ padding: "15px 12px", textAlign: "center" }}><Cell value={f.eightfold} /></td>
                    <td style={{ padding: "15px 12px", textAlign: "center" }}><Cell value={f.workable} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Gold bottom-edge accent line */}
          <span aria-hidden="true" style={{
            display: "block", height: 1,
            background: "linear-gradient(90deg, transparent, rgba(240,165,0,0.35) 50%, transparent)",
          }} />
        </motion.div>

        <div style={{ textAlign: "center", marginTop: 32, fontSize: 13, color: "rgba(255,255,255,0.35)" }}>
          Most platforms help you screen candidates.{" "}
          <span style={{ color: "#f0a500", fontWeight: 600 }}>Clavo helps you hire, prove compliance, and reduce nationalization risk — in one workflow.</span>
        </div>

        <div style={{ textAlign: "center", fontSize: 12, color: "rgba(255,255,255,0.35)", maxWidth: 900, margin: "16px auto 0", lineHeight: 1.7 }}>
          Regional enterprise ATS platforms such as Talentera/Bayt.com are strong options for large organizations seeking full ATS infrastructure. Clavo focuses on fast-moving GCC teams that need AI hiring intelligence and nationalization compliance in one lightweight workflow.
        </div>

        <div style={{ textAlign: "center", fontSize: 12, color: "rgba(255,255,255,0.25)", maxWidth: 900, margin: "10px auto 0", lineHeight: 1.7 }}>
          Pricing shown is based on publicly available or reported pricing where available. Actual pricing may vary by plan, region, seats, and contract scope.
        </div>

        <div style={{ marginTop: 32, padding: 24, background: "rgba(167,139,250,0.06)", border: "1px solid rgba(167,139,250,0.2)", borderRadius: 16, textAlign: "center", maxWidth: 900, margin: "32px auto 0" }}>
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: 1.5, color: "#a78bfa", marginBottom: 8, textTransform: "uppercase" }}>
            Bottom Line
          </div>
          <div style={{ fontSize: 17, color: "rgba(255,255,255,0.85)", lineHeight: 1.6 }}>
            Most platforms help you screen candidates. Clavo helps you hire, prove compliance, and reduce nationalization risk — in one workflow.
          </div>
        </div>
      </div>
    </section>
  );
}
