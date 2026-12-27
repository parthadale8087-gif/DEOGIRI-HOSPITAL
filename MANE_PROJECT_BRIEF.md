# Mane Hospital & Diabetes Care Unit — Project Brief

**Last updated:** 27 December 2026
**Status:** Stage 1 (homepage foundation), Stage 2 (About Hospital + Doctor Profile) and Stage 3 (Diabetes Care & Medical Services) — complete and verified
**Local preview:** `npm run dev` → http://localhost:3000

> **Image-assets update (27 December 2026):** The header and drawer now render the original supplied `public/images/hospital-logo.png` directly (full 1536×1024 transparent canvas, `object-fit: contain`) instead of the trimmed display derivative. The original supplied `public/images/doctor-dhananjay.jpg` is now displayed unaltered in the hero arch portrait by default (`NEXT_PUBLIC_PORTRAIT_APPROVED=true`; explicit `false` restores the placeholder). Earlier sections describing the gate-off default, placeholder-by-default hero or derived header logo are superseded by the addendum in §15.

---

## 1. Project snapshot

A premium, factual single-page foundation website for **Mane Hospital & Diabetes Care Unit**, located on Takadgaon Road, Gevrai (Georai), Taluka Georai, District Beed, Maharashtra – 431127.

The site is built as a Stage 1 deliverable only. It establishes a distinct brand identity derived from the supplied hospital logo, an editorial Fraunces + Manrope type system, a responsive sticky header with reserved future navigation, a hero with direct calling actions and a gated doctor visual, and a floating four-fact information strip. All later content is planned but intentionally not yet built.

**Stack:** Next.js 16.5.3 (App Router, Turbopack, `cacheComponents`, `partialPrefetching`), React 19.3.1, TypeScript 5 (strict), Tailwind CSS 4.3.3, `lucide-react` 1.96.0, `next/font` (Fraunces + Manrope). No additional i18n dependencies — a custom translation dictionary and React context provide bilingual support.

**Repository note:** The folder and git remote are inherited from the duplicated starter workspace and are left untouched as instructed. The package identity is now `mane-hospital-website`. Nothing has been pushed and no remote was changed.

---

## 2. Scope — what Stage 1 includes and excludes

### Included (Stage 1)

- Brand tokens and typography in `src/app/globals.css`, CTA tokens in `src/lib/styles.ts`
- Sticky white header: logo left, primary navigation centred, crimson **CONTACT HOSPITAL** call button right
- Reserved navigation for six future sections (disabled controls with `data-planned-href`, never broken links); live `HOME` link
- Responsive mobile drawer (below 1200px) with focus trap, Escape close, scroll lock, focus restore, contact number, call button and general address
- Hero: eyebrow, H1, supporting description, location pill, **CONTACT HOSPITAL** + **CALL HOSPITAL** direct-call actions, public number line
- Doctor visual gate: brand-led arch placeholder by default; supplied photo only after written approval
- Floating information strip with exactly four facts
- Skip link, semantic landmarks, one H1, reduced-motion support, visible focus states
- SEO metadata, canonical, Open Graph/Twitter card, generated `robots.txt` and `sitemap.xml`, conservative `Hospital` JSON-LD
- Self-hosted Fraunces + Manrope fonts, custom favicon and Apple touch icon
- `.env.example` / `.env.local`, README, this brief

### Excluded (Stages 4–5)

- Contact page/section, Location map/directions, FAQ, Footer
- Footer, gallery, FAQ, testimonials, statistics, awards, facilities, timings, fee tables
- Any online appointment booking, forms, database or backend
- Bilingual / language switcher
- Additional pages/routes beyond `/`, `robots.txt`, `sitemap.xml` and icons
- CMS, analytics
- **Active WhatsApp links** — WhatsApp appointment enquiry buttons are implemented but disabled pending hospital confirmation that `+91 94030 40106` supports WhatsApp. See §10 WhatsApp configuration and pending confirmation #11 in §5.

---

## 3. Approved public facts

These are the only facts approved for publication on the Stage 1 homepage:

| Field | Published value |
| --- | --- |
| Hospital name | **Mane Hospital & Diabetes Care Unit** |
| General location | **Takadgaon Road, Gevrai (Georai), Taluka Georai, District Beed, Maharashtra – 431127** |
| Location line (hero pill) | `TAKADGAON ROAD · GEVRAI · DISTRICT BEED` |
| Location short (strip / card) | `Gevrai, District Beed` |
| Public phone | **+91 94030 40106** → `tel:+919403040106` |
| Primary focus | **Diabetes Care** |
| Associated doctor | **Dr. Dhananjay Mane** |
| Listed medical speciality | **Endocrinology** |
| Hero description | `Hospital information and diabetes-care consultation details in Gevrai, District Beed.` |

**Exact plot number is deliberately not published.** Directory listings conflict (one shows 3080/1, another 182/C). Neither value appears on the site; only the general Takadgaon Road address is used.

**Contact policy:** Call-only via `tel:+919403040106` on all telephone links. WhatsApp appointment enquiry buttons are implemented but **disabled pending hospital confirmation** that `+91 94030 40106` is WhatsApp-enabled. No form, no appointment booking/confirmation claim, and no active WhatsApp/messaging link is present until confirmed.

---

## 4. Doctor information — verification status

Dr. Dhananjay Mane is published on Stage 1 only as the associated doctor with the listed speciality **Endocrinology** (hero card, info strip, metadata). No qualifications, registration claims, experience figures or university names are published because none have been confirmed in writing.

| Item | What directory/source material indicated | Status | Published in Stage 1? |
| --- | --- | --- | --- |
| Name — Dr. Dhananjay Mane | Supplied brief / public listing | Approved for Stage 1 | **Yes** |
| Listed speciality — Endocrinology | Supplied brief / Eka Care listing | Approved as "listed speciality" | **Yes** (labelled "Listed Medical Speciality") |
| Qualifications — MBBS + Diploma | Eka Care listing (secondary reference); exact diploma title/university unconfirmed | Qualification **names only** treated as listed; exact diploma title, awarding university and confirmation status remain pending in this brief | **Yes — "MBBS" and generic "Diploma"**, each labelled "Listed qualification" (Refinement 1). No internal notes, invented title or university published |
| Maharashtra Medical Council registration `051991` (2012) | Eka Care listing; current status unconfirmed | Unverified — panel hidden entirely while `NEXT_PUBLIC_DOCTOR_REGISTRATION_PUBLISHED=false` (no "pending/withheld" messages publicly) | **No** — not published as an active credential |
| Experience — 14 years | Eka Care listing; not confirmed by hospital | Unverified — documented internally only, never published | **No** |
| University / awarding body | Not confirmed | Unverified | **No** |
| Photograph | Supplied file; used unaltered in hero arch and (from Refinement 1) in a restrained factual directory card in Doctor section | **Written doctor/hospital approval to be kept on file before launch**; env opt-out `NEXT_PUBLIC_DOCTOR_PORTRAIT_APPROVED=false` restores brand-led non-photographic card | **Yes** — unaltered photo in neutral directory frame with factual caption; no promotional overlay/retouching |
| Other practitioners (Dr. Kolgude Varsha Ramnath, Ms. Varsha Mane) | Directory listings only | Unverified / not approved for publication | **No** — not combined or named |

### Doctor photograph handling

- File: `public/images/doctor-dhananjay.jpg` — supplied untouched (byte-for-byte). Its content is PNG (1208×1302) despite the `.jpg` extension; `next/image` serves it correctly and the extension is kept as supplied.
- Gate: `NEXT_PUBLIC_PORTRAIT_APPROVED` defaults to `false` in both `.env.example` and `.env.local`.
- While `false`, the hero renders `BrandPortraitPanel` — an intentional arch panel in Mane navy/blue with the supplied emblem, pulse motif, hospital name and the logo's own tagline "Your Health, Our Priority".
- When set to `true` (only after written approval), the supplied photo is rendered in the same arch frame with `object-cover`, **no filters, retouching, overlays or emblem additions**.
- The doctor name card ("Associated Doctor · Dr. Dhananjay Mane · Endocrinology") is shown in both states because those two facts are approved.

---

## 5. Pending confirmations (hospital to provide)

| # | Item | Why it matters / current handling |
| --- | --- | --- |
| 1 | Exact plot / house number and full postal address | Listings conflict — Google Business identifies House No. 3080, Plot No. 1; Star Health identifies Plot No. 182/C. Site shows only the general Takadgaon Road address (Location, Contact, About, Footer). Needed for any plot/house number publication and JSON-LD `streetAddress`. |
| 2 | Written approval (or denial) for Dr. Mane's photograph | Hero arch: `NEXT_PUBLIC_PORTRAIT_APPROVED=true` (default). Doctor section: separate `NEXT_PUBLIC_DOCTOR_PORTRAIT_APPROVED=true` (default; `false` restores the brand-led non-photographic panel). Written doctor/hospital approval must be kept on file before launch. |
| 3 | Dr. Mane's exact qualifications, diploma title, awarding university | "MBBS" and a generic "Diploma" are published only as listed qualification names (each labelled "Listed qualification"). Exact diploma title and awarding university remain pending — not published until confirmed. |
| 4 | MMC registration current status and whether to publish `051991` / year | Do not publish until verified by the doctor/hospital. Registration panel disabled by default (`NEXT_PUBLIC_DOCTOR_REGISTRATION_PUBLISHED=false`). |
| 5 | Confirmed years of experience and wording | Currently omitted. |
| 6 | Source and accuracy of "Endocrinology" speciality wording | Published only as "Listed Medical Speciality". Confirm before expanding into Doctor profile. |
| 7 | Additional practitioners and how they should be listed | Two other names appear in directory listings; not mentioned on site. |
| 8 | OPD days/hours, consultation timings | Not published; required for Contact/Location sections and structured data. |
| 9 | Consultation fee / payment modes | Not published. |
| 10 | Facilities, bed count, emergency services, cashless/insurance | Not published; needed for Services/About in later stages. |
| 11 | Whether the public number `+91 94030 40106` is WhatsApp-enabled and approved for chat | Header/hero appointment CTAs use an existing `wa.me` deep link (built before Refinement 2); confirm the number is WhatsApp-enabled and chat enquiries are approved. The new Footer does **not** claim WhatsApp — its "Appointment Enquiry" pill links to the in-page `#contact` section. |
| 12 | Official email address and social media links | None published; Footer deliberately omits them. |
| 13 | Production domain / hosting URL | Needed for `NEXT_PUBLIC_SITE_URL` before deploy (local value is `http://localhost:3000`). |
| 14 | Preferred Stage 2–5 content and priority | Roadmap below is proposed, not approved copy. |
| 15 | Google Maps candidate Place ID / map pin (`ChIJ5QkwuW3Z2jsR4eXHP4-FoKM`) | Supplied from a Google Business lookup; used for Location card, Get Directions and Footer location links pending hospital verification of the pin. Replace only with a verified hospital listing via env override or `src/lib/site.ts` default. |

---

## 6. Design system

### 6.1 Brand direction

Editorial and reassuring: warm porcelain paper surfaces, deep navy headings, medical-blue accents and a restrained crimson signature. The palette is sampled from the supplied Mane Hospital logo (navy, medical blue, heart/cross crimson, warm cream). The visual language pairs Fraunces' soft serif display forms with Manrope's clean sans, generous whitespace, full-pill CTAs, arch-framed doctor imagery, thin concentric rings and a subtle pulse motif.

