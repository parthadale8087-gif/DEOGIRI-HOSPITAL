# Deogiri Hospital — Project Master Brief

**Project status:** Prompt 6 of 6 complete — Final quality audit, SEO, performance, security and deployment readiness. All patient-facing sections implemented (Home, About Hospital, Doctor Profile, Medical Services, Appointment Enquiry, Contact Information, Hospital Location, FAQ, Before Your Visit) with demo/noindex verification notices active.
**Repository:** existing Tawde Hospital / Mane Hospital Next.js project, continued in place (no new application created).
**Working branch:** `deogiri-hospital` (created from `origin/main`; `main` remains unchanged).
**Project directory:** `/Users/parthshivprasadadale/Documents/deogiri-hospital-website`

> **Internal document — not public website content.** This file is kept at the
> project root and must never be rendered on public pages or copied into
> `public/` or `src/app/`.

---

## 1. Hospital identity

| Field | Value | Status |
| --- | --- | --- |
| Hospital display name | **Deogiri Hospital, General & Surgical Trauma** | Requires hospital confirmation of exact public display name |
| Short name | Deogiri Hospital | Working name |
| Address | Saraswati Colony No. 1, Near Shiv Sena Office, Beed–Jalna Road, Georai (Gevrai), Beed, Maharashtra – 431127, India | Publicly listed; requires hospital confirmation |
| Publicly listed phone 1 | +91 90755 34981 | Requires phone ownership confirmation |
| Publicly listed phone 2 | +91 90676 86975 | Requires phone ownership confirmation |

- Both publicly listed numbers are recorded for future prompts. Prompt 1 does
  **not** change the active Tawde phone numbers, appointment flow or WhatsApp
  configuration on the website.
- The hospital is located in Georai (Gevrai), Beed district; the supplied
  address spelling is **Georai (Gevrai)**.
- Hospital ownership has **not** been independently established. Do not state
  or imply ownership, trust, management or corporate affiliation.

---

## 2. Authorised doctor profile

Only **one** doctor profile is authorised for this website at present:

| Field | Publicly listed detail | Publication status |
| --- | --- | --- |
| Name | **Dr. Chetan S. Pawar** | Authorised single profile; exact public display name to be approved |
| Qualification | BAMS | Third-party directory detail; needs verification |
| University | Maharashtra University of Health Sciences | Third-party directory detail; needs verification |
| Graduation year | 2016 | Third-party directory detail; needs verification |
| Registration number displayed | 83512 | Third-party directory detail; needs verification before publication |
| Directory designation | General Surgeon | Third-party directory designation; **not** a verified medical credential |
| Directory experience | 10+ / 11 years (records differ) | Conflicting third-party records; **unpublished** |
| Listed affiliation | Deogiri Hospital | Third-party directory detail; needs confirmation |
| Listed work history | Begins January 2016 (third-party directory) | Third-party directory detail; **unpublished** |

### Strict doctor-profile rules

- These are **third-party directory details, not independently verified
  credentials**.
- Do **not** invent a biography, professional title, speciality claim,
  specialist registration, awards, fellowships or experience.
- Do **not** present the directory designation "General Surgeon" as a verified
  credential without hospital/doctor confirmation.
- Keep the registration number unpublished until the hospital/doctor verifies
  the current registration and approves publication.
- Directory information mentions **₹100 consultation fees** and **different
  operating-hour listings**. Both remain **unpublished** until confirmed.
- **Dr. Amarja Pawar** appears in a public directory, but **do not create a
  second doctor profile or photograph**. The user wants one doctor only.
- Only the supplied Dr. Chetan S. Pawar photograph is authorised for the
  homepage hero. It is **not** used in the About or Doctor profile sections.

---

## 3. Supplied assets and active integration

### Supplied assets (exactly three)

