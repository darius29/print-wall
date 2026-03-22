import type { Metadata } from "next";
import SectionHeader from "@/components/ui/SectionHeader";
import GlassCard from "@/components/ui/GlassCard";
import ContactForm from "@/components/forms/ContactForm";
import NeonBadge from "@/components/ui/NeonBadge";
import BeamDivider from "@/components/ui/BeamDivider";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact — WallPrint ECO",
  description:
    "Contactați WallPrint ECO pentru o ofertă gratuită de print UV pe perete în Timișoara și toată România.",
};

const contactDetails = [
  {
    icon: "📞",
    label: "Telefon",
    value: "+40 756 123 456",
    href: "tel:+40756123456",
  },
  {
    icon: "💬",
    label: "WhatsApp",
    value: "+40 756 123 456",
    href: "https://wa.me/40756123456",
  },
  {
    icon: "✉",
    label: "Email",
    value: "contact@wallprinteco.ro",
    href: "mailto:contact@wallprinteco.ro",
  },
  {
    icon: "📍",
    label: "Sediu",
    value: "Timișoara, Timiș, România",
    href: null,
  },
  {
    icon: "🕐",
    label: "Program",
    value: "L-V 09:00 – 18:00",
    href: null,
  },
];

export default function ContactPage() {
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
            <span style={{ color: "var(--text-secondary)" }}>Contact</span>
          </div>
          <NeonBadge color="green" dot>
            Răspundem în maxim 2h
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
            CON
            <span
              style={{
                color: "var(--laser-cyan)",
                textShadow: "0 0 20px rgba(0,240,255,0.4)",
              }}
            >
              TACT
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
            Completați formularul sau contactați-ne direct — îți răspundem rapid cu o ofertă gratuită.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section style={{ padding: "80px 24px" }}>
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
            gap: "48px",
            alignItems: "start",
          }}
        >
          {/* Form */}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <SectionHeader
              kicker="Cerere ofertă"
              title={
                <>
                  Spune-ne{" "}
                  <span style={{ color: "var(--laser-cyan)", textShadow: "0 0 16px rgba(0,240,255,0.4)" }}>
                    ce îți dorești
                  </span>
                </>
              }
              align="left"
              subtitle="Completează formularul în 4 pași simpli și primești oferta în 2 ore."
            />
            <GlassCard style={{ padding: "32px" }}>
              <ContactForm />
            </GlassCard>
          </div>

          {/* Info Card + Map */}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <GlassCard style={{ padding: "32px" }}>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "18px",
                  fontWeight: 700,
                  color: "var(--text-primary)",
                  margin: "0 0 24px",
                  letterSpacing: "0.04em",
                }}
              >
                Date Contact
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {contactDetails.map(({ icon, label, value, href }) => (
                  <div key={label} style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                    <span
                      style={{
                        fontSize: "18px",
                        width: "32px",
                        height: "32px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {icon}
                    </span>
                    <div>
                      <div
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "11px",
                          color: "var(--text-muted)",
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          marginBottom: "2px",
                        }}
                      >
                        {label}
                      </div>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith("https") ? "_blank" : undefined}
                          rel={href.startsWith("https") ? "noopener noreferrer" : undefined}
                          style={{
                            fontFamily: "var(--font-body)",
                            fontSize: "15px",
                            color: "var(--laser-cyan)",
                            textDecoration: "none",
                            transition: "color 200ms ease",
                          }}
                        >
                          {value}
                        </a>
                      ) : (
                        <span
                          style={{
                            fontFamily: "var(--font-body)",
                            fontSize: "15px",
                            color: "var(--text-primary)",
                          }}
                        >
                          {value}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

            <BeamDivider />

            {/* Map */}
            <div
              style={{
                borderRadius: "12px",
                overflow: "hidden",
                border: "1px solid var(--border)",
                height: "300px",
              }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d88736.42697888497!2d21.15296!3d45.7489!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4745679ae5db23a5%3A0x8c3f2958af3e6e10!2sTimișoara!5e0!3m2!1sro!2sro!4v1700000000000!5m2!1sro!2sro"
                width="100%"
                height="300"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="WallPrint ECO — Timișoara"
              />
            </div>

            {/* Social row */}
            <GlassCard style={{ padding: "20px" }}>
              <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "11px",
                    color: "var(--text-muted)",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    flexShrink: 0,
                  }}
                >
                  Social
                </span>
                {[
                  { name: "Facebook", href: "#" },
                  { name: "Instagram", href: "#" },
                  { name: "TikTok", href: "#" },
                ].map(({ name, href }) => (
                  <a
                    key={name}
                    href={href}
                    aria-label={name}
                    className="social-link"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      fontFamily: "var(--font-body)",
                      fontSize: "13px",
                      color: "var(--text-secondary)",
                      textDecoration: "none",
                      padding: "6px 12px",
                      border: "1px solid var(--border)",
                      borderRadius: "6px",
                      transition: "all 200ms ease",
                    }}
                  >
                    {name}
                  </a>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </section>
    </>
  );
}