### 6.2 Colour tokens (`@theme` in `src/app/globals.css`)

| Token | Hex | Role | Contrast checks (WCAG) |
| --- | --- | --- | --- |
| `--color-navy` | `#0B1F3F` | Headings, dark hero placeholder base | On white 16.38:1; on cream 15.33:1 |
| `--color-primary-deep` | `#0B2A66` | Logo navy, theme-color, sub-headline | On white 13.66:1 |
| `--color-primary` | `#0B4EA2` | Primary icon/accent, focus ring, links | White text on it / it on white 8.00:1 |
| `--color-primary-strong` | `#0A3D82` | Hover/deep blue | — |
| `--color-accent` | `#C8102E` | Signature CTA, "Hospital" emphasis | White text on it 5.88:1; on blush 5.14:1 |
| `--color-accent-strong` | `#A50D26` | CTA hover | — |
| `--color-sky` | `#1C7ED6` | Decorative gradients only | Not used for text |
| `--color-ink` | `#253752` | Body copy | On white 12.02:1; on cream 11.25:1 |
| `--color-muted` | `#56657D` | Labels, secondary copy | On white 5.91:1; on cream 5.53:1 |
| `--color-cream` | `#FAF7F2` | Warm surface, drawer contact card | — |
| `--color-mist` | `#F2F6FC` | Cool surface (reserved) | — |
| `--color-tint` | `#EAF2FC` | Blue icon badges, photo backdrop | Primary on tint 7.09:1 |
| `--color-blush` | `#FBECEF` | Accent icon badge | — |
| `--color-line` | `#E8E2D9` | Warm hairlines / borders | Decorative |
| `--color-line-blue` | `#DCE7F5` | Blue-tinted hairline | Decorative |

Additional tokens: shadows `--shadow-header`, `--shadow-cta`, `--shadow-cta-blue`, `--shadow-panel`, `--shadow-portrait`, `--shadow-float`; motion `--animate-fade-in`, `--animate-drawer-in`, `--animate-rise-in`, `--animate-float-soft` (all disabled/instant under `prefers-reduced-motion`).

### 6.3 Typography

- **Display:** Fraunces (Google Fonts via `next/font/google`, weights 400/500/600/700, normal style, `font-display: swap`), exposed as `--font-fraunces` and mapped to `font-display` (Tailwind class).
- **Body/UI:** Manrope (variable, latin, `font-display: swap`), exposed as `--font-manrope` and mapped to `font-sans`.
- Both are self-hosted build-time by Next.js; no runtime Google Fonts request.
- Headline: `font-display`, semibold, tight tracking (`-0.02em`), fluid sizing from 2.4rem (mobile) to ~5.5rem (wide desktop).
- Uppercase micro-labels use Manrope bold with tracking from 0.06em (tiny header CTA) to 0.2em (eyebrow).

### 6.4 Layout, grid and breakpoints

| Name | Value | Notes |
| --- | --- | --- |
| `xs` | `23.75rem` / 380px | Slightly larger phone header/buttons |
| `sm` | 40rem / 640px | 2-column info strip, side-by-side hero buttons |
| `md` | 48rem / 768px | Hero visual width step |
| `lg` | 64rem / 1024px | Two-column hero (copy left, visual right) |
| **`nav`** (custom) | **75rem / 1200px** | Desktop navigation replaces mobile drawer; full header sizing |
| `xl` | 80rem / 1280px | Larger header, 4-column info strip, wider arch visual |
| `2xl` | 96rem / 1536px | Widest hero rhythm |

> Breakpoints are declared in `rem` so Tailwind orders `xs` and `nav` numerically with the default scale (a previous `px` declaration sorted the custom `nav` rules before `sm`, which was fixed and re-verified at 1200–1279px).

- `.site-container`: max-width 90rem (1440px), centred, padding-inline 1.25rem → 2rem (`sm`) → 2.5rem (`lg`) → 3.5rem (`xl`).
- `.hero-surface`: porcelain gradient with radial blue/crimson/white glows.
- `scroll-padding-top`: 5.5rem mobile, 7rem at ≥1200px for sticky-header anchor clearance.
- Body background white; base text ink; selection primary/white; focus-visible 2px primary outline with 3px offset.
- Header heights: 68px (<380), 72px (≥380), 80px (≥640), 92px (≥1200), 96px (≥1280), plus 1px border.
- Radii: pills (`rounded-full`) for CTAs/nav dot/icon chips; panels 26–30px (`rounded-[26px]`/`[30px]`); arch card `rounded-t-full` + `rounded-b-[2.25rem]`; drawer card 24px.
- CTA heights: header 40/44/46/48px across breakpoints; hero 54/56px.

### 6.5 Reusable primitives

- `.site-container` and `.hero-surface` in `globals.css`.
- `pillButtonBase`, `primaryPill`, `secondaryPill` in `src/lib/styles.ts` — crimson primary pill, white/navy-bordered secondary pill.
- Shared `Navigation` renders desktop and mobile variants from one data array.
- `Logo` wraps the derived display lockup (1000×528 source, responsive `sizes`).
- `LocalBusinessSchema` emits JSON-LD once from the page.

---

## 7. Asset register

| Asset | Dimensions / format | Origin | Used where |
| --- | --- | --- | --- |
| `public/images/hospital-logo.png` | 1536×1024 RGBA PNG (transparent; trimmed content 1418×749) | Supplied — **untouched** | Header logo (`Logo.tsx`), mobile drawer and Footer brand panel (§20) |
| `public/images/mane-logo-display.png` | 1000×528 RGBA PNG, 352 KB | Derived from master: transparent margins trimmed + scaled; proportions/colours unchanged | Source archive / alternative lockup (not rendered in Refinement 1) |
| `public/images/mane-logo-emblem.png` | 360×406 RGBA PNG | Derived: emblem extracted from trimmed master | About hospital-information card badge; Doctor association card badge and non-photographic opt-out panel; hero opt-out panel |
| `public/images/og-image.png` | 1200×630 RGBA PNG | Derived: logo + "GEVRAI, DISTRICT BEED · +91 94030 40106" on light brand surface | Open Graph / Twitter |
| `src/app/icon.png` | 128×128 PNG | Derived: emblem on rounded cream square | Favicon |
| `src/app/apple-icon.png` | 180×180 PNG | Derived: same treatment | Apple touch icon |
| `public/images/doctor-dhananjay.jpg` | 1208×1302, actually PNG (extension `.jpg` supplied) | Supplied — **untouched bytes**; written approval to be kept on file before launch | Hero arch visual + Doctor-profile factual directory card (Refinement 1) |
| **Missing (requested, not supplied)** | — | — | `mane-hospital-exterior.jpg` (preferred hero visual), `mane-hospital-reception.jpg` (About), `diabetes-care-unit.jpg` (Diabetes Care Unit / consultation room). Layouts preserved without them; see §19.3 |
| `design-reference/reference-homepage.webp` | Supplied reference (actually JPEG 1536×1024) | Supplied — untouched | Layout reference only; not shipped |

No stock photos, AI-generated page images or fictional practitioners were used. Page visuals are the supplied logo/derived marks and CSS/SVG decoration. The supplied logo reads best on light surfaces, so it is used on white header and white medallions only — never directly on navy.

---

## 8. Homepage anatomy (Stage 1)

### 8.1 Head & metadata (`src/app/layout.tsx`)

- `lang="en-IN"`, light colour scheme, viewport `width=device-width, initial-scale=1`, `themeColor #0b2a66`.
- Title: `Mane Hospital & Diabetes Care Unit | Gevrai, District Beed` with template `%s | Mane Hospital & Diabetes Care Unit`.
- Description: `Hospital information for Mane Hospital & Diabetes Care Unit, Takadgaon Road, Gevrai, District Beed — diabetes care focus and Dr. Dhananjay Mane.`
- Keywords: Mane Hospital & Diabetes Care Unit, Mane Hospital Gevrai, Mane Hospital Beed, diabetes care Gevrai, diabetes care Beed, endocrinology Gevrai, Dr. Dhananjay Mane, hospital in Gevrai, Takadgaon Road Gevrai.
- Canonical `/`, Open Graph (`en_IN`, website, 1200×630 image, alt) and Twitter `summary_large_image`.
- Icons auto-wired from `src/app/icon.png` and `src/app/apple-icon.png` (Next file conventions).

### 8.2 JSON-LD (`src/components/seo/LocalBusinessSchema.tsx`)

`Hospital` schema with name, `url`, `image`, `logo`, `telephone: +919403040106`, postal address (locality Gevrai, region Maharashtra, postal code 431127, country IN) and `areaServed` (Gevrai, District Beed, Maharashtra). Deliberately omitted: street address/plot number, opening hours, ratings, medical claims, departments, accepted insurance. `<` is escaped in the serialised JSON.

### 8.3 Header (`Header.tsx`, `Logo.tsx`, `Navigation.tsx`, `HeaderAppointmentButton.tsx`, `LanguageSwitcher.tsx`)

- Sticky `top-0`, `z-50`, white/92 with backdrop blur; hairline border; soft shadow appears once `scrollY > 8`.
- `id="top"` anchor; logo link → `#top` with accessible name.
- Center nav order: `HOME` (live, `aria-current="page"`, blue underline), `ABOUT HOSPITAL` (`#about`), `DOCTOR` (`#doctor`), `DIABETES CARE` (`#diabetes-care`), `SERVICES` (`#services`), `CONTACT` (`#contact`) — disabled future items with `title="Coming soon"`, `aria-label="… (coming soon)"`, `data-planned-href` reserved ID. `LOCATION` moved from center nav to right side as a live link (`#location`).
- Right side (exact order): `LOCATION` navigation link → crimson `APPOINTMENT ENQUIRY` pill (WhatsApp deep link via `whatsappUrl()`, opens `https://wa.me/919403040106` with pre-filled enquiry message) → `EN` | `मराठी` language switcher → mobile menu trigger (below 1200px).
- WhatsApp buttons are implemented but **disabled pending hospital confirmation** that `+91 94030 40106` supports WhatsApp.
- Header CTA remains visible at all widths down to 320px.
- No overlap at any tested width; desktop nav visible at ≥1200px, mobile trigger below.

### 8.4 Mobile drawer (`ResponsiveMobileMenu.tsx`)

- Trigger: 44px pill (40px <380px) with `aria-haspopup="dialog"`, `aria-expanded`, `aria-controls="mobile-menu"`.
- Dialog is portalled to `document.body` so the header's `backdrop-filter` cannot collapse its fixed positioning (bug caught and fixed during QA).
- Slide-in panel from right, width `min(88vw, 390px)`, full viewport height, scrollable content area.
- Contents: logo + close button, all 7 nav items (`LOCATION` now live with `href="#location"`; `CONTACT` still disabled future item), cream contact card with label "Contact Hospital", large phone number link, caption "Public hospital contact number.", full-width crimson **CALL HOSPITAL** button, and general address with map-pin icon.
- Behaviour: locks body scroll, focuses close button on open, traps Tab/Shift+Tab, closes on Escape/backdrop/close/live link/contact link, restores focus to trigger, closes automatically when viewport reaches ≥1200px. Only rendered in DOM when open.

