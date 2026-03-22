import type { Metadata } from "next";
import NeonBadge from "@/components/ui/NeonBadge";
import CTABanner from "@/components/sections/CTABanner";
import Link from "next/link";
import FaqContent from "./FaqContent";

export const metadata: Metadata = {
  title: "Întrebări Frecvente — WallPrint ECO",
  description:
    "Răspunsuri la cele mai frecvente întrebări despre printul UV pe perete, procesul nostru, suprafețe, durabilitate și prețuri.",
};

export default function FaqPage() {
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
            <span style={{ color: "var(--text-secondary)" }}>Întrebări Frecvente</span>
          </div>
          <NeonBadge color="violet" dot>
            Ai întrebări?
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
            ÎNTREBĂRI{" "}
            <span
              style={{
                color: "var(--accent-light)",
                textShadow: "0 0 20px rgba(157,92,245,0.4)",
              }}
            >
              FRECVENTE
            </span>
          </h1>
        </div>
      </section>

      {/* FAQ Content */}
      <section style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <FaqContent />
        </div>
      </section>

      <CTABanner />
    </>
  );
}
