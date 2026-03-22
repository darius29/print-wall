"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";

interface Step {
  number: number;
  title: string;
  description: string;
  detail: string;
  icon: string;
}

const steps: Step[] = [
  {
    number: 1,
    title: "Consultare",
    description: "Analizăm spațiul și cerințele tale.",
    detail:
      "Discutăm despre spațiu, suprafață, design dorit și buget. Îți oferim sfaturi tehnice și de design complet gratuit. Vizita de evaluare este inclusă în ofertă.",
    icon: "💬",
  },
  {
    number: 2,
    title: "Design",
    description: "Creăm sau adaptăm designul pentru peretele tău.",
    detail:
      "Dacă ai deja un fișier, îl optimizăm pentru printare la rezoluție maximă. Dacă nu, echipa noastră de design îți creează murale personalizate pe baza preferințelor tale.",
    icon: "🎨",
  },
  {
    number: 3,
    title: "Printare",
    description: "Echipamentul Tudox ECO printează direct pe perete.",
    detail:
      "Tudox Wall PrinterECO se deplasează pe suprafața peretelui și printează UV la 2880 DPI. Fără substrat intermediar, fără praf, fără miros. Viteza de ≤30 min/m² garantează un proces rapid.",
    icon: "🖨️",
  },
  {
    number: 4,
    title: "Livrare",
    description: "Finalizăm și predăm proiectul.",
    detail:
      "Verificăm calitatea fiecărui detaliu, curățăm zona de lucru și îți predăm peretele gata de admirati. Garanție 5 ani pentru culorile UV.",
    icon: "✅",
  },
];

export default function ProcessSteps() {
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref} style={{ width: "100%" }}>
      {/* Desktop: horizontal */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "0",
          position: "relative",
        }}
        className="hidden md:grid"
      >
        {/* Connecting line */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "24px",
            left: "12.5%",
            right: "12.5%",
            height: "2px",
            background:
              "linear-gradient(to right, var(--accent), var(--laser-cyan))",
            zIndex: 0,
          }}
        />

        {steps.map((step, i) => (
          <motion.div
            key={step.number}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.12 }}
            style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px", padding: "0 16px" }}
          >
            <button
              onClick={() => setActiveStep(activeStep === step.number ? null : step.number)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: 0,
                position: "relative",
                zIndex: 1,
              }}
              aria-expanded={activeStep === step.number}
            >
              <div
                className="step-node"
                style={{
                  background: activeStep === step.number ? "var(--accent)" : "var(--bg-surface)",
                  transform: activeStep === step.number ? "scale(1.15)" : "scale(1)",
                  transition: "all 300ms ease",
                  boxShadow: activeStep === step.number
                    ? "0 0 24px var(--accent-glow), 0 0 48px rgba(124,58,237,0.2)"
                    : "0 0 16px var(--accent-glow)",
                }}
              >
                {step.number}
              </div>
            </button>

            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "20px", marginBottom: "8px" }}>{step.icon}</div>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "var(--text-primary)",
                  margin: "0 0 6px",
                  letterSpacing: "0.05em",
                }}
              >
                {step.title}
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "13px",
                  color: "var(--text-secondary)",
                  margin: 0,
                  lineHeight: 1.6,
                }}
              >
                {step.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Detail card */}
      <AnimatePresence>
        {activeStep !== null && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            style={{ overflow: "hidden", marginTop: "24px" }}
            className="hidden md:block"
          >
            <GlassCard style={{ padding: "24px" }}>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "15px",
                  color: "var(--text-secondary)",
                  lineHeight: 1.75,
                  margin: 0,
                }}
              >
                {steps.find((s) => s.number === activeStep)?.detail}
              </p>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile: vertical */}
      <div
        className="flex flex-col md:hidden"
        style={{ gap: "0" }}
      >
        {steps.map((step, i) => (
          <motion.div
            key={step.number}
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            style={{ display: "flex", gap: "16px", position: "relative", paddingBottom: "24px" }}
          >
            {/* Vertical connector */}
            {i < steps.length - 1 && (
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: "23px",
                  top: "48px",
                  bottom: 0,
                  width: "2px",
                  background: "linear-gradient(to bottom, var(--accent), var(--laser-cyan))",
                }}
              />
            )}

            <div className="step-node" style={{ flexShrink: 0 }}>
              {step.number}
            </div>

            <div style={{ paddingTop: "8px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                <span style={{ fontSize: "18px" }}>{step.icon}</span>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "16px",
                    fontWeight: 600,
                    color: "var(--text-primary)",
                    margin: 0,
                    letterSpacing: "0.04em",
                  }}
                >
                  {step.title}
                </h3>
              </div>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "14px",
                  color: "var(--text-secondary)",
                  margin: 0,
                  lineHeight: 1.65,
                }}
              >
                {step.detail}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
