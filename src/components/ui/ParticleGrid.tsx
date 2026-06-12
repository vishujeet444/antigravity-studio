"use client";

import { useEffect, useRef, useCallback } from "react";

interface Particle {
  x: number;
  y: number;
  baseOpacity: number;
  opacity: number;
  size: number;
  glowRadius: number;
  phase: number; // for idle pulse offset
}

interface ParticleGridProps {
  /** Grid cell size in px (spacing between dots) */
  spacing?: number;
  /** Base particle color in r,g,b format */
  colorRgb?: string;
  /** Mouse influence radius in px */
  influenceRadius?: number;
  /** Max opacity boost near cursor */
  glowIntensity?: number;
  className?: string;
}

export default function ParticleGrid({
  spacing = 44,
  colorRgb = "96,165,250",
  influenceRadius = 160,
  glowIntensity = 0.9,
  className,
}: ParticleGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const rafRef = useRef<number>(0);
  const timeRef = useRef(0);

  const buildGrid = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const W = canvas.width;
    const H = canvas.height;
    const particles: Particle[] = [];
    const cols = Math.ceil(W / spacing) + 1;
    const rows = Math.ceil(H / spacing) + 1;
    const offsetX = (W % spacing) / 2;
    const offsetY = (H % spacing) / 2;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = offsetX + c * spacing;
        const y = offsetY + r * spacing;
        // Edge fade: lower opacity toward edges
        const nx = x / W;
        const ny = y / H;
        const edgeFade =
          Math.min(nx, 1 - nx) * Math.min(ny, 1 - ny) * 16;
        const base = Math.min(0.12, 0.04 + edgeFade * 0.08);
        particles.push({
          x,
          y,
          baseOpacity: base,
          opacity: base,
          size: 1.5,
          glowRadius: 3,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }
    particlesRef.current = particles;
  }, [spacing]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = canvas.parentElement?.clientWidth || window.innerWidth;
      const h = canvas.parentElement?.clientHeight || window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.scale(dpr, dpr);
      buildGrid();
    };

    resize();
    window.addEventListener("resize", resize);

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    window.addEventListener("mousemove", onMouseMove);

    const draw = (timestamp: number) => {
      const dt = timestamp - timeRef.current;
      timeRef.current = timestamp;

      const logicalW = canvas.width / (window.devicePixelRatio || 1);
      const logicalH = canvas.height / (window.devicePixelRatio || 1);
      ctx.clearRect(0, 0, logicalW, logicalH);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const t = timestamp * 0.001; // seconds

      for (const p of particlesRef.current) {
        const dx = p.x - mx;
        const dy = p.y - my;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // Idle breathe pulse
        const pulse = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 0.6 + p.phase));

        // Mouse proximity glow
        let boost = 0;
        if (dist < influenceRadius) {
          const t2 = 1 - dist / influenceRadius;
          boost = glowIntensity * t2 * t2 * (3 - 2 * t2); // smoothstep
        }

        p.opacity = p.baseOpacity * pulse + boost;

        // Draw glow halo when boosted
        if (boost > 0.05) {
          const glowAlpha = boost * 0.35;
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 14 + boost * 10);
          grad.addColorStop(0, `rgba(${colorRgb},${glowAlpha})`);
          grad.addColorStop(1, `rgba(${colorRgb},0)`);
          ctx.beginPath();
          ctx.arc(p.x, p.y, 14 + boost * 10, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
        }

        // Draw dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1 + boost * 0.5), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${colorRgb},${Math.min(1, p.opacity)})`;
        ctx.fill();
      }

      // Draw large cursor glow aura
      if (mx > 0 && my > 0) {
        const aura = ctx.createRadialGradient(mx, my, 0, mx, my, influenceRadius * 1.2);
        aura.addColorStop(0, `rgba(${colorRgb},0.06)`);
        aura.addColorStop(0.5, `rgba(${colorRgb},0.02)`);
        aura.addColorStop(1, `rgba(${colorRgb},0)`);
        ctx.beginPath();
        ctx.arc(mx, my, influenceRadius * 1.2, 0, Math.PI * 2);
        ctx.fillStyle = aura;
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    timeRef.current = performance.now();
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [buildGrid, colorRgb, influenceRadius, glowIntensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}
