"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import NeonBadge from "@/components/ui/NeonBadge";
import LaserButton from "@/components/ui/LaserButton";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
}

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let angle = 0;

    const beamColors = [
      { stroke: "rgba(124,58,237,0.25)", grad: "rgba(124,58,237,0.35)" },
      { stroke: "rgba(0,240,255,0.25)", grad: "rgba(0,240,255,0.35)" },
      { stroke: "rgba(240,0,184,0.25)", grad: "rgba(240,0,184,0.35)" },
    ];
    const particleColors = ["#00F0FF", "#9D5CF5", "#F000B8"];

    const particles: Particle[] = Array.from({ length: 50 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      size: 1 + Math.random() * 1.5,
      alpha: 0.4 + Math.random() * 0.4,
      color: particleColors[Math.floor(Math.random() * particleColors.length)],
    }));

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Radial mesh gradient background
      const grad = ctx.createRadialGradient(
        w / 2,
        h / 2,
        0,
        w / 2,
        h / 2,
        Math.max(w, h) * 0.7,
      );
      grad.addColorStop(0, "rgba(124,58,237,0.12)");
      grad.addColorStop(0.5, "rgba(11,7,23,0.5)");
      grad.addColorStop(1, "rgba(6,4,15,0.9)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Perspective grid
      const vanishX = w / 2;
      const vanishY = h / 2;
      ctx.lineWidth = 0.5;
      ctx.strokeStyle = "rgba(124,58,237,0.08)";
      for (let x = 0; x < w; x += 60) {
        ctx.beginPath();
        ctx.moveTo(vanishX, vanishY);
        ctx.lineTo(x, h);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(vanishX, vanishY);
        ctx.lineTo(x, 0);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 60) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Laser beams
      const diagonal = Math.sqrt(w * w + h * h) * 0.8;
      for (let i = 0; i < 6; i++) {
        const beamAngle = angle + (i * Math.PI * 2) / 6;
        const color = beamColors[i % beamColors.length];
        const endX = w / 2 + Math.cos(beamAngle) * diagonal;
        const endY = h / 2 + Math.sin(beamAngle) * diagonal;

        const beamGrad = ctx.createLinearGradient(w / 2, h / 2, endX, endY);
        beamGrad.addColorStop(0, color.grad);
        beamGrad.addColorStop(1, "rgba(0,0,0,0)");

        ctx.beginPath();
        ctx.moveTo(w / 2, h / 2);
        ctx.lineTo(endX, endY);
        ctx.globalAlpha = 1;
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = beamGrad;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      angle += 0.0008;

      // Particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const metrics = [
    { value: "2880 DPI", label: "Rezoluție" },
    { value: "500+", label: "Proiecte" },
    { value: "≤30min/m²", label: "Viteză" },
    { value: "100% UV", label: "Rezistent" },
  ];

  return (
    <section
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Canvas Background */}
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          zIndex: 0,
        }}
        aria-hidden="true"
      />

      {/* Scan lines overlay */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)",
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          textAlign: "center",
          padding: "120px 24px 80px",
          maxWidth: "900px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "28px",
        }}
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <NeonBadge color="green" dot>
            Tudox Wall PrinterECO · Live · Timișoara
          </NeonBadge>
        </motion.div>

        {/* H1 */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(48px, 7vw, 88px)",
            fontWeight: 900,
            lineHeight: 1.1,
            letterSpacing: "0.01em",
            margin: 0,
          }}
        >
          {/* Linia 1 — solid alb */}
          <span style={{ display: "block", color: "#F0ECF8" }}>
            PEREȚII TĂI
          </span>

          {/* Linia 2 — outline gol, stroke alb */}
          <span
            style={{
              display: "block",
              color: "transparent",
              WebkitTextStroke: "2px rgba(240,242,255,0.80)",
              paintOrder: "stroke fill",
            }}
          >
            MERITĂ
          </span>

          {/* Linia 3 — cyan solid cu glow în straturi */}
          <span
            style={{
              display: "block",
              color: "#00F0FF",
              letterSpacing: "0.04em",
              textShadow: [
                "0 0 12px rgba(0,240,255,0.95)",
                "0 0 30px rgba(0,240,255,0.65)",
                "0 0 70px rgba(0,240,255,0.35)",
                "0 0 120px rgba(0,240,255,0.15)",
              ].join(", "),
            }}
          >
            MAI MULT
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "18px",
            color: "var(--text-secondary)",
            lineHeight: 1.7,
            maxWidth: "520px",
            margin: 0,
          }}
        >
          Print UV direct pe pereți cu rezoluție 2880 DPI. Fără praf, fără
          șantier, fără compromisuri.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          style={{
            display: "flex",
            gap: "16px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <LaserButton variant="primary" href="/contact">
            Solicită Ofertă Gratuită
          </LaserButton>
          <LaserButton variant="outline-cyan" href="/portofoliu">
            Vezi Portofoliul
          </LaserButton>
        </motion.div>

        {/* Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          style={{
            display: "flex",
            gap: "40px",
            flexWrap: "wrap",
            justifyContent: "center",
            marginTop: "8px",
          }}
        >
          {metrics.map((m) => (
            <div
              key={m.value}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "20px",
                  fontWeight: 500,
                  color: "var(--laser-cyan)",
                  textShadow: "0 0 16px rgba(0,240,255,0.5)",
                  letterSpacing: "0.05em",
                }}
              >
                {m.value}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "12px",
                  color: "var(--text-secondary)",
                  letterSpacing: "0.05em",
                }}
              >
                {m.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "200px",
          background:
            "linear-gradient(to bottom, transparent, var(--bg-primary))",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />
    </section>
  );
}
