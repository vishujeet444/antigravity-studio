"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import ParticleGrid from "@/components/ui/ParticleGrid";

const projects = [
  {
    title: "Meridian",
    category: "Brand Identity & Web",
    description: "Complete brand transformation and web platform for a luxury fintech startup. Increased sign-ups by 340%.",
    tags: ["Branding", "Web Design", "Development"],
    metrics: { revenue: "+340%", timeline: "8 weeks" },
    gradient: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
    accent: "var(--accent-blue)",
  },
  {
    title: "Lumiere",
    category: "Product Design",
    description: "End-to-end product design for an AI-powered creative platform. 2M+ users in first year.",
    tags: ["Product", "UX Design", "Prototyping"],
    metrics: { users: "2M+", retention: "94%" },
    gradient: "linear-gradient(135deg, #1a1a1a 0%, #2d1b69 50%, #11001c 100%)",
    accent: "var(--accent-purple)",
  },
  {
    title: "Solstice",
    category: "E-Commerce",
    description: "Premium e-commerce experience for a sustainable fashion brand. Conversion rate tripled.",
    tags: ["E-Commerce", "Web Design", "Strategy"],
    metrics: { conversion: "3x", aov: "+67%" },
    gradient: "linear-gradient(135deg, #0d1117 0%, #1a0a2e 50%, #2d1b4e 100%)",
    accent: "var(--accent-pink)",
  },
];

export default function Projects() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section id="projects" className="section" style={{ background: "var(--bg-base)", position: "relative", overflow: "hidden" }}>
      <ParticleGrid spacing={46} colorRgb="96,165,250" influenceRadius={150} glowIntensity={0.8} />
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        {/* Header */}
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: "80px" }}>
            <div className="section-label" style={{ justifyContent: "center" }}>Selected Work</div>
            <h2 style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(36px, 5vw, 56px)",
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              color: "var(--text-primary)",
              marginBottom: "20px",
            }}>
              Projects that speak{" "}
              <span className="text-gradient">volumes</span>
            </h2>
            <p style={{
              fontFamily: "var(--font-text)",
              fontSize: "18px",
              lineHeight: 1.6,
              color: "var(--text-secondary)",
              maxWidth: "480px",
              margin: "0 auto",
            }}>
              Every project begins with a question: how do we make this
              the best thing people have ever experienced?
            </p>
          </div>
        </Reveal>

        {/* Project Cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          {projects.map((project, idx) => (
            <Reveal key={project.title} delay={idx * 0.1}>
              <motion.div
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "0",
                  borderRadius: "var(--radius-lg)",
                  overflow: "hidden",
                  background: "var(--glass-bg)",
                  border: "1px solid var(--glass-border)",
                  cursor: "pointer",
                  transition: "all 0.5s var(--ease-apple)",
                  boxShadow: hoveredIdx === idx ? "var(--shadow-glass-hover)" : "var(--shadow-glass)",
                  transform: hoveredIdx === idx ? "translateY(-4px)" : "none",
                }}
              >
                {/* Visual */}
                <div style={{
                  aspectRatio: "16/10",
                  background: project.gradient,
                  position: "relative",
                  overflow: "hidden",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                  <motion.div
                    animate={{ scale: hoveredIdx === idx ? 1.02 : 1 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(48px, 6vw, 72px)",
                      fontWeight: 700,
                      letterSpacing: "-0.04em",
                      color: "rgba(255,255,255,0.06)",
                      userSelect: "none",
                    }}
                  >
                    {project.title}
                  </motion.div>

                  {/* Arrow */}
                  <motion.div
                    animate={{
                      scale: hoveredIdx === idx ? 1 : 0.8,
                      opacity: hoveredIdx === idx ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    style={{
                      position: "absolute",
                      top: "20px",
                      right: "20px",
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                      background: "rgba(255,255,255,0.1)",
                      backdropFilter: "blur(10px)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#fff",
                    }}
                  >
                    <ArrowUpRight size={16} />
                  </motion.div>
                </div>

                {/* Info */}
                <div style={{ padding: "40px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                  <div style={{
                    fontFamily: "var(--font-text)",
                    fontSize: "12px",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: project.accent,
                    marginBottom: "12px",
                  }}>
                    {project.category}
                  </div>

                  <h3 style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "28px",
                    fontWeight: 600,
                    letterSpacing: "-0.02em",
                    color: "var(--text-primary)",
                    marginBottom: "12px",
                  }}>
                    {project.title}
                  </h3>

                  <p style={{
                    fontFamily: "var(--font-text)",
                    fontSize: "15px",
                    lineHeight: 1.6,
                    color: "var(--text-secondary)",
                    marginBottom: "20px",
                  }}>
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "24px" }}>
                    {project.tags.map(tag => (
                      <span key={tag} className="tag-neutral" style={{
                        display: "inline-flex",
                        padding: "4px 12px",
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        borderRadius: "var(--radius-full)",
                        fontSize: "12px",
                        fontWeight: 500,
                        color: "var(--text-secondary)",
                      }}>{tag}</span>
                    ))}
                  </div>

                  {/* Metrics */}
                  <div style={{ display: "flex", gap: "24px" }}>
                    {Object.entries(project.metrics).map(([key, val]) => (
                      <div key={key}>
                        <div style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "20px",
                          fontWeight: 700,
                          color: "var(--text-primary)",
                          letterSpacing: "-0.02em",
                        }}>{val}</div>
                        <div style={{
                          fontFamily: "var(--font-text)",
                          fontSize: "12px",
                          color: "var(--text-tertiary)",
                          textTransform: "capitalize",
                        }}>{key}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
