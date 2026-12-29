# Deogiri Hospital — Website

Bilingual (English / Marathi) website for **Deogiri Hospital, General & Surgical Trauma**, Saraswati Colony No. 1, Near Shiv Sena Office, Beed–Jalna Road, Georai (Gevrai), Beed, Maharashtra – 431127.

> **Current status:** Prompt 6 of 6 — Final quality audit complete. All patient-facing sections implemented (Home, About Hospital, Doctor Profile, Medical Services, Appointment Enquiry, Contact Information, Hospital Location, Frequently Asked Questions, Before Your Visit visitor guidance) with demo/noindex verification notices active. The site remains in demo/noindex mode unless a dedicated domain and indexation switch are explicitly configured. The supplied logo is a proposed identity pending hospital approval, and the listed phone numbers remain inactive pending verification.

Project facts, research restrictions and pending approvals are tracked in [`DEOGIRI_PROJECT_BRIEF.md`](./DEOGIRI_PROJECT_BRIEF.md) and [`DEOGIRI_OWNER_APPROVAL_CHECKLIST.md`](./DEOGIRI_OWNER_APPROVAL_CHECKLIST.md). These are internal documents and are never rendered on the public website.

---

## Active homepage (Prompt 3)

- Sticky white header with proposed Deogiri logo, active navigation (Home, About Hospital, Doctor, Medical Services), and EN / मराठी language switcher.
- Hero with Deogiri Hospital identity, “General & Surgical Trauma” designation, factual location line, **Explore Our Hospital** CTA to `#about`, and the authentic supplied photograph of Dr. Chetan S. Pawar (homepage hero only).
- Floating factual information strip (hospital name, public listing designation, doctor name, locality).
- About Hospital section with factual hospital identity, publicly listed general & surgical healthcare association, Georai address and location card — no doctor photograph, duplicated hero image, statistics or invented claims.
- Doctor Profile section (`#doctor`) — premium text-focused profile for Dr. Chetan S. Pawar using the Deogiri emblem, neutral draft introduction, location and hospital association marked as awaiting direct confirmation. No doctor photograph appears here; qualifications, registration, specialist title and experience remain unpublished pending approval.
- Medical Services section (`#services`) — four provisional directory-listed categories (General Healthcare, General Surgery, Trauma Care, General & Laparoscopic Surgery) with clear "Pending hospital confirmation" labels and a discreet demo-preview notice. All records are centrally configured as `needsConfirmation`; production shows only explicitly approved and published records.
- Appointment Enquiry section (`#appointment`) — preview form with Patient Name, Mobile Number, Preferred Date and Preferred Time (all required), Indian mobile validation, valid-date checking with past dates disabled, and clear validation errors. Submission is disabled in DEMO mode; a valid submit shows a clear preview notice. No patient data is transmitted, stored or logged.
- Contact Information section (`#contact`) — hospital identity, complete publicly listed address (shown once), both directory-listed numbers marked `needsConfirmation` (non-interactive, no `tel:`/WhatsApp links), discreet DEMO verification notice, and an appointment shortcut.
- Hospital Location section (`#location`) — "Find Our Hospital", hospital name, full address, location icon, structured info card and map preview. Exact map pin/entrance unverified — no invented coordinates or marker; Get Directions disabled. States "Exact Google Maps location pending hospital confirmation."
- Frequently Asked Questions section (`#faq`) — accessible accordion with 8 questions covering location, doctor, services, appointment requests, timings, fees, contact and finding the hospital. All answers based only on directory-listed information pending hospital confirmation.
- Before Your Visit section (`#visitor-guidance`) — visitor guidance on hospital location, previous medical documents (general suggestion, not mandatory), appointment enquiries (DEMO mode), visit timings (awaiting confirmation) and contact information (verification pending).
- Navy footer with proposed logo, identity, directory-listed address with demo verification notice, quick links (including Appointment, Contact, Location, FAQ) and dynamically updated copyright year.
- No active phone, appointment or WhatsApp action while listed contact ownership/affiliation is unverified.

Unfinished legacy sections (Patient Information, Diabetes Care) remain in the repository as reusable components but are not rendered or linked on the active page.

---

## Quick start

Requirements: Node.js 20.9 or newer (Next.js 16 requirement) and npm.

```bash
npm install
cp .env.example .env.local   # first time only
npm run dev
```

Open **http://localhost:3000**.

| Script | Command | Purpose |
|---|---|---|
| Development | `npm run dev` | Next.js dev server (Turbopack) |
| Lint | `npm run lint` | ESLint |
| Production build | `npm run build` | Optimised build |
| Production server | `npm run start` | Serve the production build |

Type check: `npx tsc --noEmit`.

---

## Environment variables

| Variable | Default | Description |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | Public origin used for canonical, Open Graph/Twitter URLs, `robots.txt` and `sitemap.xml`. Set only to the dedicated Deogiri Hospital domain; never use `deogirihospital.com` (different hospital). |
| `NEXT_PUBLIC_SITE_INDEXABLE` | `false` | Demo/noindex safeguard. Leave `false` until the dedicated domain is configured and launch approval is complete. |
| `NEXT_PUBLIC_PORTRAIT_APPROVED` | `true` | Homepage hero photograph switch for Dr. Chetan S. Pawar. `false` restores the brand-led placeholder. Keep written permission on file before launch. |
| `NEXT_PUBLIC_GOOGLE_MAPS_PLACE_ID` / `_URL` / `_DIRECTIONS_URL` | unset | Reserved for a verified Deogiri Hospital map listing; no map pin is published at this stage. |

`.env.local` is git-ignored; `.env.example` documents all variables.

---

## Brand assets

| Asset | Path | Notes |
|---|---|---|
| Proposed logo | `public/images/deogiri-hospital-logo.png` | 1536×1024 PNG supplied by the project; proposed identity pending approval |
| Compact emblem | `public/images/deogiri-hospital-emblem.png` | Derived crop of the logo cross mark |
| Favicon / Apple icon | `src/app/icon.png`, `src/app/apple-icon.png` | Derived from the proposed logo |
| Doctor photograph | `public/images/doctor-chetan-pawar.png` | 1156×1361 PNG, unaltered; homepage hero only |
| Design reference | `design-reference/deogiri-reference-homepage.webp` | Local-only reference; never rendered publicly |

Palette tokens: navy `#12345A`, teal `#13A89E`, white `#FFFFFF`, background `#F4F8FB`, text `#253449`.

---

## Stack

- Next.js 16.5 (App Router, Turbopack)
- React 19
- Tailwind CSS v4
- TypeScript
- lucide-react icons
- Google Fonts via `next/font` (Fraunces display serif + Manrope body sans)
