# Tawde Hospital — Project Master Brief

**Project status:** Stage 4 of 5 complete — appointment enquiry, contact, location, FAQ and patient-information sections.
**Repository:** existing Mane Hospital Next.js project, edited in place (no new project or folder created).
**Project directory:** `/Users/parthshivprasadadale/Documents/tawde-hospital-website`

This document is the permanent source of truth for the four remaining development
stages. Internal verification notes in this file are **not public website content**
and must not be rendered on public-facing pages.

---

## 1. Hospital and doctor — authoritative facts

### Hospital

| Field | Value |
| --- | --- |
| Hospital name | Tawde Hospital |
| Address | Dongargaon Road, Hadgaon, District Nanded, Maharashtra, India – 431712 |
| Public hospital phone | +91 93594 53235 |
| Map coordinates | Latitude 19.49438, Longitude 77.65354 |
| ABDM Health Facility Registry ID | HFR-IN2710093777 |

### Doctor

| Field | Value |
| --- | --- |
| Full name | Dr. Pradip Hanumantrao Tawde |
| Professional name | Dr. Pradip Tawde |
| Speciality | Pulmonology / Chest Physician |
| Qualifications | MBBS – 2000; Diploma in Tuberculosis Diseases – 2002 |
| Medical registration | Maharashtra Medical Council |
| Registration number | 2000041976 |
| Registration date | 7 April 2000 |
| Languages listed | Marathi, Hindi and English |

---

## 2. Additional information and verification status

The following points require direct confirmation before publication. They are
recorded here for internal tracking only and must not appear as public claims
until confirmed.

- Public directories list approximately **24–26 years of overall experience**;
  direct confirmation is required.
- Practo lists **19 years of specialist experience**; confirmation is required.
- The **exact qualification institutions** and the **diploma abbreviation**
  require confirmation.
- **Consultation fees conflict** between **₹120** and **₹250** across third-party
  listings; confirmation is required.
- **Hospital timings** require direct confirmation.
- **Current facilities and bed capacity** require confirmation.
- **WhatsApp availability** requires confirmation.
- **Reviews** must not be presented as verified hospital testimonials without
  approval.
- Publication of the doctor photograph requires the doctor's approval and
  compliance with applicable Indian medical-professional communication rules
  (see §6).

### Pending verification checklist

- [ ] Confirm overall and specialist experience figures.
- [ ] Confirm exact qualification institutions and diploma abbreviation.
- [ ] Confirm consultation fee (₹120 vs ₹250 and any other categories).
- [ ] Confirm hospital timings / OPD schedule.
- [ ] Confirm current facilities and bed capacity.
- [ ] Confirm WhatsApp availability and number.
- [ ] Obtain approval before publishing any patient reviews or testimonials.
- [ ] Obtain/retain written approval for the doctor photograph publication and
      confirm compliance with applicable medical-professional communication rules.
- [ ] Confirm all remaining copy and factual claims before Stages 2–5 publication.

---

## 3. Asset register (Stage 1)

All active image paths are centralised in `src/lib/site.ts` under
`export const assets`. Components must reference that configuration rather
than duplicating hard-coded paths.

| Asset | Active path | Format / dimensions | Treatment and use |
| --- | --- | --- | --- |
| Tawde Hospital master logo | `public/images/tawde-hospital-logo.png` | PNG, 1536×1024, RGBA with transparency | Supplied Tawde logo, bytes preserved. Authoritative brand artwork. Used in desktop header, mobile menu, footer, Open Graph/Twitter metadata and JSON-LD. Rendered with `object-contain`, original aspect ratio and original colours. |
| Tawde Hospital emblem | `public/images/tawde-hospital-emblem.png` | PNG, 588×447, RGBA | Derived direct crop of the master logo's emblem region (no recolouring, stretching or recreation). Used for compact card badges and non-photographic fallback panels. |
| Dr. Pradip Tawde photograph | `public/images/doctor-pradip-tawde.jpg` | Actual payload PNG, 1278×1230; `.jpg` extension kept as supplied | Supplied original photograph, bytes untouched. Used in the existing hero arch portrait and Doctor-profile directory card. Focal point configured via `assets.doctorPortrait.objectPosition` (`50% 18%`). No filters, face edits, clothing changes or generated imagery. |
| Website design reference | `design-reference/tawde-reference-homepage.webp` | Actual payload JPEG, 1536×1024; `.webp` extension kept as supplied | **Design reference only — never rendered on the public website.** Local visual guide for upcoming stages. |
| Favicon | `src/app/icon.png` | PNG, 128×128 | Derived from the Tawde emblem on a cream rounded square; replacing the old Mane icon. |
| Apple touch icon | `src/app/apple-icon.png` | PNG, 180×180 | Derived from the Tawde emblem on a cream square; replacing the old Mane icon. |

