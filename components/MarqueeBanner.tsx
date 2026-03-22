export default function MarqueeBanner() {
  const items = [
    "Canvas Premium",
    "Postere Artistice",
    "Artă Înrămată",
    "Printuri Metal",
    "Fotografii Fine Art",
    "Tablouri Panoramice",
    "Decor Personalizat",
    "Calitate Muzeală",
  ];
  const repeated = [...items, ...items];

  return (
    <div
      className="w-full py-4 overflow-hidden relative"
      style={{
        background: "var(--deep)",
        borderTop: "1px solid rgba(0,240,255,0.08)",
        borderBottom: "1px solid rgba(0,240,255,0.08)",
      }}
    >
      {/* Laser edge glows */}
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{ background: "linear-gradient(to right, transparent, var(--laser-dim), transparent)", opacity: 0.5 }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px pointer-events-none"
        style={{ background: "linear-gradient(to right, transparent, var(--laser-dim), transparent)", opacity: 0.5 }}
      />

      <div className="flex animate-marquee">
        {repeated.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-6 px-8 shrink-0"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              letterSpacing: "0.2em",
              color: "var(--laser)",
              textTransform: "uppercase",
              textShadow: "0 0 10px var(--laser-glow)",
            }}
          >
            {item}
            <span
              className="w-1.5 h-1.5 rounded-full inline-block"
              style={{
                background: "var(--neon)",
                boxShadow: "0 0 6px var(--neon-glow)",
              }}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
