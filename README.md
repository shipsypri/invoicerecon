# Invoice Reconciliation - Smartways Replica (Codename: invoice-recon-anz)

Internal Shipsy GTM microsite. Next.js 14 dashboard that mirrors the structure of
`invoice-recon.app.shipsy.ai`, with content aligned to the Smartways Logistics for Life
carrier network (B&H, JAS Worldwide, Fliway NZ, UPS, GAN Partners, Smartways Medical Couriers).

Target URL: `https://invoice-recon-anz.app.shipsy.ai`

## What's inside

- Open-access dashboard (no password gate)
- Carrier Payables dashboard with Review / Approved / Rejected / All tabs
- Invoice table with AI Suggestion column (Auto-match, Review, Flag)
- Invoice drawer with line-item view, Smartway Job # match status, approve/reject
- Upload Invoice modal with simulated AI parsing
- Drive panel (Payout Files, Invoice PDFs) in the sidebar
- Mock data only — no backend, no external API calls

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- lucide-react icons
- Inter / JetBrains Mono fonts (Google Fonts)

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm run start
```

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial: invoice-recon-anz Smartways replica"
git branch -M main
git remote add origin git@github.com:<your-org>/invoice-recon-anz.git
git push -u origin main
```

## Deploy to Vercel

The site is configured to host on `invoice-recon-anz.app.shipsy.ai`. You need Vercel CLI access
to the Shipsy team.

```bash
# Install Vercel CLI once
npm i -g vercel

# Authenticate with the Shipsy Vercel org
vercel login

# Link this folder to a new Vercel project
vercel link

# Preview deploy first
vercel deploy

# Whitelist the subdomain
vercel domains add invoice-recon-anz.app.shipsy.ai

# Production deploy
vercel deploy --prod --yes
```

Alternatively, import the GitHub repo at https://vercel.com/new and attach the
`invoice-recon-anz.app.shipsy.ai` domain under Settings -> Domains. No environment
variables are required.

## Environment variables

None required. The app runs entirely client-side with mock data.

## Security posture

- `noindex, nofollow, noarchive, nosnippet` meta tag in every page head
- `X-Robots-Tag` header sent for every route (via `next.config.js` and `vercel.json`)
- `public/robots.txt` disallows the entire site
- `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`
- URL slug `invoice-recon-anz` contains no customer identifier

Note: this build has no password gate. If you want to restrict access later, use Vercel's
built-in Deployment Protection (Settings -> Deployment Protection) — it is server-enforced
and managed entirely in the Vercel dashboard.

## File map

```
.
|-- content.md                     content plan / source-of-truth for copy + data
|-- BUILD-NOTES.md                 internal notes for the AE / deal owner
|-- package.json
|-- next.config.js                 security headers
|-- vercel.json                    domain alias + headers
|-- tailwind.config.ts             Shipsy brand tokens
|-- tsconfig.json
|-- postcss.config.js
|-- .env.example                   placeholder, no vars required
|-- .eslintrc.json
|-- .gitignore
|-- public/
|   `-- robots.txt
`-- src/
    |-- app/
    |   |-- layout.tsx             root layout, fonts, noindex meta
    |   |-- page.tsx               composes the dashboard
    |   `-- globals.css            Tailwind base
    |-- components/
    |   |-- TopBar.tsx             logo + product name + search + avatar
    |   |-- Sidebar.tsx            nav + Drive panel (Payout / Invoice PDFs)
    |   |-- CarrierPayables.tsx    main client orchestrator
    |   |-- StatusTabs.tsx         Review / Approved / Rejected / All
    |   |-- InvoiceTable.tsx       carrier payables table
    |   |-- InvoiceDrawer.tsx      reconciliation drill-down + approve/reject
    |   |-- UploadInvoiceModal.tsx upload flow with simulated AI parse
    |   `-- AiSuggestionBadge.tsx  shared badge
    |-- data/
    |   |-- carriers.ts            Smartways 6 carriers
    |   `-- invoices.ts            8 mock invoices (Review 4 / Approved 2 / Rejected 2)
    |-- lib/
    |   `-- utils.ts               currency, date, status counts
    `-- types/
        `-- index.ts               Carrier, Invoice, InvoiceLine, DriveFile
```

## What to change if Smartways gives feedback

- Invoice mock data: `src/data/invoices.ts`
- Carrier list / roles / service descriptions: `src/data/carriers.ts`
- Brand colours / accents: `tailwind.config.ts` (`brand` palette)
- Copy in headers / subtitles: `src/components/CarrierPayables.tsx`, `src/components/TopBar.tsx`