SHA-256 checksums (state at Stage 1 completion):

```text
bd82f031d821534fbe17ea0ec30fda452ee27538c429594dc3db542d1f87b668  public/images/tawde-hospital-logo.png
5a6be2a525109d61de30fb71fc84d3ee61c41ab854b7d93f4fba358deaebe583  public/images/tawde-hospital-emblem.png
8ed23a25351a40f2d714cfed623d1961f3c62fed0295b0c845968ebdadda0db5  public/images/doctor-pradip-tawde.jpg
719bf8c753ca03436c2a14ef2e7eba45901c7b3901b15d673c336cbffca07f66  design-reference/tawde-reference-homepage.webp
6ddddee989943c352a2f180f20f8e43e6f752c70be1a921acab669d6e03db84f  src/app/icon.png
097249dbcf93b842ae23d735be537916006dfe5abe6f9ba3b86ca2155b29614b  src/app/apple-icon.png
```

### Old Mane Hospital asset handling

Original Mane Hospital image assets were removed from active public use and
preserved outside `public/` in `archive/mane-hospital/` for recovery:

- `archive/mane-hospital/hospital-logo.png`
- `archive/mane-hospital/mane-logo-display.png`
- `archive/mane-hospital/mane-logo-emblem.png`
- `archive/mane-hospital/og-image.png`
- `archive/mane-hospital/doctor-dhananjay.jpg`

None of these files are referenced by active public components or served from
`public/`. Old `MANE_PROJECT_BRIEF.md` and `README.md` remain as historical
documentation.

---

## 4. Website design reference

**Location:** `design-reference/tawde-reference-homepage.webp`
(actual payload JPEG, 1536×1024, kept at the supplied `.webp` path).

This is the main visual guide for the upcoming website transformation. It is
not public website content and must not be imported, served from `public/`, or
rendered on any page.

Future stages should use it as the primary reference for:

- Header composition.
- Hero proportions.
- Logo placement.
- Typography.
- Image positioning.
- Button styling.
- Information strip.
- Spacing and visual hierarchy.

---

## 5. Stage boundaries and roadmap

This transformation is split into five stages. Stage 1 (this stage) covered only
existing-project inspection, Tawde image asset integration, logo replacement,
doctor photograph replacement, reference image storage, favicon and metadata
image updates, central asset configuration, asset verification, and creation of
this brief.

Stage 1 deliberately did **not** perform the visible content transformation:
existing copy, descriptions, services, contact/appointment/location/FAQ content
and layout remain for later stages.

- **Stage 1 — Image assets and brand asset migration:** complete.
- **Stage 2 — Core identity and homepage transformation:** complete.
- **Stage 3 — Doctor profile, services and hospital information:** complete (brand colour transformation to soft healthcare-blue palette, Doctor Profile section, Medical Services section, navigation integration).
- **Stage 4 — Contact, appointment, location, FAQ and supporting sections:** complete (Appointment Enquiry panel, header Appointment Enquiry CTA, Contact section, Location section with coordinates-based Google Maps, FAQ accordion, Patient Information section, footer refinement).
- **Stage 5 — Final content, SEO, accessibility, verification and launch readiness:** upcoming.

---

## 6. Doctor photograph publication requirement

The supplied photograph of Dr. Pradip Tawde is displayed unaltered in a
restrained, factual presentation. It must be used only with the doctor's
approval and in a manner compliant with applicable Indian medical-professional
communication rules. Do not turn the photograph into an aggressive promotional
advertisement, and do not alter the doctor's facial identity, facial structure
or clothing or replace the photograph with stock/generated imagery.

Display remains configurable through the existing environment flags:

- `NEXT_PUBLIC_PORTRAIT_APPROVED=false` — hides the hero arch portrait and
  restores the brand-led non-photographic panel.
- `NEXT_PUBLIC_DOCTOR_PORTRAIT_APPROVED=false` — hides the Doctor-profile photo
  and restores the non-photographic placeholder.
- `NEXT_PUBLIC_DOCTOR_REGISTRATION_PUBLISHED` — remains `false` by default
  until registration details are verified for publication.

**Publication approval status: pending.** Written approval from Dr. Pradip
Tawde / Tawde Hospital should be retained on file before launch; if approval is
not on file or is withdrawn, set the portrait flags to `false`.

---

## 7. Theme preservation rule

All five development stages must preserve the approved website theme once it is
established. Stage 1 did not introduce a new colour palette, fonts, layout or
redesign; the existing technical foundation and tokens were retained. Any theme
approved from the design reference in a later stage becomes locked and must be
carried consistently through all remaining stages.

---

