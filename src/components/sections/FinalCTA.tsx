"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import ParticleGrid from "@/components/ui/ParticleGrid";

const benefits = [
  "Free 45-minute strategy call",
  "Proposal within 48 hours",
  "No obligation",
  "NDA on request",
];

export default function FinalCTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="section" style={{ background: "var(--bg-base)", position: "relative", overflow: "hidden" }}>
      <ParticleGrid spacing={46} colorRgb="236,72,153" influenceRadius={160} glowIntensity={0.85} />
      {/* Mesh gradient */}
      <div aria-hidden="true" style={{
        position: "absolute",
        inset: 0,
        background: "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(96,165,250,0.1) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div aria-hidden="true" style={{
        position: "absolute",
        width: "400px",
        height: "400px",
        bottom: "-100px",
        right: "10%",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(168,85,247,0.06) 0%, transparent 70%)",
        filter: "blur(60px)",
        pointerEvents: "none",
      }} />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: "680px", margin: "0 auto", textAlign: "center" }}>
          <Reveal>
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 16px",
              background: "rgba(52,211,153,0.06)",
              border: "1px solid rgba(52,211,153,0.15)",
              borderRadius: "var(--radius-full)",
              marginBottom: "32px",
            }}>
              <span style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "var(--accent-green)",
                animation: "pulseGlow 2s ease-in-out infinite",
              }} />
              <span style={{
                fontFamily: "var(--font-text)",
                fontSize: "13px",
                fontWeight: 500,
                color: "var(--accent-green)",
              }}>
                Accepting new clients for Q3 2025
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(36px, 6vw, 64px)",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.035em",
              color: "var(--text-primary)",
              marginBottom: "20px",
            }}>
              Let's build something{" "}
              <span className="text-gradient-tri">extraordinary</span>
            </h2>
          </Reveal>

          <Reveal delay={0.16}>
            <p style={{
              fontFamily: "var(--font-text)",
              fontSize: "18px",
              lineHeight: 1.6,
              color: "var(--text-secondary)",
              maxWidth: "480px",
              margin: "0 auto 40px",
            }}>
              The first conversation is free — and it might be
              the best business decision you make this year.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div style={{ display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap", marginBottom: "32px" }}>
              <a href="mailto:hello@antigravity.studio" className="btn-apple btn-primary" style={{ padding: "14px 28px" }}>
                Start a Project <ArrowRight size={15} />
              </a>
              <a href="tel:+15551234567" className="btn-apple btn-secondary" style={{ padding: "14px 28px" }}>
                Schedule a Call
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.32}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px 24px", justifyContent: "center", marginBottom: "48px" }}>
              {benefits.map(b => (
                <div key={b} style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "14px", color: "var(--text-secondary)" }}>
                  <CheckCircle size={14} style={{ color: "var(--accent-green)" }} />
                  {b}
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <div style={{
              padding: "28px",
              borderRadius: "var(--radius-lg)",
              background: "var(--glass-bg)",
              backdropFilter: "blur(24px) saturate(180%)",
              border: "1px solid var(--glass-border)",
              boxShadow: "var(--shadow-glass)",
              position: "relative",
              overflow: "hidden",
            }}>
              {/* Top reflection */}
              <div aria-hidden="true" style={{
                position: "absolute", top: 0, left: "10%", right: "10%", height: "1px",
                background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)",
              }} />

              <p style={{ fontFamily: "var(--font-display)", fontSize: "16px", fontWeight: 600, color: "var(--text-primary)", marginBottom: "4px" }}>
                Monthly design insights
              </p>
              <p style={{ fontFamily: "var(--font-text)", fontSize: "14px", color: "var(--text-tertiary)", marginBottom: "16px" }}>
                Strategy, teardowns, and industry thinking — no noise.
              </p>

              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} style={{
                  display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                  padding: "12px", borderRadius: "var(--radius-sm)",
                  background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.15)",
                }}>
                  <CheckCircle size={16} style={{ color: "var(--accent-green)" }} />
                  <span style={{ fontSize: "14px", fontWeight: 500, color: "var(--accent-green)" }}>Welcome aboard.</span>
                </motion.div>
              ) : (
                <form
                  onSubmit={e => { e.preventDefault(); if (email) setSubmitted(true); }}
                  style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap" }}
                >
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                    aria-label="Email"
                    style={{
                      flex: 1,
                      minWidth: "200px",
                      maxWidth: "300px",
                      padding: "12px 16px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "var(--radius-sm)",
                      fontFamily: "var(--font-text)",
                      fontSize: "14px",
                      color: "var(--text-primary)",
                      outline: "none",
                      transition: "border-color 0.2s",
                    }}
                    onFocus={e => (e.target.style.borderColor = "rgba(96,165,250,0.4)")}
                    onBlur={e => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                  />
                  <button type="submit" className="btn-apple btn-primary" style={{ padding: "12px 24px", fontSize: "14px" }}>
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
