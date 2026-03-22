"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LaserButton from "@/components/ui/LaserButton";

interface FormData {
  // Step 1
  tipSpatiu: string;
  tipSuprafata: string;
  latime: string;
  inaltime: string;
  // Step 2
  areDesign: string;
  tipImagine: string;
  culori: string;
  descriere: string;
  // Step 3
  judet: string;
  adresa: string;
  termen: string;
  dataSpecifica: string;
  cumAflat: string;
  // Step 4
  nume: string;
  telefon: string;
  email: string;
  metodaContact: string;
  gdpr: boolean;
}

const initialData: FormData = {
  tipSpatiu: "",
  tipSuprafata: "",
  latime: "",
  inaltime: "",
  areDesign: "",
  tipImagine: "",
  culori: "",
  descriere: "",
  judet: "",
  adresa: "",
  termen: "",
  dataSpecifica: "",
  cumAflat: "",
  nume: "",
  telefon: "",
  email: "",
  metodaContact: "Telefon",
  gdpr: false,
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontFamily: "var(--font-mono)",
  fontSize: "12px",
  fontWeight: 400,
  color: "var(--text-secondary)",
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  marginBottom: "6px",
};

const errorStyle: React.CSSProperties = {
  fontFamily: "var(--font-body)",
  fontSize: "13px",
  color: "var(--laser-pink)",
  marginTop: "4px",
};

function FieldGroup({ children }: { children: React.ReactNode }) {
  return <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>{children}</div>;
}

