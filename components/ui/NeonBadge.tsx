import { ReactNode } from "react";

interface NeonBadgeProps {
  children: ReactNode;
  color?: "cyan" | "green" | "pink" | "violet";
  dot?: boolean;
}

const colorMap = {
  cyan: {
    text: "var(--laser-cyan)",
    border: "rgba(0,240,255,0.3)",
    dotBg: "var(--laser-cyan)",
    dotShadow: "0 0 6px rgba(0,240,255,0.8)",
  },
  green: {
    text: "var(--laser-green)",
    border: "rgba(0,255,136,0.3)",
    dotBg: "var(--laser-green)",
    dotShadow: "0 0 6px rgba(0,255,136,0.8)",
  },
  pink: {
    text: "var(--laser-pink)",
    border: "rgba(240,0,184,0.3)",
    dotBg: "var(--laser-pink)",
    dotShadow: "0 0 6px rgba(240,0,184,0.8)",
  },
  violet: {
    text: "var(--accent-light)",
    border: "rgba(124,58,237,0.35)",
    dotBg: "var(--accent-light)",
    dotShadow: "0 0 6px rgba(157,92,245,0.8)",
  },
};

export default function NeonBadge({
  children,
  color = "cyan",
  dot = false,
}: NeonBadgeProps) {
  const c = colorMap[color];

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        background: "rgba(11,7,23,0.6)",
        backdropFilter: "blur(8px)",
        border: `1px solid ${c.border}`,
        borderRadius: "999px",
        padding: "4px 12px",
        fontFamily: "var(--font-mono)",
        fontSize: "11px",
        fontWeight: 400,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color: c.text,
      }}
    >
      {dot && (
        <span
          style={{
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            background: c.dotBg,
            boxShadow: c.dotShadow,
            animation: "led-pulse 2s ease-in-out infinite",
            flexShrink: 0,
          }}
        />
      )}
      {children}
    </span>
  );
}
