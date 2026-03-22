"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "Cât durează printarea unui perete?",
    a: "Viteza echipamentului Tudox Wall PrinterECO este de maximum 30 minute per metru pătrat. Un perete de 10 m² se finalizează în aproximativ 3-5 ore, incluzând pregătirea și verificarea calității.",
  },
  {
    q: "Trebuie să pregătesc peretele înainte?",
    a: "Peretele trebuie să fie curat, uscat și fără exfolieri. Gletul trebuie să fie neted. Vopsea lavabilă se acceptă. Echipa noastră verifică suprafața la consultare și vă oferă recomandări specifice.",
  },
  {
    q: "Cernelurile sunt sigure pentru copii și animale?",
    a: "Da. Utilizăm cerneluri UV eco-friendly, non-toxice, certificate CE. După uscare (instantanee la UV), nu emit substanțe volatile. Sunt sigure în camere copii, cabinete medicale și spații alimentare.",
  },
];

export default function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      {faqs.map((faq, i) => (
        <div
          key={i}
          style={{
            border: `1px solid ${open === i ? "var(--accent)" : "var(--border)"}`,
            borderRadius: "10px",
            overflow: "hidden",
            transition: "border-color 250ms ease",
          }}
        >
          <button
            onClick={() => setOpen(open === i ? null : i)}
            style={{
              width: "100%",
              background: open === i ? "rgba(124,58,237,0.06)" : "transparent",
              border: "none",
              padding: "20px 24px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              cursor: "pointer",
              gap: "16px",
              transition: "background 250ms ease",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "15px",
                fontWeight: 500,
                color: "var(--text-primary)",
                textAlign: "left",
                lineHeight: 1.5,
              }}
            >
              {faq.q}
            </span>
            <span
              style={{
                color: "var(--accent-light)",
                fontSize: "20px",
                flexShrink: 0,
                transform: open === i ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 250ms ease",
                lineHeight: 1,
              }}
            >
              ↓
            </span>
          </button>

          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: "auto" }}
                exit={{ height: 0 }}
                style={{ overflow: "hidden" }}
              >
                <div
                  style={{
                    padding: "0 24px 20px",
                    borderLeft: "3px solid var(--accent)",
                    marginLeft: "24px",
                    paddingLeft: "20px",
                  }}
                >
                  <p
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "15px",
                      color: "var(--text-secondary)",
                      lineHeight: 1.75,
                      margin: 0,
                    }}
                  >
                    {faq.a}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
