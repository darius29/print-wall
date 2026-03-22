import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface ContactPayload {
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

function buildEmailHtml(data: ContactPayload): string {
  const suprafata = (Number(data.latime) * Number(data.inaltime)).toFixed(2);

  return `
<!DOCTYPE html>
<html lang="ro">
<head>
<meta charset="UTF-8">
<style>
  body { font-family: Arial, sans-serif; background: #06040F; color: #F0ECF8; margin: 0; padding: 20px; }
  .container { max-width: 600px; margin: 0 auto; }
  h1 { color: #00F0FF; border-bottom: 1px solid rgba(0,240,255,0.2); padding-bottom: 12px; }
  h2 { color: #9D5CF5; font-size: 14px; text-transform: uppercase; letter-spacing: 0.1em; margin: 24px 0 8px; }
  .field { margin-bottom: 10px; }
  .label { font-size: 12px; color: #6B5A8A; text-transform: uppercase; letter-spacing: 0.08em; }
  .value { font-size: 15px; color: #F0ECF8; margin-top: 2px; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .highlight { background: rgba(124,58,237,0.1); border: 1px solid rgba(124,58,237,0.2); border-radius: 8px; padding: 12px 16px; }
</style>
</head>
<body>
<div class="container">
  <h1>Cerere Ofertă WallPrint ECO</h1>

  <h2>Date Contact</h2>
  <div class="field">
    <div class="label">Nume</div>
    <div class="value">${data.nume}</div>
  </div>
  <div class="field">
    <div class="label">Telefon</div>
    <div class="value">${data.telefon}</div>
  </div>
  <div class="field">
    <div class="label">Email</div>
    <div class="value">${data.email}</div>
  </div>
  <div class="field">
    <div class="label">Metodă contact preferată</div>
    <div class="value">${data.metodaContact}</div>
  </div>

  <h2>Proiect</h2>
  <div class="field">
    <div class="label">Tip spațiu</div>
    <div class="value">${data.tipSpatiu}</div>
  </div>
  <div class="field">
    <div class="label">Tip suprafață</div>
    <div class="value">${data.tipSuprafata}</div>
  </div>
  <div class="field">
    <div class="label">Dimensiuni</div>
    <div class="value">${data.latime} m × ${data.inaltime} m = <strong>${suprafata} m²</strong></div>
  </div>

  <h2>Design</h2>
  <div class="field">
    <div class="label">Are design propriu</div>
    <div class="value">${data.areDesign === "da" ? "Da, are fișierul" : "Nu, are nevoie de ajutor"}</div>
  </div>
  <div class="field">
    <div class="label">Tip imagine</div>
    <div class="value">${data.tipImagine}</div>
  </div>
  ${data.culori ? `<div class="field">
    <div class="label">Culori / tematică</div>
    <div class="value">${data.culori}</div>
  </div>` : ""}
  <div class="field">
    <div class="label">Descriere</div>
    <div class="value">${data.descriere}</div>
  </div>

  <h2>Logistică</h2>
  <div class="field">
    <div class="label">Localitate</div>
    <div class="value">${data.judet}</div>
  </div>
  ${data.adresa ? `<div class="field">
    <div class="label">Adresă</div>
    <div class="value">${data.adresa}</div>
  </div>` : ""}
  <div class="field">
    <div class="label">Termen dorit</div>
    <div class="value">${data.termen}${data.dataSpecifica ? ` — ${data.dataSpecifica}` : ""}</div>
  </div>
  <div class="field">
    <div class="label">Cum a aflat</div>
    <div class="value">${data.cumAflat}</div>
  </div>

  <p style="margin-top: 32px; font-size: 12px; color: #6B5A8A;">
    Cerere trimisă din formularul WallPrint ECO · ${new Date().toLocaleString("ro-RO")}
  </p>
</div>
</body>
</html>
  `;
}

export async function POST(request: NextRequest) {
  try {
    const body: ContactPayload = await request.json();

    // Validate required fields
    if (!body.nume || !body.telefon || !body.email || !body.gdpr) {
      return NextResponse.json(
        { success: false, error: "Câmpuri obligatorii lipsesc." },
        { status: 400 }
      );
    }

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const contactEmail = process.env.CONTACT_EMAIL;

    // Graceful fallback for development
    if (!smtpHost || !smtpUser || !smtpPass || !contactEmail) {
      console.log("=== WallPrint ECO — Contact Form Submission ===");
      console.log(JSON.stringify(body, null, 2));
      console.log("=== (No SMTP configured, logged to console) ===");
      return NextResponse.json({ success: true });
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number(smtpPort ?? 587),
      secure: Number(smtpPort) === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"WallPrint ECO" <${smtpUser}>`,
      to: contactEmail,
      replyTo: body.email,
      subject: `Cerere ofertă nouă — ${body.nume} | ${body.tipSpatiu} | ${body.latime}×${body.inaltime}m`,
      html: buildEmailHtml(body),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { success: false, error: "Eroare internă de server." },
      { status: 500 }
    );
  }
}
