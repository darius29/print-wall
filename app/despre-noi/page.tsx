import type { Metadata } from "next";
import SectionHeader from "@/components/ui/SectionHeader";
import GlassCard from "@/components/ui/GlassCard";
import TechSpecs from "@/components/sections/TechSpecs";
import CTABanner from "@/components/sections/CTABanner";
import BeamDivider from "@/components/ui/BeamDivider";
import NeonBadge from "@/components/ui/NeonBadge";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Despre Noi — WallPrint ECO Timișoara",
  description:
    "Aflați povestea WallPrint ECO și cum Tudox Wall PrinterECO revoluționează decorarea spațiilor din Timișoara.",
};

const advantages = [
  {
    icon: "🌿",
    title: "Fără Praf",
    description:
      "Tehnologia UV directă elimină complet praful și deșeurile. Spațiul tău rămâne curat pe tot parcursul procesului.",
    color: "var(--laser-green)",
  },
  {
    icon: "☀️",
    title: "UV Durabil",
    description:
      "Cernelurile UV rezistă la umiditate, lumina soarelui și uzura zilnică. Garanție 5 ani pentru culorile vibrante.",
    color: "var(--laser-cyan)",
  },
  {
    icon: "🎨",
    title: "Design Personalizat",
    description:
      "Orice imagine, orice dimensiune. Echipa noastră de design creează sau adaptează grafica special pentru peretele tău.",
    color: "var(--accent-light)",
  },
  {
    icon: "🎨",
    title: "Edith",
    description:
      "Orice imagine, orice dimensiune. Echipa noastră de design creează sau adaptează grafica special pentru peretele tău.",
    color: "var(--accent-light)",
  },
];

