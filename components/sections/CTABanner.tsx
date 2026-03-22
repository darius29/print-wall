"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import LaserButton from "@/components/ui/LaserButton";

export default function CTABanner() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      ref={ref}
      style={{
        background: "var(--bg-surface)",
        position: "relative",
        overflow: "hidden",
        padding: "100px 24px",
      }}
    >
      {/* Concentric rings */}
      {[1, 2, 3].map((i) => (
        <motion.div
          key={i}
          aria-hidden="true"
          animate={inView ? { scale: [1, 1 + i * 0.04, 1], opacity: [0.6, 0.2, 0.6] } : {}}
          transition={{ duration: 3, delay: i * 0.5, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: `${200 + i * 160}px`,
            height: `${200 + i * 160}px`,
            borderRadius: "50%",
            border: `1px solid rgba(124,58,237,${0.25 - i * 0.06})`,
            pointerEvents: "none",
          }}
        />
      ))}

      {/* Background radial glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: "600px",
          height: "400px",
          background:
            "radial-gradient(ellipse, rgba(124,58,237,0.12) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "700px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "20px",
          textAlign: "center",
        }}
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "20px",
            color: "var(--text-secondary)",
            margin: 0,
            letterSpacing: "0.05em",
          }}
        >
          Peretele tău merită
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(42px, 6vw, 72px)",
            fontWeight: 900,
            color: "var(--laser-cyan)",
            textShadow:
              "0 0 20px rgba(0,188,212,0.6), 0 0 60px rgba(0,188,212,0.2)",
            margin: 0,
            lineHeight: 1.05,
          }}
        >
          MAI MULT
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.25 }}
          style={{ display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "center" }}
        >
          <LaserButton variant="primary" href="/contact">
            Solicită Ofertă
          </LaserButton>
          <LaserButton variant="outline-cyan" href="tel:+40756123456">
            Sună Acum
          </LaserButton>
        </motion.div>
      </div>
    </section>
  );
}
