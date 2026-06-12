"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import ParticleGrid from "@/components/ui/ParticleGrid";

const testimonials = [
  {
    quote: "Antigravity didn't just redesign our website — they redefined how our customers think about our brand. The results exceeded every projection.",
    name: "Sarah Chen",
    role: "CEO, Meridian",
    metric: { value: "+340%", label: "Revenue Growth" },
  },
  {
    quote: "Working with this team felt like working with an extension of our own company. Their attention to detail is genuinely unmatched in the industry.",
    name: "James Rodriguez",
    role: "CTO, Lumiere",
    metric: { value: "2M+", label: "Users Acquired" },
  },
  {
    quote: "The premium quality of their work speaks for itself. Every interaction, every animation — it all feels intentional and refined.",
    name: "Emily Park",
    role: "Head of Brand, Solstice",
    metric: { value: "3x", label: "Conversion Rate" },
  },
];

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx(prev => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const active = testimonials[activeIdx];

  return (
    <section className="section" style={{ background: "var(--bg-base)", position: "relative", overflow: "hidden" }}>
      <ParticleGrid spacing={46} colorRgb="168,85,247" influenceRadius={150} glowIntensity={0.75} />
      {/* Ambient glow */}
      <div aria-hidden="true" style={{
        position: "absolute",
        width: "500px",
        height: "500px",
        bottom: "0",
        right: "-100px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(168,85,247,0.06) 0%, transparent 70%)",
        filter: "blur(80px)",
        pointerEvents: "none",
      }} />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <div className="section-label" style={{ justifyContent: "center" }}>Testimonials</div>
            <h2 style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(36px, 5vw, 56px)",
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              color: "var(--text-primary)",
            }}>
              Loved by{" "}
              <span className="text-gradient">leaders</span>
            </h2>
          </div>
        </Reveal>

        <div style={{ maxWidth: "720px", margin: "0 auto" }}>
          {/* Main testimonial */}
          <div style={{
            padding: "48px",
            borderRadius: "var(--radius-lg)",
            background: "var(--glass-bg)",
            backdropFilter: "blur(24px) saturate(180%)",
            border: "1px solid var(--glass-border)",
            boxShadow: "var(--shadow-glass)",
            position: "relative",
            overflow: "hidden",
            minHeight: "280px",
          }}>
            {/* Top reflection */}
            <div aria-hidden="true" style={{
              position: "absolute",
              top: 0,
              left: "5%",
              right: "5%",
              height: "1px",
              background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
            }} />

            {/* Quote mark */}
            <div aria-hidden="true" style={{
              position: "absolute",
              top: "24px",
              left: "32px",
              fontFamily: "var(--font-display)",
              fontSize: "120px",
              lineHeight: 1,
              color: "rgba(96,165,250,0.05)",
            }}>"</div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeIdx}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <p style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(18px, 2.2vw, 22px)",
                  fontWeight: 500,
                  lineHeight: 1.5,
                  letterSpacing: "-0.01em",
                  color: "var(--text-primary)",
                  marginBottom: "32px",
                }}>
                  "{active.quote}"
                </p>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    {/* Avatar */}
                    <div style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                      background: `linear-gradient(135deg, var(--accent-blue), var(--accent-purple))`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "var(--font-display)",
                      fontSize: "15px",
                      fontWeight: 600,
                      color: "#fff",
                    }}>
                      {active.name[0]}
                    </div>
                    <div>
                      <div style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "15px",
                        fontWeight: 600,
                        color: "var(--text-primary)",
                      }}>{active.name}</div>
                      <div style={{
                        fontFamily: "var(--font-text)",
                        fontSize: "13px",
                        color: "var(--text-tertiary)",
                      }}>{active.role}</div>
                    </div>
                  </div>

                  {/* Metric */}
                  <div style={{ textAlign: "right" }}>
                    <div style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "24px",
                      fontWeight: 700,
                      letterSpacing: "-0.02em",
                      background: "linear-gradient(135deg, var(--accent-blue), var(--accent-purple))",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}>{active.metric.value}</div>
                    <div style={{
                      fontFamily: "var(--font-text)",
                      fontSize: "12px",
                      color: "var(--text-tertiary)",
                    }}>{active.metric.label}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots */}
          <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginTop: "24px" }}>
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIdx(i)}
                aria-label={`Testimonial ${i + 1}`}
                style={{
                  width: activeIdx === i ? "24px" : "8px",
                  height: "8px",
                  borderRadius: "4px",
                  background: activeIdx === i
                    ? "linear-gradient(90deg, var(--accent-blue), var(--accent-purple))"
                    : "rgba(255,255,255,0.1)",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.4s var(--ease-apple)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
