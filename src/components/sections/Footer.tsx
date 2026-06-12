"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const XIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>;
const LinkedInIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>;
const IGIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" /></svg>;
const DribbbleIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308a10.497 10.497 0 0 0 4.395-6.87zm-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.07.02c-5.79 2.015-7.888 6.025-8.06 6.4a10.53 10.53 0 0 0 6.554 2.235c1.336 0 2.604-.24 3.77-.685zm-9.662-2.58c.186-.364 2.437-4.251 7.834-5.961.132-.045.266-.084.4-.12a28.5 28.5 0 0 0-.535-1.24c-4.82 1.376-9.498 1.348-9.808 1.342a10.493 10.493 0 0 0 2.109 5.98zm-2.254-7.498c.316.004 4.337.02 8.82-1.19-1.583-2.826-3.288-5.203-3.545-5.565A10.51 10.51 0 0 0 3.29 11.37zm7.112-8.67c.264.365 1.985 2.742 3.553 5.623 3.381-1.267 4.815-3.19 4.984-3.42a10.52 10.52 0 0 0-8.537-2.203zm8.983 4.176a11.04 11.04 0 0 1-5.194 3.8 28.683 28.683 0 0 1 .557 1.356c.05.14.1.287.15.43 3.37-.422 6.722.268 7.064.348a10.524 10.524 0 0 0-2.577-5.934z" /></svg>;

const socials = [
  { Icon: XIcon, label: "X / Twitter", href: "#" },
  { Icon: LinkedInIcon, label: "LinkedIn", href: "#" },
  { Icon: IGIcon, label: "Instagram", href: "#" },
  { Icon: DribbbleIcon, label: "Dribbble", href: "#" },
];

const links = {
  Work: ["Case Studies", "Industries", "Results", "Awards"],
  Services: ["Brand Identity", "Web Design", "Product Design", "Development"],
  Studio: ["About", "Team", "Careers", "Press"],
  Legal: ["Privacy", "Terms", "Cookies"],
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: "var(--bg-base)", borderTop: "1px solid rgba(255,255,255,0.04)", paddingTop: "80px", paddingBottom: "32px" }}>
      <div className="container">
        {/* Top grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1.6fr repeat(4, 1fr)", gap: "48px 32px", marginBottom: "64px" }}>
          {/* Brand */}
          <Reveal>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                <div style={{
                  width: "28px", height: "28px", borderRadius: "8px",
                  background: "linear-gradient(135deg, var(--accent-blue), var(--accent-purple))",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M12 2L20 20H4L12 2Z" stroke="#fff" strokeWidth="2" strokeLinejoin="round" /></svg>
                </div>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "16px", letterSpacing: "-0.02em", color: "var(--text-primary)" }}>Antigravity</span>
              </div>

              <p style={{ fontFamily: "var(--font-text)", fontSize: "14px", lineHeight: 1.7, color: "var(--text-secondary)", maxWidth: "260px", marginBottom: "20px" }}>
                Premium digital studio crafting brand identities and web experiences for ambitious companies.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "20px" }}>
                {[
                  { icon: Mail, text: "hello@antigravity.studio", href: "mailto:hello@antigravity.studio" },
                  { icon: Phone, text: "+1 (555) 123-4567", href: "tel:+15551234567" },
                  { icon: MapPin, text: "New York — Remote-first", href: "#" },
                ].map(({ icon: Icon, text, href }) => (
                  <a key={text} href={href} style={{
                    display: "flex", alignItems: "center", gap: "8px",
                    fontSize: "13px", color: "var(--text-tertiary)", textDecoration: "none", transition: "color 0.2s",
                  }}
                    onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = "var(--text-secondary)")}
                    onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = "var(--text-tertiary)")}
                  >
                    <Icon size={13} />{text}
                  </a>
                ))}
              </div>

              <div style={{ display: "flex", gap: "8px" }}>
                {socials.map(({ Icon, label, href }) => (
                  <motion.a key={label} href={href} aria-label={label}
                    whileHover={{ y: -2 }} transition={{ duration: 0.2 }}
                    style={{
                      width: "32px", height: "32px", borderRadius: "8px",
                      background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: "var(--text-tertiary)", textDecoration: "none", transition: "color 0.2s, background 0.2s",
                    }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "var(--text-primary)"; (e.currentTarget as HTMLElement).style.background = "rgba(96,165,250,0.1)"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "var(--text-tertiary)"; (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)"; }}
                  >
                    <Icon />
                  </motion.a>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Link cols */}
          {Object.entries(links).map(([cat, items], i) => (
            <Reveal key={cat} delay={i * 0.06}>
              <div>
                <h3 style={{
                  fontFamily: "var(--font-text)", fontSize: "11px", fontWeight: 600,
                  letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-tertiary)", marginBottom: "16px",
                }}>{cat}</h3>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
                  {items.map(link => (
                    <li key={link}>
                      <a href="#" style={{
                        fontSize: "14px", color: "var(--text-secondary)", textDecoration: "none", transition: "color 0.2s",
                      }}
                        onMouseEnter={e => ((e.target as HTMLElement).style.color = "var(--text-primary)")}
                        onMouseLeave={e => ((e.target as HTMLElement).style.color = "var(--text-secondary)")}
                      >{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Divider */}
        <div style={{ height: "1px", background: "rgba(255,255,255,0.04)", marginBottom: "24px" }} />

        {/* Bottom */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
          <span style={{ fontSize: "13px", color: "var(--text-tertiary)" }}>
            © {year} Antigravity Studio
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: "var(--accent-green)" }} />
            <span style={{ fontSize: "12px", color: "var(--text-tertiary)" }}>All systems operational</span>
          </div>
          <a href="#" style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "13px", color: "var(--text-tertiary)", textDecoration: "none" }}>
            Back to top <ArrowRight size={11} style={{ transform: "rotate(-45deg)" }} />
          </a>
        </div>
      </div>
    </footer>
  );
}