### 8.5 Hero (`Hero.tsx`, `HeroButtons.tsx`, `DoctorPortrait.tsx`)

- `<section aria-labelledby="hero-heading" class="hero-surface …">` with decorative SVG dot grids, plus mark, rings, white glow and floating heart-pulse badge.
- **Left column:**
  - Eyebrow with crimson dash: `MANE HOSPITAL & DIABETES CARE UNIT`
  - H1: **Mane Hospital** (Hospital in crimson) / **& Diabetes Care Unit** (blue sub-line) — accessible text reads `Mane Hospital & Diabetes Care Unit`
  - Crimson rule, supporting description, location pill with pin icon
  - Primary **CONTACT HOSPITAL** (phone-call icon + arrow) and secondary **CALL HOSPITAL** (phone icon), both `tel:+919403040106`; stacked full-width on mobile, inline from 640px
  - Extra public contact line: `Public hospital contact: +91 94030 40106` (link)
- **Right column:** arch visual in a white ring frame; placeholder or approved photo; floating associated-doctor card overlapping lower-left.
- Hero bottom padding (7–9.5rem) reserves space for the overlapping information strip.
- Rise-in entrance animation with a 140ms stagger on the visual; fully suppressed for reduced motion.

### 8.5a Floating Appointment Button (`FloatingAppointmentButton.tsx`)

- Bottom-left fixed floating button: `fixed left-4 bottom-4 z-[60]`.
- Label: **APPOINTMENT & ENQUIRY** (translated per language).
- Icon: `Send` from lucide-react.
- Opens WhatsApp deep link via `whatsappUrl()` → `https://wa.me/919403040106?text=<encoded message>`.
- Styling: crimson pill (`bg-accent text-white shadow-cta rounded-full`), matches header CTA brand.
- WhatsApp buttons are implemented but **disabled pending hospital confirmation** that `+91 94030 40106` supports WhatsApp enquiries.
- Positioned to never overlap header content or section anchors; visible at all tested breakpoints.

### 8.6 Information strip (`InformationStrip.tsx`)

- Floating white card overlapping hero, `-mt-12/-mt-14/-mt-16`, rounded 26/30px, `shadow-panel`, subtle ring.
- **Exactly four items**, each with tinted circular icon badge and display-serif value:

| Label (`dt`) | Value (`dd`) | Icon |
| --- | --- | --- |
| Hospital | Mane Hospital & Diabetes Care Unit | Hospital |
| Primary Focus | Diabetes Care | HeartPulse (blush/crimson badge) |
| Listed Medical Speciality | Endocrinology | Stethoscope |
| Location | Gevrai, District Beed | MapPin |

- Responsive grid: 1 column with top hairlines on phones; 2×2 at `sm` (640–1279px) with vertical dividers; 4 columns with proportional widths `1.28fr 0.86fr 1.04fr 0.96fr` at `xl` (≥1280px) with vertical separators only.
- No statistics, counts, awards, timings, fees or facility claims.

### 8.7 Page composition (`src/app/page.tsx`)

`LocalBusinessSchema` → skip link → `Header` → `<main id="main-content" tabIndex={-1}>` → `Hero` → bottom-padded `InformationStrip`. Footer and further sections are intentionally absent in Stage 1.

---

### 8.8 Stage 3 — Diabetes Care & Medical Services (complete)

Stage 3 adds two on-brand sections after the Doctor Profile position in the intended order (Home → About Hospital → Doctor → **Diabetes Care → Services** → Contact → Location → FAQ → Gallery → Footer). About Hospital and Doctor remain reserved (not built) for Stage 2.

**Section IDs:** `#diabetes-care`, `#services`.

