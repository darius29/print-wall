import type { Metadata } from "next";
import SectionHeader from "@/components/ui/SectionHeader";
import SpacesGrid from "@/components/sections/SpacesGrid";
import CTABanner from "@/components/sections/CTABanner";
import GlassCard from "@/components/ui/GlassCard";
import NeonBadge from "@/components/ui/NeonBadge";
import BeamDivider from "@/components/ui/BeamDivider";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tipuri de Spații — WallPrint ECO",
  description:
    "Printăm pe pereți în orice tip de spațiu: rezidențial, comercial, HoReCa, birouri, cabinete medicale.",
};

const spaceSections = [
  {
    id: "acasa",
    title: "Acasă",
    subtitle: "Transformă-ți casa într-un spațiu unic",
    description:
      "Peretele din living poate deveni o operă de artă. Camera copilului poate căpăta personalitate. Dormitorul — un colț de relaxare vizuală. Cu WallPrint ECO, fiecare cameră din casa ta poate fi transformată cu o murală personalizată la rezoluție 2880 DPI.",
    benefits: [
      "Orice imagine, orice dimensiune",
      "Rezistent la umiditate și curățare",
      "Fără miros după aplicare",
      "Durabilitate 5+ ani",
    ],
    color: "var(--accent-light)",
    bg: "linear-gradient(135deg, rgba(124,58,237,0.1) 0%, rgba(0,240,255,0.05) 100%)",
  },
  {
    id: "cafenele",
    title: "Cafenele & Restaurante",
    subtitle: "Creează o atmosferă de neuitat",
    description:
      "În industria HoReCa, experiența vizuală este la fel de importantă ca cea gustativă. O murală bine aleasă transformă o cafenea obișnuită într-un loc iconic, despre care clienții vorbesc și pe care îl fotografiază. Branding vizual care lucrează 24/7 pentru tine.",
    benefits: [
      "Impact vizual imediat",
      "Branding personalizat",
      "Rezistent la umiditate și vapori",
      "Rapidă implementare",
    ],
    color: "var(--laser-pink)",
    bg: "linear-gradient(135deg, rgba(240,0,184,0.08) 0%, rgba(124,58,237,0.06) 100%)",
  },
  {
    id: "birouri",
    title: "Birouri & Spații Corporative",
    subtitle: "Motivează și inspiră echipa",
    description:
      "Studiile arată că mediul vizual influențează direct productivitatea și starea de spirit a angajaților. Valorile companiei, viziunea sau arta abstractă motivantă — printate la rezoluție maximă pe pereții biroului tău.",
    benefits: [
      "Branding corporativ coeziv",
      "Crește moralul echipei",
      "Impresionează vizitatorii",
      "Implementare rapidă — fără întreruperea activității",
    ],
    color: "var(--laser-cyan)",
    bg: "linear-gradient(135deg, rgba(0,240,255,0.08) 0%, rgba(124,58,237,0.05) 100%)",
  },
  {
    id: "cabinete",
    title: "Cabinete Medicale",
    subtitle: "Medii calme pentru pacienți",
    description:
      "Anxietatea pacienților scade semnificativ în prezența unor medii vizuale liniștitoare. Peisaje naturale, pattern-uri geometrice calme sau imagini educative — printate cu cerneluri non-toxice, certificate CE.",
    benefits: [
      "Cerneluri non-toxice certificate",
      "Reduce anxietatea pacienților",
      "Ușor de igienizat",
      "Aspect profesional",
    ],
    color: "var(--laser-green)",
    bg: "linear-gradient(135deg, rgba(0,255,136,0.08) 0%, rgba(0,240,255,0.04) 100%)",
  },
];

export default function TipuriSpatiiPage() {
  return (
    <>
      {/* Mini Hero */}
      <section
        style={{
          padding: "140px 24px 80px",
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(124,58,237,0.1) 0%, transparent 60%)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div
          style={{
            maxWidth: "800px",
            margin: "0 auto",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "20px",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "13px",
              color: "var(--text-muted)",
              display: "flex",
              gap: "8px",
              alignItems: "center",
            }}
          >
            <Link href="/" style={{ color: "var(--text-muted)", textDecoration: "none" }}>
              Acasă
            </Link>
            <span>/</span>
            <span style={{ color: "var(--text-secondary)" }}>Tipuri de Spații</span>
          </div>
          <NeonBadge color="cyan" dot>
            Orice spațiu
          </NeonBadge>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(36px, 6vw, 72px)",
              fontWeight: 900,
              color: "var(--text-primary)",
              margin: 0,
              lineHeight: 1.05,
            }}
          >
            TIPURI DE{" "}
            <span
              style={{
                color: "var(--laser-cyan)",
                textShadow: "0 0 20px rgba(0,240,255,0.4)",
              }}
            >
              SPAȚII
            </span>
          </h1>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "17px",
              color: "var(--text-secondary)",
              maxWidth: "560px",
              lineHeight: 1.7,
              margin: 0,
            }}
          >
            De la apartament la hotel — printăm pe orice perete, în orice spațiu din România.
          </p>
        </div>
      </section>

      {/* Spaces Overview Grid */}
      <section style={{ padding: "80px 24px" }}>
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "48px",
          }}
        >
          <SectionHeader
            kicker="Categorii"
            title="Unde Lucrăm"
            subtitle="Echipamentul nostru se deplasează la locație și printează direct pe perete — indiferent de tip sau suprafață."
          />
          <SpacesGrid />
        </div>
      </section>

      <BeamDivider />

      {/* Detailed sections */}
      {spaceSections.map((space, i) => (
        <section
          key={space.id}
          id={space.id}
          style={{
            padding: "80px 24px",
            background: i % 2 === 1 ? "var(--bg-surface)" : "transparent",
          }}
        >
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
              gap: "60px",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "20px", order: i % 2 === 0 ? 0 : 1 }}>
              <NeonBadge color="cyan">{space.title}</NeonBadge>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(24px, 3.5vw, 40px)",
                  fontWeight: 700,
                  color: space.color,
                  margin: 0,
                  lineHeight: 1.2,
                }}
              >
                {space.subtitle}
              </h2>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "15px",
                  color: "var(--text-secondary)",
                  lineHeight: 1.75,
                  margin: 0,
                }}
              >
                {space.description}
              </p>
            </div>
            <GlassCard
              style={{
                padding: "32px",
                background: space.bg,
                order: i % 2 === 0 ? 1 : 0,
              }}
            >
              <h4
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  color: space.color,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  margin: "0 0 20px",
                }}
              >
                Beneficii
              </h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
                {space.benefits.map((b) => (
                  <li
                    key={b}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "10px",
                      fontFamily: "var(--font-body)",
                      fontSize: "14px",
                      color: "var(--text-secondary)",
                      lineHeight: 1.5,
                    }}
                  >
                    <span style={{ color: space.color, flexShrink: 0, marginTop: "2px" }}>✓</span>
                    {b}
                  </li>
                ))}
              </ul>
            </GlassCard>
          </div>
        </section>
      ))}

      <CTABanner />
    </>
  );
}
