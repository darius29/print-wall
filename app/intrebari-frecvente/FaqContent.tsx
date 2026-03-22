"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface FaqItem {
  q: string;
  a: string;
}

interface FaqCategory {
  name: string;
  color: string;
  items: FaqItem[];
}

const categories: FaqCategory[] = [
  {
    name: "Proces",
    color: "var(--laser-cyan)",
    items: [
      {
        q: "Cum decurge procesul de printare?",
        a: "Echipamentul Tudox Wall PrinterECO se deplasează la locația ta. Tehnicianul montează echipamentul pe perete și acesta printează automat, pasă cu pasă, la rezoluție 2880 DPI. Durata totală depinde de suprafață — în medie ≤30 minute per m².",
      },
      {
        q: "Trebuie să ies din cameră în timpul printării?",
        a: "Nu este obligatoriu. Cernelurile UV se usucă instantaneu și nu emit vapori nocivi. Poți rămâne în cameră. Recomandăm, totuși, să menții o ventilație minimă pe durata lucrărilor.",
      },
      {
        q: "Ce se întâmplă dacă peretele nu este perfect?",
        a: "Efectuăm o evaluare prealabilă gratuită. Suprafețele cu exfolieri, crăpături sau neregularități majore necesită pregătire suplimentară. Vă informăm înainte de a stabili prețul final.",
      },
    ],
  },
  {
    name: "Suprafețe",
    color: "var(--accent-light)",
    items: [
      {
        q: "Pe ce suprafețe se poate printa?",
        a: "Printăm pe tencuială gletuit, vopsea lavabilă, beton șlefuit, lemn, MDF, metal vopsit și alte suprafețe plane. Suprafețele trebuie să fie curate, uscate și fără exfolieri. Rugozitatea foarte mare sau suprafețele extrem de poroase pot afecta calitatea.",
      },
      {
        q: "Se poate printa pe tapetul existent?",
        a: "Da, în cele mai multe cazuri. Tapetul trebuie să fie bine lipit, fără bășici sau crăpături. Efectuăm un test prealabil pe o zonă mică pentru a verifica aderența.",
      },
      {
        q: "Se poate printa în exterior?",
        a: "Echipamentul standard este destinat interiorului. Pentru exterior, contactați-ne pentru soluții personalizate cu cerneluri UV outdoor cu rezistență sporită.",
      },
    ],
  },
  {
    name: "Design",
    color: "var(--laser-pink)",
    items: [
      {
        q: "Pot folosi orice imagine?",
        a: "Da, cu condiția să aveți drepturile de utilizare. Imaginile trebuie să fie la rezoluție suficientă pentru dimensiunea printată. Minimum 150 DPI la dimensiunea finală. Echipa noastră verifică și, dacă e cazul, îmbunătățește calitatea imaginii.",
      },
      {
        q: "Oferiți servicii de design?",
        a: "Da! Echipa noastră de design creează murali personalizate de la zero. Vă prezentăm mockup-uri 3D ale peretelui înainte de printare, astfel încât să aprobați rezultatul final.",
      },
    ],
  },
  {
    name: "Durabilitate",
    color: "var(--laser-green)",
    items: [
      {
        q: "Cât timp rezistă printul?",
        a: "Cernelurile UV ECO au o durabilitate garantată de 5 ani. La interior, protejate de razele directe ale soarelui, pot rezista 10+ ani fără decolorare semnificativă.",
      },
      {
        q: "Se poate curăța peretele printat?",
        a: "Da. Suprafața printată rezistă la curățare cu lavete umede și detergenți ușori. Evitați solvenții agresivi și bureții abrazivi. Printul este rezistent la umiditate normală.",
      },
      {
        q: "Ce se întâmplă dacă vreau să schimb designul?",
        a: "Printul poate fi acoperit cu vopsea lavabilă standard, după care se poate reprinta un design nou. Procesul nu deteriorează peretele.",
      },
    ],
  },
  {
    name: "Prețuri",
    color: "var(--text-secondary)",
    items: [
      {
        q: "Cum se calculează prețul?",
        a: "Prețul depinde de suprafața în m², tipul suprafeței, complexitatea designului și distanța față de Timișoara. Contactați-ne pentru o ofertă personalizată gratuită.",
      },
      {
        q: "Există un minim de suprafață?",
        a: "Da, lucrăm de la minimum 2 m². Proiectele sub această suprafață au un tarif minim de mobilizare.",
      },
      {
        q: "Oferiți transport în toată România?",
        a: "Da. Ne deplasăm în toată România. Costul de transport se calculează în funcție de distanță și se include în ofertă.",
      },
    ],
  },
];

export default function FaqContent() {
  const [activeCategory, setActiveCategory] = useState(categories[0].name);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const currentCategory = categories.find((c) => c.name === activeCategory)!;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "240px 1fr",
        gap: "48px",
        alignItems: "start",
      }}
      className="faq-layout"
    >
      {/* Category Sidebar */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "4px",
          position: "sticky",
          top: "100px",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "11px",
            color: "var(--text-muted)",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            margin: "0 0 12px",
          }}
        >
          Categorii
        </p>
        {categories.map((cat) => (
          <button
            key={cat.name}
            onClick={() => {
              setActiveCategory(cat.name);
              setOpenIndex(null);
            }}
            style={{
              background: activeCategory === cat.name ? "rgba(124,58,237,0.1)" : "transparent",
              border: `1px solid ${activeCategory === cat.name ? "var(--accent)" : "transparent"}`,
              borderRadius: "8px",
              padding: "10px 16px",
              textAlign: "left",
              cursor: "pointer",
              fontFamily: "var(--font-body)",
              fontSize: "14px",
              color: activeCategory === cat.name ? "var(--text-primary)" : "var(--text-secondary)",
              transition: "all 200ms ease",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            {activeCategory === cat.name && (
              <span
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: cat.color,
                  boxShadow: `0 0 8px ${cat.color}`,
                  flexShrink: 0,
                }}
              />
            )}
            {cat.name}
          </button>
        ))}
      </div>

      {/* FAQ Items */}
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.2 }}
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            {currentCategory.items.map((faq, i) => (
              <div
                key={i}
                style={{
                  border: `1px solid ${openIndex === i ? "var(--accent)" : "var(--border)"}`,
                  borderRadius: "10px",
                  overflow: "hidden",
                  transition: "border-color 250ms ease",
                }}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  style={{
                    width: "100%",
                    background: openIndex === i ? "rgba(124,58,237,0.06)" : "transparent",
                    border: "none",
                    padding: "20px 24px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    cursor: "pointer",
                    gap: "16px",
                    transition: "background 250ms ease",
                  }}
                  aria-expanded={openIndex === i}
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
                      color: currentCategory.color,
                      fontSize: "18px",
                      flexShrink: 0,
                      transform: openIndex === i ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 250ms ease",
                      lineHeight: 1,
                    }}
                  >
                    ↓
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      style={{ overflow: "hidden" }}
                    >
                      <div
                        style={{
                          padding: "0 24px 20px",
                          borderLeft: `3px solid ${currentCategory.color}`,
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
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
