"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Work", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.8, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 999,
          padding: scrolled ? "12px 0" : "20px 0",
          transition: "padding 0.4s cubic-bezier(0.22,1,0.36,1)",
        }}
      >
        <nav className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Logo */}
          <a href="#" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
            <div style={{
              width: "32px",
              height: "32px",
              borderRadius: "10px",
              background: "linear-gradient(135deg, var(--accent-blue), var(--accent-purple))",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 2L20 20H4L12 2Z" stroke="#fff" strokeWidth="2" strokeLinejoin="round" fill="none" />
              </svg>
            </div>
            <span style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "17px",
              letterSpacing: "-0.02em",
              color: "var(--text-primary)",
            }}>
              Antigravity
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hide-mobile" style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            padding: "4px",
            borderRadius: "var(--radius-full)",
            ...(scrolled ? {
              background: "rgba(255,255,255,0.04)",
              backdropFilter: "blur(20px) saturate(180%)",
              border: "1px solid rgba(255,255,255,0.06)",
            } : {}),
          }}>
            {navLinks.map(link => (
              <a
                key={link.label}
                href={link.href}
                style={{
                  padding: "8px 16px",
                  borderRadius: "var(--radius-full)",
                  fontFamily: "var(--font-text)",
                  fontSize: "14px",
                  fontWeight: 500,
                  color: "var(--text-secondary)",
                  textDecoration: "none",
                  transition: "color 0.2s, background 0.2s",
                }}
                onMouseEnter={e => {
                  (e.target as HTMLElement).style.color = "var(--text-primary)";
                  (e.target as HTMLElement).style.background = "rgba(255,255,255,0.06)";
                }}
                onMouseLeave={e => {
                  (e.target as HTMLElement).style.color = "var(--text-secondary)";
                  (e.target as HTMLElement).style.background = "transparent";
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hide-mobile" style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <a href="#contact" className="btn-apple btn-primary" style={{ padding: "10px 24px", fontSize: "14px" }}>
              Start a Project
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="hide-desktop"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              width: "40px",
              height: "40px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ position: "relative", width: "20px", height: "14px" }}>
              <span style={{
                position: "absolute",
                left: 0,
                width: "100%",
                height: "1.5px",
                background: "var(--text-primary)",
                borderRadius: "1px",
                transition: "all 0.3s var(--ease-apple)",
                top: mobileOpen ? "6px" : 0,
                transform: mobileOpen ? "rotate(45deg)" : "none",
              }} />
              <span style={{
                position: "absolute",
                left: 0,
                width: "100%",
                height: "1.5px",
                background: "var(--text-primary)",
                borderRadius: "1px",
                transition: "all 0.3s var(--ease-apple)",
                bottom: mobileOpen ? "6px" : 0,
                transform: mobileOpen ? "rotate(-45deg)" : "none",
              }} />
            </div>
          </button>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "32px",
                  fontWeight: 600,
                  letterSpacing: "-0.02em",
                  color: "var(--text-primary)",
                  textDecoration: "none",
                }}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.4 }}
              className="btn-apple btn-primary"
              style={{ marginTop: "16px" }}
            >
              Start a Project
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
