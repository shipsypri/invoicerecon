# BUILD-NOTES — invoice-recon-anz

## Session — 2026-05-17

**Built:** Next.js 14 replica of `invoice-recon.app.shipsy.ai`, with content aligned to Smartways
Logistics for Life carrier network. App-Router project, TypeScript, Tailwind, mock data only.

**Inputs used:**
- `Smartways_Detailed_DiscoNotes (1).pdf` (Cameron Grant -> Rob Frandsen, 31 Mar 2026)
- Rendered page text from `https://invoice-recon.app.shipsy.ai/` (column headers + status counts)

**Codename / target URL:** `invoice-recon-anz` -> `https://invoice-recon-anz.app.shipsy.ai`

**Access:** No password gate. Open access. (Removed at user request — see "Access control" below.)

**AE owner:** Rob Frandsen (rob.frandsen@shipsy.io) / Harsh Agarwal (harsh.agarwal@shipsy.io)

**Branding:** Shipsy branding retained (per user direction). No Smartways logo embedded.

**Mock data:**
- 6 carriers: B&H (BNH), JAS Worldwide, Fliway NZ, UPS, GAN Partners, Smartways Medical Couriers
- 8 invoices: 4 Review / 2 Approved / 2 Rejected (matches source dashboard count)
- Job # schema: `SW-YYYY-NNNNN`

**Security posture (still in place even without the gate):**
- noindex meta in `src/app/layout.tsx` head
- `public/robots.txt` Disallow: /
- `X-Robots-Tag` header in `next.config.js` and `vercel.json`
- `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`
- Codename `invoice-recon-anz` contains no customer identifier

**Access control:**
- Password gate has been removed (`src/components/PasswordGate.tsx` is now a no-op pass-through and
  is no longer imported by `src/app/page.tsx`).
- If access restriction is needed before sharing with Cameron / Smartways, enable Vercel
  Deployment Protection in the project's Vercel dashboard (Settings -> Deployment Protection).
  This is server-enforced and does not require any code changes.

**Open placeholders:** none.

**To redeploy:**
```bash
cd invoice-recon-anz
vercel deploy --prod --yes
```

**Files to push to GitHub:**
All files in `invoice-recon-anz/` except `.next/`, `node_modules/`, `.vercel/`, and `.env*.local`.
The included `.gitignore` already handles this.

**Verification checklist before sharing with prospect:**
- [ ] Dashboard loads directly (no password prompt)
- [ ] All 4 status tabs render correct counts (4 / 2 / 2 / 8)
- [ ] Carrier filter dropdown lists all 6 Smartways carriers
- [ ] Clicking a row opens the drawer with line items + Job # match column
- [ ] Approve / Reject buttons update the status tab counts immediately
- [ ] Upload Invoice modal opens, file picker accepts PDF, simulated parse animates
- [ ] `curl -I https://invoice-recon-anz.app.shipsy.ai` returns `X-Robots-Tag: noindex...`
