"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { label: "Colecții", href: "#colectii" },
  { label: "Produse", href: "#produse" },
  { label: "Cum Funcționează", href: "#cum-functioneaza" },
  { label: "Galerie", href: "#galerie" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-3"
            : "bg-transparent py-5"
        }`}
        style={scrolled ? {
          background: "rgba(2,2,9,0.92)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(0,240,255,0.1)",
          boxShadow: "0 4px 32px rgba(0,0,0,0.6), 0 0 40px rgba(0,240,255,0.04)",
        } : {}}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div
              className="w-8 h-8 flex items-center justify-center relative"
              style={{
                border: "1.5px solid rgba(0,240,255,0.4)",
                boxShadow: "0 0 12px rgba(0,240,255,0.25), inset 0 0 12px rgba(0,240,255,0.04)",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "var(--laser)",
                  lineHeight: 1,
                  textShadow: "0 0 10px var(--laser-glow)",
                }}
              >
                P
              </span>
            </div>
            <span
              style={{
                fontFamily: "var(--font-cormorant)",
                letterSpacing: "0.22em",
                color: "var(--text-bright)",
                fontSize: "15px",
                fontWeight: 500,
                textTransform: "uppercase",
              }}
            >
              PrintWall
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative group"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  fontWeight: 400,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "var(--text-mid)",
                  textDecoration: "none",
                  transition: "color 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "var(--laser)";
                  (e.currentTarget as HTMLElement).style.textShadow = "0 0 10px var(--laser-glow)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "var(--text-mid)";
                  (e.currentTarget as HTMLElement).style.textShadow = "none";
                }}
              >
                {link.label}
                <span
                  className="absolute -bottom-0.5 left-0 w-0 h-px group-hover:w-full transition-all duration-300"
                  style={{
                    background: "var(--laser)",
                    boxShadow: "0 0 6px var(--laser-glow)",
                  }}
                />
              </Link>
            ))}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link
              href="#contact"
              className="hidden lg:flex btn-laser text-[10px] py-2.5 px-5"
            >
              Comandă Acum
            </Link>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5"
              aria-label="Toggle menu"
            >
              <span
                className={`block w-6 h-px transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-1.75" : ""}`}
                style={{ background: menuOpen ? "var(--laser)" : "var(--text-mid)", boxShadow: menuOpen ? "0 0 6px var(--laser-glow)" : "none" }}
              />
              <span
                className={`block w-6 h-px transition-all duration-300 ${menuOpen ? "opacity-0 scale-x-0" : ""}`}
                style={{ background: "var(--text-mid)" }}
              />
              <span
                className={`block w-6 h-px transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-1.75" : ""}`}
                style={{ background: menuOpen ? "var(--laser)" : "var(--text-mid)", boxShadow: menuOpen ? "0 0 6px var(--laser-glow)" : "none" }}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 flex flex-col transition-all duration-500 lg:hidden ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{ background: "rgba(2,2,9,0.97)", backdropFilter: "blur(24px)" }}
      >
        {/* Decorative grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,240,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.03) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Ambient glow */}
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(155,93,229,0.1) 0%, transparent 70%)", filter: "blur(40px)" }}
        />

        <div className="relative z-10 flex-1 flex flex-col items-center justify-center gap-8 pt-20">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="group flex items-center gap-4"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(28px, 8vw, 42px)",
                fontWeight: 300,
                fontStyle: "italic",
                color: "var(--text-mid)",
                textDecoration: "none",
                transitionDelay: `${i * 60}ms`,
                transition: "color 0.3s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color = "var(--laser)";
                (e.currentTarget as HTMLElement).style.textShadow = "0 0 20px var(--laser-glow)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color = "var(--text-mid)";
                (e.currentTarget as HTMLElement).style.textShadow = "none";
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link href="#contact" onClick={() => setMenuOpen(false)} className="btn-laser mt-4">
            Comandă Acum
          </Link>
        </div>

        <div className="relative z-10 pb-10 text-center">
          <span className="section-label" style={{ opacity: 0.5 }}>
            Laser · Precision · Wall Art
          </span>
        </div>
      </div>
    </>
  );
}
