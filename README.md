# Mane Hospital & Diabetes Care Unit — Website

Production-ready bilingual marketing and information website for **Mane Hospital & Diabetes Care Unit**, Takadgaon Road, Gevrai (Georai), Taluka Georai, District Beed, Maharashtra – 431127.

The site contains the homepage with sticky header, primary navigation, hero, About Hospital, Doctor Profile, Diabetes Care, Medical Services sections, direct calling actions, doctor visual gate, floating information strip, structured data, SEO metadata, bilingual English/Marathi support, and responsive layouts.

Full specification, verified facts, pending confirmations, design tokens and the roadmap live in [`MANE_PROJECT_BRIEF.md`](./MANE_PROJECT_BRIEF.md).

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
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | Public origin used for canonical, Open Graph/Twitter image URLs, `robots.txt` and `sitemap.xml`. **Set to the live HTTPS domain before deploying.** |
| `NEXT_PUBLIC_PORTRAIT_APPROVED` | `true` | Dr. Dhananjay Mane portrait switch. `true` renders the original supplied photograph unaltered in the hero arch. `false` restores the brand-led placeholder. Keep written doctor/hospital approval on file before launch. |
| `NEXT_PUBLIC_DOCTOR_PORTRAIT_APPROVED` | `false` | Doctor-section photograph switch. `true` shows the supplied photo in a factual directory context. `false` shows a brand-consistent initials panel. |
| `NEXT_PUBLIC_DOCTOR_REGISTRATION_PUBLISHED` | `false` | Doctor registration publication switch. `true` publishes council/number/year with an unverified-status note. `false` keeps details disabled. |

`.env.local` is git-ignored; `.env.example` documents all variables.

---

## Deployment (Vercel)

1. Set `NEXT_PUBLIC_SITE_URL` to your live HTTPS domain in the Vercel project settings (or `.env.production`).
2. Ensure `NEXT_PUBLIC_PORTRAIT_APPROVED` is `true` only if written doctor/hospital approval for the supplied photograph is on file.
3. Ensure `NEXT_PUBLIC_DOCTOR_PORTRAIT_APPROVED` is `true` only if written approval for the Doctor-section photograph is on file.
4. Ensure `NEXT_PUBLIC_DOCTOR_REGISTRATION_PUBLISHED` is `true` only if the hospital has verified the doctor's registration status.
5. Connect the repository to Vercel and deploy. No build command changes are needed — `npm run build` is detected automatically.
6. After deployment, add the domain to Google Search Console (verification token to be provided by hospital management).

Do not change DNS records or purchase a domain as part of this deployment.

---

## Stack

- Next.js **16.5.3** (App Router, Turbopack, `cacheComponents`, `partialPrefetching`, `devIndicators: false`)
- React **19.3.1**
- TypeScript **5** (strict)
- Tailwind CSS **4.3.3** (`@theme` tokens in `src/app/globals.css`)
- `lucide-react` **1.96.0** icons
- `next/font` — **Fraunces** (display serif) + **Manrope** (body sans), self-hosted at build time

---

## Language support

The site is bilingual: **English (en-IN)** and **Marathi (mr-IN)**.

- A language selector (`EN` | `मराठी`) is in the header next to the contact button.
- Switching language happens without a page reload.
- The user's choice is persisted in `localStorage` and the `<html lang>` attribute updates accordingly.
- All visitor-facing copy is translated; proper nouns (hospital name, doctor name), phone numbers, registration numbers, and medical terms without a confirmed Marathi rendering remain in English.
- Marathi medical copy should be reviewed by the hospital before publication.

---

## Stage 1–5 features

- **Sticky header** — supplied Mane logo on the left, centred primary navigation, crimson `CONTACT HOSPITAL` call button, language switcher, and mobile menu trigger on the right. Desktop navigation switches on at **1200px**; below that a pill trigger opens an accessible slide-in drawer (focus trap, Escape, scroll lock, focus restore, closes on resize/link activation).
- **Primary navigation** — `HOME` (live), `ABOUT HOSPITAL`, `DOCTOR`, `DIABETES CARE`, `SERVICES` (live anchors to on-page sections), `CONTACT`, `LOCATION` (reserved, disabled "Coming soon").
- **Hero** — warm porcelain surface, eyebrow, H1, supporting line, location pill, `CONTACT HOSPITAL` and `CALL HOSPITAL` actions, public number line, doctor visual in an arch frame.
- **Direct calling only** — every call-to-action uses `tel:+919403040106` (`+91 94030 40106`). No forms, booking flow, or messaging-app links.
- **About Hospital** — editorial introduction, hospital information card, doctor association block.
- **Doctor Profile** — listed speciality, photo/placeholder panel, introduction, educational qualifications (MBBS listed; Diploma placeholder), registration panel (gated), hospital association.
- **Diabetes Care** — hospital focus on Diabetes Care, focus panel, enquiry CTA, decorative visual.
- **Medical Services** — hospital focus vs doctor speciality distinction, educational note, consultation panel with direct-call CTA.
- **Information strip** — floating card with four approved facts: Hospital, Primary Focus, Listed Medical Speciality, Location.
- **SEO & structured data** — per-page metadata, canonical, Open Graph/Twitter card, `robots.txt`, `sitemap.xml`, `Hospital` JSON-LD, hreflang language alternates.
- **Accessibility** — skip link, single H1, semantic landmarks, visible focus rings, labelled controls, reduced-motion support, alt text/aria handling, keyboard-navigable drawer and language switcher, 44px+ touch targets.
- **No WhatsApp** — WhatsApp integration remains disabled until the hospital confirms the number supports WhatsApp enquiries.
- **No online booking** — call-only contact; no appointment confirmation claims.

