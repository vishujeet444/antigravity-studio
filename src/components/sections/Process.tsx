"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Reveal from "@/components/ui/Reveal";
import ParticleGrid from "@/components/ui/ParticleGrid";

const steps = [
  { num: "01", title: "Discover", desc: "We listen deeply. Stakeholder interviews, competitive analysis, and strategic workshops to understand the full picture." },
  { num: "02", title: "Define", desc: "From insight to strategy. We establish the brand narrative, design direction, and technical architecture." },
  { num: "03", title: "Design", desc: "Pixel-perfect execution. High-fidelity designs, interactive prototypes, and iterative refinement." },
  { num: "04", title: "Develop", desc: "World-class engineering. Clean code, optimal performance, and meticulous attention to every detail." },
  { num: "05", title: "Deliver", desc: "Launch and beyond. Quality assurance, performance optimization, analytics, and ongoing support." },
];

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start 0.8", "end 0.8"] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="process" className="section" style={{ background: "var(--bg-base)", position: "relative", overflow: "hidden" }} ref={containerRef}>
      <ParticleGrid spacing={46} colorRgb="52,211,153" influenceRadius={150} glowIntensity={0.75} />
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: "80px" }}>
            <div className="section-label" style={{ justifyContent: "center" }}>Process</div>
            <h2 style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(36px, 5vw, 56px)",
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              color: "var(--text-primary)",
              marginBottom: "20px",
            }}>
              How we{" "}
              <span className="text-gradient">work</span>
            </h2>
            <p style={{
              fontFamily: "var(--font-text)",
              fontSize: "18px",
              lineHeight: 1.6,
              color: "var(--text-secondary)",
              maxWidth: "480px",
              margin: "0 auto",
            }}>
              A proven five-phase process refined over hundreds of projects.
            </p>
          </div>
        </Reveal>

        {/* Timeline */}
        <div style={{ maxWidth: "640px", margin: "0 auto", position: "relative" }}>
          {/* Progress line */}
          <div style={{
            position: "absolute",
            left: "19px",
            top: 0,
            width: "2px",
            height: "100%",
            background: "rgba(255,255,255,0.04)",
            borderRadius: "1px",
          }}>
            <motion.div style={{
              width: "100%",
              height: lineHeight,
              background: "linear-gradient(180deg, var(--accent-blue), var(--accent-purple))",
              borderRadius: "1px",
            }} />
          </div>

          {steps.map((step, i) => (
            <Reveal key={step.num} delay={i * 0.1}>
              <div style={{
                display: "flex",
                gap: "32px",
                paddingBottom: i < steps.length - 1 ? "56px" : 0,
                alignItems: "flex-start",
              }}>
                {/* Dot */}
                <div style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: "var(--glass-bg)",
                  border: "1px solid var(--glass-border)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  position: "relative",
                  zIndex: 1,
                }}>
                  <span style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "var(--accent-blue)",
                  }}>
                    {step.num}
                  </span>
                </div>

                {/* Content */}
                <div style={{ paddingTop: "6px" }}>
                  <h3 style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "22px",
                    fontWeight: 600,
                    letterSpacing: "-0.02em",
                    color: "var(--text-primary)",
                    marginBottom: "8px",
                  }}>
                    {step.title}
                  </h3>
                  <p style={{
                    fontFamily: "var(--font-text)",
                    fontSize: "15px",
                    lineHeight: 1.65,
                    color: "var(--text-secondary)",
                  }}>
                    {step.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