export default function ContactForm() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<FormData>(initialData);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const update = (field: keyof FormData, value: string | boolean) => {
    setData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validateStep = (s: number): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    if (s === 1) {
      if (!data.tipSpatiu) newErrors.tipSpatiu = "Câmp obligatoriu";
      if (!data.tipSuprafata) newErrors.tipSuprafata = "Câmp obligatoriu";
      if (!data.latime || isNaN(Number(data.latime)) || Number(data.latime) <= 0)
        newErrors.latime = "Introduceți o valoare validă";
      if (!data.inaltime || isNaN(Number(data.inaltime)) || Number(data.inaltime) <= 0)
        newErrors.inaltime = "Introduceți o valoare validă";
    }
    if (s === 2) {
      if (!data.areDesign) newErrors.areDesign = "Selectați o opțiune";
      if (!data.tipImagine) newErrors.tipImagine = "Câmp obligatoriu";
      if (!data.descriere || data.descriere.length < 10)
        newErrors.descriere = "Vă rugăm să descrieți în câteva cuvinte";
    }
    if (s === 3) {
      if (!data.judet) newErrors.judet = "Câmp obligatoriu";
      if (!data.termen) newErrors.termen = "Selectați o opțiune";
      if (data.termen === "Data specifică" && !data.dataSpecifica)
        newErrors.dataSpecifica = "Introduceți data";
      if (!data.cumAflat) newErrors.cumAflat = "Câmp obligatoriu";
    }
    if (s === 4) {
      if (!data.nume.trim()) newErrors.nume = "Câmp obligatoriu";
      const phoneRe = /^07[0-9]{2}[ ]?[0-9]{3}[ ]?[0-9]{3}$/;
      if (!phoneRe.test(data.telefon.replace(/\s/g, "")))
        newErrors.telefon = "Format valid: 07xx xxx xxx";
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRe.test(data.email)) newErrors.email = "Email invalid";
      if (!data.gdpr) newErrors.gdpr = "Acordul GDPR este obligatoriu";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) setStep((s) => Math.min(4, s + 1));
  };

  const handleBack = () => setStep((s) => Math.max(1, s - 1));

  const handleSubmit = async () => {
    if (!validateStep(4)) return;
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (json.success) {
        setSuccess(true);
      } else {
        setErrors({ gdpr: "Eroare la trimitere. Vă rugăm încercați din nou." });
      }
    } catch {
      setErrors({ gdpr: "Eroare de rețea. Vă rugăm încercați din nou." });
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{
          textAlign: "center",
          padding: "60px 24px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "20px",
        }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 300, delay: 0.2 }}
          style={{
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            background: "rgba(0,255,136,0.1)",
            border: "2px solid var(--laser-green)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "36px",
            boxShadow: "0 0 24px rgba(0,255,136,0.3)",
          }}
        >
          ✓
        </motion.div>
        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "24px",
            color: "var(--text-primary)",
            margin: 0,
          }}
        >
          Cerere trimisă cu succes!
        </h3>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "15px",
            color: "var(--text-secondary)",
            maxWidth: "340px",
            lineHeight: 1.7,
            margin: 0,
          }}
        >
          Vă vom contacta în cel mai scurt timp pentru a discuta detaliile proiectului.
        </p>
      </motion.div>
    );
  }

  const stepTitles = [
    "Tipul proiectului",
    "Detalii design",
    "Logistică",
    "Date contact",
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
      {/* Progress */}
      <div>
        <div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
          {[1, 2, 3, 4].map((s) => (
            <div key={s} style={{ flex: 1, height: "3px", borderRadius: "2px", background: s <= step ? "var(--accent)" : "var(--border)", transition: "background 300ms ease" }} />
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--text-secondary)", letterSpacing: "0.1em" }}>
            PAS {step} / 4
          </span>
          <span style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "var(--text-primary)" }}>
            {stepTitles[step - 1]}
          </span>
        </div>
      </div>

      {/* Step dots */}
      <div style={{ display: "flex", gap: "16px", justifyContent: "center" }}>
        {[1, 2, 3, 4].map((s) => (
          <div
            key={s}
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "50%",
              border: `1.5px solid ${s <= step ? "var(--accent)" : "var(--border)"}`,
              background: s < step ? "var(--accent)" : s === step ? "rgba(124,58,237,0.15)" : "transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              color: s <= step ? "var(--text-primary)" : "var(--text-muted)",
              transition: "all 300ms ease",
              boxShadow: s === step ? "0 0 12px var(--accent-glow)" : "none",
            }}
          >
            {s < step ? "✓" : s}
          </div>
        ))}
      </div>

      {/* Step content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25 }}
        >
          {step === 1 && (
            <FieldGroup>
              <div>
                <label style={labelStyle}>Tipul spațiului *</label>
                <select
                  className="form-field"
                  value={data.tipSpatiu}
                  onChange={(e) => update("tipSpatiu", e.target.value)}
                >
                  <option value="">Selectați...</option>
                  {["Acasă", "Cafenea", "Birou", "Cabinet medical", "Hotel", "Altul"].map((v) => (
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
                {errors.tipSpatiu && <p style={errorStyle}>{errors.tipSpatiu}</p>}
              </div>

              <div>
                <label style={labelStyle}>Tipul suprafeței *</label>
                <select
                  className="form-field"
                  value={data.tipSuprafata}
                  onChange={(e) => update("tipSuprafata", e.target.value)}
                >
                  <option value="">Selectați...</option>
                  {["Tencuială gletuit", "Lavabil", "Beton", "Lemn-MDF", "Metal", "Altul"].map((v) => (
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
                {errors.tipSuprafata && <p style={errorStyle}>{errors.tipSuprafata}</p>}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div>
                  <label style={labelStyle}>Lățime (m) *</label>
                  <input
                    type="number"
                    className="form-field"
                    placeholder="ex: 3.5"
                    min="0.1"
                    step="0.1"
                    value={data.latime}
                    onChange={(e) => update("latime", e.target.value)}
                  />
                  {errors.latime && <p style={errorStyle}>{errors.latime}</p>}
                </div>
                <div>
                  <label style={labelStyle}>Înălțime (m) *</label>
                  <input
                    type="number"
                    className="form-field"
                    placeholder="ex: 2.8"
                    min="0.1"
                    step="0.1"
                    value={data.inaltime}
                    onChange={(e) => update("inaltime", e.target.value)}
                  />
                  {errors.inaltime && <p style={errorStyle}>{errors.inaltime}</p>}
                </div>
              </div>
            </FieldGroup>
          )}

          {step === 2 && (
            <FieldGroup>
              <div>
                <label style={labelStyle}>Ai deja un design? *</label>
                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                  {[
                    { value: "da", label: "Da, am fișierul" },
                    { value: "nu", label: "Nu, am nevoie de ajutor" },
                  ].map(({ value, label }) => (
                    <label
                      key={value}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        cursor: "pointer",
                        fontFamily: "var(--font-body)",
                        fontSize: "14px",
                        color: data.areDesign === value ? "var(--text-primary)" : "var(--text-secondary)",
                        padding: "10px 16px",
                        border: `1px solid ${data.areDesign === value ? "var(--accent)" : "var(--border)"}`,
                        borderRadius: "8px",
                        background: data.areDesign === value ? "rgba(124,58,237,0.1)" : "transparent",
                        transition: "all 200ms ease",
                      }}
                    >
                      <input
                        type="radio"
                        name="areDesign"
                        value={value}
                        checked={data.areDesign === value}
                        onChange={() => update("areDesign", value)}
                        style={{ accentColor: "var(--accent)" }}
                      />
                      {label}
                    </label>
                  ))}
                </div>
                {errors.areDesign && <p style={errorStyle}>{errors.areDesign}</p>}
              </div>

              <div>
                <label style={labelStyle}>Tipul de imagine *</label>
                <select
                  className="form-field"
                  value={data.tipImagine}
                  onChange={(e) => update("tipImagine", e.target.value)}
                >
                  <option value="">Selectați...</option>
                  {["Natură", "Urban", "Abstract", "Logo-Brand", "Fotografie", "Geometric", "Altul"].map((v) => (
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
                {errors.tipImagine && <p style={errorStyle}>{errors.tipImagine}</p>}
              </div>

              <div>
                <label style={labelStyle}>Culori preferate / tematică</label>
                <input
                  type="text"
                  className="form-field"
                  placeholder="ex: tonuri de albastru, minimalist..."
                  value={data.culori}
                  onChange={(e) => update("culori", e.target.value)}
                />
              </div>

              <div>
                <label style={labelStyle}>Descrie ce îți dorești *</label>
                <textarea
                  className="form-field"
                  rows={4}
                  placeholder="Descrie viziunea ta pentru perete..."
                  value={data.descriere}
                  onChange={(e) => update("descriere", e.target.value)}
                  style={{ resize: "vertical", minHeight: "100px" }}
                />
                {errors.descriere && <p style={errorStyle}>{errors.descriere}</p>}
              </div>
            </FieldGroup>
          )}

          {step === 3 && (
            <FieldGroup>
              <div>
                <label style={labelStyle}>Județul / Orașul *</label>
                <input
                  type="text"
                  className="form-field"
                  placeholder="ex: Timișoara, Timiș"
                  value={data.judet}
                  onChange={(e) => update("judet", e.target.value)}
                />
                {errors.judet && <p style={errorStyle}>{errors.judet}</p>}
              </div>

              <div>
                <label style={labelStyle}>Adresa locației (opțional)</label>
                <input
                  type="text"
                  className="form-field"
                  placeholder="Stradă, număr..."
                  value={data.adresa}
                  onChange={(e) => update("adresa", e.target.value)}
                />
              </div>

              <div>
                <label style={labelStyle}>Termen dorit *</label>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  {["Cât mai repede", "Flexibil", "Data specifică"].map((v) => (
                    <label
                      key={v}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        cursor: "pointer",
                        fontFamily: "var(--font-body)",
                        fontSize: "14px",
                        color: data.termen === v ? "var(--text-primary)" : "var(--text-secondary)",
                        padding: "10px 16px",
                        border: `1px solid ${data.termen === v ? "var(--accent)" : "var(--border)"}`,
                        borderRadius: "8px",
                        background: data.termen === v ? "rgba(124,58,237,0.1)" : "transparent",
                        transition: "all 200ms ease",
                      }}
                    >
                      <input
                        type="radio"
                        name="termen"
                        value={v}
                        checked={data.termen === v}
                        onChange={() => update("termen", v)}
                        style={{ accentColor: "var(--accent)" }}
                      />
                      {v}
                    </label>
                  ))}
                </div>
                {errors.termen && <p style={errorStyle}>{errors.termen}</p>}
              </div>

              {data.termen === "Data specifică" && (
                <div>
                  <label style={labelStyle}>Data dorită</label>
                  <input
                    type="date"
                    className="form-field"
                    value={data.dataSpecifica}
                    onChange={(e) => update("dataSpecifica", e.target.value)}
                    style={{ colorScheme: "dark" }}
                  />
                  {errors.dataSpecifica && <p style={errorStyle}>{errors.dataSpecifica}</p>}
                </div>
              )}

              <div>
                <label style={labelStyle}>Cum ai aflat de noi? *</label>
                <select
                  className="form-field"
                  value={data.cumAflat}
                  onChange={(e) => update("cumAflat", e.target.value)}
                >
                  <option value="">Selectați...</option>
                  {["Google", "Social media", "Recomandare", "Altul"].map((v) => (
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
                {errors.cumAflat && <p style={errorStyle}>{errors.cumAflat}</p>}
              </div>
            </FieldGroup>
          )}

          {step === 4 && (
            <FieldGroup>
              <div>
                <label style={labelStyle}>Nume complet *</label>
                <input
                  type="text"
                  className="form-field"
                  placeholder="Prenume Nume"
                  value={data.nume}
                  onChange={(e) => update("nume", e.target.value)}
                />
                {errors.nume && <p style={errorStyle}>{errors.nume}</p>}
              </div>

              <div>
                <label style={labelStyle}>Număr de telefon *</label>
                <input
                  type="tel"
                  className="form-field"
                  placeholder="07xx xxx xxx"
                  value={data.telefon}
                  onChange={(e) => update("telefon", e.target.value)}
                />
                {errors.telefon && <p style={errorStyle}>{errors.telefon}</p>}
              </div>

              <div>
                <label style={labelStyle}>Email *</label>
                <input
                  type="email"
                  className="form-field"
                  placeholder="adresa@email.ro"
                  value={data.email}
                  onChange={(e) => update("email", e.target.value)}
                />
                {errors.email && <p style={errorStyle}>{errors.email}</p>}
              </div>

              <div>
                <label style={labelStyle}>Metodă contact preferată</label>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  {["Telefon", "WhatsApp", "Email"].map((v) => (
                    <label
                      key={v}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        cursor: "pointer",
                        fontFamily: "var(--font-body)",
                        fontSize: "14px",
                        color: data.metodaContact === v ? "var(--text-primary)" : "var(--text-secondary)",
                        padding: "10px 16px",
                        border: `1px solid ${data.metodaContact === v ? "var(--accent)" : "var(--border)"}`,
                        borderRadius: "8px",
                        background: data.metodaContact === v ? "rgba(124,58,237,0.1)" : "transparent",
                        transition: "all 200ms ease",
                      }}
                    >
                      <input
                        type="radio"
                        name="metodaContact"
                        value={v}
                        checked={data.metodaContact === v}
                        onChange={() => update("metodaContact", v)}
                        style={{ accentColor: "var(--accent)" }}
                      />
                      {v}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "10px",
                    cursor: "pointer",
                    fontFamily: "var(--font-body)",
                    fontSize: "13px",
                    color: "var(--text-secondary)",
                    lineHeight: 1.6,
                  }}
                >
                  <input
                    type="checkbox"
                    checked={data.gdpr}
                    onChange={(e) => update("gdpr", e.target.checked)}
                    style={{ accentColor: "var(--accent)", marginTop: "2px", flexShrink: 0 }}
                  />
                  Sunt de acord cu prelucrarea datelor cu caracter personal conform GDPR.
                  Datele sunt utilizate exclusiv pentru pregătirea ofertei dumneavoastră. *
                </label>
                {errors.gdpr && <p style={errorStyle}>{errors.gdpr}</p>}
              </div>
            </FieldGroup>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div style={{ display: "flex", justifyContent: "space-between", gap: "12px" }}>
        {step > 1 ? (
          <LaserButton variant="outline-cyan" onClick={handleBack}>
            ← Înapoi
          </LaserButton>
        ) : (
          <div />
        )}

        {step < 4 ? (
          <LaserButton variant="primary" onClick={handleNext}>
            Continuă →
          </LaserButton>
        ) : (
          <LaserButton
            variant="primary"
            onClick={handleSubmit}
            disabled={loading}
            type="submit"
          >
            {loading ? "Se trimite..." : "Trimite Cererea"}
          </LaserButton>
        )}
      </div>
    </div>
  );
}