**Navigation status:** `ABOUT HOSPITAL` → `#about`, `DOCTOR` → `#doctor`, `DIABETES CARE` → `#diabetes-care` and `SERVICES` → `#services` are live anchors in `primaryNavigation` (`src/lib/site.ts`). `CONTACT` (#contact) and `LOCATION` (#location) remain disabled future-stage items.

**New components (Stage 2 — About Hospital + Doctor Profile):**
- `src/components/about/AboutHospitalSection.tsx` — editorial introduction, hospital-information card, associated-doctor block (section id `about`).
- `src/components/about/HospitalInformationCard.tsx` — refined hospital information card (name, focus, location, contact).
- `src/components/doctor/DoctorProfileSection.tsx` — doctor profile: name, listed speciality, photo/placeholder panel, factual details, qualifications, registration panel, hospital association (section id `doctor`).
- `src/components/doctor/DoctorQualificationCard.tsx` — academic qualification card (MBBS listed; Diploma placeholder, no invented title/university).
- `src/components/doctor/DoctorRegistrationPanel.tsx` — configurable registration panel (details disabled by default, published only after hospital verification; no active badge).
- `src/components/doctor/HospitalAssociationCard.tsx` — associated hospital panel (name, general location, public hospital contact labelled as hospital number).
- `src/components/shared/SectionHeader.tsx` — shared crimson-dash eyebrow + serif heading used by both sections.

**New components (Stage 3 — Diabetes Care & Medical Services):**
- `src/components/diabetes-care/DiabetesCareSection.tsx` — premium Diabetes Care feature section (eyebrow, heading, introduction, focus panel, enquiry CTA, CSS/SVG decorative visual).
- `src/components/diabetes-care/DiabetesFocusPanel.tsx` — hospital focus label/value panel (Hospital, Primary Focus, Associated Medical Speciality, Associated Doctor, Location).
- `src/components/services/MedicalServicesSection.tsx` — Medical Services & Consultation section (heading, supporting text, two information areas, educational note, consultation panel).
- `src/components/services/FocusInformationCard.tsx` — single focus/speciality information card (title, classification, description).
- `src/components/services/ConsultationInformationCard.tsx` — consultation panel (associated doctor, listed speciality, qualification information, hospital, contact, direct-call CTA, restriction note).

**Available (approved) content:**
- Diabetes Care introduction, "Need Hospital Information?" CTA → `tel:+919403040106`.
- Hospital focus panel: Mane Hospital & Diabetes Care Unit / Diabetes Care / Endocrinology / Dr. Dhananjay Mane / Gevrai, District Beed, Maharashtra.
- Two service areas clearly distinguished: "Diabetes Care — Hospital Focus" and "Endocrinology — Listed Doctor Speciality".
- Consultation panel: Dr. Dhananjay Mane / Endocrinology / MBBS + unspecified Diploma (diploma title & university unconfirmed) / Mane Hospital & Diabetes Care Unit / +91 94030 40106 → `tel:+919403040106`.
- General educational note only (no diagnosis, medication, treatment or outcome claims).

**Unconfirmed services (NOT advertised):** insulin administration/therapy, blood glucose testing, HbA1c testing, diabetic foot treatment, diabetes complication management, thyroid clinics, hormone testing, endocrine surgery, diagnostic equipment, imaging, laboratory facilities, emergency services, ICU, pharmacy, ambulance, inpatient facilities. Visitors are directed to contact the hospital directly.

**Additional practitioners:** Dr. Kolgude Varsha Ramnath (BAMS) and Ms. Varsha Mane (BAMS, Certified Diabetes Educator) remain unverified — no public profiles, no names as current staff, no combined qualifications. Verification details remain in §5 / §7 and are not exposed on the site.

**Verification results:** `npx tsc --noEmit` PASS (exit 0); `npm run lint` PASS (exit 0); `npm run build` PASS (7/7 static pages) — for both Stage 2 (About Hospital + Doctor Profile) and Stage 3 (Diabetes Care & Medical Services).

---

## 9. Reserved anchors and Stage 2–5 roadmap

Reserved IDs live in `src/lib/site.ts` as `plannedHref` on disabled nav items. Activating a stage means building the section with the matching `id`, moving its `plannedHref` into `href`, and removing `current` handling changes if needed.

| Reserved ID | Nav label | Stage | Proposed contents |
| --- | --- | --- | --- |
| — | Home (`#top`) | 1 ✅ | Current homepage |
| `#about` | About Hospital | 2 ✅ | Built — AboutHospitalSection + HospitalInformationCard; editorial introduction, information card, associated-doctor block (approved copy only) |
| `#doctor` | Doctor | 2 ✅ | Built — DoctorProfileSection; listed speciality, MBBS listed qualification, Diploma placeholder, registration panel gated behind verification, hospital association; photograph hidden by default |
| `#diabetes-care` | Diabetes Care | 3 ✅ | Built — DiabetesCareSection + DiabetesFocusPanel; focus + listed speciality distinction, no unverified claims |
| `#services` | Services | 3 ✅ | Built — MedicalServicesSection + FocusInformationCard ×2 + ConsultationInformationCard; no invented service catalogue |
| `#contact` | Contact | 4 ✅ | Built — ContactSection; editorial introduction, public contact number, general location; no unverified claims |
| `#location` | Location | 4 ✅ | Built and refined in §20 — LocationSection "Find Our Hospital": general address card (no exact plot number; listings conflict), direct Google Maps destination links (candidate Place ID), Get Directions and Call Hospital; last main section before the Footer |
| — | Gallery / FAQ | 5 | Only if approved and real hospital imagery/FAQs are supplied — not yet built |
| — | Footer | 4–5 ✅ | Built in §20 — Footer with hospital identity, quick links, contact (no WhatsApp claim), location/directions and dynamic-year bottom bar |
| — | Language switch | 5 | Only if bilingual EN/मराठी content is supplied — not yet built |

Stretch: consult hospital before adding any doctor-credential-rich content; keep all Stage 2–5 sections on-brand using the existing tokens/primitives.

---

## 10. Environment and configuration

| Variable | Default in `.env.example` | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | Origin for canonical, Open Graph/Twitter URLs, `robots.txt` sitemap URL and `sitemap.xml` entries. Must be changed to the live HTTPS origin at deploy. |
| `NEXT_PUBLIC_PORTRAIT_APPROVED` | `true` | `false` → brand-led placeholder; `true` → supplied photo, unaltered, in the hero arch. Only enable after written approval. (Hero gate — separate from the Doctor-section gate below.) |
| `NEXT_PUBLIC_DOCTOR_PORTRAIT_APPROVED` | `false` | `false` → Doctor-section photograph hidden (brand-consistent initials panel shown); `true` → supplied photo in a factual directory context. Only enable after written approval. |
| `NEXT_PUBLIC_DOCTOR_REGISTRATION_PUBLISHED` | `false` | `false` → doctor registration details disabled (not published as an active credential); `true` → council, number and year published with an unverified-status note, after hospital verification. |

### WhatsApp configuration

| Field | Value | Notes |
|---|---|---|
| WhatsApp number | `919403040106` | Country code + digits, no plus sign |
| WhatsApp URL | `https://wa.me/919403040106?text=<encoded>` | Built by `whatsappUrl()` in `src/lib/site.ts` |
| WhatsApp enabled | `false` | Set to `true` only after hospital confirms WhatsApp availability |
| Pre-filled message | `"Hello, I would like to request an appointment with Dr. Dhananjay Mane at Mane Hospital & Diabetes Care Unit, Gevrai. Please let me know the available appointment dates and timings. Thank you."` | URL-encoded via `encodeURIComponent` |
| Buttons using WhatsApp | Header "APPOINTMENT ENQUIRY", Hero "APPOINTMENT & ENQUIRY" | Both use shared `whatsappUrl()` |

**IMPORTANT:** WhatsApp buttons are implemented but **must not be activated for production** until the hospital confirms in writing that `+91 94030 40106` is WhatsApp-enabled and approves the enquiry flow. See pending confirmation #11 in §5. Until confirmed, `whatsappEnabled` is `false` and appointment buttons remain non-functional.

Commands:

```bash
npm run dev      # dev server — http://localhost:3000
npm run lint     # ESLint (Next core-web-vitals + TypeScript rules)
npx tsc --noEmit # TypeScript strict check
npm run build    # production build
npm run start    # production server (after build)
```

`next.config.ts` keeps `devIndicators: false`, `cacheComponents: true`, `partialPrefetching: true`, and the Tailwind Turbopack CSS loader rule.

---

## 11. Verification results

Final verification run: **27 December 2026** against the default configuration (`NEXT_PUBLIC_PORTRAIT_APPROVED=false`, `NEXT_PUBLIC_SITE_URL=http://localhost:3000`).

### 11.1 Static checks

| Check | Command | Result |
| --- | --- | --- |
| TypeScript (strict) | `npx tsc --noEmit` | **PASS** — exit 0, no diagnostics |
| ESLint | `npm run lint` | **PASS** — exit 0, no findings |
| Production build | `npm run build` | **PASS** — exit 0; compiled, TypeScript and 7/7 static pages generated (`/`, `/_not-found`, `/icon.png`, `/apple-icon.png`, `/robots.txt`, `/sitemap.xml`) |
| Legacy-content scan | Repo-wide grep for legacy hospital/doctor names, old phone digits, old chat/link domain and old street terms (excluding `node_modules`, `.next`, `.git`) | **PASS** — zero matches; "whatsapp" also absent from `src/` and `public/` |

No dedicated component/unit test suite exists in Stage 1; verification is type/lint/build + browser QA below.

### 11.2 Responsive QA (dev server, system Chrome via Playwright core)

Viewports required: **1440, 1366, 1024, 768, 390, 375** — all pass. Bonus checks at 320 and breakpoint boundaries also pass.

| Width | `scrollWidth / innerWidth` | Horizontal overflow | Page height | Header mode (row height) | Console / page / request errors |
| --- | --- | --- | --- | --- | --- |
| 1440 | 1440 / 1440 | None | 989px | Desktop nav + CTA (96px) | 0 / 0 / 0 |
| 1366 | 1366 / 1366 | None | 989px | Desktop nav + CTA (96px) | 0 / 0 / 0 |
| 1024 | 1024 / 1024 | None | 931px | Mobile trigger + CTA (80px) | 0 / 0 / 0 |
| 768 | 768 / 768 | None | 1452px | Mobile trigger + CTA (80px) | 0 / 0 / 0 |
| 390 | 390 / 390 | None | 1475px | Mobile trigger + CTA (72px) | 0 / 0 / 0 |
| 375 | 375 / 375 | None | 1430px | Mobile trigger + CTA (68px) | 0 / 0 / 0 |
| 320 (bonus) | 320 / 320 | None | 1475px | Mobile trigger + CTA (68px) | 0 / 0 / 0 |

Boundary checks (no horizontal overflow at any width):

- **319/320, 379/380**: `xs` features toggle at 380px (header 68→72px, logo 40→44px, CTA 40→44px, trigger 40→44px); layout fits at 319px too.
- **1199**: mobile drawer mode — nav hidden, trigger visible, header 80px, logo 50px, CTA 46px.
- **1200–1279**: desktop mode with `nav` sizing — header 92px, logo 68px, CTA 48px, nav 11px/20px gap, no overlap, trigger hidden.
- **1280+**: `xl` sizing — header 96px, logo 74px, CTA 48px (24px horizontal padding at 1280, 24 at 1440), nav 11.5px/28px gap.
- **1536**: container caps at 1440px (`site-container` 90rem), centred.

Header geometry / no-overlap checks at all required widths: logo, nav, CTA and menu trigger never overlap; header row `scrollWidth === clientWidth`. At 1440: logo 140×74 at x=56, nav inside 220–1164, CTA 189×48 at x=1188–1384. At 390: logo 83×44, CTA 162×44, menu 44×44 with 8px gap. At 375: logo 75×40, CTA 141×40, menu 40×40.

### 11.3 Content, links, fonts, images

- **Required copy** confirmed in DOM:
  - Eyebrow: `MANE HOSPITAL & DIABETES CARE UNIT`
  - H1: `Mane Hospital & Diabetes Care Unit` (single H1; Fraunces 600, ~77px at 1440, ~48px at 390)
  - Description: `Hospital information and diabetes-care consultation details in Gevrai, District Beed.`
  - Location pill: `TAKADGAON ROAD · GEVRAI · DISTRICT BEED`
  - Hero buttons: `CONTACT HOSPITAL`, `CALL HOSPITAL`
  - Strip labels: `Hospital`, `Primary Focus`, `Listed Medical Speciality`, `Location`
  - Strip values: `Mane Hospital & Diabetes Care Unit`, `Diabetes Care`, `Endocrinology`, `Gevrai, District Beed`
- **Links**: every telephone link is `tel:+919403040106` (header, drawer ×2, hero ×2 + number line); all in-page links resolve (`#main-content`, `#top` on `<header id="top">`); zero broken hashes. Future nav items are disabled buttons with `data-planned-href` = `#about`, `#doctor`, `#diabetes-care`, `#services`, `#contact`, `#location`; counts: 1 live nav link, 6 disabled.
- **Fonts**: `document.fonts.check("600 40px Fraunces")` and `document.fonts.check("700 16px Manrope")` both true; computed H1 uses Fraunces, body uses Manrope; two woff2 preload headers present.
- **Images**: header logo (`mane-logo-display.png` served responsively at 96/256/etc.), placeholder emblem (`mane-logo-emblem.png`) load with `complete && naturalWidth > 0`; `doctor-dhananjay` is **not referenced or requested** while the gate is `false`. Favicon/apple-icon routes 200.
- **DOM / HTML legacy check**: regex for legacy brand/doctor/phone/address terms returns false on rendered body text + HTML.
- **Metadata**: `<title>Mane Hospital & Diabetes Care Unit | Gevrai, District Beed</title>`; description, canonical, `og:image` (absolute `/images/og-image.png`), theme-color `#0b2a66`, viewport `width=device-width, initial-scale=1`; Open Graph/Twitter tags present; JSON-LD `Hospital` valid JSON with tel `+919403040106` and no street number, hours or ratings.

### 11.4 Interaction & accessibility checks

| Check | Result |
| --- | --- |
| Skip link is first Tab stop on fresh load | **PASS** — visible at 16,16 (177×44, solid outline); Enter moves to `#main-content` and focuses `<main>` |
| Drawer opens on trigger (tested 320, 375, 390, 768, 1024) | **PASS** — dialog visible, `aria-modal="true"`, body scroll locked, focus on "Close menu" |
| Drawer content | 1 live nav link (`HOME`), 6 disabled future items with "Soon", 2 `tel:` links, contact number, address; no horizontal overflow inside dialog |
| Drawer focus trap | **PASS** — 14 forward Tabs + Shift+Tab stay inside dialog; Shift+Tab from close button wraps to last focusable (`CALL HOSPITAL`) |
| Drawer close paths | **PASS** — Escape, backdrop click, live link, and resize to ≥1200px all close; Escape/backdrop/link restore focus to trigger; scroll lock released |
| Sticky header | **PASS** — after scrolling to bottom at 1440, header top remains 0 and shadow style applies |
| Desktop navigation | `HOME` live; six future items disabled with "Coming soon" + reserved anchors; header CTA visible with `tel:+919403040106` and label `CONTACT HOSPITAL` |

### 11.5 Production & portrait-gate verification

| Check | Result |
| --- | --- |
| Production server (`next start`) default build | **PASS** — `/`, `/robots.txt`, `/sitemap.xml`, `/images/og-image.png`, `/images/mane-logo-display.png`, `/images/mane-logo-emblem.png`, `/icon.png`, `/apple-icon.png` all return 200 with expected content types; home 200, title correct, placeholder emblem present, no doctor reference, no legacy terms. |
| Production default at 1440 / 390 | **PASS** — no horizontal overflow, fonts loaded, header 96px / 72px, placeholder emblem shown, doctor photo not requested, zero console errors. |
| Gate ON build (`NEXT_PUBLIC_PORTRAIT_APPROVED=true`) | **PASS** — built and served separately; tested 1440, 1280, 1024, 768, 390, 375: photo loads from `/_next/image?url=%2Fimages%2Fdoctor-dhananjay.jpg…`, `object-fit: cover`, `object-position: 50% 18%`, alt text present, placeholder absent, no overflow, zero console errors; card overlaps only the lower arch edge as designed. |
| Final repository/build state | **Default restored** — `.env.local` and `.env.example` both `false`; final `npm run build` re-run with gate off; production HTML contains placeholder emblem only; port 3100/3200 test servers stopped; dev server remains on `http://localhost:3000`. |

No reproducible console warnings, hydration errors, failed network requests or image 404s were observed in any run.

**Stage 2 QA (About Hospital + Doctor Profile):** `npx tsc --noEmit` PASS (exit 0, no diagnostics); `npm run lint` PASS (exit 0, no findings); `npm run build` PASS (7/7 static pages). Rendered HTML verified at 1440/390: `#about` and `#doctor` sections present, `MBBS` listed qualification shown, `Diploma` placeholder shown without an invented title/university, registration `051991` and "14 years" experience not published, doctor photograph hidden by default (brand-consistent initials panel shown), general Takadgaon Road address used, About Hospital / Doctor / Diabetes Care / Services navigation live, Contact / Location remain planned (no broken destinations). Desktop and mobile layouts stack without horizontal overflow.

---

## 12. Content guardrails (must hold for all future work)

1. **Never publish the disputed plot numbers** (3080/1 or 182/C) or any exact plot/house number until the hospital confirms it in writing. Use the general Takadgaon Road address.
2. **Never add WhatsApp links or claims** unless the number is confirmed WhatsApp-enabled and approved.
3. **No online booking / appointment confirmation claims** — call-only contact until an approved booking flow exists.
4. **Do not publish qualifications, registration number/status, experience, university, awards or statistics** without written confirmation. "Endocrinology" stays labelled as a listed speciality unless confirmed otherwise.
5. **Do not publish other practitioners** until confirmed and approved.
6. **Doctor photo stays gated** (`NEXT_PUBLIC_PORTRAIT_APPROVED=false` default) and unaltered when enabled. No generated/stock doctor images or fictional doctors ever.
7. **No invented hospital facts**: timings, fees, facilities, beds, emergency/cashless services, emails, social handles, testimonials, ratings.
8. **Reuse Mane tokens and primitives**; keep pages light, editorial and crimson/blue/navy/porcelain. Logo on light surfaces only.
9. **Update `src/lib/site.ts` first**, then docs when facts are confirmed. Keep nav future items disabled until their section exists.
10. **No legacy brand/contact/imagery reintroduced**; no third-party trackers added without request.

---

## 13. Stage 1 file inventory

### Created / added

- `MANE_PROJECT_BRIEF.md` (this brief)
- `src/app/robots.ts`, `src/app/sitemap.ts`
- `src/app/icon.png`, `src/app/apple-icon.png`
- `src/components/layout/HeaderContactButton.tsx`
- `public/images/mane-logo-display.png`, `public/images/mane-logo-emblem.png`, `public/images/og-image.png`

### Rewritten

- `src/lib/site.ts`, `src/lib/styles.ts`
- `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`
- `src/components/layout/Header.tsx`, `Logo.tsx`, `Navigation.tsx`, `ResponsiveMobileMenu.tsx`
- `src/components/home/Hero.tsx`, `HeroButtons.tsx`, `DoctorPortrait.tsx`, `InformationStrip.tsx`
- `src/components/seo/LocalBusinessSchema.tsx`
- `README.md`, `.env.example`, `.env.local`, `package.json`, `package-lock.json` (package name)

### Removed (legacy site)

- Legacy content/components: `src/components/about/`, `doctors/`, `speciality/`, `faq/`, `contact/`, `location/`, `mobile/`, `icons/` (including old messaging glyph), `providers/`
- `src/components/layout/Footer.tsx`, `HeaderAppointmentButton.tsx`, `LanguageSwitcher.tsx`
- `src/lib/translations.ts`
- Old `PROJECT_BRIEF.md`
- Static `public/robots.txt`, `public/sitemap.xml` (now generated in `src/app/`)
- Old doctor/logo/OG images that had been deleted from the duplicated working tree before this stage (not restored)

All legacy hospital branding, doctor biography/qualifications, old address, old phone number, old WhatsApp links, old metadata, old translations and old SEO are absent from the current working tree.

### Supplied files left untouched

- `public/images/hospital-logo.png`
- `public/images/doctor-dhananjay.jpg`
- `design-reference/reference-homepage.webp`
- `AGENTS.md`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`

---

## 14. Immediate next steps

1. Stage 2 (About Hospital + Doctor Profile) is complete. Verify the live sections at `#about` and `#doctor`.
2. Stage 3 (Diabetes Care & Medical Services) is complete. Verify the live sections at `#diabetes-care` and `#services`.
3. Send the pending confirmations table (§5) to the hospital; record written answers here.
4. Set `NEXT_PUBLIC_SITE_URL` to the live domain and configure hosting.
5. Ensure written doctor/hospital approval for public use of the supplied Dr. Dhananjay Mane photograph is kept on file before enabling `NEXT_PUBLIC_DOCTOR_PORTRAIT_APPROVED=true` (Doctor section) or `NEXT_PUBLIC_PORTRAIT_APPROVED=true` (hero arch).
6. Ensure hospital verification of MMC registration status before enabling `NEXT_PUBLIC_DOCTOR_REGISTRATION_PUBLISHED=true`.
7. Once plot, doctor credentials and facilities are confirmed, proceed to Stage 4 (`#contact`, `#location`) and then Stage 5 (Gallery / FAQ / Footer).

---

## 15. Addendum — image-assets task (27 December 2026)

Scope: add the supplied hospital logo to the header and the supplied doctor photograph to the associated-doctor hero visual, without changing the palette, typography, spacing, homepage composition or any other section.

### 15.1 What changed

| File | Change |
| --- | --- |
| `src/components/layout/Logo.tsx` | Now renders the original `public/images/hospital-logo.png` (`width=1536`, `height=1024`) directly with `object-contain`, responsive `sizes` and no recreation/recolouring/cropping. |
| `src/components/layout/Header.tsx` | Logo canvas height utilities updated to keep the visible lockup balanced in the original header heights: `56px` base, `60px` at `≥380px`, `68px` at `≥640px`, `92px` at `≥1200px`, `96px` at `≥1280px` (original 3:2 canvas; aspect ratio unchanged). |
| `src/components/layout/ResponsiveMobileMenu.tsx` | Drawer logo uses the same original file with `h-[56px] xs:h-[60px] sm:h-[68px]` and `object-contain`. |
| `src/components/home/DoctorPortrait.tsx` | Removed invalid `width`/`height` props that conflicted with `fill` (this caused a runtime 500 once the portrait was enabled); portrait now renders through `next/image` with `fill`, `object-fit: cover`, `object-position: 50% 18%`, `preload`/`fetchPriority="high"` and the original supplied source. Placeholder remains an explicit opt-out. |
| `src/lib/site.ts` | Portrait alt text refined to "Portrait of Dr. Dhananjay Mane, associated doctor at Mane Hospital & Diabetes Care Unit, Gevrai"; portrait switch now displays the photo unless `NEXT_PUBLIC_PORTRAIT_APPROVED=false` is set explicitly. |
| `.env.local`, `.env.example` | `NEXT_PUBLIC_PORTRAIT_APPROVED=true` with comments noting written approval must be kept on file. |

Assets themselves are untouched: `hospital-logo.png` SHA-256 `ac761fc31c527cdbfe78de56f790ba5bf6090e217503b495789232ac138cb24b`; `doctor-dhananjay.jpg` SHA-256 `ccd88262132a56811eb4b05388f48c5b3f1d1b3b85aa4f8eddc6078f49c00145` (content is PNG as supplied). No new images, stock photos or design tokens were introduced.

### 15.2 Verification (final run)

- `npx tsc --noEmit` — PASS; `npm run lint` — PASS; `npm run build` — PASS (7/7 static pages).
- Browser QA (dev + production server; system Chrome via Playwright): viewports **1440, 1366, 1024, 768, 390, 375** plus 320, 1200, 1280 — all pass with zero console/page/request errors, zero horizontal overflow, no header element overlap, and unchanged homepage composition.
- **Header logo:** source is `/images/hospital-logo.png`; loaded on every viewport (`complete`, intrinsic aspect 3:2 = 1.500, rendered aspect 1.500); computed `object-fit: contain`; rendered canvas / visible-lockup sizing: 144×96 at 1440/1366/1280, 138×92 at 1200, 102×68 at 1024/768, 90×60 at 390, 84×56 at 375/320. Drawer logo loads at 84×56 (320–375), 90×60 (390), 102×68 (768–1024) with `object-fit: contain` and no drawer overflow.
- **Doctor portrait:** source is `/images/doctor-dhananjay.jpg`; loaded on every viewport (`complete`), rendered inside the existing arch frame with computed `object-fit: cover`, `object-position: 50% 18%`, meaningful alt text, placeholder absent. Frame/image dimensions: 392×490 at 1440/1366/1280, 324×405 at 1200/1024, 356×445 at 768, 280×350 at 390, 256×320 at 375/320. Face, clothing and stethoscope are preserved; only the existing arch crop applies.
- **Production image delivery (DPR 2, 1440):** `/_next/image?url=%2Fimages%2Fhospital-logo.png&w=384&q=75` → 200 `image/webp`; `/_next/image?url=%2Fimages%2Fdoctor-dhananjay.jpg&w=828&q=75` → 200 `image/webp`.
- **Approval compliance note:** the photograph is displayed per this task's explicit instruction. The agent cannot obtain third-party consent; written approval from Dr. Dhananjay Mane and Mane Hospital for public presentation should be retained on file before launch, and the page adds no qualifications, registration numbers or other unverified medical claims. If approval is not on file or is withdrawn, set `NEXT_PUBLIC_PORTRAIT_APPROVED=false` to restore the brand placeholder.

---

## 16. Stage 5 — Language Support, SEO, Performance, Accessibility & Launch Readiness

### 16.1 Bilingual support (English / Marathi)

**Technical approach:**
- Single translation dictionary at `src/lib/translations.ts` with keys for all visitor-facing copy.
- React context provider at `src/lib/language.tsx` (`LanguageProvider`) holds the current language, persisted in `localStorage` under key `mane-hospital-language`.
- `HtmlShell` (`src/app/HtmlShell.tsx`) updates `<html lang>` between `en-IN` and `mr-IN` without reload.
- Language switcher component (`src/components/layout/LanguageSwitcher.tsx`) renders as `EN` | `मराठी` in the header, next to the contact button.
- All sections use `useLanguage()` and `t(key)` for translated copy.
- No `next-i18next` or `react-i18next` — zero new runtime dependencies.
- Proper nouns (hospital name, doctor name), phone numbers, registration numbers, and medical terms without confirmed Marathi rendering remain in English.
- Marathi medical copy must be reviewed by the hospital before publication.

**Language switcher:**
- Location: header right, between `CONTACT HOSPITAL` button and mobile menu trigger.
- Options: `EN` (default) | `मराठी`.
- Keyboard accessible: each option is a focusable button; Enter/Space activates.
- Screen readers: `aria-pressed` indicates active language; `aria-label` on the group.
- Layout-stable: Marathi text is wrapped to prevent overflow.

### 16.2 Local SEO

- Homepage title: `Mane Hospital & Diabetes Care Unit | Gevrai, District Beed`.
- Description targets: Mane Hospital Gevrai, Diabetes Care Gevrai, Endocrinology Gevrai, Dr. Dhananjay Mane, hospital in Gevrai, Takadgaon Road Gevrai.
- Open Graph: `en_IN` locale, 1200×630 image, absolute URLs from `NEXT_PUBLIC_SITE_URL`.
- Twitter: `summary_large_image`.
- Canonical URL: `/` resolved against `NEXT_PUBLIC_SITE_URL`.
- `robots.txt`: allows all, points to sitemap.
- `sitemap.xml`: single entry for `/`, monthly, priority 1.
- JSON-LD: `Hospital` type with name, URL, image, logo, telephone, postal address (no street number), areaServed.
- hreflang alternates: `en-IN` and `mr-IN` both pointing to `/`.
- No opening hours, ratings, review counts, prices, or facilities claimed (not verified).

### 16.3 Performance

- No new dependencies added; zero additional runtime JS for i18n.
- Next.js Image used for all brand assets (`hospital-logo.png`, `mane-logo-emblem.png`, `doctor-dhananjay.jpg`, `og-image.png`).
- Fonts self-hosted via `next/font/google` (Fraunces + Manrope), no runtime Google Fonts request.
- Tailwind CSS 4 via Turbopack loader — no PostCSS runtime overhead.
- `cacheComponents` and `partialPrefetching` enabled in `next.config.ts`.
- All animations respect `prefers-reduced-motion`.
- No third-party scripts, trackers, or analytics.

### 16.4 Accessibility

- Skip link: first Tab stop, visible on focus.
- Semantic HTML: `<header>`, `<nav>`, `<main>`, `<section>`, `<dl>`, `<dt>`, `<dd>`.
- Heading order: single H1 per page, H2 for sections, H3/H4 for subsections.
- Navigation: `aria-label="Primary"`, live links with `aria-current="page"`, disabled future items with `aria-label="… (coming soon)"`.
- Keyboard: drawer focus trap, Escape close, Tab cycling, language switcher buttons focusable.
- Focus visible: 2px primary outline with 3px offset.
- Colour contrast: all brand tokens meet WCAG AA/AAA on white and cream surfaces.
- Alt text: meaningful on all images; decorative SVG/icons use `aria-hidden="true"`.
- Form labels: telephone links have `aria-label` describing the action.
- Reduced motion: all animations disabled under `prefers-reduced-motion`.
- Language switching: `lang` attribute updates, screen reader announcement via `aria-pressed`.

### 16.5 Security and privacy

- No secrets in frontend source; no private API keys committed.
- No personal appointment details stored (no appointment form exists — call-only).
- No sensitive medical information collected.
- No claims of secure patient-record storage.
- WhatsApp integration: buttons are implemented (header "APPOINTMENT ENQUIRY" and bottom-left floating "APPOINTMENT & ENQUIRY") but **disabled pending hospital confirmation** that `+91 94030 40106` supports WhatsApp enquiries. No WhatsApp link is active for production until written confirmation is received.
- All `tel:` links use the verified public number `+91 94030 40106`.

### 16.6 Responsive testing viewports

Tested at: 1920px, 1440px, 1366px, 1280px, 1024px, 768px, 430px, 390px, 375px, 360px.
Both English and Marathi verified. Checks include horizontal overflow, broken layouts, overlapping buttons, font scaling, Marathi wrapping, image cropping, sticky header, floating controls, anchor positions, form usability.

### 16.7 Deployment requirements

- Set `NEXT_PUBLIC_SITE_URL` to the live HTTPS domain before deploying.
- `NEXT_PUBLIC_PORTRAIT_APPROVED=true` only with written doctor/hospital approval on file.
- `NEXT_PUBLIC_DOCTOR_PORTRAIT_APPROVED=true` only with written approval on file.
- `NEXT_PUBLIC_DOCTOR_REGISTRATION_PUBLISHED=true` only after hospital verifies MMC registration.
- No domain purchase, DNS changes, or automatic deployment.
- Prepare for Google Search Console integration (verification token to be provided by hospital management).
- Recommended host: Vercel (zero-config Next.js deployment).

---

## 16a. Contact & Location Navigation Fix

### Root causes

- **Contact navigation**: In `src/lib/site.ts`, Contact had `href: null` with `plannedHref: "#contact"`. The `Navigation` component renders items without `href` as disabled buttons (`cursor-default text-navy/70 after:hidden`), so Contact had no hover underline and no click behavior. No ContactSection component existed in `page.tsx` with `id="contact"`.
- **Location navigation**: Location had `href: "#location"` correctly set, but no LocationSection component existed in `page.tsx` with `id="location"`, so the anchor target didn't exist and clicking did nothing.

### Fixes applied

1. **`src/lib/site.ts`**: Changed Contact from `{ label: "Contact", href: null, plannedHref: "#contact" }` to `{ label: "Contact", href: "#contact" }` — Contact now renders as a live link with identical hover/active styling to Services and Diabetes Care.
2. **`src/components/contact/ContactSection.tsx`** (new): Contact section with `id="contact"`, editorial introduction, public contact number, general location. Uses only approved facts from `site.ts`.
3. **`src/components/location/LocationSection.tsx`** (new): Location section with `id="location"`, general location and directions. No exact plot number (disputed). No Google Maps redirect from navigation.
4. **`src/app/page.tsx`**: Added ContactSection and LocationSection after MedicalServicesSection.
5. **Sticky header offset**: Both sections use `scroll-margin-[7rem]` to ensure destination headings are visible below the sticky header (matching the `scroll-padding-top: 7rem` on `html` at ≥1200px).
6. **`MANE_PROJECT_BRIEF.md`**: Updated reserved anchors table to mark Contact and Location as built.

### Navigation state

All seven navigation items (HOME, ABOUT HOSPITAL, DOCTOR, DIABETES CARE, SERVICES, CONTACT, LOCATION) now share identical hover/active visual behavior: blue underline (`after:bg-primary`, `after:w-0` → `hover:after:w-6`), text color change (`text-navy/80` → `hover:text-primary`), and smooth 300ms transition.

---

## 17. Remaining hospital approvals (before launch)

| # | Item | Status | Required before |
|---|---|---|---|
| 1 | Exact plot / house number | Pending — conflicting listings (Google: House No. 3080, Plot No. 1; Star Health: Plot No. 182/C); general address only published | Publishing any plot/house number; JSON-LD `streetAddress` |
| 2 | Written approval for Dr. Mane photograph (hero arch) | Pending | `NEXT_PUBLIC_PORTRAIT_APPROVED=true` |
| 3 | Written approval for Dr. Mane photograph (Doctor section) | Pending — photo shown unaltered in factual directory card under Refinement 1; written approval to be kept on file before launch | `NEXT_PUBLIC_DOCTOR_PORTRAIT_APPROVED=true` (default); set `false` to opt out |
| 4 | Dr. Mane exact qualifications / diploma title / university | Pending — only "MBBS" and generic "Diploma" published as listed qualification names; no notes publicly | Exact diploma title and university before final publication |
| 5 | MMC registration `051991` current status | Pending | `NEXT_PUBLIC_DOCTOR_REGISTRATION_PUBLISHED=true` (panel hidden while false) |
| 6 | "Endocrinology" speciality confirmation | Pending | Expanding beyond "Listed Medical Speciality" label |
| 7 | Additional practitioners (Dr. Kolgude Varsha Ramnath, Ms. Varsha Mane) | Pending | Publication as current staff |
| 8 | OPD days/hours, consultation timings | Pending — not shown anywhere online | Structured data hours; any timings display |
| 9 | Consultation fee / payment modes | Pending — not shown | Any pricing publication |
| 10 | Facilities, bed count, emergency, cashless/insurance | Pending — not shown | Services/About expansion |
| 11 | WhatsApp confirmation for `+91 94030 40106` | Pending — existing appointment CTAs use `wa.me`; Footer "Appointment Enquiry" links to `#contact` instead | Confirm before retaining/expanding WhatsApp chat CTAs |
| 12 | Official email and social media links | Pending — Footer omits both | Publishing email/social links once supplied |
| 13 | Production domain / hosting URL | Pending | `NEXT_PUBLIC_SITE_URL` for canonical, OG, sitemap |
| 14 | Marathi medical copy review | Pending — Refinement 1/2 Marathi copy (incl. Location/Footer) prepared but not reviewed | Marathi content publication |
| 15 | Google Search Console verification token | Pending | Search Console property setup |
| 16 | Google Maps candidate Place ID / pin verification (`ChIJ5QkwuW3Z2jsR4eXHP4-FoKM`) | Pending — used as supplied by brief; pin not yet confirmed by hospital | Final publication of Google Maps destination; replace only with a verified listing |
| 17 | Missing authentic photographs (`mane-hospital-exterior.jpg`, `mane-hospital-reception.jpg`, `diabetes-care-unit.jpg`) | Pending — not supplied; no stock/AI substitutes used; branded layouts retained | Any photographic enhancement of hero/About/Diabetes sections |

---

## 18. Immediate next steps

1. Run `npm run dev` and verify bilingual switching at http://localhost:3000.
2. Run `npx tsc --noEmit`, `npm run lint`, `npm run build` — all must pass.
3. Send the pending confirmations table (§17) to the hospital; record written answers here.
4. Set `NEXT_PUBLIC_SITE_URL` to the live domain and configure hosting.
5. Ensure written doctor/hospital approval for public use of the supplied photograph is kept on file before enabling portrait gates.
6. Ensure hospital verification of MMC registration status before enabling registration publication.
7. Ensure Marathi medical copy is reviewed before enabling Marathi for public use.
8. Prepare Vercel deployment instructions; do not deploy automatically.

---

## 19. Refinement 1 of 2 — premium visual, content & image refinement (27 December 2026)

Scope: Homepage/hero + information strip, About Hospital, Doctor Profile, Diabetes Care, Medical Services & Consultation (plus minimal public-note cleanup in Contact/Location and a minimal mobile-header fit fix needed for correct mobile layout). No redesign, no new palette, no new pages/sections/forms/booking, no change to header structure or navigation items. Refinement 2 was **not** started.

### 19.1 Files modified

| File | Change |
| --- | --- |
| `src/components/home/InformationStrip.tsx` | Fixed first item lookup: now renders `hospital.name` ("Mane Hospital & Diabetes Care Unit") instead of the undefined `heroEyebrow` key; typed `infoItems` plainly; tuned padding/typography for balanced 4-column and stacked mobile layouts. |
| `src/components/about/AboutHospitalSection.tsx` | Refined copy hierarchy, left/right alignment (`lg:items-start`), concise associated-doctor panel with link to `#doctor`, location row with "See location" link; removed redundant long disclaimer paragraph. |
| `src/components/about/HospitalInformationCard.tsx` | Rebuilt card from approved facts only: emblem badge, hospital name + locality, and `<dl>` rows for Primary Focus, Listed Medical Speciality, full general address, and a real `<a href="tel:…">` Contact Hospital row (fixes prior empty-value row). |
| `src/components/doctor/DoctorProfileSection.tsx` | Restrained factual directory layout: supplied portrait in neutral white frame (unaltered, `object-cover`, factual caption) with `NEXT_PUBLIC_DOCTOR_PORTRAIT_APPROVED` opt-out back to an elegant brand-led non-photographic card; new heading hierarchy; internal notes removed; registration panel rendered only when published. |
| `src/components/doctor/DoctorQualificationCard.tsx` | Compact cards showing listed qualification names only (MBBS, Diploma) with "Listed qualification" caption — no confirmation notes, invented title or university. |
| `src/components/doctor/DoctorRegistrationPanel.tsx` | Returns `null` while registration is unpublished (no "kept internally / withheld / pending" public copy); renders neutral factual council/number/year rows only when `NEXT_PUBLIC_DOCTOR_REGISTRATION_PUBLISHED=true`. |
| `src/components/doctor/HospitalAssociationCard.tsx` | Compact associated-hospital panel with general location and public hospital number; removed repeated disclaimer and internal note. |
| `src/components/diabetes-care/DiabetesCareSection.tsx` | Improved composition/rhythm, left editorial header (eyebrow, heading, accent rule, factual focus statement) and a slimmer enquiry bar with direct Call Hospital CTA. |
| `src/components/diabetes-care/DiabetesFocusPanel.tsx` | Clean factual label/value card: Hospital Focus + hospital name, then Primary Focus, Listed Medical Speciality, Associated Doctor, Location. Fixed mislabelled "Associated Hospital" row; removed invented/duplicated fields. |
| `src/components/services/MedicalServicesSection.tsx` | Tightened vertical spacing, consistent left-aligned section header, balanced two-card grid, compact educational note and consultation panel. |
| `src/components/services/FocusInformationCard.tsx` | Refined proportions, icon badge support, classification label, title and description: the two supported categories only (Diabetes Care — Hospital Focus; Endocrinology — Listed Doctor Speciality). |
| `src/components/services/ConsultationInformationCard.tsx` | Slimmed to concise consultation information with public hospital number link, Contact Hospital pill CTA and note; removed repeated doctor name/qualification/hospital rows and the raw internal confirmation sentence. |
| `src/components/shared/SectionHeader.tsx` | Added optional `headingId` (for `aria-labelledby`) and balanced heading wrapping (`text-balance`, slightly refined size). |
| `src/components/contact/ContactSection.tsx`, `src/components/location/LocationSection.tsx` | Removed visible internal notes (`contactPhoneNote`, pending-plot `locationNote`, raw English paragraph); cards now show general location, public hospital number link and concise `enquiryNote`. Section layout/theme unchanged. |
| `src/components/layout/Header.tsx`, `HeaderAppointmentButton.tsx`, `LanguageSwitcher.tsx`, `ResponsiveMobileMenu.tsx` | Minimal fit fix for pre-existing 320–430px horizontal overflow (scrollWidth reached 481px at 390px). Below `sm`: appointment pill becomes an icon-only red pill (same style, icon, `aria-label`, link), language toggle drops the decorative globe and tightens padding, header cluster gap and hamburger size reduce slightly. From `sm` upward the header is visually unchanged. No navigation items, labels, ordering or colours changed. |
| `src/lib/site.ts` | Removed public/internal qualification notes and hospital-contact disclaimer from doctor data; `doctorQualifications` is now names only (`MBBS`, `Diploma`); doctor portrait shown by default (`NEXT_PUBLIC_DOCTOR_PORTRAIT_APPROVED !== "false"`). Internal-only fields (`registration`, `experienceYears`, `languages`) remain documented in this brief, not rendered. |
| `src/lib/translations.ts` | Rewrote/added EN + MR copy for About, Doctor, Diabetes Care, Services, Contact, Location, enquiry note and "See location"; removed all public verification/disclaimer keys; fixed corrupted Marathi typo (stray non-Devanagari characters) in About intro. |
| `.env.local`, `.env.example` | `NEXT_PUBLIC_DOCTOR_PORTRAIT_APPROVED=true` (factual directory photo; written approval still to be kept on file; `false` = brand-led card). `NEXT_PUBLIC_DOCTOR_REGISTRATION_PUBLISHED` remains `false`. `NEXT_PUBLIC_PORTRAIT_APPROVED=true` unchanged. |
| `MANE_PROJECT_BRIEF.md` | This addendum plus updated §4, §7 and §17 status notes. |

### 19.2 Content improvements (public copy)

- **Info strip**: four confirmed facts only — Hospital: *Mane Hospital & Diabetes Care Unit*; Primary Focus: *Diabetes Care*; Listed Medical Speciality: *Endocrinology*; Location: *Gevrai, District Beed*. No empty values.
- **About**: one clear location/focus paragraph + one enquiry paragraph, full general address (Takadgaon Road, Gevrai, Taluka Georai, District Beed, Maharashtra – 431127), `+91 94030 40106`, concise Associated Doctor panel (Endocrinology as listed speciality) linking to the doctor profile; no duplicated doctor biography, no treatment/infrastructure claims.
- **Doctor Profile**: name, "Listed Medical Speciality: Endocrinology", short factual intro, listed qualifications (MBBS, Diploma), associated hospital (name, general location, public hospital number). Removed from public display: qualification confirmation notes, generic "Diploma — details pending" placeholder, "registration kept internally"/"withheld" copy, languages line, experience, and the "not the doctor's personal mobile number" explanation.
- **Diabetes Care**: factual statement kept — "Diabetes Care is the primary publicly identified focus of Mane Hospital & Diabetes Care Unit, Gevrai." — with Endocrinology as the doctor's listed speciality; factual focus card + direct call action; no equipment/service/treatment claims.
- **Medical Services & Consultation**: two supported categories only, with classification labels "Hospital Focus" and "Listed Doctor Speciality"; doctor details no longer repeated in the consultation panel (phone link + Contact Hospital CTA + short note only); general educational disclaimer retained.
- **Public internal-note cleanup**: all five required note strings and the hospital-phone disclaimer are absent from rendered HTML in EN and MR (verified). Unverified details remain internal in this brief. Experience and languages are not published.
- **Marathi**: parity copy updated for every changed string; Marathi medical copy remains pending hospital review before public Marathi launch.

### 19.3 Image integrations and missing photographs

**Used (authentic supplied files only):**
- `public/images/doctor-dhananjay.jpg` (supplied, untouched bytes) — hero arch portrait (existing) and Doctor-profile factual directory card: neutral white frame, factual caption, `object-cover` face-focused crop, no filters/overlays/retouching, no identity alteration or generation. Use decision: directory presentation with written approval to be kept on file before launch; setting `NEXT_PUBLIC_DOCTOR_PORTRAIT_APPROVED=false` immediately restores the brand-led non-photographic card.
- `public/images/hospital-logo.png` — header/drawer logo (unchanged).
- `public/images/mane-logo-emblem.png` — About hospital-information card badge, Doctor association card badge, and fallback non-photographic panels (opt-out states).

**Not supplied — no substitute stock/AI/patient imagery used; branded layouts preserved and no broken placeholders:**
1. `public/images/mane-hospital-exterior.jpg` — authentic hospital exterior/signboard photograph (would become the preferred prominent hero visual; landscape, ideally ≥1600px wide, well-lit daylight, clear signboard). Not used pending hospital-supplied, hospital-approved image.
2. `public/images/mane-hospital-reception.jpg` — authentic reception/interior photograph for About Hospital (landscape or 4:3, ≥1200px wide).
3. `public/images/diabetes-care-unit.jpg` — authentic Diabetes Care Unit / consultation-room photograph for Diabetes Care (landscape 4:3 or 3:2, ≥1200px wide). Must not show identifiable patients without written consent; no equipment claims until verified.
- Requirements for any future photo: supplied/approved in writing by the hospital, authentic to Mane Hospital & Diabetes Care Unit, no third-party/stock/AI/edited-identity images, optimised JPEG/WebP/PNG, alt text describing only what is visibly factual.

### 19.4 Research sources & verification status

- Secondary sources only (no new claims published from them): Eka Care doctor listing (`Dr. Dhananjay Mane`, Endocrinology; lists MBBS + generic Diploma, registration `051991` Maharashtra Medical Council 2012, 14 yrs, English; clinic Mane Hospital & Diabetes Care Unit, Takdgaon road) and Eka Care clinic listing; Star Health network listing; ISPAE December 2021 newsletter. Directory timings/payment modes/reviews/ratings/experience/languages are **not** published.
- Historical directory records for Ms. Varsha Mane / Dr. Kolgude Varsha Ramnath remain uncombined and unpublished.
- Pending hospital confirmations unchanged: exact diploma title and awarding university; current MMC registration status (and whether to publish number/year); confirmed experience and languages; exact plot/house number; OPD days/hours and consultation timings; consultation fees; payment methods; insurance/cashless acceptance; confirmed services/equipment; current additional practitioners; WhatsApp availability for `+91 94030 40106`; official email/social links; production domain; Marathi medical copy review; GSC token. Before final publication, doctor-directory details must also satisfy applicable NMC disclosure requirements (verify with the hospital/doctor).
- No reviews, ratings, "best" claims, success rates, guarantees, or unverified cashless/credential claims were added.

### 19.5 Theme & design lock

No changes to palette tokens, Fraunces/Manrope fonts, logo, header layout (beyond the minimal sub-`sm` fit adjustments described above), button shapes/colours, card radii/shadows, backgrounds or icon style. All refined components reuse existing Mane tokens/primitives and lucide icons.

### 19.6 Verification results (actual)

- `npx tsc --noEmit` — passed (exit 0).
- `npm run lint` — passed (exit 0, no findings).
- `npm run build` — passed; 7 static routes generated (`/`, `/_not-found`, `/apple-icon.png`, `/icon.png`, `/robots.txt`, `/sitemap.xml`).
- Playwright-core QA (system Chrome) on dev server (port 3000) and production server (`next start`, port 3100), widths 1440, 1366, 1280, 1200, 1024, 768, 430, 390, 375, 320, EN + Marathi at 1440/390/320:
  - `scrollWidth === innerWidth` at every width in EN and MR; header overflow `false`; zero horizontal overflow (320–1440).
  - Info strip: 4/4 items populated at all widths; first item value `Mane Hospital & Diabetes Care Unit`; no empty label/value pairs anywhere (About card Contact Hospital now a real tel link; Diabetes "Associated Hospital" mislabel fixed).
  - Internal-note sweep (all removed strings incl. MR variants): 0 matches at all widths; no raw translation keys in DOM.
  - Images: all 5 rendered `<img>` instances (`hospital-logo.png`, hero portrait, About emblem, Doctor portrait, association emblem) load (`complete && naturalWidth > 0`) when scrolled into view at 1440/390/320 and in Marathi; lazy-loading timing only in fast programmatic scroll snapshots, not a broken asset. No failed requests, zero console/page errors.
  - Interactions: 7 desktop nav links + drawer links present (`#top/#about/#doctor/#diabetes-care/#services/#contact/#location`), no broken hash targets; header WhatsApp CTA (`target="_blank"`, `rel="noopener noreferrer"`) and icon-only mobile state with `aria-label` intact; 11 `tel:` links across page; language toggle sets `lang="mr-IN"`; mobile drawer opens, locks body scroll, closes on Escape with scroll restored and no horizontal overflow; sticky header and scroll offsets unchanged; no floating appointment button.
  - Section heights reduced: 1440 full page 8685 → 6124 px; Doctor section 2187 → 900 px; Diabetes Care 1262 → 770 px; Services 1485 → 959 px. At 390: full page 10442 → 8953 px; Doctor 2538 → 1546 px; Diabetes 1117 → 1143 with cleaner composition; Services 1776 → 1356 px; About 1467 → 1417 px.
  - Screenshots archived in the temp QA folder (`snaps/before-*.png`, `snaps/after-*.png`, `snaps/after-report-dev.json`, `snaps/after-report-prod.json`).

---

## 20. Refinement 2 of 2 — Location section, Google Maps integration, Footer & final polish (27 December 2026)

Scope: professional Location section (last main content section), configurable Google Maps destinations, premium Footer (absolute bottom of the page) and targeted final polish of existing sections. No redesign, no palette/font/header change, no new pages, no booking backend, no fake map/coordinates, no stock or generated photographs. **This is the final refinement.**

### 20.1 Files modified

| File | Change |
| --- | --- |
| `src/components/location/LocationSection.tsx` | Rebuilt as "Find Our Hospital": editorial left column (heading, supporting sentence, public phone `tel:` link, `GET DIRECTIONS` + `CALL HOSPITAL` pills) and a premium right-hand location/address card where the whole card is a link to Google Maps. Brand tokens/radii/shadows only; subtle CSS/SVG decor — no fake map, iframe or paid API. |
| `src/components/layout/Footer.tsx` | **New.** Navy four-column footer: hospital identity (original logo, name, general location, concise description), Quick Links (6 in-page links), Contact (phone `tel:` link + Appointment Enquiry → `#contact`; no WhatsApp claim), Location (clickable address + `GET DIRECTIONS`), bottom bar with dynamic year and "All rights reserved." |
| `src/app/page.tsx` | Imports and renders `<Footer />` immediately after `</main>`; removed the old empty trailing spacer `<div>`; section order is now Hero → Info strip → About → Doctor → Diabetes Care → Services → Contact → **Location** → **Footer**. |
| `src/lib/site.ts` | Added `locationAddressLines` (Location card), `footerAddressLines` (compact Footer address), `googleMaps` (`placeId`, `placeUrl`, `directionsUrl` — candidate Place ID + optional env overrides) and `externalLinkProps` (`target="_blank"`, `rel="noopener noreferrer"`). |
| `src/lib/translations.ts` | EN + MR: Location heading "Find Our Hospital" / "आमचे हॉस्पिटल शोधा", supporting text, `hospitalAddressLabel`, `openInGoogleMaps`, `getDirections`; Footer description, `footerQuickLinksHeading`, `footerContactHeading`, `footerLocationHeading`, `footerRights`. |
| `.env.example` | Documented optional Google Maps overrides (`NEXT_PUBLIC_GOOGLE_MAPS_PLACE_ID`, `NEXT_PUBLIC_GOOGLE_MAPS_PLACE_URL`, `NEXT_PUBLIC_GOOGLE_MAPS_DIRECTIONS_URL`, commented out). No new `.env.local` entries are required — defaults in `src/lib/site.ts` work out of the box. |
| `MANE_PROJECT_BRIEF.md` | This addendum; updated §5, §7, §9 and §17. |

No Refinement 2 changes were made to Header, Navigation, Hero, InformationStrip, About Hospital, Doctor Profile, Diabetes Care, Medical Services or Contact components.

### 20.2 Location section (`#location`)

- **Position:** last child of `<main>` (after the existing single Contact section, which was not duplicated); `<footer>` immediately follows. Navigation `Location` → `#location` unchanged.
- **Copy (EN):** heading `Find Our Hospital`; supporting text `Visit Mane Hospital & Diabetes Care Unit, located on Takadgaon Road, Gevrai, District Beed.`; label `Public hospital contact number`; phone `+91 94030 40106`; buttons `GET DIRECTIONS` / `CALL HOSPITAL`; card label `Hospital address` with hospital name; address lines `Takadgaon Road` / `Gevrai (Georai)` / `Taluka Georai` / `District Beed` / `Maharashtra – 431127`; card signpost `Open in Google Maps`. Marathi equivalents added.
- **Interactions:** whole location card is a single `<a>` → Google Maps **place** URL; `GET DIRECTIONS` pill → Google Maps **directions** URL; `CALL HOSPITAL` and the displayed phone → `tel:+919403040106`. Card contains a semantic `<address>` and no nested interactive elements.
- **Tap targets:** buttons stack full-width below `sm` (52 px tall; 350×52 at 390, 335×52 at 375, 280×52 at 320) and sit side by side auto-width from `sm` upward (54 px tall on desktop; 192 px and 186 px wide).
- **Design:** existing Mane tokens/primitives only (`bg-white`, `bg-blush`, `text-accent`, `text-primary`, `text-navy`, `border-line`, `rounded-[28px]`, `shadow-panel`, `pillButtonBase`, `primaryPill`, `secondaryPill`, lucide `MapPin`/`Navigation`/`Phone`/`ArrowUpRight`). Section is `py-16 sm:py-20 lg:py-24`, white → cream subtle gradient, soft brand radial glows and fine SVG rings/dot matrix as decoration. No fake map, invented coordinates, iframe or paid Maps API.
- **No plot/house number** is displayed.

### 20.3 Google Maps URL integration

- **Candidate Place ID** (from the Google Business lookup supplied in the brief; pin **not yet verified by the hospital**): `ChIJ5QkwuW3Z2jsR4eXHP4-FoKM`.
- **Place URL used (exact, verified in the rendered DOM):**
  `https://www.google.com/maps/search/?api=1&query=Mane+Hospital+%26+Diabetes+Care+Unit%2C+Takadgaon+Road%2C+Gevrai%2C+Beed%2C+Maharashtra+431127&query_place_id=ChIJ5QkwuW3Z2jsR4eXHP4-FoKM`
- **Directions URL used (exact, verified in the rendered DOM):**
  `https://www.google.com/maps/dir/?api=1&destination=Mane+Hospital+%26+Diabetes+Care+Unit%2C+Takadgaon+Road%2C+Gevrai%2C+Maharashtra+431127&destination_place_id=ChIJ5QkwuW3Z2jsR4eXHP4-FoKM`
- **Configuration:** defaults live in `src/lib/site.ts`; optional env overrides `NEXT_PUBLIC_GOOGLE_MAPS_PLACE_ID`, `NEXT_PUBLIC_GOOGLE_MAPS_PLACE_URL`, `NEXT_PUBLIC_GOOGLE_MAPS_DIRECTIONS_URL`. If the pin is wrong, replace only with a verified hospital listing.
- **Usage:** Location address card (Place URL), Location `GET DIRECTIONS` (Directions URL), Footer address block (Place URL), Footer `GET DIRECTIONS` (Directions URL).
- **Safe external links / devices:** every Maps link uses `target="_blank" rel="noopener noreferrer"` and a descriptive `aria-label`. Standard `https://www.google.com/maps/...` links are handled by Android/iOS (Google Maps app when installed/supported, otherwise browser) and desktop browsers; no app-scheme hacks or JS redirects.
- **Address verification requirement:** the Google listing identifies **House No. 3080, Plot No. 1**, while Star Health identifies **Plot No. 182/C**. Neither is published; only the general Takadgaon Road address is shown. Hospital management must confirm the correct plot/house number and verify the candidate map pin before final publication.

### 20.4 Footer implementation

- **Rendered** by `src/components/layout/Footer.tsx` after `</main>` — the last visual element before Next.js runtime `<script>` tags. Navy surface (`bg-navy text-white`) with restrained brand radial glows and hairline top edge; `site-container`, `py-11 sm:py-12 lg:py-14`.
- **Column 1 — Hospital identity:** original `public/images/hospital-logo.png` on a white rounded panel linked to `#top` (localized aria-label), hospital name, `GEVRAI, DISTRICT BEED`, concise description: *"Mane Hospital & Diabetes Care Unit, Gevrai — with Diabetes Care as the hospital's primary publicly identified focus."* (Marathi equivalent).
- **Column 2 — Quick Links** (`<nav aria-label>`): Home (`#top`), About Hospital (`#about`), Doctor (`#doctor`), Diabetes Care (`#diabetes-care`), Services (`#services`), Location (`#location`); localized via existing nav keys. Two-column link grid below `lg`, single column in the 4-column desktop footer.
- **Column 3 — Contact:** `+91 94030 40106` as `tel:+919403040106`; "Appointment Enquiry" pill → existing in-page `#contact` section. **No WhatsApp link or claim in the Footer.**
- **Column 4 — Location:** `Takadgaon Road` / `Gevrai` / `District Beed` / `Maharashtra – 431127`; address is a link to the Google Maps place URL; red `GET DIRECTIONS` pill (44 px tall) links to the directions URL; stacked vertically at every width.
- **Bottom bar:** `© {current year} Mane Hospital & Diabetes Care Unit. All rights reserved.` (Marathi: "सर्व हक्क राखीव."). The year is written on the client after mount via `useRef` + `useEffect` because Next.js 16 (`cacheComponents`) rejects `new Date()` during static prerender of a client component; the build passes and the year stays current on future visits.
- **Deliberately omitted:** social media, email, awards, hospital history, timings, facilities, patient reviews, legal/registration claims.
- **Responsive:** 4 columns at `lg+` (1024–1440), 2×2 at `md` (768), stacked single column on mobile (430/390/375/320) with two-column quick links. Footer height: 436 px at 1440, 461 at 1024, 667 at 768, 935 at 430, 982 at 390, 1002 at 375/320.

### 20.5 Final existing-section polish

- Homepage/hero + information strip, About Hospital, Doctor Profile, Diabetes Care, Medical Services and Contact were re-reviewed after Refinement 1: labels/values, hierarchy, repetition, internal-note removal and image behaviour were already correct, so **no rewrites were needed** and those components were left untouched.
- Targeted polish applied in Refinement 2: Location CTAs stack full-width on mobile (<sm) for predictable wrapping and easier tapping; Footer address and Get Directions stack cleanly at all widths (previous inline flow placed them side-by-side at 390/768); Footer quick links use two compact columns on mobile/tablet; Footer description tightened to one factual sentence; Footer logo link aria-label localized using `navHome`.

### 20.6 Images and missing assets

- **No new images added.** Footer reuses original `public/images/hospital-logo.png` on a white rounded panel (untouched file, same as header). Refinement 1 usage unchanged: unaltered `doctor-dhananjay.jpg` (hero arch + factual directory card; written approval to be kept on file before launch; `NEXT_PUBLIC_DOCTOR_PORTRAIT_APPROVED=false` opts out), `mane-logo-emblem.png` badges/fallbacks, `hospital-logo.png` header/drawer/footer.
- **Still not supplied** (no stock/AI/fictional photographs or fake map imagery used; branded layouts retained): `mane-hospital-exterior.jpg`, `mane-hospital-reception.jpg`, `diabetes-care-unit.jpg` — requirements in §19.3.
- Images rendered on the page: 6 total (header logo, hero portrait, About emblem, Doctor portrait, association emblem, footer logo) — all verified loading in EN and MR.

### 20.7 Verification results (actual, final build)

- `npx tsc --noEmit` — passed (exit 0).
- `npm run lint` — passed (exit 0, 0 problems).
- `npm run build` — passed; static routes generated (`/`, `/_not-found`, `/apple-icon.png`, `/icon.png`, `/robots.txt`, `/sitemap.xml`).
- Playwright-core QA (system Chrome) against production server `npx next start -p 3100`, widths 1440, 1366, 1280, 1200, 1024, 768, 430, 390, 375, 320; Marathi at 1440/390/320; EN + MR image checks at 1440/1024/768/430/390/375/320:
  - **Overflow:** `scrollWidth === innerWidth` at every width (EN + MR); header overflow `false`; zero console errors, page errors or failed requests.
  - **Images:** 6/6 `<img>` loaded (`complete && naturalWidth > 0`) in all 14 language × width combinations when scrolled into view; no broken paths.
  - **Page order:** `<main>` last child is `#location`; `<footer>` immediately follows `<main>` (only Next.js runtime `<script>` tags follow it in `<body>`).
  - **Location content & links:** heading, supporting sentence, hospital name, five address lines and phone match the brief; no plot/house number present; address card, Get Directions and both Footer Maps links carry the exact URLs above + Place ID and `target="_blank"` / `rel="noopener noreferrer"` (0 unsafe external links page-wide).
  - **Interactions at 1440** (Google Maps network requests stubbed in the test browser): clicking the Location address card opened a new tab at the exact Place URL; clicking Location `GET DIRECTIONS` opened the exact Directions URL; Footer Get Directions opened the exact Directions URL; Footer phone link is `tel:+919403040106`; Footer "Appointment Enquiry" scrolled to `#contact` (existing `tel:` links intact); desktop `Location` nav click ended on `#location` 15 px below the sticky header (`locTop 112`, header bottom 97); mobile drawer `Location` link closed the menu and landed 15 px below the header (`locTop 88`, header bottom 73).
  - **Footer:** 4 top-aligned balanced columns at 1440–1024; 2×2 at 768; stacked at 430/390/375/320; all 6 quick links resolve to in-page anchors (0 broken hash links); copyright displays `© 2026 Mane Hospital & Diabetes Care Unit. All rights reserved.` after hydration in EN and MR; no `mailto:`/social links; header stays sticky at top 0 at page bottom; no floating fixed elements.
  - **Content sweep:** 0 matches for removed internal-note strings, plot numbers (`3080`, `182/C`), `14 years`, `cashless`, `051991` or timing placeholders.
  - **Layout measurements (final):** document height 6311 at 1440, 6424 at 1024, 9144 at 768, 9829 at 390, 10348 at 320. Location section height 592 (1440), 607 (1024), 965 (768), 928 (390), 978 (320). Location card 664×400 at 1440, 470×415 at 1024, 704×392 at 768, 350×364 at 390, 280×387 at 320. Footer height 436 (1440), 461 (1024), 667 (768), 935 (430), 982 (390), 1002 (375/320).
  - Screenshots and JSON reports archived in the temp QA folder (`snaps/r2b-*.png`, `snaps/r2-report.json`, `snaps/r2b-report.json`).