## 8. Tawde Hospital design tokens (locked theme)

The Tawde Hospital visual identity was established in Stage 2 from the supplied
Tawde Hospital logo and the design reference (`design-reference/tawde-reference-homepage.webp`,
local-only, never rendered publicly). Per the theme preservation rule, this
theme is locked and every remaining stage must reuse these exact tokens — no
independent redesigns.

### Colour system

Surya-style soft healthcare-blue and white palette. Deep medical blue primary,
deep navy headings, a brighter complementary secondary blue, very pale section
backgrounds, clean white surfaces and subtle blue-grey borders. The inherited
Mane crimson (`#c8102e`) is retired from all ordinary public UI branding and
decorative elements.

| Token | Value | Use |
| --- | --- | --- |
| `--color-primary` | `#0867a9` | Deep medical blue — brand primary, primary buttons, active links |
| `--color-primary-strong` | `#07598b` | Primary button hover |
| `--color-primary-deep` | `#102b43` | Deep text, theme color |
| `--color-navy` | `#102b43` | Headings, strong text hierarchy |
| `--color-ink` | `#16324c` | Body text |
| `--color-muted` | `#5b758c` | Captions, labels, helper text |
| `--color-accent` | `#1a82bd` | Brighter complementary blue — small highlights |
| `--color-accent-strong` | `#156ea3` | Accent hover |
| `--color-sky` | `#1a82bd` | Decorative glows only |
| `--color-cream` | `#ffffff` | Clean white surface |
| `--color-mist` | `#f2f7fc` | Very pale section background |
| `--color-tint` | `#eaf3fa` | Icon-badge surface |
| `--color-blush` | `#eaf3fa` | Soft blue accent surface |
| `--color-line` | `#dce8f2` | Subtle blue-grey borders |
| `--color-line-blue` | `#dce8f2` | Icon-badge rings |

### Shadows and motion

`--shadow-header`, `--shadow-cta-blue`, `--shadow-panel`, `--shadow-portrait`,
`--shadow-float`; animations `fade-in`, `drawer-in`, `rise-in`, `float-soft`
(unchanged from Stage 1).

### Typography

- Headings: **Fraunces** (serif), elegant display scale.
- Body: **Manrope** (sans-serif), highly readable.

### Breakpoints

- `--breakpoint-xs`: 23.75rem (380px)
- `--breakpoint-nav`: 75rem (1200px) — desktop navigation switch

### Usage rules

- Primary actions use `--color-primary` (medical blue); never crimson.
- Accent is a complementary blue — small highlights only, never dominant surfaces.
- Hero surface: clean white with pale blue washes.
- Section backgrounds: very pale blue (`#f2f7fc`) for calm separation.
- Cards and content surfaces: clean white (`#ffffff`).
- Borders: subtle blue-grey (`#dce8f2`).
- Logo rendered with `object-contain`, original aspect ratio and colours.
- Semantic red is preserved only for genuine error messages, validation errors,
  warnings or destructive actions — never for ordinary branding.

### Publication safeguards (internal, not public content)

- ABDM Health Facility Registry ID `HFR-IN2710093777` stays internal — not displayed on the homepage.
- Map coordinates `19.49438, 77.65354` are research data; a coordinates-based
  Google Maps directions URL (no API key, no Place ID) is used, but a map pin
  should not be published until the hospital confirms positional accuracy.
- Doctor photograph publication is flag-driven (`NEXT_PUBLIC_PORTRAIT_APPROVED`; `true` in this environment means approval is recorded — keep written approval on file before launch).
- WhatsApp buttons are disabled by default (`whatsappEnabled: false`) — enabled only after hospital confirms WhatsApp availability.
- Years of experience, registration details and qualification institutions are not published pending confirmation.
- Medical services/facilities (tests, equipment, ICU, emergency, oxygen, etc.) are not claimed; only listed pulmonology/respiratory consultation areas are published, pending hospital confirmation.
- Appointment Enquiry: no backend submission channel is configured, so no form
  that pretends to submit is rendered. The public telephone number
  (`tel:+919359453235`) is the primary enquiry action; visitors are told an
  enquiry does not confirm a booking. A working submission channel (email /
  WhatsApp / API) must be supplied by the hospital before a functional form can
  be added.

---

## 9. Technical foundation

- Next.js 16.5.3 App Router project, React 19, TypeScript, Tailwind CSS 4.
- Existing components, responsive layouts, tokens and reusable functionality
  preserved.
- Central asset configuration: `src/lib/site.ts` → `assets`.
- No new dependencies or framework changes were introduced in Stage 1.
- Verification commands: `npx tsc --noEmit`, `npm run lint`, `npm run build`.
- Repository remote and deployment were not modified; nothing was pushed or
  deployed.
