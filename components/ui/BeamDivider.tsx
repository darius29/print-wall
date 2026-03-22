interface BeamDividerProps {
  className?: string;
  reversed?: boolean;
}

export default function BeamDivider({ className = "", reversed = false }: BeamDividerProps) {
  return (
    <div
      className={`py-4 ${className}`}
      aria-hidden="true"
    >
      <div
        style={{
          height: "1px",
          background: reversed
            ? "linear-gradient(to right, transparent, var(--laser-pink), var(--accent), var(--laser-cyan), transparent)"
            : "linear-gradient(to right, transparent, var(--laser-cyan), var(--accent), var(--laser-pink), transparent)",
          boxShadow:
            "0 0 12px rgba(0,240,255,0.4), 0 0 24px rgba(124,58,237,0.2)",
        }}
      />
    </div>
  );
}
