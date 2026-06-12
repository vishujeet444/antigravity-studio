"use client";

import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import ParticleGrid from "@/components/ui/ParticleGrid";

const stats = [
  { value: 200, suffix: "+", label: "Projects Delivered" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 4.9, suffix: "/5", label: "Average Rating", decimals: 1 },
  { value: 12, suffix: "x", label: "Avg. ROI for Clients" },
];

export default function Stats() {
  return (
    <section id="about" className="section" style={{ background: "var(--bg-depth-1)", position: "relative", overflow: "hidden" }}>
      <ParticleGrid spacing={46} colorRgb="96,165,250" influenceRadius={150} glowIntensity={0.75} />
      {/* Ambient glow */}
      <div aria-hidden="true" style={{
        position: "absolute",
        width: "600px",
        height: "600px",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(96,165,250,0.06) 0%, transparent 70%)",
        filter: "blur(60px)",
        pointerEvents: "none",
      }} />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <div className="section-label" style={{ justifyContent: "center" }}>By the Numbers</div>
            <h2 style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(36px, 5vw, 56px)",
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              color: "var(--text-primary)",
            }}>
              Results that{" "}
              <span className="text-gradient">matter</span>
            </h2>
          </div>
        </Reveal>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "24px",
        }}>
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1}>
              <div style={{
                padding: "40px 32px",
                borderRadius: "var(--radius-lg)",
                background: "var(--glass-bg)",
                backdropFilter: "blur(20px) saturate(180%)",
                border: "1px solid var(--glass-border)",
                boxShadow: "var(--shadow-glass)",
                textAlign: "center",
                position: "relative",
                overflow: "hidden",
              }}>
                {/* Top reflection */}
                <div aria-hidden="true" style={{
                  position: "absolute",
                  top: 0,
                  left: "15%",
                  right: "15%",
                  height: "1px",
                  background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)",
                }} />

                <div className="counter-number" style={{
                  fontSize: "clamp(36px, 4vw, 48px)",
                  background: "linear-gradient(135deg, var(--accent-blue), var(--accent-purple))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  marginBottom: "8px",
                }}>
                  <AnimatedCounter value={stat.value} decimals={stat.decimals || 0} />
                  {stat.suffix}
                </div>
                <div style={{
                  fontFamily: "var(--font-text)",
                  fontSize: "14px",
                  color: "var(--text-secondary)",
                }}>
                  {stat.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* CTA strip */}
        <Reveal delay={0.4}>
          <div style={{
            marginTop: "64px",
            padding: "24px 32px",
            borderRadius: "var(--radius-lg)",
            background: "var(--glass-bg)",
            backdropFilter: "blur(20px)",
            border: "1px solid var(--glass-border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "16px",
          }}>
            <p style={{
              fontFamily: "var(--font-text)",
              fontSize: "16px",
              color: "var(--text-secondary)",
            }}>
              Ready to add your project to our success stories?
            </p>
            <a href="#contact" className="btn-apple btn-primary" style={{ padding: "10px 24px", fontSize: "14px" }}>
              Let's Talk <ArrowRight size={14} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