| Asset | Path | Technical details | How it is used |
| --- | --- | --- | --- |
| Design reference | `design-reference/deogiri-reference-homepage.webp` | 1536×1024; actual payload JPEG stored with `.webp` extension as supplied | Local design reference only. Never rendered on public pages. |
| Proposed hospital logo | `public/images/deogiri-hospital-logo.png` | 1536×1024 PNG, RGB (white background) | Registered centrally in `src/lib/site.ts` → `assets.hospitalLogo`. Used by the shared header, mobile menu, footer logo, Open Graph/Twitter image and LocalBusiness JSON-LD. **Proposed logo — not an officially approved hospital identity.** |
| Doctor photograph | `public/images/doctor-chetan-pawar.png` | 1156×1361; PNG payload renamed from `.jpg` to `.png` (bytes unaltered) | Registered centrally as `assets.doctorPortrait`. Used **only** in the homepage hero (`src/components/home/DoctorPortrait.tsx`). Natural proportions preserved with `object-cover` and configurable `objectPosition: "50% 20%"`. No filters, retouching, face edits or generated imagery. |

**Filename note:** The logo was supplied as
`public/images/deogiri hospital logo .png` (with spaces and a trailing space
before `.png`). It was renamed to the canonical
`public/images/deogiri-hospital-logo.png` without altering its bytes.

### Derived assets (from the supplied logo only, no new artwork)

| Asset | Path | Details | Use |
| --- | --- | --- | --- |
| Compact emblem | `public/images/deogiri-hospital-emblem.png` | 451×428 RGBA; direct crop of the left-hand cross mark of the supplied logo, heartbeat-line stub removed and white background converted to transparency for tinted badge surfaces | Existing compact badge/placeholder slots (`assets.hospitalEmblem`): About information card, Doctor association card, Doctor profile non-photographic panel, hero fallback panel |
| Favicon | `src/app/icon.png` | 128×128 PNG | Derived from the supplied Deogiri logo emblem on white |
| Apple touch icon | `src/app/apple-icon.png` | 180×180 PNG | Derived from the supplied Deogiri logo emblem on white |

### Central asset register

`src/lib/site.ts` → `assets` now points to the Deogiri assets:

- `assets.hospitalLogo` → `/images/deogiri-hospital-logo.png`
- `assets.hospitalEmblem` → `/images/deogiri-hospital-emblem.png`
- `assets.doctorPortrait` → `/images/doctor-chetan-pawar.png`
- `assets.designReference` → `design-reference/deogiri-reference-homepage.webp`

### Old Tawde assets retained but inactive

Kept in the repository for reference and history, with no active Deogiri image
references:

- `public/images/tawde-hospital-logo.png`
- `public/images/tawde-hospital-emblem.png`
- `public/images/doctor-pradip-tawde.jpg`
- `design-reference/tawde-reference-homepage.webp`

### Asset usage guardrails

- No external stock images.
- No AI-generated doctor faces.
- Do not download images from other Deogiri Hospital websites.
- Do not add a second doctor photograph or profile.
- The doctor photograph appears **only** in the homepage hero. The Doctor
  profile section renders the brand-led non-photographic panel
  (`doctorPortraitVisibility.approved = false`).
- The design reference is never rendered on the public website.

---

## 4. Design-reference observations (for Prompt 2)

Observed from the supplied `design-reference/deogiri-reference-homepage.webp`.
These are **layout and visual-style observations only**. The reference is a
"CARE WELL Hospital" website mock-up with stock/illustrative content; do not
copy its branding, wording, doctor image, statistics, promises or claims.

### Layout

- **Header:** clean white sticky-style header with logo lockup on the left,
  compact uppercase navigation links in the centre (active item underlined) and
  a rounded blue pill "Book Appointment" button on the right.
- **Hero:** soft pale-blue background; two-column layout. Left column holds an
  uppercase eyebrow, large two-line serif headline, short horizontal accent
  rule, a two-line supporting sentence, a rounded primary CTA button with arrow,
  and a row of four small icon-led value props separated by fine vertical
  dividers. Right column holds a large doctor/clinician image blended into the
  light clinic background.
