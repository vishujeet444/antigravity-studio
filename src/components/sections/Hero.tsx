"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import ParticleGrid from "@/components/ui/ParticleGrid";

const EASE = [0.22, 1, 0.36, 1] as const;

const trustedBy = [
  "Apple", "Google", "Stripe", "Linear", "Notion", "Vercel", "Figma", "Loom",
  "Apple", "Google", "Stripe", "Linear", "Notion", "Vercel", "Figma", "Loom",
];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const containerVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 1.6 } },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30, filter: "blur(6px)" },
    visible: {
      opacity: 1, y: 0, filter: "blur(0px)",
      transition: { duration: 0.8, ease: EASE },
    },
  };

  return (
    <section
      ref={ref}
      style={{
        position: "relative",
        minHeight: "100svh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        overflow: "hidden",
        background: "var(--bg-base)",
      }}
      aria-label="Hero"
    >
      {/* Apple Mesh Gradient */}
      <div className="mesh-gradient" aria-hidden="true" />
      <div className="mesh-gradient-center" aria-hidden="true"
        style={{
          position: "absolute",
          width: "500px",
          height: "500px",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(236,72,153,0.08) 0%, transparent 70%)",
          filter: "blur(80px)",
          pointerEvents: "none",
        }}
      />
      <div className="grid-bg" aria-hidden="true" />
      {/* Interactive Particle Grid */}
      <ParticleGrid
        spacing={46}
        colorRgb="96,165,250"
        influenceRadius={170}
        glowIntensity={0.85}
      />

      {/* Floating ambient orbs */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.08, 1], opacity: [0.25, 0.4, 0.25] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          top: "15%",
          left: "8%",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(96,165,250,0.1) 0%, transparent 70%)",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.12, 1], opacity: [0.2, 0.35, 0.2] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        style={{
          position: "absolute",
          bottom: "20%",
          right: "5%",
          width: "350px",
          height: "350px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(168,85,247,0.08) 0%, transparent 70%)",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      <motion.div style={{ y, opacity }} className="container" variants={containerVariants} initial="hidden" animate="visible">
        <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center", paddingTop: "140px", paddingBottom: "100px" }}>

          {/* Label */}
          <motion.div variants={itemVariants}>
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 16px",
              background: "rgba(96,165,250,0.06)",
              border: "1px solid rgba(96,165,250,0.12)",
              borderRadius: "var(--radius-full)",
              marginBottom: "32px",
            }}>
              <span style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "var(--accent-green)",
                animation: "pulseGlow 2s ease-in-out infinite",
                display: "block",
              }} />
              <span style={{
                fontFamily: "var(--font-text)",
                fontSize: "13px",
                fontWeight: 500,
                color: "var(--accent-blue)",
                letterSpacing: "0.02em",
              }}>
                Digital Studio — Est. 2019
              </span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(40px, 8vw, 80px)",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.035em",
              color: "var(--text-primary)",
              marginBottom: "24px",
            }}
          >
            We craft digital{" "}
            <span className="text-gradient">experiences</span>
            <br />
            that feel{" "}
            <span style={{ color: "rgba(245,245,247,0.3)" }}>inevitable</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            style={{
              fontFamily: "var(--font-text)",
              fontSize: "clamp(17px, 2vw, 20px)",
              lineHeight: 1.6,
              color: "var(--text-secondary)",
              maxWidth: "560px",
              margin: "0 auto 40px",
              letterSpacing: "-0.005em",
            }}
          >
            Strategy, design, and engineering for companies that
            refuse to blend in. Premium digital products that
            elevate brands and drive measurable growth.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={itemVariants} style={{ display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap" }}>
            <a href="#projects" className="btn-apple btn-primary">
              View Our Work <ArrowRight size={15} />
            </a>
            <a href="#showreel" className="btn-apple btn-secondary" style={{ gap: "10px" }}>
              <span style={{
                width: "28px",
                height: "28px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
                <Play size={10} fill="currentColor" />
              </span>
              Watch Showreel
            </a>
          </motion.div>

          {/* Social proof */}
          <motion.div variants={itemVariants} style={{ marginTop: "48px", display: "flex", justifyContent: "center", alignItems: "center", gap: "16px" }}>
            <div style={{ display: "flex" }}>
              {[
                "linear-gradient(135deg, var(--accent-blue), var(--accent-purple))",
                "linear-gradient(135deg, var(--accent-purple), var(--accent-pink))",
                "linear-gradient(135deg, var(--accent-green), var(--accent-blue))",
                "linear-gradient(135deg, #FBBF24, var(--accent-pink))",
              ].map((bg, i) => (
                <div key={i} style={{
                  width: "30px",
                  height: "30px",
                  borderRadius: "50%",
                  background: bg,
                  border: "2px solid var(--bg-base)",
                  marginLeft: i > 0 ? "-8px" : 0,
                }} />
              ))}
            </div>
            <div>
              <div className="stars" style={{ marginBottom: "2px" }}>
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="12" height="12" viewBox="0 0 12 12" fill="#FBBF24">
                    <path d="M6 0l1.5 4.5H12L8.25 7.25l1.5 4.5L6 9 2.25 11.75l1.5-4.5L0 4.5h4.5z" />
                  </svg>
                ))}
              </div>
              <span style={{ fontFamily: "var(--font-text)", fontSize: "13px", color: "var(--text-secondary)" }}>
                <strong style={{ color: "var(--text-primary)" }}>4.9/5</strong> from 87+ reviews
              </span>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        style={{
          position: "absolute",
          bottom: "80px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
        }}
        aria-hidden="true"
      >
        <span style={{
          fontFamily: "var(--font-text)",
          fontSize: "11px",
          letterSpacing: "0.1em",
          color: "var(--text-tertiary)",
          textTransform: "uppercase",
        }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          style={{
            width: "1px",
            height: "32px",
            background: "linear-gradient(180deg, rgba(96,165,250,0.5), transparent)",
          }}
        />
      </motion.div>

      {/* Trusted By */}
      <div style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        padding: "20px 0",
        borderTop: "1px solid rgba(255,255,255,0.04)",
        overflow: "hidden",
      }}>
        <div style={{ display: "flex", overflow: "hidden" }}>
          <div className="marquee-track" aria-hidden="true">
            {trustedBy.map((name, i) => (
              <span key={i} className="logo-item">{name}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
