"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import NeonBadge from "./NeonBadge";
import { ReactNode } from "react";

interface SectionHeaderProps {
  kicker: string;
  title: ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  titleGlow?: boolean;
}

export default function SectionHeader({
  kicker,
  title,
  subtitle,
  align = "center",
  titleGlow = false,
}: SectionHeaderProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const alignClass = align === "center" ? "items-center text-center" : "items-start text-left";
  const maxW = align === "center" ? "max-w-2xl mx-auto" : "max-w-2xl";

  return (
    <div ref={ref} className={`flex flex-col gap-4 ${alignClass}`}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <NeonBadge color="cyan" dot>
          {kicker}
        </NeonBadge>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1 }}
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(32px, 5vw, 64px)",
          fontWeight: 700,
          color: "var(--text-primary)",
          lineHeight: 1.1,
          letterSpacing: "-0.01em",
          textShadow: titleGlow ? "0 0 40px rgba(0,240,255,0.2)" : undefined,
        }}
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={maxW}
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "17px",
            color: "var(--text-secondary)",
            lineHeight: 1.7,
          }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
