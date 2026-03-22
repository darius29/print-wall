"use client";

import { useEffect } from "react";

/**
 * Singleton: listens for pointermove globally and writes --gx / --gy
 * onto :root so every .glow-card can pick them up without its own listener.
 * Renders nothing — include once in layout.tsx.
 */
export default function GlowCursor() {
  useEffect(() => {
    const update = (e: PointerEvent) => {
      const root = document.documentElement;
      root.style.setProperty("--gx", `${e.clientX}px`);
      root.style.setProperty("--gy", `${e.clientY}px`);
    };
    document.addEventListener("pointermove", update, { passive: true });
    return () => document.removeEventListener("pointermove", update);
  }, []);

  return null;
}
