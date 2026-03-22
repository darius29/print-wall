import Link from "next/link";

const galleryItems = [
  { bg: "#2C3E35", size: "tall", room: "Living Room", style: "Minimalist" },
  { bg: "#3D2C1E", size: "square", room: "Bedroom", style: "Warm" },
  { bg: "#1C2A3A", size: "square", room: "Office", style: "Corporate" },
  { bg: "#2A1C2C", size: "wide", room: "Hallway", style: "Bold" },
  { bg: "#1E2A1E", size: "square", room: "Kitchen", style: "Natural" },
  { bg: "#2C2A1C", size: "tall", room: "Studio", style: "Artistic" },
  { bg: "#1A1C2C", size: "square", room: "Living Room", style: "Modern" },
];

export default function Gallery() {
  return (
    <section id="galerie" className="py-24 lg:py-32 bg-[var(--cream)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="max-w-xl mb-14">
          <div className="flex items-center gap-4 mb-5">
            <span className="gold-line" />
            <span className="section-label">Galerie & Inspirație</span>
          </div>
          <h2
            className="font-display"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(34px, 5vw, 60px)",
              fontWeight: 300,
              lineHeight: 1.1,
              color: "var(--charcoal)",
            }}
          >
            Cum arată{" "}
            <em style={{ fontStyle: "italic", color: "var(--gold)" }}>
              în spațiul tău
            </em>
          </h2>
          <p
            className="mt-4"
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontSize: "14px",
              fontWeight: 300,
              lineHeight: 1.75,
              color: "var(--warm-gray)",
            }}
          >
            Descoperă cum printurile noastre transformă orice cameră.
            Fiecare piesă este fotografiată in-situ pentru a îți oferi inspirație reală.
          </p>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3" style={{ gridAutoRows: "200px" }}>
          {galleryItems.map((item, i) => {
            const span =
              item.size === "tall" ? "row-span-2" : item.size === "wide" ? "col-span-2" : "";
            return (
              <div
                key={i}
                className={`relative group overflow-hidden cursor-pointer ${span}`}
                style={{ background: item.bg }}
              >
                {/* Fake image composition */}
                <div className="absolute inset-0 flex items-center justify-center opacity-15">
                  <div
                    className="w-2/3 h-2/3"
                    style={{ border: "1px solid rgba(255,255,255,0.3)" }}
                  >
                    <div
                      className="absolute inset-[20%]"
                      style={{ border: "1px solid rgba(255,255,255,0.2)" }}
                    />
                  </div>
                </div>

                {/* Hover overlay */}
                <div
                  className="absolute inset-0 flex flex-col items-start justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-350"
                  style={{ background: "linear-gradient(to top, rgba(0,0,0,0.72) 0%, transparent 65%)" }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "9px",
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "var(--gold)",
                      marginBottom: "4px",
                    }}
                  >
                    {item.style}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-cormorant)",
                      fontSize: "18px",
                      fontWeight: 500,
                      color: "white",
                      lineHeight: 1.2,
                    }}
                  >
                    {item.room}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link href="#produse" className="btn-dark">
            Comandă Printul Tău
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
