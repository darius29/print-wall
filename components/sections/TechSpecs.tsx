"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";

const specs = [
  { label: "Rezoluție", value: "2880 DPI", unit: "" },
  { label: "Lățime max", value: "1.6 m", unit: "" },
  { label: "Viteză", value: "≤30", unit: "min/m²" },
  { label: "Cerneală", value: "UV Eco", unit: "" },
  { label: "Capete", value: "DX7", unit: "Piezo" },
  { label: "Garanție", value: "5", unit: "ani" },
];

export default function TechSpecs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div
      ref={ref}
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
        gap: "40px",
        alignItems: "start",
      }}
    >
      {/* Specs Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "16px",
        }}
      >
        {specs.map((spec, i) => (
          <motion.div
            key={spec.label}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <GlassCard
              hover
              glow={i === 0 ? "cyan" : false}
              style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "6px" }}
            >
              <div style={{ display: "flex", alignItems: "baseline", gap: "4px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "24px",
                    fontWeight: 500,
                    color: "var(--laser-cyan)",
                    textShadow: "0 0 16px rgba(0,188,212,0.5)",
                    lineHeight: 1,
                  }}
                >
                  {spec.value}
                </span>
                {spec.unit && (
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "13px",
                      color: "var(--text-muted)",
                    }}
                  >
                    {spec.unit}
                  </span>
                )}
              </div>
              <span
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "13px",
                  color: "var(--text-secondary)",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}
              >
                {spec.label}
              </span>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Printer Visual (CSS only) */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.3 }}
      >
        <div
          style={{
            background: "linear-gradient(160deg, rgba(16,12,32,0.95) 0%, rgba(11,7,23,0.98) 100%)",
            border: "1px solid var(--border)",
            borderRadius: "16px",
            padding: "24px",
            boxShadow:
              "0 0 40px rgba(124,58,237,0.15), 0 0 80px rgba(124,58,237,0.05), inset 0 0 60px rgba(0,0,0,0.3)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "14px",
                fontWeight: 700,
                color: "var(--text-primary)",
                letterSpacing: "0.15em",
              }}
            >
              TUDOX ECO
            </span>
            <div style={{ display: "flex", gap: "6px" }}>
              {["var(--laser-green)", "var(--laser-cyan)", "var(--accent-light)"].map((c, i) => (
                <div
                  key={i}
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: c,
                    boxShadow: `0 0 6px ${c}`,
                    animation: "led-pulse 2s ease-in-out infinite",
                    animationDelay: `${i * 0.4}s`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Screen */}
          <div
            style={{
              background: "rgba(0,4,12,0.9)",
              border: "1px solid rgba(0,188,212,0.2)",
              borderRadius: "8px",
              height: "180px",
              position: "relative",
              overflow: "hidden",
              marginBottom: "20px",
            }}
          >
            {/* Scan lines on screen */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage:
                  "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,188,212,0.03) 3px, rgba(0,188,212,0.03) 6px)",
                pointerEvents: "none",
              }}
            />

            {/* Scanning beam */}
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                height: "2px",
                background:
                  "linear-gradient(to right, transparent, var(--laser-cyan), transparent)",
                boxShadow: "0 0 12px rgba(0,188,212,0.6)",
                animation: "scan-beam 2s linear infinite",
              }}
            />

            {/* Grid pattern */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage:
                  "linear-gradient(rgba(0,188,212,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,188,212,0.04) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />

            {/* Screen text */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "10px",
                  color: "rgba(0,188,212,0.5)",
                  letterSpacing: "0.2em",
                }}
              >
                PRINTING...
              </span>
              <div
                style={{
                  width: "120px",
                  height: "4px",
                  background: "rgba(0,188,212,0.1)",
                  borderRadius: "2px",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: "65%",
                    background: "var(--laser-cyan)",
                    borderRadius: "2px",
                    boxShadow: "0 0 8px rgba(0,188,212,0.6)",
                  }}
                />
              </div>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "10px",
                  color: "rgba(0,188,212,0.4)",
                  letterSpacing: "0.15em",
                }}
              >
                2880 DPI · UV ECO
              </span>
            </div>
          </div>

          {/* Nozzle row */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "6px",
              padding: "12px",
              background: "rgba(0,0,0,0.3)",
              borderRadius: "8px",
              border: "1px solid var(--border)",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "10px",
                color: "var(--text-muted)",
                letterSpacing: "0.1em",
                marginRight: "8px",
              }}
            >
              NOZZLES:
            </span>
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: "var(--laser-green)",
                  boxShadow: "0 0 4px rgba(0,255,136,0.8)",
                  animation: "led-pulse 2s ease-in-out infinite",
                  animationDelay: `${i * 0.15}s`,
                }}
              />
            ))}
          </div>

          {/* Ambient glow */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%,-50%)",
              width: "300px",
              height: "300px",
              borderRadius: "50%",
              background: "radial-gradient(ellipse, rgba(124,58,237,0.06) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />
        </div>
      </motion.div>
    </div>
  );
}
