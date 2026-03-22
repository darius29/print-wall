"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ background: "var(--void)" }}
    >
      {/* Grid background */}
      <div className="absolute inset-0 hero-grid pointer-events-none" />

      {/* Ambient glow — purple top-left */}
      <div
        className="absolute -top-20 -left-40 w-150 h-150 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(155,93,229,0.12) 0%, transparent 65%)",
          filter: "blur(60px)",
        }}
      />
      {/* Ambient glow — cyan right */}
      <div
        className="absolute top-1/4 right-0 w-100 h-125 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(0,188,212,0.08) 0%, transparent 65%)",
          filter: "blur(50px)",
        }}
      />
      {/* Ambient glow — purple bottom-center */}
      <div
        className="absolute bottom-0 left-1/3 w-80 h-80 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(155,93,229,0.07) 0%, transparent 70%)",
          filter: "blur(70px)",
        }}
      />

      {/* Animated laser scan line */}
      <div
        className="animate-laser-scan pointer-events-none"
        style={{
          height: "1px",
          background: "linear-gradient(to right, transparent 0%, var(--laser) 20%, var(--laser) 80%, transparent 100%)",
          boxShadow: "0 0 12px var(--laser-glow), 0 0 30px rgba(0,188,212,0.15)",
        }}
      />

      {/* Vertical decorative line — right side */}
      <div
        className="absolute right-1/4 top-0 bottom-0 w-px pointer-events-none hidden xl:block"
        style={{
          background: "linear-gradient(to bottom, transparent, rgba(0,188,212,0.12) 30%, rgba(0,188,212,0.12) 70%, transparent)",
        }}
      />

      {/* Vertical text */}
      <div className="absolute right-8 lg:right-14 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-3 pointer-events-none">
        <span
          style={{
            writingMode: "vertical-rl",
            letterSpacing: "0.22em",
            color: "var(--text-dim)",
            fontSize: "10px",
            fontFamily: "var(--font-mono)",
            textTransform: "uppercase",
          }}
        >
          Laser · Precision · Art
        </span>
        <span
          className="block w-px h-16"
          style={{
            background: "linear-gradient(to bottom, var(--laser-dim), transparent)",
            boxShadow: "0 0 8px var(--laser-glow)",
          }}
        />
      </div>

      {/* Main content */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-6 lg:px-12 flex flex-col justify-center pt-28 pb-16">
        <div className="max-w-4xl">
          {/* Label */}
          <div className="flex items-center gap-4 mb-8 animate-fade-up">
            <span className="laser-line animate-line" />
            <span className="section-label">Artă pentru spațiul tău</span>
          </div>

          {/* Headline */}
          <h1
            className="animate-fade-up delay-200"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(52px, 9vw, 120px)",
              fontWeight: 300,
              lineHeight: 1.0,
              color: "var(--text-bright)",
              letterSpacing: "-0.01em",
            }}
          >
            Transformă{" "}
            <em
              style={{
                fontStyle: "italic",
                color: "var(--laser)",
                fontWeight: 400,
                textShadow: "0 0 30px var(--laser-glow), 0 0 70px rgba(0,188,212,0.15)",
              }}
            >
              orice
            </em>
            <br />
            perete într-o
            <br />
            <span
              style={{
                fontWeight: 600,
                color: "var(--text-bright)",
              }}
            >
              operă de artă
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="mt-8 max-w-lg leading-relaxed animate-fade-up delay-400"
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontSize: "16px",
              fontWeight: 300,
              color: "var(--text-mid)",
            }}
          >
            Printuri de calitate muzeală, canvas premium, artă înrămată și postere
            — create cu precizie laser și livrate direct la ușa ta.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4 mt-10 animate-fade-up delay-500">
            <Link href="#colectii" className="btn-laser">
              Explorează Colecțiile
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
            <Link href="#cum-functioneaza" className="btn-ghost">
              Cum Funcționează
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 flex flex-wrap gap-10 animate-fade-up delay-700">
            {[
              { value: "10,000+", label: "Clienți Mulțumiți" },
              { value: "500+", label: "Modele Disponibile" },
              { value: "48h", label: "Livrare Rapidă" },
              { value: "100%", label: "Satisfacție Garantată" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1 group cursor-default">
                <span
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    fontSize: "28px",
                    lineHeight: 1,
                    fontWeight: 600,
                    color: "var(--text-bright)",
                    transition: "color 0.3s ease, text-shadow 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "var(--laser)";
                    (e.currentTarget as HTMLElement).style.textShadow = "0 0 20px var(--laser-glow)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "var(--text-bright)";
                    (e.currentTarget as HTMLElement).style.textShadow = "none";
                  }}
                >
                  {stat.value}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "10px",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "var(--text-dim)",
                  }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hero bottom strip */}
      <div className="w-full overflow-hidden animate-fade-up delay-800" style={{ height: "200px" }}>
        <div className="flex h-full gap-px">
          {[
            { bg: "linear-gradient(160deg, #07071f 0%, #12103a 100%)", label: "Canvas", accent: "#00bcd4" },
            { bg: "linear-gradient(160deg, #0d0920 0%, #1e0a38 100%)", label: "Poster", accent: "#9b5de5" },
            { bg: "linear-gradient(160deg, #080820 0%, #150e30 100%)", label: "Înrămat", accent: "#00bcd4" },
            { bg: "linear-gradient(160deg, #070718 0%, #14103a 100%)", label: "Metal", accent: "#f472b6" },
            { bg: "linear-gradient(160deg, #06061a 0%, #0e0a24 100%)", label: "Panoramic", accent: "#9b5de5" },
            { bg: "linear-gradient(160deg, #080918 0%, #120828 100%)", label: "Personalizat", accent: "#00bcd4" },
          ].map((item, i) => (
            <div
              key={i}
              className="flex-1 relative group overflow-hidden cursor-pointer"
              style={{ minWidth: 0 }}
            >
              <div className="w-full h-full" style={{ background: item.bg }} />
              {/* Neon top border on hover */}
              <div
                className="absolute top-0 left-0 right-0 h-px transition-all duration-500 scale-x-0 group-hover:scale-x-100 origin-left"
                style={{
                  background: item.accent,
                  boxShadow: `0 0 10px ${item.accent}, 0 0 20px ${item.accent}`,
                }}
              />
              {/* Laser vertical line */}
              <div
                className="absolute top-0 left-0 bottom-0 w-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `linear-gradient(to bottom, ${item.accent}, transparent)`,
                  boxShadow: `0 0 6px ${item.accent}`,
                }}
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                style={{ background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 60%)" }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "10px",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: item.accent,
                    textShadow: `0 0 10px ${item.accent}`,
                  }}
                >
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
