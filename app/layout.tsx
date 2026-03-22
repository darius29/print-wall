import type { Metadata } from "next";
import { Exo_2, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import GlowCursor from "@/components/ui/GlowCursor";

const orbitron = Exo_2({
  variable: "--font-orbitron",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "900"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "WallPrint ECO — Print pe Perete Timișoara | Tudox Wall PrinterECO",
  description:
    "Servicii profesionale de print UV direct pe pereți în Timișoara și toată România. Rezoluție 2880 DPI, fără praf, fără șantier. Cerere ofertă gratuită.",
  keywords: [
    "print pe perete",
    "imprimare perete",
    "wall print Romania",
    "print perete Timisoara",
    "Tudox Wall Printer",
    "decoratiuni perete personalizate",
    "murala digitala",
    "print UV perete",
  ],
  openGraph: {
    title: "WallPrint ECO — Print pe Perete Timișoara",
    description:
      "Print UV direct pe pereți cu rezoluție 2880 DPI. Fără praf, fără șantier, fără compromisuri.",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "WallPrint ECO",
  description:
    "Servicii profesionale de print UV direct pe pereți în Timișoara și toată România.",
  url: "https://wallprinteco.ro",
  telephone: "+40756123456",
  email: "contact@wallprinteco.ro",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Timișoara",
    addressLocality: "Timișoara",
    addressRegion: "Timiș",
    postalCode: "300001",
    addressCountry: "RO",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 45.7489,
    longitude: 21.2087,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ro"
      className={`${orbitron.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className="font-body min-h-screen flex flex-col"
        style={{
          backgroundColor: "var(--bg-primary)",
          color: "var(--text-primary)",
          fontFamily: "var(--font-body)",
        }}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-100 focus:px-4 focus:py-2 focus:rounded"
          style={{ background: "var(--accent)", color: "var(--text-primary)" }}
        >
          Sari la conținut principal
        </a>
        <GlowCursor />
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
