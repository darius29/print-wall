import { ReactNode, CSSProperties } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: "cyan" | "violet" | "pink" | false;
  style?: CSSProperties;
}

const staticGlow: Record<string, string> = {
  cyan:   "0 0 24px rgba(0,188,212,0.14),  0 0 48px rgba(0,188,212,0.05)",
  violet: "0 0 24px rgba(124,58,237,0.18), 0 0 48px rgba(124,58,237,0.07)",
  pink:   "0 0 24px rgba(240,0,184,0.14),  0 0 48px rgba(240,0,184,0.05)",
};

export default function GlassCard({
  children,
  className = "",
  hover = false,
  glow = false,
  style,
}: GlassCardProps) {
  return (
    <div
      className={`glow-card ${hover ? "glass-card-hover" : ""} ${className}`}
      style={{
        background: "rgba(11,7,23,0.65)",
        backdropFilter: "blur(16px) saturate(180%)",
        WebkitBackdropFilter: "blur(16px) saturate(180%)",
        border: "1px solid var(--border)",
        borderRadius: "12px",
        transition: "border-color 300ms ease, box-shadow 300ms ease",
        boxShadow: glow ? staticGlow[glow] : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