- **Floating stats card:** a wide white rounded card overlapping the bottom of
  the hero, with four icon + statistic blocks and a short script-style tagline
  on the right.
- **Spacing & rhythm:** generous whitespace, wide desktop container, large
  headline-to-body contrast, compact uppercase labels with wide letter-spacing,
  pill-shaped buttons and cards with soft shadows / rounded corners.
- **Future-sections cue:** the header suggests a multi-section structure (Home,
  About, Services, Specialties, Patients & Visitors, Doctors, Contact), but
  Prompt 1 does not implement these sections or rewrite any content.

### Typography

- **Display/headings:** high-contrast elegant serif (similar in feel to
  Playfair Display / editorial serif) for the main headline and brand wordmark.
- **Body/UI:** clean humanist sans-serif for supporting copy, navigation and
  labels.
- **Labels/eyebrows/buttons:** uppercase sans-serif with wide tracking.
- **Accent:** small script/handwritten-style tagline in the bottom-right of the
  stats card (use sparingly; optional during Prompt 2 implementation).

### Colour and surface style

- Deep navy for headings and primary text.
- Medium/royal blue for primary buttons, links and small accents.
- Teal/cyan secondary accents and icon strokes.
- White cards and surfaces over very pale blue background washes.
- Soft blue-grey dividers, subtle shadows, light gradients and airy
  blue-tinted photography backgrounds.
- Note: the existing project theme is still the Tawde blue theme in Prompt 1.
  The Deogiri palette below is proposed for Prompt 2 and has **not** yet been
  applied globally.

### Content cautions from the reference

The reference includes illustrative claims such as "24/7 Support",
"50,000+ Patients", "250+ Expert Doctors", "20+ Departments" and
"15+ Years of Excellence". **None of these may be published** for Deogiri
Hospital unless separately verified and approved. Do not describe emergency,
trauma or 24/7 services solely because the display name includes
"General & Surgical Trauma" — confirm first.

---

## 5. Proposed Deogiri colour palette (for Prompt 2)

Proposed palette, not yet applied to the global theme:

| Token | Hex | Proposed use |
| --- | --- | --- |
| Navy | `#12345A` | Headings, strong text hierarchy, primary brand surfaces |
| Teal | `#13A89E` | Accent highlights, icons, secondary brand accent |
| White | `#FFFFFF` | Cards, header, clean surfaces |
| Background | `#F4F8FB` | Pale section/hero background |
| Text | `#253449` | Body copy and supporting text |

These values are consistent with the supplied Deogiri logo (navy and teal)
and the light, airy feel of the design reference. Prompt 2 will apply the
Deogiri identity, wording and homepage/About transformation.

---

## 6. Public research sources and URLs

The following public sources were supplied as the research set for this
project. Details drawn from them remain **third-party directory information**
until independently verified and approved by the hospital.

| Source | URL | Use / caution |
| --- | --- | --- |
| KiviHealth hospital/clinic listing | https://kivihealth.com/clinic/deogiri-hospital-general-surgical-trauma | Public clinic listing for hospital name/address/contact and profile context. Directory content, not independent verification. |
| KiviHealth doctor profile | https://kivihealth.com/iam/chetan.s.pawar.jko0a19ciek0 | Public doctor listing for Dr. Chetan S. Pawar details (BAMS, university, year, registration number displayed, designation, experience, affiliation). Third-party directory content; credentials not independently verified. |
| eCMPCB listing | https://www.ecmpcb.in/cms/3273 | Public listing source included in the assigned research set. Content not independently re-verified in Prompt 1. |
| Jan Arogya Seva directory | https://www.janarogyaseva.in/nearest_hospital/ | Public hospital directory source included in the assigned research set. Content not independently verified in Prompt 1. |

