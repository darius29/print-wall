import HeroSection from "@/components/sections/HeroSection";
import BeamDivider from "@/components/ui/BeamDivider";
import StatsTicker from "@/components/ui/StatsTicker";
import BeforeAfterSlider from "@/components/sections/BeforeAfterSlider";
import SpacesGrid from "@/components/sections/SpacesGrid";
import ProcessSteps from "@/components/sections/ProcessSteps";
import TechSpecs from "@/components/sections/TechSpecs";
import GalleryGrid from "@/components/sections/GalleryGrid";
import CTABanner from "@/components/sections/CTABanner";
import SectionHeader from "@/components/ui/SectionHeader";
import Link from "next/link";

const sliders = [
  {
    projectName: "Recepție clinică",
    surface: "Perete lavabil",
    duration: "1 zi",
    description: "Transformare completă a recepției cu un design calm și profesional.",
    initialPosition: 45,
    beforeBg: [
      "linear-gradient(160deg,",
      "#1c1c1e 0%, #232325 40%, #1a1a1c 100%)",
    ].join(" "),
    afterBg: [
      "radial-gradient(ellipse at 30% 60%, #00c4cc55 0%, transparent 55%),",
      "radial-gradient(ellipse at 80% 20%, #0097a755 0%, transparent 50%),",
      "linear-gradient(160deg, #003d45 0%, #005f6b 45%, #007a85 100%)",
    ].join(" "),
  },
  {
    projectName: "Showroom auto",
    surface: "MDF",
    duration: "6 ore",
    description: "Accent vizual de brand pentru zona de prezentare.",
    initialPosition: 50,
    beforeBg: [
      "linear-gradient(160deg,",
      "#1e1e20 0%, #27272a 50%, #1c1c1f 100%)",
    ].join(" "),
    afterBg: [
      "radial-gradient(ellipse at 20% 70%, #00f0ff22 0%, transparent 50%),",
      "radial-gradient(ellipse at 75% 30%, #7c3aed44 0%, transparent 55%),",
      "linear-gradient(160deg, #0a0520 0%, #150b35 50%, #1e1050 100%)",
    ].join(" "),
  },
  {
    projectName: "Birou creativ",
    surface: "Perete gletuit",
    duration: "1 zi",
    description: "Spațiu inspirațional cu elemente grafice personalizate.",
    initialPosition: 55,
    beforeBg: [
      "linear-gradient(160deg,",
      "#181820 0%, #20202a 50%, #161620 100%)",
    ].join(" "),
    afterBg: [
      "radial-gradient(ellipse at 60% 40%, #9d5cf555 0%, transparent 55%),",
      "radial-gradient(ellipse at 15% 75%, #7c3aed44 0%, transparent 50%),",
      "linear-gradient(160deg, #12003a 0%, #1e0055 50%, #2a006b 100%)",
    ].join(" "),
  },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <BeamDivider />

      <StatsTicker />

      {/* Before & After Section */}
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
            kicker="Rezultate reale"
            title={
              <>
                Înainte &amp;{" "}
                <span
                  style={{
                    color: "var(--laser-cyan)",
                    textShadow: "0 0 20px rgba(0,240,255,0.4)",
                  }}
                >
                  După
                </span>
              </>
            }
            subtitle="Glisați cursorul pentru a vedea transformarea completă a spațiului."
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "24px",
            }}
          >
            {sliders.map((s) => (
              <BeforeAfterSlider key={s.projectName} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* Spaces Grid */}
      <section style={{ padding: "80px 24px", background: "var(--bg-surface)" }}>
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
            kicker="Unde printăm"
            title={
              <>
                Orice{" "}
                <span style={{ color: "var(--accent-light)" }}>Spațiu</span>,{" "}
                <br />
                Orice{" "}
                <span
                  style={{
                    color: "var(--laser-cyan)",
                    textShadow: "0 0 16px rgba(0,240,255,0.4)",
                  }}
                >
                  Suprafață
                </span>
              </>
            }
            subtitle="De la living la hotel de 5 stele — echipamentul Tudox Wall PrinterECO se adaptează oricărui spațiu și suprafețe."
          />
          <SpacesGrid />
        </div>
      </section>

      <BeamDivider reversed />

      {/* Process Steps */}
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
            kicker="Procesul nostru"
            title={
              <>
                4 Pași către{" "}
                <span
                  style={{
                    color: "var(--laser-cyan)",
                    textShadow: "0 0 16px rgba(0,240,255,0.4)",
                  }}
                >
                  Peretele Perfect
                </span>
              </>
            }
            subtitle="Un proces transparent, eficient și complet gestionat de echipa noastră."
          />
          <ProcessSteps />
        </div>
      </section>

      {/* Tech Specs */}
      <section style={{ padding: "80px 24px", background: "var(--bg-surface)" }}>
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
            kicker="Specificații tehnice"
            title={
              <>
                Tehnologie{" "}
                <span
                  style={{
                    color: "var(--laser-cyan)",
                    textShadow: "0 0 16px rgba(0,240,255,0.4)",
                  }}
                >
                  Tudox ECO
                </span>
              </>
            }
            subtitle="Echipamentul de ultimă generație care garantează calitate superioară și durabilitate excepțională."
          />
          <TechSpecs />
        </div>
      </section>

      <BeamDivider />

      {/* Gallery Preview */}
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
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "24px",
            }}
          >
            <SectionHeader
              kicker="Portofoliu"
              title={
                <>
                  Proiecte{" "}
                  <span
                    style={{
                      color: "var(--laser-cyan)",
                      textShadow: "0 0 16px rgba(0,240,255,0.4)",
                    }}
                  >
                    Realizate
                  </span>
                </>
              }
              align="left"
            />
            <Link
              href="/portofoliu"
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "14px",
                color: "var(--laser-cyan)",
                textDecoration: "none",
                flexShrink: 0,
              }}
            >
              Vezi toate →
            </Link>
          </div>
          <GalleryGrid limit={6} />
        </div>
      </section>

      <CTABanner />
    </>
  );
}
