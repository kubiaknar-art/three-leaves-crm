import { z } from "zod";
import { eq } from "drizzle-orm";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { quotes, contacts } from "@db/schema";

export const quotePdfRouter = createRouter({
  generate: publicQuery
    .input(z.object({ quoteId: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      
      const [quote] = await db.select().from(quotes).where(eq(quotes.id, input.quoteId));
      if (!quote) throw new Error("Quote not found");
      
      const [contact] = await db.select().from(contacts).where(eq(contacts.id, quote.contactId));
      if (!contact) throw new Error("Contact not found");

      const html = generateQuoteHTML(quote, contact);
      
      // Generate PDF with Playwright (dynamic import)
      const { chromium } = await import("playwright");
      const browser = await chromium.launch();
      const page = await browser.newPage();
      await page.setContent(html, { waitUntil: "networkidle" });
      const pdfBuffer = await page.pdf({ 
        format: "A4", 
        printBackground: true,
        margin: { top: "0", right: "0", bottom: "0", left: "0" }
      });
      await browser.close();

      return {
        pdf: pdfBuffer.toString("base64"),
        filename: `Three-Leaves-Quote-${input.quoteId}-${(contact.businessName || contact.name).replace(/\s+/g, '-')}.pdf`,
      };
    }),
});

function generateQuoteHTML(quote: { id: number; serviceType: string | null; frequency: string | null; squareMeters: number | null; hourlyRate: string | null; estimatedHours: number | null; totalAmount: string | null; notes: string | null; validUntil: Date | null; status: string }, contact: { name: string; businessName: string | null; address: string | null; suburb: string | null; email: string | null; phone: string | null }) {
  const today = new Date().toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric' });
  const validUntil = quote.validUntil 
    ? new Date(quote.validUntil).toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric' })
    : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric' });

  const hourlyRate = Number(quote.hourlyRate || 55);
  const hours = Number(quote.estimatedHours || 1);
  const total = Number(quote.totalAmount || (hourlyRate * hours));

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
@page { size: A4; margin: 0; }
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: 'Helvetica Neue', Arial, sans-serif; color: #1a1a1a; }
.page { width: 210mm; min-height: 297mm; padding: 20mm; position: relative; }

.header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10mm; padding-bottom: 5mm; border-bottom: 2px solid #0d4f4f; }
.header-left { display: flex; align-items: center; gap: 3mm; }
.leaf-icon { width: 10mm; height: 10mm; }
.brand-name { font-family: Georgia, serif; font-size: 14pt; font-weight: 600; color: #0d4f4f; }
.brand-name span { font-weight: 400; }
.header-right { text-align: right; font-size: 8pt; color: #555; line-height: 1.6; }

.title-block { margin-bottom: 8mm; }
.doc-title { font-family: Georgia, serif; font-size: 22pt; font-weight: 600; color: #0d4f4f; margin-bottom: 2mm; }
.doc-meta { font-size: 9pt; color: #555; }

.info-grid { display: flex; gap: 10mm; margin-bottom: 8mm; }
.info-box { flex: 1; padding: 5mm; background: #f5f7f6; border-radius: 2mm; }
.info-label { font-size: 7pt; font-weight: 600; text-transform: uppercase; letter-spacing: 1pt; color: #7cb342; margin-bottom: 2mm; }
.info-value { font-size: 9pt; color: #333; line-height: 1.5; }

.table-wrap { margin-bottom: 8mm; }
table { width: 100%; border-collapse: collapse; font-size: 9pt; }
th { background: #0d4f4f; color: #fff; padding: 3mm 4mm; text-align: left; font-weight: 500; font-size: 8pt; text-transform: uppercase; letter-spacing: 0.5pt; }
td { padding: 3mm 4mm; border-bottom: 1px solid #e0e8e5; }
tr:nth-child(even) { background: #fafcfc; }
.total-row { font-weight: 600; background: #f0f7f0 !important; }
.total-row td { border-top: 2px solid #7cb342; }

.terms { margin-bottom: 8mm; }
.terms-title { font-family: Georgia, serif; font-size: 12pt; font-weight: 600; color: #0d4f4f; margin-bottom: 3mm; }
.terms-list { font-size: 8.5pt; color: #444; line-height: 1.7; padding-left: 5mm; }
.terms-list li { margin-bottom: 1mm; }

.signature-grid { display: flex; gap: 10mm; margin-top: 10mm; }
.sig-box { flex: 1; border-top: 1px solid #ccc; padding-top: 3mm; }
.sig-label { font-size: 7pt; font-weight: 600; text-transform: uppercase; letter-spacing: 1pt; color: #7cb342; margin-bottom: 2mm; }
.sig-line { font-size: 9pt; color: #333; }

.footer { position: absolute; bottom: 15mm; left: 20mm; right: 20mm; background: linear-gradient(90deg, #0d4f4f, #1a6b6b); color: #fff; padding: 4mm 6mm; border-radius: 2mm; display: flex; justify-content: space-between; align-items: center; font-size: 8pt; }
.footer-left { display: flex; align-items: center; gap: 2mm; }
.footer-logo { width: 6mm; height: 6mm; }
.footer-brand { font-family: Georgia, serif; font-weight: 500; }
</style>
</head>
<body>
<div class="page">

<div class="header">
  <div class="header-left">
    <svg class="leaf-icon" viewBox="0 0 24 24" fill="none" stroke="#0d4f4f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/>
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
    </svg>
    <div class="brand-name">Three Leaves<span>Cleaning</span></div>
  </div>
  <div class="header-right">
    ABN 64 531 400 288<br>
    info@threeleavescleaning.com.au<br>
    0435 357 254
  </div>
</div>

<div class="title-block">
  <div class="doc-title">Quote</div>
  <div class="doc-meta">Quote #${quote.id} &nbsp;|&nbsp; Date: ${today} &nbsp;|&nbsp; Valid until: ${validUntil}</div>
</div>

<div class="info-grid">
  <div class="info-box">
    <div class="info-label">Quote To</div>
    <div class="info-value">
      <strong>${contact.name}</strong><br>
      ${contact.businessName ? contact.businessName + '<br>' : ''}
      ${contact.address ? contact.address + '<br>' : ''}
      ${contact.suburb ? contact.suburb + '<br>' : ''}
      ${contact.email ? contact.email + '<br>' : ''}
      ${contact.phone || ''}
    </div>
  </div>
  <div class="info-box">
    <div class="info-label">Service Details</div>
    <div class="info-value">
      <strong>${quote.serviceType}</strong><br>
      ${quote.frequency ? 'Frequency: ' + quote.frequency + '<br>' : ''}
      ${quote.squareMeters ? 'Area: ' + quote.squareMeters + ' sqm<br>' : ''}
      ${quote.estimatedHours ? 'Estimated: ' + quote.estimatedHours + ' hours<br>' : ''}
    </div>
  </div>
</div>

<div class="table-wrap">
  <table>
    <thead>
      <tr>
        <th style="width:50%">Description</th>
        <th style="width:15%">Qty</th>
        <th style="width:20%">Rate</th>
        <th style="width:15%;text-align:right">Amount</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>${quote.serviceType}</strong><br><span style="font-size:8pt;color:#666">${quote.notes || 'Professional cleaning service'}</span></td>
        <td>${hours} hrs</td>
        <td>$${hourlyRate}/hr</td>
        <td style="text-align:right">$${total.toFixed(2)}</td>
      </tr>
      <tr class="total-row">
        <td colspan="3" style="text-align:right"><strong>Total (inc. GST)</strong></td>
        <td style="text-align:right"><strong>$${total.toFixed(2)}</strong></td>
      </tr>
    </tbody>
  </table>
</div>

<div class="terms">
  <div class="terms-title">Terms & Conditions</div>
  <ol class="terms-list">
    <li>This quote is valid for 30 days from the date of issue.</li>
    <li>Payment terms: 7 days from invoice date.</li>
    <li>Cancellation: Please provide 24 hours notice for cancellations.</li>
    <li>We supply all cleaning equipment and eco-friendly products.</li>
    <li>$10 million public liability insurance.</li>
    <li>No lock-in contracts. Cancel anytime with 7 days notice.</li>
  </ol>
</div>

<div class="signature-grid">
  <div class="sig-box">
    <div class="sig-label">Accepted By</div>
    <div class="sig-line">Name: _________________________</div>
    <div class="sig-line" style="margin-top:4mm">Signature: _________________________</div>
    <div class="sig-line" style="margin-top:4mm">Date: _________________________</div>
  </div>
  <div class="sig-box">
    <div class="sig-label">Three Leaves Cleaning</div>
    <div class="sig-line">Chris Aknar</div>
    <div class="sig-line" style="margin-top:4mm">Cleaning Operations Manager</div>
    <div class="sig-line" style="margin-top:4mm">0435 357 254</div>
  </div>
</div>

<div class="footer">
  <div class="footer-left">
    <svg class="footer-logo" viewBox="0 0 24 24" fill="none" stroke="#7cb342" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/>
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
    </svg>
    <span class="footer-brand">Three Leaves Cleaning</span>
  </div>
  <div>Fresh Spaces, Naturally Clean.</div>
</div>

</div>
</body>
</html>`;
}