### Research restrictions

- **`deogirihospital.com` belongs to a different hospital in Phulambri.**
  Do **not** reuse its content, wording, images, branding or assets.
- Hospital ownership has **not** been independently established.
- Do **not** treat directory designations or qualifications as verified medical
  credentials.
- Do **not** invent facilities, emergency services, reviews, awards or
  experience.
- Do not copy branding, statistics, claims or images from the design reference.
- No external stock images and no AI-generated doctor faces.

---

## 7. Unverified facts and conflicts

| Item | Conflict / uncertainty | Current handling |
| --- | --- | --- |
| Hospital ownership / management | Not independently established | Do not claim ownership or affiliation |
| Exact public display name | "Deogiri Hospital, General & Surgical Trauma" supplied; approval pending | Recorded as working display name; confirm before public launch |
| Doctor qualifications | BAMS, MUHS, 2016 from third-party directory | Unverified; consider qualifications publication only after confirmation |
| Registration number | 83512 displayed on third-party directory | Unpublished pending verification of current registration |
| Doctor designation | Directory says "General Surgeon" | Treated as directory designation, not verified credential; no invented title |
| Experience | Records differ: 10+ / 11 years | Unpublished |
| Consultation fee | Directory mentions ₹100 | Unpublished until confirmed |
| Operating hours | Different listings exist | Unpublished until confirmed |
| Second doctor | Dr. Amarja Pawar appears in a public directory | Do not create a second doctor profile or photograph |
| Address | Supplied publicly; spelling "Georai (Gevrai)" | Confirm exact public address and landmark with hospital |
| Phone numbers | Two publicly listed numbers; ownership unassigned | Confirm both numbers and primary contact; do not activate appointment/WhatsApp flows yet |
| Map pin / coordinates | No verified coordinates or Place ID for Deogiri Hospital | Do not publish a map pin until confirmed; existing Tawde map settings remain untouched in Prompt 1 |
| Services / emergency / trauma | Display name includes "General & Surgical Trauma"; no verified service list | Do not invent facilities or emergency/trauma claims |
| Logo | Proposed artwork supplied | Pending hospital approval; used on branch for preparation only |
| Doctor photograph | Supplied photograph of Dr. Chetan S. Pawar | Homepage hero only; publication permission pending written approval |
| Prompts 2–6 wording and theme | Tawde public-facing wording/theme still active in Prompt 1 | Not changed in Prompt 1; do not deploy this intermediate state as final Deogiri content |

---

## 8. Details requiring hospital approval

Tracked in detail in `DEOGIRI_OWNER_APPROVAL_CHECKLIST.md`:

- Doctor qualifications, university, graduation year and current registration.
- Doctor public display name, designation and whether experience may be shown.
- Hospital address, landmark, spelling of Georai (Gevrai) and public display name.
- Ownership of both listed phone numbers, primary contact number and WhatsApp
  availability.
- Services, facilities, emergency/trauma capabilities and whether any 24/7 claim
  is accurate.
- Operating hours / OPD schedule.
- Consultation fees (₹100 listing).
- Verified Google Maps location / map pin.
- Written permission for the doctor photograph and compliance with applicable
  medical-profession communication rules.
- Approval of the proposed hospital logo and its use in the header, footer,
  favicon/app icons, social image and structured data.
- Final English and Marathi public website content in later prompts.

---

## 9. Prompt 1 scope and safety record

Completed in Prompt 1:

- Branch `deogiri-hospital` created from `origin/main`; `main` unchanged.
- All uncommitted supplied assets preserved; old Tawde assets restored and
  retained in the repository with no active Deogiri references.
- Deogiri logo, emblem, doctor photograph and design reference registered
  centrally in `src/lib/site.ts`.
- Header/footer/mobile-menu logo, homepage hero image, Open Graph/Twitter image,
  JSON-LD logo, compact emblem slots and favicon/apple-touch icon updated to the
  Deogiri assets.
