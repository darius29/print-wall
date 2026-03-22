import type { Metadata } from "next";
import SectionHeader from "@/components/ui/SectionHeader";
import BeforeAfterSlider from "@/components/sections/BeforeAfterSlider";
import CTABanner from "@/components/sections/CTABanner";
import NeonBadge from "@/components/ui/NeonBadge";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Înainte & După — WallPrint ECO",
  description:
    "Comparați rezultatele înainte și după printul UV pe perete. Transformări reale din proiectele WallPrint ECO.",
};

const sliders = [
  {
    projectName: "Living Modern Timișoara",
    surface: "Tencuială gletuit",
    duration: "4h",
    beforeBg: "linear-gradient(135deg, #1a1a1a 0%, #252525 50%, #1e1e1e 100%)",
    afterBg: "linear-gradient(135deg, #0d0020 0%, #1a0040 50%, #250055 100%)",
  },
  {
    projectName: "Cafenea Urbană",
    surface: "Beton industrial",
    duration: "6h",
    beforeBg: "linear-gradient(135deg, #1a0e08 0%, #251507 40%, #1a1000 100%)",
    afterBg: "linear-gradient(135deg, #00151a 0%, #002535 50%, rgba(0,240,255,0.12) 100%)",
  },
  {
    projectName: "Birou Corporativ",
    surface: "Gips-carton",
    duration: "3h",
    beforeBg: "linear-gradient(135deg, #141414 0%, #1f1f1f 50%, #181818 100%)",
    afterBg: "linear-gradient(135deg, #0f001e 0%, #1c0038 50%, rgba(124,58,237,0.18) 100%)",
  },
  {
    projectName: "Hotel Boutique",
    surface: "Tencuială fină",
    duration: "8h",
    beforeBg: "linear-gradient(135deg, #120a04 0%, #1e1008 40%, #140c05 100%)",
    afterBg: "linear-gradient(135deg, #001015 0%, #00202e 50%, rgba(0,240,255,0.08) 100%)",
  },
];

export default function BeforeAfterPage() {
  return (
    <>
      {/* Mini Hero */}
      <section
        style={{
          padding: "140px 24px 80px",
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(0,240,255,0.06) 0%, transparent 60%)",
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
            <span style={{ color: "var(--text-secondary)" }}>Înainte &amp; După</span>
          </div>
          <NeonBadge color="cyan" dot>
            Transformări reale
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
            ÎNAINTE &amp;{" "}
            <span
              style={{
                color: "var(--laser-cyan)",
                textShadow: "0 0 20px rgba(0,240,255,0.4)",
              }}
            >
              DUPĂ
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
            Glisați cursorul pentru a vedea transformarea completă a fiecărui spațiu.
          </p>
        </div>
      </section>

      {/* 2x2 Grid of Sliders */}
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
            kicker="Comparații"
            title={
              <>
                Rezultate{" "}
                <span style={{ color: "var(--laser-cyan)", textShadow: "0 0 16px rgba(0,240,255,0.4)" }}>
                  Reale
                </span>
              </>
            }
            subtitle="Fiecare proiect este unic. Acestea sunt transformări reale din portofoliul nostru."
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(460px, 1fr))",
              gap: "32px",
            }}
          >
            {sliders.map((s) => (
              <BeforeAfterSlider key={s.projectName} {...s} />
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