---

## Confirmed public facts

| Field | Value |
|---|---|
| Hospital name | Mane Hospital & Diabetes Care Unit |
| General location | Takadgaon Road, Gevrai (Georai), Taluka Georai, District Beed, Maharashtra – 431127 |
| Public phone | +91 94030 40106 (`tel:+919403040106`) |
| Primary focus | Diabetes Care |
| Associated doctor | Dr. Dhananjay Mane |
| Listed medical speciality | Endocrinology |
| Exact plot number | **Not published** — directory listings conflict; awaiting written hospital confirmation |

Not published: qualifications beyond MBBS + unspecified Diploma, registration number/status, years of experience, timings, fees, facilities, WhatsApp availability, other practitioners, official email/social links. See the pending confirmations table in the brief.

---

## Assets

| File | Source / treatment | Use |
|---|---|---|
| `public/images/hospital-logo.png` | Supplied original logo — untouched (1536×1024, transparent RGBA) | Header + drawer (`next/image`, `object-fit: contain`) |
| `public/images/mane-logo-display.png` | Derived copy: transparent outer margins trimmed, scaled to 1000×528; colours and proportions unchanged | Retained for JSON-LD `logo` URL only (not used in header) |
| `public/images/mane-logo-emblem.png` | Derived: emblem portion of the master, 360×406 | Brand placeholder medallion, icon source |
| `public/images/og-image.png` | Derived 1200×630 social card using the logo and approved location/phone | Open Graph / Twitter |
| `src/app/icon.png`, `src/app/apple-icon.png` | Derived 128×128 and 180×180 app icons | Favicon / touch icon |
| `public/images/doctor-dhananjay.jpg` | Supplied photo — untouched, byte-for-byte (actual format is PNG, 1208×1302; `.jpg` extension kept as supplied) | Hero arch portrait / Doctor section photo, gated behind approval flags |
| `design-reference/reference-homepage.webp` | Supplied layout reference only | Not shipped to the browser |

Only the supplied visuals (logo, doctor photo, design reference) were used. No stock photography, generated imagery or fictional practitioners were introduced.

---

## Project structure

```text
public/images/                     supplied + derived brand assets
design-reference/                  supplied layout reference (not shipped)
src/
  app/
    layout.tsx                     fonts, metadata, viewport, LanguageProvider
    HtmlShell.tsx                  client <html>/<body> shell with dynamic lang
    page.tsx                       homepage composition
    globals.css                    Tailwind 4 @theme tokens + primitives
    icon.png / apple-icon.png      favicons
    robots.ts / sitemap.ts         generated metadata routes
  components/
    layout/
      Header.tsx                   sticky header shell
      Logo.tsx                     next/image logo wrapper
      Navigation.tsx               desktop + mobile navigation, reserved items
      HeaderContactButton.tsx      header tel CTA
      ResponsiveMobileMenu.tsx     portalled accessible drawer
      LanguageSwitcher.tsx         EN | मराठी selector
    home/
      Hero.tsx                     hero copy + arch visual + doctor card
      HeroButtons.tsx              Contact / Call actions (tel)
      DoctorPortrait.tsx           doctor portrait / placeholder opt-out
      InformationStrip.tsx         4-fact floating strip
    about/
      AboutHospitalSection.tsx     About Hospital section
      HospitalInformationCard.tsx  hospital information card
    doctor/
      DoctorProfileSection.tsx     Doctor profile section
      DoctorQualificationCard.tsx  qualification card
      DoctorRegistrationPanel.tsx  registration panel (gated)
      HospitalAssociationCard.tsx  hospital association panel
    diabetes-care/
      DiabetesCareSection.tsx      Diabetes Care section
      DiabetesFocusPanel.tsx       hospital focus panel
    services/
      MedicalServicesSection.tsx   Medical Services section
      FocusInformationCard.tsx     focus/speciality card
      ConsultationInformationCard.tsx consultation panel
    seo/
      LocalBusinessSchema.tsx      Hospital JSON-LD
    shared/
      SectionHeader.tsx            shared eyebrow + heading
  lib/
    site.ts                        single source of truth for facts/nav/SEO
    styles.ts                      pill CTA class tokens
    translations.ts                EN/mr translation dictionary
    language.tsx                   language context/provider
```

---

## Content guardrails for all stages

1. **Do not publish unconfirmed claims.** Only facts from `src/lib/site.ts` are public.
2. **Do not publish the plot number** (neither conflicting directory value) until the hospital confirms it in writing.
3. **No WhatsApp links** unless the hospital confirms the number is WhatsApp-enabled and approves the flow.
4. **No online booking or appointment confirmation** — call-only contact.
5. **Doctor photo** is shown unaltered; keep written doctor/hospital approval for public presentation on file.
6. **Reuse the exact design tokens and primitives** in `src/app/globals.css` / `src/lib/styles.ts`.
7. **Marathi medical copy** must be reviewed by the hospital before publication.
8. **Do not publish qualifications, registration status, experience, timings, fees, facilities, or other practitioners** without written confirmation.
9. Update `site.ts` first, then the brief, when a pending fact is confirmed.
