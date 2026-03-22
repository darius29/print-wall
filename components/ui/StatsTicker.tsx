const stats = [
  "500+ PROIECTE",
  "2880 DPI",
  "UV+",
  "≤30 MIN / M²",
  "NON-TOXIC",
  "DX7 PRINTHEADS",
  "TUDOX ECO",
  "TIMIȘOARA",
];

export default function StatsTicker() {
  const items = [...stats, ...stats];

  return (
    <div
      style={{
        background: "rgba(124,58,237,0.04)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
        overflow: "hidden",
        padding: "14px 0",
      }}
      aria-hidden="true"
    >
      <div
        style={{
          display: "flex",
          animation: "marquee 32s linear infinite",
          whiteSpace: "nowrap",
        }}
      >
        {items.map((stat, i) => (
          <span
            key={i}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "24px",
              marginRight: "24px",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "12px",
                fontWeight: 500,
                letterSpacing: "0.2em",
                color: "var(--laser-cyan)",
                textShadow: "0 0 12px rgba(0,188,212,0.5)",
              }}
            >
              {stat}
            </span>
            <span
              style={{
                width: "4px",
                height: "4px",
                borderRadius: "50%",
                background: i % 2 === 0 ? "var(--laser-pink)" : "var(--laser-cyan)",
                flexShrink: 0,
                boxShadow: i % 2 === 0
                  ? "0 0 6px rgba(240,0,184,0.8)"
                  : "0 0 6px rgba(0,188,212,0.8)",
              }}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
