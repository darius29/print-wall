"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden noise-bg"
      style={{ background: "var(--charcoal)" }}
    >
      {/* Decorative golden lines */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, var(--gold), transparent)" }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, var(--gold), transparent)" }}
      />

      {/* Large decorative number */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none select-none leading-none"
        style={{
          fontFamily: "var(--font-cormorant)",
          fontSize: "clamp(200px, 25vw, 360px)",
          fontWeight: 700,
          color: "rgba(200,169,110,0.04)",
          lineHeight: 1,
        }}
      >
        PW
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-center">
          {/* Left */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="gold-line" />
              <span className="section-label" style={{ color: "var(--gold)" }}>Newsletter</span>
            </div>
            <h2
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(36px, 5vw, 64px)",
                fontWeight: 300,
                lineHeight: 1.1,
                color: "var(--cream)",
              }}
            >
              Rămâi la curent cu{" "}
              <em style={{ fontStyle: "italic", color: "var(--gold)" }}>
                noutățile noastre
              </em>
            </h2>
            <p
              className="mt-5 max-w-md"
              style={{
                fontFamily: "var(--font-dm-sans)",
                fontSize: "14px",
                fontWeight: 300,
                lineHeight: 1.75,
                color: "var(--warm-gray-light)",
              }}
            >
              Abonează-te la newsletter și primești primii 10% reducere la orice
              comandă. Plus: inspirație săptămânală, colecții noi și oferte exclusive.
            </p>

            {/* Benefits */}
            <div className="mt-8 flex flex-col gap-3">
              {[
                "10% reducere la prima comandă",
                "Acces anticipat la colecții noi",
                "Oferte exclusive numai pentru abonați",
                "Idei de decorare și inspirație",
              ].map((benefit, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                    style={{ border: "1px solid var(--gold)" }}
                  >
                    <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
                      <path d="M1.5 4.5l2 2 4-4" stroke="var(--gold)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-dm-sans)",
                      fontSize: "13px",
                      fontWeight: 300,
                      color: "var(--warm-gray-light)",
                    }}
                  >
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Form */}
          <div>
            {!submitted ? (
              <div
                className="p-8 lg:p-10"
                style={{ border: "1px solid rgba(200,169,110,0.2)", background: "rgba(200,169,110,0.04)" }}
              >
                <h3
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    fontSize: "26px",
                    fontWeight: 500,
                    color: "var(--cream)",
                    marginBottom: "24px",
                  }}
                >
                  Abonează-te Gratuit
                </h3>
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div>
                    <label
                      className="block mb-2"
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "10px",
                        letterSpacing: "0.16em",
                        textTransform: "uppercase",
                        color: "var(--warm-gray-light)",
                      }}
                    >
                      Prenume
                    </label>
                    <input
                      type="text"
                      placeholder="Numele tău"
                      className="form-input"
                      style={{
                        borderBottomColor: "rgba(200,169,110,0.3)",
                        color: "var(--cream)",
                      }}
                    />
                  </div>
                  <div>
                    <label
                      className="block mb-2"
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "10px",
                        letterSpacing: "0.16em",
                        textTransform: "uppercase",
                        color: "var(--warm-gray-light)",
                      }}
                    >
                      Adresă Email
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="email@exemplu.ro"
                      required
                      className="form-input"
                      style={{
                        borderBottomColor: "rgba(200,169,110,0.3)",
                        color: "var(--cream)",
                      }}
                    />
                  </div>
                  <button type="submit" className="btn-gold mt-2 w-full justify-center">
                    Abonează-mă & Primesc 10% Reducere
                  </button>
                  <p
                    style={{
                      fontFamily: "var(--font-dm-sans)",
                      fontSize: "11px",
                      fontWeight: 300,
                      color: "rgba(168,162,158,0.6)",
                      textAlign: "center",
                    }}
                  >
                    Datele tale sunt în siguranță. Dezabonare oricând, fără întrebări.
                  </p>
                </form>
              </div>
            ) : (
              <div
                className="p-10 flex flex-col items-center text-center gap-5"
                style={{ border: "1px solid rgba(200,169,110,0.3)", background: "rgba(200,169,110,0.06)" }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ border: "1.5px solid var(--gold)" }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M5 13l4 4L19 7" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    fontSize: "28px",
                    fontWeight: 500,
                    color: "var(--cream)",
                  }}
                >
                  Bine ai venit în familie!
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-dm-sans)",
                    fontSize: "14px",
                    fontWeight: 300,
                    color: "var(--warm-gray-light)",
                    lineHeight: 1.7,
                  }}
                >
                  Codul de 10% reducere a fost trimis pe adresa{" "}
                  <strong style={{ color: "var(--gold)" }}>{email}</strong>.
                  Verifică și inbox-ul și spam-ul.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
