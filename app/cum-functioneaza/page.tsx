import type { Metadata } from "next";
import SectionHeader from "@/components/ui/SectionHeader";
import ProcessSteps from "@/components/sections/ProcessSteps";
import BeforeAfterSlider from "@/components/sections/BeforeAfterSlider";
import CTABanner from "@/components/sections/CTABanner";
import BeamDivider from "@/components/ui/BeamDivider";
import NeonBadge from "@/components/ui/NeonBadge";
import Link from "next/link";
import FaqAccordion from "./FaqAccordion";

export const metadata: Metadata = {
  title: "Cum Funcționează — WallPrint ECO",
  description:
    "Procesul complet de print UV direct pe pereți. De la consultare la livrare în 4 pași simpli.",
};

export default function CumFunctioneazaPage() {
  return (
    <>
      {/* Mini Hero */}
      <section
        style={{
          padding: "140px 24px 80px",
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(0,240,255,0.08) 0%, transparent 60%)",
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
            <Link
              href="/"
              style={{ color: "var(--text-muted)", textDecoration: "none" }}
            >
              Acasă
            </Link>
            <span>/</span>
            <span style={{ color: "var(--text-secondary)" }}>
              Cum Funcționează
            </span>
          </div>
          <NeonBadge color="cyan" dot>
            Procesul complet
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
            CUM{" "}
            <span
              style={{
                color: "var(--laser-cyan)",
                textShadow: "0 0 20px rgba(0,240,255,0.4)",
              }}
            >
              FUNCȚIONEAZĂ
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
            De la prima discuție până la predarea proiectului finalizat — 4 pași
            simpli și transparenți.
          </p>
        </div>
      </section>

      {/* Process Steps - expanded */}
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
                4 Pași Simpli{" "}
                <span
                  style={{
                    color: "var(--laser-cyan)",
                    textShadow: "0 0 16px rgba(0,240,255,0.4)",
                  }}
                >
                  Spre Peretele Ideal
                </span>
              </>
            }
            subtitle="Fiecare pas este gestionat profesional de echipa noastră. Tu te relaxezi, noi lucrăm."
          />
          <ProcessSteps />
        </div>
      </section>

      <BeamDivider />

      {/* FAQ Mini */}
      <section
        style={{ padding: "80px 24px", background: "var(--bg-surface)" }}
      >
        <div
          style={{
            maxWidth: "800px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "40px",
          }}
        >
          <SectionHeader
            kicker="Întrebări rapide"
            title="Ce vrei să știi?"
            subtitle="Cele mai frecvente întrebări despre procesul nostru."
          />
          <FaqAccordion />
        </div>
      </section>

      <BeamDivider reversed />

      {/* Before After Single */}
      <section style={{ padding: "80px 24px" }}>
        <div
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "48px",
          }}
        >
          <SectionHeader
            kicker="Demonstrație"
            title={
              <>
                Vedere{" "}
                <span
                  style={{
                    color: "var(--laser-cyan)",
                    textShadow: "0 0 16px rgba(0,240,255,0.4)",
                  }}
                >
                  Reală
                </span>
              </>
            }
          />
          <BeforeAfterSlider
            projectName="Transformare Completă"
            surface="Tencuială gletuit"
            duration="5h"
            beforeBg="linear-gradient(135deg, #181818 0%, #282828 50%, #1a1a1a 100%)"
            afterBg="linear-gradient(135deg, #0a0020 0%, #18003a 40%, #200050 80%, rgba(0,240,255,0.1) 100%)"
          />
        </div>
      </section>

      <CTABanner />
    </>
  );
}
