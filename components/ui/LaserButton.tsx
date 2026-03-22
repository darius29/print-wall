"use client";

import Link from "next/link";
import { ReactNode } from "react";

interface LaserButtonProps {
  variant: "primary" | "outline-cyan" | "outline-pink";
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

const variantClass: Record<LaserButtonProps["variant"], string> = {
  primary:       "btn-primary",
  "outline-cyan": "btn-secondary",
  "outline-pink":
    "focus-ring motion-base inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold",
};

// outline-pink is niche enough to stay inline (not yet a shared CTA pattern)
const outlinePinkStyle: React.CSSProperties = {
  color: "var(--laser-pink)",
  border: "1px solid rgba(240,0,184,0.35)",
  background: "linear-gradient(120deg, rgba(240,0,184,0.07), rgba(122,92,255,0.06))",
  fontFamily: "var(--font-body)",
  fontSize: "14px",
  letterSpacing: "0.02em",
  textDecoration: "none",
  cursor: "pointer",
};

export default function LaserButton({
  variant,
  children,
  href,
  onClick,
  className = "",
  disabled = false,
  type = "button",
}: LaserButtonProps) {
  const cls = `${variantClass[variant]} ${className}`.trim();
  const style = variant === "outline-pink" ? outlinePinkStyle : undefined;

  if (href) {
    return (
      <Link
        href={href}
        className={cls}
        style={style}
        aria-disabled={disabled}
        tabIndex={disabled ? -1 : undefined}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={cls}
      style={style}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
