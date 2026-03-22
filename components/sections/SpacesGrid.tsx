"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";

interface SpaceItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  gradient: string;
  dotColor: string;
}

function HomeIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

function CoffeeIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
      <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z" />
      <line x1="6" y1="2" x2="6" y2="4" />
      <line x1="10" y1="2" x2="10" y2="4" />
      <line x1="14" y1="2" x2="14" y2="4" />
    </svg>
  );
}

function BriefcaseIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  );
}

function HotelIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <rect x="9" y="14" width="6" height="8" />
    </svg>
  );
}

function ShoppingBagIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

const spaces: SpaceItem[] = [
  {
    id: "acasa",
    title: "Acasă",
    description:
      "Transformă orice cameră într-un spațiu unic cu artă murală personalizată. Living, dormitor sau hol — pereții vorbesc despre tine.",
    icon: <HomeIcon />,
    gradient: "linear-gradient(135deg, rgba(124,58,237,0.15) 0%, rgba(0,240,255,0.05) 100%)",
    dotColor: "var(--accent-light)",
  },
  {
    id: "cafenele",
    title: "Cafenele",
    description:
      "Creează o atmosferă memorabilă pentru clienți. Murala potrivită transformă o cafenea obișnuită într-un loc iconic.",
    icon: <CoffeeIcon />,
    gradient: "linear-gradient(135deg, rgba(240,0,184,0.12) 0%, rgba(124,58,237,0.08) 100%)",
    dotColor: "var(--laser-pink)",
  },
  {
    id: "birouri",
    title: "Birouri",
    description:
      "Spații de lucru inspiraționale care cresc productivitatea. Branding pe pereți, valori de companie sau artă abstractă.",
    icon: <BriefcaseIcon />,
    gradient: "linear-gradient(135deg, rgba(0,240,255,0.1) 0%, rgba(124,58,237,0.08) 100%)",
    dotColor: "var(--laser-cyan)",
  },
  {
    id: "cabinete",
    title: "Cabinete Medicale",
    description:
      "Medii calme și profesionale pentru pacienți. Peisaje naturale sau designuri liniștitoare care reduc anxietatea.",
    icon: <HeartIcon />,
    gradient: "linear-gradient(135deg, rgba(0,255,136,0.1) 0%, rgba(0,240,255,0.06) 100%)",
    dotColor: "var(--laser-green)",
  },
  {
    id: "hoteluri",
    title: "Hoteluri",
    description:
      "Camerele și spațiile comune capătă identitate vizuală puternică. Impresii de neuitat pentru fiecare oaspete.",
    icon: <HotelIcon />,
    gradient: "linear-gradient(135deg, rgba(124,58,237,0.12) 0%, rgba(240,0,184,0.06) 100%)",
    dotColor: "var(--accent)",
  },
  {
    id: "retail",
    title: "Retail",
    description:
      "Vitrine și spații comerciale cu impact vizual maxim. Brandingul vizual crește vânzările și fidelizează clienții.",
    icon: <ShoppingBagIcon />,
    gradient: "linear-gradient(135deg, rgba(240,0,184,0.1) 0%, rgba(0,240,255,0.08) 100%)",
    dotColor: "var(--laser-pink)",
  },
];

export default function SpacesGrid() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div
      ref={ref}
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "20px",
      }}
    >
      {spaces.map((space, i) => (
        <motion.div
          key={space.id}
          id={space.id}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: i * 0.08 }}
        >
          <GlassCard
            hover
            className="h-full"
            style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "16px", background: space.gradient }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div
                style={{
                  color: space.dotColor,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "44px",
                  height: "44px",
                  borderRadius: "10px",
                  background: "rgba(11,7,23,0.5)",
                  border: "1px solid var(--border)",
                  flexShrink: 0,
                }}
              >
                {space.icon}
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "var(--text-primary)",
                  letterSpacing: "0.05em",
                  margin: 0,
                }}
              >
                {space.title}
              </h3>
            </div>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "14px",
                color: "var(--text-secondary)",
                lineHeight: 1.7,
                margin: 0,
              }}
            >
              {space.description}
            </p>
            <div
              style={{
                marginTop: "auto",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <span
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: space.dotColor,
                  boxShadow: `0 0 8px ${space.dotColor}`,
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  color: space.dotColor,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                Disponibil
              </span>
            </div>
          </GlassCard>
        </motion.div>
      ))}
    </div>
  );
}
