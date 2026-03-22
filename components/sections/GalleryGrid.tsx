"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import LaserButton from "@/components/ui/LaserButton";

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  bg: string;
}

const allItems: GalleryItem[] = [
  { id: 1, title: "Living Modern", category: "Rezidențial", bg: "linear-gradient(135deg, #1a0a2e 0%, #16213e 50%, #0f3460 100%)" },
  { id: 2, title: "Cafenea Urbană", category: "Comercial", bg: "linear-gradient(135deg, #0d0d0d 0%, #1a0a0a 40%, #2d1515 100%)" },
  { id: 3, title: "Lobby Hotel", category: "HoReCa", bg: "linear-gradient(135deg, #0a1628 0%, #0d2137 50%, #091525 100%)" },
  { id: 4, title: "Birou Tech", category: "Birouri", bg: "linear-gradient(135deg, #050520 0%, #0a0a30 50%, #0f0f2e 100%)" },
  { id: 5, title: "Cabinet Dentar", category: "Cabinete", bg: "linear-gradient(135deg, #051a10 0%, #0a2a1a 50%, #0d3320 100%)" },
  { id: 6, title: "Restaurant Fine", category: "HoReCa", bg: "linear-gradient(135deg, #1a0a00 0%, #2a1200 40%, #1a0d00 100%)" },
  { id: 7, title: "Apartament Design", category: "Rezidențial", bg: "linear-gradient(135deg, #130020 0%, #200030 50%, #160025 100%)" },
  { id: 8, title: "Showroom Auto", category: "Comercial", bg: "linear-gradient(135deg, #050510 0%, #0a0a20 50%, #08082a 100%)" },
  { id: 9, title: "Spa & Wellness", category: "HoReCa", bg: "linear-gradient(135deg, #001a1a 0%, #002a2a 40%, #003030 100%)" },
  { id: 10, title: "Open Space IT", category: "Birouri", bg: "linear-gradient(135deg, #030315 0%, #050525 50%, #040420 100%)" },
  { id: 11, title: "Clinică Pediatrică", category: "Cabinete", bg: "linear-gradient(135deg, #0a1520 0%, #102030 50%, #0d1a28 100%)" },
  { id: 12, title: "Boutique Modă", category: "Comercial", bg: "linear-gradient(135deg, #1a0015 0%, #280020 50%, #1e0018 100%)" },
];

const categories = ["Toate", "Rezidențial", "Comercial", "HoReCa", "Birouri", "Cabinete"];

interface LightboxProps {
  item: GalleryItem;
  onClose: () => void;
}

function Lightbox({ item, onClose }: LightboxProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        background: "rgba(6,4,15,0.95)",
        backdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
      }}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "min(800px, 100%)",
          borderRadius: "16px",
          overflow: "hidden",
          border: "1px solid var(--border-laser)",
          boxShadow: "0 0 60px rgba(0,240,255,0.15)",
          background: item.bg,
          position: "relative",
          aspectRatio: "16/9",
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Închide"
          style={{
            position: "absolute",
            top: "16px",
            right: "16px",
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            border: "1px solid var(--border-laser)",
            background: "rgba(6,4,15,0.8)",
            color: "var(--text-primary)",
            fontSize: "18px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            zIndex: 10,
          }}
        >
          ×
        </button>

        {/* Overlay content */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at 50% 50%, rgba(124,58,237,0.15) 0%, transparent 60%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "24px",
            left: "24px",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "22px",
              fontWeight: 700,
              color: "var(--laser-cyan)",
              textShadow: "0 0 16px rgba(0,240,255,0.5)",
              marginBottom: "4px",
            }}
          >
            {item.title}
          </div>
          <div
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "13px",
              color: "var(--text-secondary)",
            }}
          >
            {item.category}
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}

interface GalleryGridProps {
  limit?: number;
}

export default function GalleryGrid({ limit }: GalleryGridProps) {
  const [activeCategory, setActiveCategory] = useState("Toate");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filtered =
    activeCategory === "Toate"
      ? allItems
      : allItems.filter((item) => item.category === activeCategory);

  const displayItems = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
      {/* Filter buttons */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: "8px 20px",
              borderRadius: "6px",
              fontFamily: "var(--font-body)",
              fontSize: "13px",
              fontWeight: 500,
              letterSpacing: "0.06em",
              cursor: "pointer",
              transition: "all 200ms ease",
              border: activeCategory === cat
                ? "1.5px solid var(--laser-cyan)"
                : "1.5px solid var(--border)",
              background: activeCategory === cat
                ? "rgba(0,240,255,0.08)"
                : "transparent",
              color: activeCategory === cat
                ? "var(--laser-cyan)"
                : "var(--text-secondary)",
              boxShadow: activeCategory === cat
                ? "0 0 12px rgba(0,240,255,0.15)"
                : "none",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div
        layout
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "16px",
        }}
      >
        <AnimatePresence mode="popLayout">
          {displayItems.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              onClick={() => setLightboxItem(item)}
              style={{
                aspectRatio: "1",
                borderRadius: "12px",
                overflow: "hidden",
                border: "1px solid var(--border)",
                background: item.bg,
                cursor: "pointer",
                position: "relative",
                transition: "border-color 200ms ease",
              }}
              whileHover={{ scale: 1.02 }}
            >
              {/* Hover overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(6,4,15,0.9) 0%, rgba(6,4,15,0.3) 50%, transparent 100%)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  padding: "16px",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "14px",
                    fontWeight: 600,
                    color: "var(--laser-cyan)",
                    marginBottom: "4px",
                    letterSpacing: "0.05em",
                  }}
                >
                  {item.title}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "12px",
                    color: "var(--text-secondary)",
                  }}
                >
                  {item.category}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