- Doctor photograph restricted to the homepage hero; Doctor profile section now
  uses the non-photographic brand panel.
- Internal brief and owner approval checklist created.

Not changed in Prompt 1 (intentionally deferred to later prompts):

- Public-facing Tawde wording, translations, doctor profile copy, services copy
  and SEO wording.
- Existing layout, typography and global theme/CSS tokens.
- Appointment flow, WhatsApp configuration, phone numbers and map settings.
- About/Medical Services content and any backend functionality.
- Nothing pushed or deployed.

---

## 10. Prompt 3 scope and verification record

Completed in Prompt 3:

- **Doctor Profile section (`#doctor`)** — text-focused profile for Dr. Chetan
  S. Pawar using the Deogiri emblem and navy/white cards. The homepage hero
  remains the **only** placement for the authorised doctor photograph; no
  photograph, stock image, synthetic portrait or duplicate hero portrait is
  rendered in the Doctor Profile. Qualifications, university, graduation year,
  registration number, "General Surgeon" designation, experience and work
  history remain unpublished pending direct confirmation. The directory-listed
  hospital association is marked as awaiting direct confirmation, and a
  discreet demo-preview notice is shown while the site is in demo/noindex mode.
- **Medical Services section (`#services`)** — four distinct provisional cards
  covering the five third-party directory categories. All service records in
  `src/lib/site.ts` are currently set to `verificationStatus:
  "needsConfirmation"` and `publicationStatus: "pending"`:

| Card | Directory categories represented | Publication state |
| --- | --- | --- |
| General Healthcare | General healthcare | Needs hospital confirmation |
| General Surgery | General surgery; Surgical care (combined to avoid a repetitive duplicate card) | Needs hospital confirmation |
| Trauma Care | Trauma care | Needs hospital confirmation |
| General & Laparoscopic Surgery | General and laparoscopic surgery | Needs hospital confirmation |

- In demo/noindex mode the cards are shown with a visitor-facing "Pending
  hospital confirmation" status and a discreet preview notice. In approved
  production mode only records with both `verificationStatus: "approved"` and
  `publicationStatus: "published"` are displayed. No procedures, equipment,
  emergency/24-hour capability, ambulance, facility, statistics or treatment
  claims are published.
- Navigation and footer quick links include Home, About Hospital, Doctor and
  Medical Services. English and Marathi copy were added for both new sections.

Still deferred to later prompts:

- FAQ, Patient Information and Diabetes Care sections. Phone/WhatsApp and map
  actions remain inactive pending verification.

---

## 11. Prompt 4 scope and verification record

Completed in Prompt 4:

- **Appointment Enquiry section (`#appointment`)** — complete preview form with
  Patient Name, Mobile Number, Preferred Date and Preferred Time fields (all
  required), accessible labels, placeholders, mobile controls (tel input mode,
  date/time pickers), visible focus states, keyboard support, Indian mobile
  validation (10 digits with optional +91 prefix), valid-date checking with
  past dates disabled, and clear validation errors. Submission remains disabled
  in DEMO mode via `appointmentConfig.appointmentEnabled: false`. A valid demo
  submit shows the exact preview notice:
  "This is a website preview. Appointment enquiries are not currently being
  submitted. The hospital's official contact channel will be enabled after
  confirmation." No patient data is transmitted, stored or logged. All copy is
  translated into English and Marathi.
- **Contact Information section (`#contact`)** — shows
  "Deogiri Hospital, General & Surgical Trauma" and the complete publicly
  listed address once (no duplication across cards). Both directory-listed
  numbers (+91 90755 34981, +91 90676 86975) are centrally managed in
  `src/lib/site.ts` with `verificationStatus: "needsConfirmation"` and remain
  non-interactive (no `tel:`/WhatsApp links). A discreet DEMO verification
  notice states that directory-listed contact details require hospital
  confirmation. No email, WhatsApp, social media, emergency line or branches
  are invented. Includes an appointment shortcut linking to #appointment.
