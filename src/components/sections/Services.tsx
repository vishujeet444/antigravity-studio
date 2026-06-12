"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Palette, Globe, Smartphone, BarChart3, Sparkles, Code2 } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import ParticleGrid from "@/components/ui/ParticleGrid";

const services = [
  { icon: Palette, title: "Brand Identity", desc: "Logos, systems, and visual languages that define who you are.", accent: "var(--accent-blue)" },
  { icon: Globe, title: "Web Design", desc: "Immersive websites that convert visitors into customers.", accent: "var(--accent-purple)" },
  { icon: Smartphone, title: "Product Design", desc: "Intuitive interfaces for apps and platforms people love to use.", accent: "var(--accent-pink)" },
  { icon: Code2, title: "Development", desc: "Pixel-perfect engineering with performance at the core.", accent: "var(--accent-blue)" },
  { icon: Sparkles, title: "Motion Design", desc: "Animations and interactions that bring interfaces to life.", accent: "var(--accent-purple)" },
  { icon: BarChart3, title: "Growth Strategy", desc: "Data-driven approaches that scale revenue predictably.", accent: "var(--accent-green)" },
];

function ServiceCard({ service }: { service: typeof services[0] }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const Icon = service.icon;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      style={{
        padding: "32px",
        borderRadius: "var(--radius-lg)",
        background: "var(--glass-bg)",
        backdropFilter: "blur(20px) saturate(180%)",
        border: "1px solid var(--glass-border)",
        boxShadow: "var(--shadow-glass)",
        cursor: "pointer",
        position: "relative",
        overflow: "hidden",
        transition: "border-color 0.4s, box-shadow 0.4s",
      }}
    >
      {/* Mouse-tracking glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          opacity: 0,
          transition: "opacity 0.4s",
          background: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, rgba(96,165,250,0.08) 0%, transparent 60%)`,
          pointerEvents: "none",
        }}
        className="service-glow"
      />

      {/* Top reflection */}
      <div aria-hidden="true" style={{
        position: "absolute",
        top: 0,
        left: "10%",
        right: "10%",
        height: "1px",
        background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)",
      }} />

      {/* Icon */}
      <div style={{
        width: "44px",
        height: "44px",
        borderRadius: "var(--radius-sm)",
        background: `linear-gradient(135deg, ${service.accent}20, ${service.accent}08)`,
        border: `1px solid ${service.accent}25`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: "20px",
        color: service.accent,
      }}>
        <Icon size={20} />
      </div>

      <h3 style={{
        fontFamily: "var(--font-display)",
        fontSize: "20px",
        fontWeight: 600,
        letterSpacing: "-0.015em",
        color: "var(--text-primary)",
        marginBottom: "8px",
      }}>
        {service.title}
      </h3>

      <p style={{
        fontFamily: "var(--font-text)",
        fontSize: "15px",
        lineHeight: 1.6,
        color: "var(--text-secondary)",
      }}>
        {service.desc}
      </p>

      <style jsx>{`
        div:hover .service-glow { opacity: 1 !important; }
      `}</style>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="section" style={{ background: "var(--bg-depth-1)", position: "relative", overflow: "hidden" }}>
      <ParticleGrid spacing={46} colorRgb="168,85,247" influenceRadius={150} glowIntensity={0.8} />
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <div className="section-label" style={{ justifyContent: "center" }}>Services</div>
            <h2 style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(36px, 5vw, 56px)",
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              color: "var(--text-primary)",
              marginBottom: "20px",
            }}>
              Everything you need.{" "}
              <span style={{ color: "var(--text-tertiary)" }}>Nothing you don't.</span>
            </h2>
          </div>
        </Reveal>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "16px",
        }}>
          {services.map((service, i) => (
            <Reveal key={service.title} delay={i * 0.08}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
