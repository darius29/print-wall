import type { Metadata } from "next";
import SectionHeader from "@/components/ui/SectionHeader";
import GalleryGrid from "@/components/sections/GalleryGrid";
import CTABanner from "@/components/sections/CTABanner";
import NeonBadge from "@/components/ui/NeonBadge";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Portofoliu — WallPrint ECO",
  description:
    "Explorați portofoliul complet WallPrint ECO — proiecte rezidențiale, comerciale, HoReCa, birouri și cabinete medicale.",
};

export default function PortofoliuPage() {
  return (
    <>
      {/* Mini Hero */}
      <section
        style={{
          padding: "140px 24px 80px",
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(0,188,212,0.08) 0%, transparent 60%)",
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
            <span style={{ color: "var(--text-secondary)" }}>Portofoliu</span>
          </div>
          <NeonBadge color="cyan" dot>
            500+ proiecte realizate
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
            PORTO
            <span
              style={{
                color: "var(--laser-cyan)",
                textShadow: "0 0 20px rgba(0,188,212,0.4)",
              }}
            >
              FOLIU
            </span>
          </h1>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "17px",
              color: "var(--text-secondary)",
              maxWidth: "520px",
              lineHeight: 1.7,
              margin: 0,
            }}
          >
            Explorați proiectele noastre — fiecare perete spune o poveste unică.
          </p>
        </div>
      </section>

      {/* Gallery Full */}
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
            kicker="Toate proiectele"
            title={
              <>
                Proiecte{" "}
                <span style={{ color: "var(--laser-cyan)", textShadow: "0 0 16px rgba(0,188,212,0.4)" }}>
                  Realizate
                </span>
              </>
            }
            subtitle="Filtrați după categorie sau explorați întregul portofoliu."
          />
          <GalleryGrid />
        </div>
      </section>

      <CTABanner />
    </>
  );
}