- **Hospital Location section (`#location`)** — shows "Find Our Hospital",
  hospital name, full address, location icon, structured info card and a map
  preview container. The exact map pin/entrance is unverified, so no invented
  coordinates, Place ID or fake marker; Get Directions stays disabled. The map
  preview states "Exact Google Maps location pending hospital confirmation."
  Component is prepared to accept verified Google Maps place URL/confirmed
  coordinates with responsive embed, external directions and accessible map
  title once `googleMaps.verificationStatus` is changed to `"approved"`. No
  map library or API key is used.
- **Central configuration (`src/lib/site.ts`)** — hospital identity, address,
  listed numbers + verification status, appointment submission status/channel,
  map pin verification status, confirmed directions URL and demo/publication
  mode all centralised with TypeScript types and explicit verification flags.
- **Navigation and footer** — `Appointment`, `Contact`, `Location` added to
  `primaryNavigation` (desktop header, mobile drawer, footer quick links) with
  correct anchors, sticky-header scroll offsets (`scroll-padding-top`) and
  active-section tracking. No duplicates; Home, About Hospital, Doctor and
  Medical Services preserved.
- **Translations (`src/lib/translations.ts`)** — natural EN/MR translations
  added for all appointment form labels, validation messages, demo notices,
  contact headings/verification notices, location headings/map notices, nav
  and footer links. Both directions verified without rewriting the language
  system.
- **Files modified:** `src/app/page.tsx`, `src/lib/site.ts`,
  `src/lib/translations.ts`, `src/components/appointment/AppointmentEnquirySection.tsx`,
  `src/components/contact/ContactSection.tsx`,
  `src/components/location/LocationSection.tsx`, `src/lib/appointment.ts` (new).
- **Checks passed:** `npx tsc --noEmit`, `npm run lint`, `npm run build`.
- **Not pushed, not deployed, `main` untouched.**

Still deferred to later prompts:

- Patient Information and Diabetes Care sections. Phone/WhatsApp and map
  actions remain inactive pending hospital verification.

---

## 12. Prompt 5 scope and verification record

Completed in Prompt 5:

- **FAQ section (`#faq`)** — accessible accordion with 8 questions covering:
  hospital location (directory-listed address, pending confirmation), featured
  doctor (Dr. Chetan S. Pawar, no invented credentials), medical services
  (directory-listed categories, must be confirmed), appointment requests
  (interface exists but submission not activated), hospital timings (awaiting
  confirmation), consultation fees (not confirmed), contact information
  (numbers need verification), and finding the hospital (address shown, map pin
  pending). Accordion supports click-to-expand, `aria-expanded`, keyboard
  navigation, visible focus states, subtle transitions, and correct chevron
  direction (down when collapsed, up when expanded). Desktop layout pairs the
  accordion with a "Need More Information?" card; mobile stacks naturally.
  Get Directions is gated by `getApprovedGoogleMapsDirectionsUrl()` and disabled
  while map location is unverified.
- **Before Your Visit section (`#visitor-guidance`)** — visitor guidance
  covering hospital location, previous medical documents (general suggestion,
  not mandatory), appointment enquiries (DEMO mode, not submitting), visit
  timings (awaiting confirmation), and contact information (verification
  pending). No invented registration procedures, visiting rules, admission
  policies, payment methods or insurance claims.
- **Footer refinement** — navy footer with hospital logo, name, designation,
  directory-listed address with demo verification notice, quick links from
  `primaryNavigation` (now including FAQ), and dynamically updated copyright
  year. No unverified active phone links, fake social media, invented emails
  or accreditation badges.
