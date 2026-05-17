# content.md — Smartways Invoice Reconciliation Microsite

## META

- Codename: invoice-recon-anz
- Live URL (target): https://invoice-recon-anz.app.shipsy.ai
- AE owners: Rob Frandsen (rob.frandsen@shipsy.io), Harsh Agarwal (harsh.agarwal@shipsy.io)
- Site password: REPLACE_ME (placeholder — swap before production deploy)
- Brand accent: Shipsy blue (#0057FF) — Shipsy branding retained per user direction
- Date: 2026-05-17
- Customer context: Smartways Logistics for Life (ANZ healthcare air freight)
- Source brief: Smartways_Detailed_DiscoNotes (1).pdf, Cameron Grant -> Rob Frandsen, 31 Mar 2026

## PAGE SECTION MAP

1. Password gate (mandatory) — full-screen overlay, dark bg
2. Top bar — Shipsy logo (left), product name "Invoice Reconciliation", user avatar (right)
3. Left sidebar — Drive panel (Payout Files, Invoice PDFs), nav links
4. Main: Carrier Payables header — title, subtitle, "Upload Invoice" CTA
5. Status tabs — Review (4), Approved (2), Rejected (2), All (8)
6. Invoice table — Carrier | Invoice # | Invoice Date | Amount | AI Suggestion | Summary | Actions
7. Upload modal — drag/drop area, carrier selector, Job # field, parse preview
8. Invoice drawer — line items, matched Smartway Job #, AI reconciliation notes, approve/reject

## COLOUR PALETTE

- App bg: #f7f8fb
- Surface: #ffffff
- Sidebar bg: #0b1220
- Sidebar text: #cbd5e1
- Accent (Shipsy blue): #0057FF
- Accent hover: #0047d9
- Text primary: #0f172a
- Text muted: #64748b
- Border: #e2e8f0
- Success (Approved): #16a34a
- Warning (Review): #f59e0b
- Danger (Rejected): #ef4444

## CARRIER NETWORK (sourced from Smartways disco notes, section 2.2)

| Code | Partner | Role | Service / Geography |
| ---- | ------- | ---- | ------------------- |
| BNH  | B&H (BNH) | Freight Forwarder + AU Customs Broker | Trans-Tasman NFO, all origins |
| JAS  | JAS Worldwide | Freight Forwarder + AU Customs Broker | AU exports ex SYD/MEL/BNE/ADL/PER (Premium); AU Import Customs Clearance |
| FLW  | Fliway NZ | Freight Forwarder + NZ Customs Broker | NZ exports ex AKL/CHC/WLG (Premium); NZ Import Customs Clearance |
| UPS  | UPS | Integrator | International Standards — all AU/NZ origins, Port-to-Port Trans-Tasman, Port-to-Door exports, Door-to-Port imports |
| GAN  | GAN Partners | Global Agent Network | Premium ROW Ground Ops, collections and deliveries |
| SMC  | Smartways Medical Couriers | Internal last-mile | AU/NZ depot last-mile handover (MDT-scanned) |

[Source: Smartways_Detailed_DiscoNotes (1).pdf, section 2.2 Freight Partner Network]

## SAMPLE INVOICES (mocked, aligned to Smartway Job # schema)

Smartway Job # is the unique identifier per shipment [Source: PDF, "Our Smartway Job # is our unique identifyer for all"]. Job # format used: SW-YYYY-NNNNN.

| # | Carrier | Invoice # | Invoice Date | Amount | Currency | Status | AI Suggestion | Job # matches | Note |
|---|---------|-----------|--------------|--------|----------|--------|---------------|---------------|------|
| 1 | B&H (BNH) | BNH-TT-2026-04821 | 14 Mar 2026 | 4,820.00 | AUD | Review | Review | 3 matched | Trans-Tasman NFO, SYD->AKL |
| 2 | JAS Worldwide | JAS-AU-2026-15573 | 13 Mar 2026 | 7,295.50 | AUD | Review | Review | 4 matched | AU export MEL->FRA, Premium |
| 3 | Fliway NZ | FLW-NZ-2026-00772 | 11 Mar 2026 | 5,840.00 | NZD | Review | Review | 3 matched | NZ export AKL->LAX, Premium |
| 4 | UPS | UPS-INT-2026-30091 | 09 Mar 2026 | 9,432.20 | USD | Review | Review | 3 matched | International Standards, multi-leg |
| 5 | GAN Partners | GAN-EU-2026-11204 | 07 Mar 2026 | 1,940.00 | EUR | Approved | Auto-match | 2 matched | ROW ground ops, FRA last-mile |
| 6 | Smartways Medical Couriers | SMC-AU-2026-00318 | 15 Mar 2026 | 612.00 | AUD | Approved | Auto-match | 1 matched | SYD depot to clinic |
| 7 | B&H (BNH) | BNH-TT-2026-04702 | 06 Mar 2026 | 3,580.00 | AUD | Rejected | Flag — Job # mismatch | 0 matched | Job # not found in TMS |
| 8 | JAS Worldwide | JAS-AU-2026-15401 | 03 Mar 2026 | 1,275.00 | AUD | Rejected | Flag — duplicate | 2 matched | Possible duplicate of JAS-AU-2026-15402 |

Status counts: Review 4, Approved 2, Rejected 2, All 8 — matches the source dashboard count.

## DRIVE PANEL — sample files

- Payout Files: empty state on first load (matches source)
- Invoice PDFs:
  - BNH-TT-2026-04821.pdf
  - JAS-AU-2026-15573.pdf
  - FLW-NZ-2026-00772.pdf
  - UPS-INT-2026-30091.pdf

## UI COPY

- Product name: "Invoice Reconciliation"
- Page title: "Carrier Payables"
- Subtitle: "Manage and reconcile carrier invoices against Smartway Job #"
- Primary CTA: "Upload Invoice"
- Empty state (Payout Files): "No payout files found."
- AI Suggestion legend: Auto-match = green, Review = amber, Flag = red
- Upload modal title: "Upload carrier invoice"
- Upload helper text: "Drop a PDF or click to browse. We will parse the carrier, invoice #, amount, and attempt to match it against your Smartway Job #s."
- Drawer empty: "Select an invoice to see reconciliation details."

## OPEN PLACEHOLDERS

- Site password: REPLACE_ME — must be set before production deploy
- Optional: real Smartways logo asset — not used since Shipsy branding is retained