export default function DesprePage() {
  return (
    <>
      {/* Mini Hero */}
      <section
        style={{
          paddingTop: "140px",
          paddingBottom: "80px",
          padding: "140px 24px 80px",
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(124,58,237,0.15) 0%, transparent 60%)",
          borderBottom: "1px solid var(--border)",
          position: "relative",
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
            <span style={{ color: "var(--text-secondary)" }}>Despre Noi</span>
          </div>
          <NeonBadge color="violet" dot>
            Povestea noastră
          </NeonBadge>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(36px, 6vw, 72px)",
              fontWeight: 900,
              color: "var(--text-primary)",
              margin: 0,
              lineHeight: 1.05,
              letterSpacing: "-0.01em",
            }}
          >
            DESPRE NOI
          </h1>
        </div>
      </section>

      {/* Cine suntem */}
      <section style={{ padding: "80px 24px" }}>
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
          {/* Text */}
          <div
            style={{ display: "flex", flexDirection: "column", gap: "24px" }}
          >
            <SectionHeader
              kicker="Cine suntem"
              title={
                <>
                  Pionieri în{" "}
                  <span
                    style={{
                      color: "var(--laser-cyan)",
                      textShadow: "0 0 16px rgba(0,240,255,0.4)",
                    }}
                  >
                    Print pe Perete
                  </span>
                </>
              }
              align="left"
            />
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "16px",
                color: "var(--text-secondary)",
                lineHeight: 1.75,
                margin: 0,
              }}
            >
              WallPrint ECO este o companie din Timișoara specializată în print
              UV direct pe pereți, utilizând echipamentul de ultimă generație{" "}
              <span style={{ color: "var(--text-primary)" }}>
                Tudox Wall PrinterECO
              </span>
              . Am transformat sute de spații din toată România, oferind
              clienților noștri artă murală de înaltă rezoluție, durabilă și
              eco-friendly.
            </p>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "16px",
                color: "var(--text-secondary)",
                lineHeight: 1.75,
                margin: 0,
              }}
            >
              Misiunea noastră este simplă: să transformăm pereții obișnuiți în
              opere de artă, fără praf, fără șantier, fără compromisuri. Fiecare
              proiect este unic, tratat cu maximă atenție la detaliu și executat
              cu precizie de 2880 DPI.
            </p>
            <div style={{ display: "flex", gap: "32px", flexWrap: "wrap" }}>
              {[
                { value: "500+", label: "Proiecte" },
                { value: "5 ani", label: "Experiență" },
                { value: "100%", label: "Satisfacție" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "28px",
                      fontWeight: 600,
                      color: "var(--laser-cyan)",
                      textShadow: "0 0 16px rgba(0,240,255,0.4)",
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "13px",
                      color: "var(--text-muted)",
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Printer Visual Card */}
          <GlassCard style={{ padding: "40px", textAlign: "center" }}>
            <div
              style={{
                background:
                  "linear-gradient(160deg, rgba(16,12,32,0.95) 0%, rgba(11,7,23,0.98) 100%)",
                border: "1px solid var(--border)",
                borderRadius: "12px",
                padding: "32px",
                boxShadow: "0 0 40px rgba(124,58,237,0.1)",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "13px",
                  letterSpacing: "0.2em",
                  color: "var(--text-secondary)",
                  marginBottom: "20px",
                }}
              >
                TUDOX WALL PRINTERECO
              </div>
              <div
                style={{
                  background: "rgba(0,4,12,0.9)",
                  border: "1px solid rgba(0,240,255,0.2)",
                  borderRadius: "8px",
                  height: "120px",
                  position: "relative",
                  overflow: "hidden",
                  marginBottom: "16px",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage:
                      "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,240,255,0.03) 3px, rgba(0,240,255,0.03) 6px)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    height: "2px",
                    background:
                      "linear-gradient(to right, transparent, var(--laser-cyan), transparent)",
                    boxShadow: "0 0 12px rgba(0,240,255,0.6)",
                    animation: "scan-beam 2s linear infinite",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "10px",
                      color: "rgba(0,240,255,0.5)",
                      letterSpacing: "0.2em",
                    }}
                  >
                    2880 DPI · UV ECO
                  </span>
                  <div
                    style={{
                      width: "80px",
                      height: "3px",
                      background: "rgba(0,240,255,0.1)",
                      borderRadius: "2px",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: "70%",
                        background: "var(--laser-cyan)",
                        borderRadius: "2px",
                      }}
                    />
                  </div>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: "6px",
                }}
              >
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      background: "var(--laser-green)",
                      boxShadow: "0 0 4px rgba(0,255,136,0.8)",
                      animationDelay: `${i * 0.2}s`,
                      animation: "led-pulse 2s ease-in-out infinite",
                    }}
                  />
                ))}
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* De ce noi */}
      <section
        style={{ padding: "80px 24px", background: "var(--bg-surface)" }}
      >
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
            kicker="Avantaje"
            title={
              <>
                De ce{" "}
                <span
                  style={{
                    color: "var(--laser-cyan)",
                    textShadow: "0 0 16px rgba(0,240,255,0.4)",
                  }}
                >
                  WallPrint ECO
                </span>
              </>
            }
            subtitle="Alegem calitatea, nu compromisurile. Iată de ce clienții noștri ne recomandă."
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "24px",
            }}
          >
            {advantages.map((adv) => (
              <GlassCard
                key={adv.title}
                hover
                style={{
                  padding: "32px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <div
                  style={{
                    fontSize: "32px",
                    width: "56px",
                    height: "56px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "12px",
                    background: "rgba(11,7,23,0.6)",
                    border: "1px solid var(--border)",
                  }}
                >
                  {adv.icon}
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "18px",
                    fontWeight: 700,
                    color: adv.color,
                    margin: 0,
                    letterSpacing: "0.04em",
                  }}
                >
                  {adv.title}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "15px",
                    color: "var(--text-secondary)",
                    lineHeight: 1.7,
                    margin: 0,
                  }}
                >
                  {adv.description}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <BeamDivider />

      {/* TechSpecs */}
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
            kicker="Echipament"
            title={
              <>
                Specificații{" "}
                <span
                  style={{
                    color: "var(--laser-cyan)",
                    textShadow: "0 0 16px rgba(0,240,255,0.4)",
                  }}
                >
                  Tehnice
                </span>
              </>
            }
          />
          <TechSpecs />
        </div>
      </section>

      <CTABanner />
    </>
  );
}