- **Navigation consistency** — all 8 sections (Home, About Hospital, Doctor,
  Medical Services, Appointment, Contact, Location, FAQ) linked in
  `primaryNavigation` with correct anchors, sticky-header scroll offsets,
  active-section tracking, smooth scrolling and mobile menu open/close. Footer
  uses the same destinations.
- **Translations (`src/lib/translations.ts`)** — natural EN/MR translations
  for all FAQ questions/answers, visitor guidance, footer notices, "Need More
  Information" card, and demo/pending-confirmation notices. Both directions
  verified.
- **Files modified:** `src/app/page.tsx`, `src/lib/site.ts`,
  `src/lib/translations.ts`, `src/components/faq/FaqSection.tsx`,
  `src/components/visitor-guidance/BeforeYourVisitSection.tsx` (new),
  `src/components/layout/Footer.tsx`.
- **Checks passed:** `npx tsc --noEmit`, `npm run lint`, `npm run build`.
- **Not pushed, not deployed, `main` untouched.**

Still deferred to later prompts:

- Patient Information section (only if genuinely useful missing information exists; Before Your Visit already covers visitor guidance).
- Diabetes Care section (not added — no confirmed evidence Deogiri Hospital is a dedicated diabetes-care facility).
- Phone/WhatsApp and map actions remain inactive pending hospital verification.

---

## 13. Prompt 6 scope and verification record

Completed in Prompt 6:

- **Final quality audit** — full review of all public-facing components, translations, metadata, SEO, performance, accessibility and responsive design across 8 viewports (320–1366 px).
- **Tawde/Mane accuracy audit** — no references to Tawde Hospital, Dr. Pradip Tawde, Mane Hospital or Dr. Dhananjay Mane in any public-facing code, component, translation or metadata. Legacy assets retained in `public/images/` but not referenced by active Deogiri code.
- **SEO configuration verified** — `robots` metadata set to noindex/nofollow via `indexationEnabled` flag; `robots.ts` returns disallow "/" in demo mode; `sitemap.ts` returns empty array; canonical URLs use configurable `siteUrl`; Open Graph identifies Deogiri correctly; favicon/apple-touch icon use proposed Deogiri identity; LocalBusinessSchema includes only confirmed properties (name, address, description, url, image, logo, areaServed) with no opening hours, prices, ratings or unverified credentials.
- **Performance** — Next.js Image used for logo and doctor portrait with `fetchPriority="high"` on hero image, responsive `sizes`, lazy loading below fold; next/font/google for Manrope and Fraunces with `display: "swap"`; no unnecessary libraries or external requests.
- **Accessibility** — semantic headings, `aria-expanded` on accordion buttons, `aria-invalid` on form fields, `aria-describedby` for hints/errors, focus-visible outlines, skip link, keyboard navigation in mobile menu, reduced-motion support.
- **DEMO safeguards verified** — doctor credentials unpublished; medical services marked provisional; appointment submission disabled; contact numbers non-interactive; map pin unverified; Get Directions disabled; no false confirmations; no patient data transmitted/stored/logged.
- **Responsive design** — consistent layout at 320, 375, 390, 414, 430, 768, 1024, 1366 px; no horizontal overflow; consistent card alignment, button appearance, border radii and shadows.
- **Navigation consistency** — all 8 sections linked with correct anchors, sticky-header scroll offsets, active-section tracking, smooth scrolling, mobile menu open/close, footer uses same destinations.
- **Files modified:** `DEOGIRI_OWNER_APPROVAL_CHECKLIST.md` (grouped items A–M), `DEOGIRI_PROJECT_BRIEF.md` (Prompt 6 record), `README.md` (Prompt 6 status).
- **Checks passed:** `npx tsc --noEmit`, `npm run lint`, `npm run build`.
- **Not pushed, not deployed, `main` untouched.**

Still deferred:

- Patient Information and Diabetes Care sections (not added per Prompt 6 accuracy requirements).
- Phone/WhatsApp and map actions remain inactive pending hospital verification.
