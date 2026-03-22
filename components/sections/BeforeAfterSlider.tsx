"use client";

import { useState, useRef, useCallback, useEffect } from "react";

interface BeforeAfterSliderProps {
  beforeLabel?: string;
  afterLabel?: string;
  projectName: string;
  surface: string;
  duration: string;
  description?: string;
  beforeBg: string;
  afterBg: string;
  initialPosition?: number;
}

export default function BeforeAfterSlider({
  beforeLabel = "BEFORE",
  afterLabel = "AFTER",
  projectName,
  surface,
  duration,
  description,
  beforeBg,
  afterBg,
  initialPosition = 50,
}: BeforeAfterSliderProps) {
  // ariaPosition is only updated on drag-end — no re-renders during drag
  const [ariaPosition, setAriaPosition] = useState(initialPosition);
  const positionRef  = useRef(initialPosition);
  const isDragging   = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const afterRef     = useRef<HTMLDivElement>(null);
  const dividerRef   = useRef<HTMLDivElement>(null);

  /** Write directly to DOM — zero React re-renders */
  const applyPosition = useCallback((pos: number) => {
    positionRef.current = pos;
    if (afterRef.current)
      afterRef.current.style.clipPath = `inset(0 ${100 - pos}% 0 0)`;
    if (dividerRef.current)
      dividerRef.current.style.left = `${pos}%`;
  }, []);

  const calcPos = useCallback(
    (clientX: number) => {
      if (!containerRef.current) return;
      const { left, width } = containerRef.current.getBoundingClientRect();
      applyPosition(Math.min(100, Math.max(0, ((clientX - left) / width) * 100)));
    },
    [applyPosition],
  );

  /* ------ Mouse ------ */
  const onMouseDown = useCallback(
    (e: React.MouseEvent) => {
      isDragging.current = true;
      if (containerRef.current) containerRef.current.style.cursor = "grabbing";
      calcPos(e.clientX);
    },
    [calcPos],
  );

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (!isDragging.current) return;
      calcPos(e.clientX);
    };
    const up = () => {
      if (!isDragging.current) return;
      isDragging.current = false;
      if (containerRef.current) containerRef.current.style.cursor = "grab";
      setAriaPosition(Math.round(positionRef.current));
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    };
  }, [calcPos]);

  /* ------ Touch ------ */
  const onTouchStart = useCallback(
    (e: React.TouchEvent) => {
      isDragging.current = true;
      calcPos(e.touches[0].clientX);
    },
    [calcPos],
  );
  const onTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (!isDragging.current) return;
      e.preventDefault();
      calcPos(e.touches[0].clientX);
    },
    [calcPos],
  );
  const onTouchEnd = useCallback(() => {
    isDragging.current = false;
    setAriaPosition(Math.round(positionRef.current));
  }, []);

  /* ------ Keyboard ------ */
  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      let p = positionRef.current;
      if (e.key === "ArrowLeft")  p = Math.max(0,  p - 2);
      else if (e.key === "ArrowRight") p = Math.min(100, p + 2);
      else return;
      applyPosition(p);
      setAriaPosition(Math.round(p));
    },
    [applyPosition],
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

      {/* ── Slider ─────────────────────────────────────────── */}
      <div
        ref={containerRef}
        role="slider"
        aria-label="Slider înainte/după"
        aria-valuenow={ariaPosition}
        aria-valuemin={0}
        aria-valuemax={100}
        tabIndex={0}
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onKeyDown={onKeyDown}
        style={{
          position: "relative",
          overflow: "hidden",
          borderRadius: "16px",
          aspectRatio: "16/9",
          cursor: "grab",
          userSelect: "none",
          touchAction: "none",
          outline: "none",
          border: "1px solid rgba(124,58,237,0.25)",
          boxShadow: "0 0 0 1px rgba(0,240,255,0.06)",
        }}
      >
        {/* Before */}
        <div style={{ position: "absolute", inset: 0, background: beforeBg }} />

        {/* After — clip-path updated via ref, willChange enables GPU layer */}
        <div
          ref={afterRef}
          style={{
            position: "absolute",
            inset: 0,
            background: afterBg,
            clipPath: `inset(0 ${100 - initialPosition}% 0 0)`,
            willChange: "clip-path",
          }}
        />

        {/* Divider line — left updated via ref */}
        <div
          ref={dividerRef}
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${initialPosition}%`,
            width: "2px",
            transform: "translateX(-50%)",
            background: "var(--laser-cyan)",
            boxShadow:
              "0 0 8px rgba(0,240,255,0.9), 0 0 20px rgba(0,240,255,0.4)",
            zIndex: 10,
            willChange: "left",
            pointerEvents: "none",
          }}
        >
          {/* Handle circle */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              border: "1.5px solid rgba(0,240,255,0.8)",
              background: "rgba(6,4,15,0.88)",
              backdropFilter: "blur(10px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow:
                "0 0 12px rgba(0,240,255,0.45), inset 0 0 8px rgba(0,240,255,0.07)",
              pointerEvents: "all",
            }}
          >
            <svg
              width="18"
              height="12"
              viewBox="0 0 18 12"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 1L1 6l5 5"
                stroke="#F0ECF8"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12 1l5 5-5 5"
                stroke="#F0ECF8"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* BEFORE badge */}
        <div
          style={{
            position: "absolute",
            top: "12px",
            left: "12px",
            zIndex: 5,
            background: "rgba(6,4,15,0.72)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: "6px",
            padding: "4px 10px",
            fontFamily: "var(--font-display)",
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.1em",
            color: "var(--text-secondary)",
          }}
        >
          {beforeLabel}
        </div>

        {/* AFTER badge */}
        <div
          style={{
            position: "absolute",
            top: "12px",
            right: "12px",
            zIndex: 5,
            background: "rgba(124,58,237,0.82)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(157,92,245,0.4)",
            borderRadius: "6px",
            padding: "4px 10px",
            fontFamily: "var(--font-display)",
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.1em",
            color: "#F0ECF8",
          }}
        >
          {afterLabel}
        </div>
      </div>

      {/* ── Info ───────────────────────────────────────────── */}
      <div>
        <p
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "11px",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "var(--text-muted)",
            marginBottom: "10px",
          }}
        >
          Folosește mouse-ul/touch sau tastele pentru comparație.
        </p>
        <h3
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "22px",
            fontWeight: 600,
            color: "var(--text-primary)",
            lineHeight: 1.2,
            marginBottom: "4px",
          }}
        >
          {projectName}
        </h3>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "14px",
            color: "var(--text-secondary)",
            marginBottom: description ? "8px" : 0,
          }}
        >
          Suprafață: {surface} • Durată: {duration}
        </p>
        {description && (
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "14px",
              lineHeight: 1.65,
              color: "var(--text-secondary)",
            }}
          >
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
