"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import ParticleGrid from "@/components/ui/ParticleGrid";

const faqs = [
  { q: "What's your typical project timeline?", a: "Most projects range from 6–12 weeks depending on scope. We'll provide a detailed timeline during our initial strategy call, and we always build in buffer for refinement." },
  { q: "How much does a project cost?", a: "Our projects typically start at $15,000 for brand identity and $25,000 for web design & development. We tailor every engagement to your specific needs — no cookie-cutter packages." },
  { q: "Do you work with startups?", a: "Absolutely. We've partnered with seed-stage startups through Series C companies. We adjust our process to match your stage, budget, and velocity." },
  { q: "What's your design process like?", a: "We follow a five-phase process: Discover → Define → Design → Develop → Deliver. Each phase has clear milestones and checkpoints so you're never in the dark." },
  { q: "Do you offer ongoing support?", a: "Yes. We offer retainer arrangements for ongoing design, development, and strategic support. Many of our clients have been with us for 3+ years." },
  { q: "Can you work with our existing team?", a: "Of course. We frequently embed with in-house teams, acting as an extension of your design and engineering departments." },
];

export default function FAQ() {
  return (
    <section id="faq" className="section" style={{ background: "var(--bg-depth-1)", position: "relative", overflow: "hidden" }}>
      <ParticleGrid spacing={46} colorRgb="96,165,250" influenceRadius={150} glowIntensity={0.75} />
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "80px", alignItems: "start" }}>
          {/* Left */}
          <Reveal>
            <div style={{ position: "sticky", top: "120px" }}>
              <div className="section-label">FAQ</div>
              <h2 style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(32px, 4vw, 48px)",
                fontWeight: 600,
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
                color: "var(--text-primary)",
                marginBottom: "16px",
              }}>
                Questions?{" "}
                <span className="text-gradient">Answers.</span>
              </h2>
              <p style={{
                fontFamily: "var(--font-text)",
                fontSize: "16px",
                lineHeight: 1.6,
                color: "var(--text-secondary)",
                marginBottom: "24px",
              }}>
                Can't find what you're looking for? Reach out directly and we'll get back to you within 24 hours.
              </p>
              <a href="#contact" className="btn-apple btn-secondary" style={{ fontSize: "14px", padding: "10px 20px" }}>
                Contact Us
              </a>
            </div>
          </Reveal>

          {/* Right */}
          <Reveal delay={0.1}>
            <Accordion.Root type="single" collapsible>
              {faqs.map((faq, i) => (
                <Accordion.Item key={i} value={`faq-${i}`} className="accordion-item">
                  <Accordion.Trigger className="accordion-trigger">
                    <span>{faq.q}</span>
                    <div className="accordion-icon">
                      <Plus size={14} />
                    </div>
                  </Accordion.Trigger>
                  <Accordion.Content style={{
                    overflow: "hidden",
                    transition: "height 0.4s cubic-bezier(0.22,1,0.36,1)",
                  }}>
                    <div style={{
                      padding: "0 0 24px 0",
                      fontFamily: "var(--font-text)",
                      fontSize: "15px",
                      lineHeight: 1.7,
                      color: "var(--text-secondary)",
                      maxWidth: "520px",
                    }}>
                      {faq.a}
                    </div>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </Reveal>
        </div>
      </div>

      {/* SEO Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map(faq => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: { "@type": "Answer", text: faq.a },
            })),
          }),
        }}
      />
    </section>
  );
}
