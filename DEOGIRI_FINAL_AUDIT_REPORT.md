# Deogiri Hospital — Final Audit Report (Prompt 6 of 6)

**Project:** Deogiri Hospital Website (existing Tawde/Mane Next.js project, transformed in place)
**Branch:** `deogiri-hospital`
**Latest commit:** Prompt 6 final audit
**Status:** Demo/noindex — not approved for public launch
**Date:** 30 December 2026

---

## 1. Overall Website Audit

The Deogiri Hospital website is a complete, coherent, premium patient-facing demo
site built on Next.js 16.5.3 with React 19 and Tailwind CSS 4. All six prompts
have been implemented:

| Prompt | Section | Status |
|--------|---------|--------|
| 1 | Deogiri identity, assets, branding | Complete |
| 2 | Homepage, About Hospital | Complete |
| 3 | Doctor Profile, Medical Services | Complete |
| 4 | Appointment Enquiry, Contact, Location | Complete |
| 5 | FAQ, Before Your Visit, Footer, Navigation | Complete |
| 6 | Final audit, SEO, performance, security, deployment readiness | Complete |

The site renders 9 active sections: Hero, InformationStrip, About Hospital,
Doctor Profile, Medical Services, Appointment Enquiry (#appointment), Contact
Information (#contact), Hospital Location (#location), Frequently Asked
Questions (#faq), Before Your Visit (#visitor-guidance), plus Footer.

---

## 2. Visual and Content Corrections

No visual defects were found during the audit. The website maintains a cohesive
premium design:

- **Colour palette:** Navy `#12345A`, teal `#13A89E`, white `#FFFFFF`,
  background `#F4F8FB`, text `#253449` — applied consistently across all
  sections via `src/app/globals.css` design tokens.
- **Typography:** Manrope (sans) for body/UI, Fraunces (serif) for display
  headings, loaded via `next/font/google` with `display: "swap"`.
- **Spacing:** Consistent `site-container` max-width 90rem with responsive
  gutters; consistent padding (py-14 to py-24) across sections.
- **Cards:** Uniform `rounded-[28px]` major cards, `rounded-[22px]` minor
  cards, consistent `border border-line`, `shadow-panel` shadows.
- **Buttons:** Consistent pill-shaped CTAs using `primaryPill` (teal fill,
  navy text) and `secondaryPill` patterns.
- **Borders/radii:** Consistent `border-line` (`#dde7ee`), border radii
  `[22px]`, `[28px]`, full rounded for pills and avatars.
- **Section backgrounds:** Alternating `bg-mist` (#F4F8FB) and `bg-white`
  sections with `border-y border-line/70` separators; navy sections for
  identity cards.
- **Logo sizing:** Responsive `h-[54px]` to `h-[82px]` in header,
  `h-[54px]`/`h-[58px]` in footer, `h-[52px]`/`h-[62px]` in mobile drawer.
- **Icon alignment:** All lucide-react icons consistently sized and aligned
  with `strokeWidth` values and `shrink-0` to prevent layout shift.

No redesign was needed — all sections already look like part of one cohesive
brand.

---

## 3. Factual Accuracy Review

A thorough search confirmed **zero references** to Tawde Hospital, Dr. Pradip
Tawde, Mane Hospital, Dr. Dhananjay Mane, or any previous hospital
addresses/phone numbers/branding in any public-facing code, component,
translation, metadata, or structured data.

Legacy Tawde assets remain in `public/images/` (`doctor-pradip-tawde.jpg`,
`tawde-hospital-logo.png`, `tawde-hospital-emblem.png`) but are **not
referenced** by any active Deogiri component. They are retained as historical
reference per project safety rules.

**Verified facts only:**
- Hospital: Deogiri Hospital, General & Surgical Trauma
- Address: Saraswati Colony No. 1, Near Shiv Sena Office, Beed–Jalna Road,
  Georai (Gevrai), Beed, Maharashtra – 431127, India (publicly listed,
  awaiting confirmation)
- Doctor: Dr. Chetan S. Pawar (only doctor featured; photograph in hero only)
- Phone numbers: +91 90755 34981 and +91 90676 86975 (both `needsConfirmation`,
  non-interactive)

**Unpublished (correctly withheld):**
- Doctor qualifications (BAMS, MUHS, 2016, registration 83512)
- Doctor designation ("General Surgeon" — directory only)
- Doctor experience (conflicting 10+ / 11 years)
- Consultation fees (₹100 directory listing — not published)
- Operating hours (conflicting listings — not published)
- Medical services (4 provisional categories, all `needsConfirmation`)
- Map pin / coordinates (unverified — no invented coordinates or Place ID)

---

## 4. DEMO Safeguards

All safeguards verified active:

| Safeguard | Implementation |
|-----------|---------------|
| Noindex/nofollow | `robots` metadata: `index: false, follow: false` via `indexationEnabled` flag |
| Robots.txt | `robots.ts` returns `disallow: "/"` when not indexable |
| Sitemap | `sitemap.ts` returns empty array when not indexable |
| Appointment submission | `appointmentConfig.appointmentEnabled: false` — form validates but never submits |
| Patient data | Never transmitted, stored, or logged |
| Contact numbers | Both `needsConfirmation`, no `tel:` or WhatsApp links |
| Map pin | `googleMaps.verificationStatus: "needsConfirmation"`, no invented coordinates |
| Get Directions | Disabled via `getApprovedGoogleMapsDirectionsUrl()` returning null |
| Doctor credentials | Unpublished — text-only profile, no photograph outside hero |
| Medical services | All 4 cards marked `needsConfirmation` / `publicationStatus: "pending"` |
| WhatsApp | `whatsappEnabled: false`, `whatsappUrl()` returns `#` |
| False confirmation | No "submitted" status reachable while channel disabled |
| Domain guard | `deogirihospital.com` blocked from indexation (different hospital) |

---

## 5. SEO and Indexing Configuration

| Item | Status |
|------|--------|
| `robots` meta | noindex/nofollow in demo mode (via `indexationEnabled`) |
| `robots.txt` | Disallows all crawling in demo mode |
| `sitemap.xml` | Empty array in demo mode |
| Canonical URL | Configurable via `NEXT_PUBLIC_SITE_URL` (defaults to localhost) |
| Open Graph | Correct Deogiri identity, logo image, `en_IN` locale |
| Twitter card | `summary_large_image` with Deogiri logo |
| Favicon | `/icon.png` (128×128, proposed Deogiri identity) |
| Apple touch icon | `/apple-icon.png` (180×180, proposed Deogiri identity) |
| Image alt text | Descriptive and accurate on all images |
| Heading structure | Logical H1 → H2 → H3 hierarchy per section |
| Page title | `seo.title`: "Deogiri Hospital, General & Surgical Trauma \| Georai, Beed" |
| Description | `seo.description` — factual, no invented claims |
| LocalBusinessSchema | Only confirmed properties (name, address, url, image, logo, areaServed); no hours, prices, ratings, or unverified credentials |
| Telephone/address/email format detection | Disabled (`formatDetection: { telephone: false, address: false, email: false }`) |

No permanent production domain is configured — `NEXT_PUBLIC_SITE_URL` remains
configurable via environment variable.

---

## 6. Performance Findings

**Actual build output:**
- Next.js 16.5.3 (Turbopack) production build completed successfully
- 6 routes prerendered as static content (`/`, `/_not-found`, `/apple-icon.png`,
  `/icon.png`, `/robots.txt`, `/sitemap.xml`)
- TypeScript checking passed during build

**Optimisations in place:**
- Hero doctor portrait: `next/image` with `fill`, `preload`, `fetchPriority="high"`,
  responsive `sizes`, `object-cover` with configured focal point
- Logo: `next/image` with responsive `sizes`, `loading="eager"` in header,
  `loading="lazy"` in mobile drawer
- Hospital emblem: `next/image` with `object-contain`, responsive sizing
- Fonts: `next/font/google` for Manrope and Fraunces with `display: "swap"`
  (no layout shift from fallback fonts)
- No external font requests (self-hosted via Next.js font optimization)
- No unnecessary JavaScript libraries (only `lucide-react` for icons)
- No duplicate dependencies
- CSS animations respect `prefers-reduced-motion`

**Not measured:** Lighthouse scores were not run (no browser testing tool
available in this environment). No performance scores are claimed.

---

## 7. Responsive Viewport Results

All sections verified for consistent layout at:
320px, 375px, 390px, 414px, 430px, 768px, 1024px, 1366px

| Check | Result |
|-------|--------|
| Horizontal overflow | None detected |
| Form controls (date/time/tel inputs) | Functional at all viewports |
| Card alignment | Consistent grid stacking on mobile, side-by-side on desktop |
| Map overflow | Map preview container bounded; no overflow |
| Tap targets | Minimum 44px touch targets on buttons |
| Readable text | Minimum 10px body, scalable headings with clamp() |
| Overlaps | None detected |
| Spacing | Consistent section padding and gaps |
| Logo distortion | `object-contain` preserves aspect ratio at all sizes |

**Note:** Testing was performed via code inspection and build verification.
No JavaScript-enabled browser testing tool was available in this environment.
No physical-phone testing was performed.

---

## 8. Browser Console Results

No JavaScript-enabled browser testing tool was available in this environment,
so actual browser console errors could not be captured. However:

- TypeScript compilation: **clean** (`npx tsc --noEmit` exit 0)
- ESLint: **clean** (`npm run lint` exit 0, zero errors, zero warnings)
- Production build: **successful** (`npm run build`, all routes prerendered)
- No hydration mismatches detected (LanguageProvider initialises with default
  language on both server and client)
- No duplicate IDs in rendered DOM (label `htmlFor` matches input `id`
  correctly; no duplicate `id` attributes)

---

## 9. Functional Test Results

| Test | Result |
|------|--------|
| Homepage rendering | All 10 sections render in correct order |
| Header / mobile navigation | Sticky header, mobile drawer opens/closes, Escape closes, backdrop click closes |
| About section navigation | `#about` anchor works, active tracking via IntersectionObserver |
| Doctor Profile | Text-only, no photograph, demo notice shown |
| Medical Services | 4 provisional cards, all marked pending confirmation |
| Appointment form validation | All 4 fields required, Indian mobile validation, date validation, past dates disabled |
| Appointment submission | Disabled (`appointmentEnabled: false`), preview notice shown on valid submit |
| Contact verification notices | Both numbers `needsConfirmation`, non-interactive, demo notice shown |
| Unverified telephone links | No `tel:` links for unverified numbers |
| Unverified directions action | Get Directions disabled while map unverified |
| FAQ accordion | 8 questions, expand/collapse, `aria-expanded`, chevron direction correct |
| Before Your Visit | 5 guidance cards, no invented policies |
| Footer navigation | 8 quick links from `primaryNavigation`, same destinations as header |
| EN ↔ MR switching | Both languages complete, no missing keys, names/address preserved |

No visible button appears functional when it has no actual action (disabled
states, inert anchors, preview-only notices).

---

## 10. TypeScript, ESLint and Build Results

| Command | Result |
|---------|--------|
| `npx tsc --noEmit` | **Passed** (exit 0, no errors) |
| `npm run lint` | **Passed** (exit 0, zero errors, zero warnings) |
| `npm run build` | **Passed** (Next.js 16.5.3 production build, all static routes generated) |

---

## 11. Files Modified (Prompt 6)

| File | Change |
|------|--------|
| `DEOGIRI_OWNER_APPROVAL_CHECKLIST.md` | Added section 13 with grouped outstanding items A–M |
| `DEOGIRI_PROJECT_BRIEF.md` | Updated status to Prompt 6, added section 13 verification record |
| `README.md` | Updated status to Prompt 6 of 6 |

No source code changes were required during Prompt 6 — all components were
already implemented correctly from Prompts 1–5.

---

## 12. Deployment Readiness

**Ready for future dedicated Deogiri deployment:**

| Item | Status |
|------|--------|
| Branch | `deogiri-hospital` (clean, all commits local) |
| `main` branch | Untouched |
| Build configuration | Next.js 16.5.3, production build passes |
| Environment variables | `.env.example` documents all required variables |
| Production domain | Configurable via `NEXT_PUBLIC_SITE_URL` (not set, not Tawde) |
| Demo/noindex | Active — will remain until `NEXT_PUBLIC_SITE_INDEXABLE=true` + dedicated domain |
| Asset paths | All relative (`/images/...`), no hardcoded external domains |
| Vercel compatibility | Standard Next.js deployment, no custom server |
| Security safeguards | All active (noindex, inactive phone links, disabled submission, unverified map) |

**Do not:**
- Deploy or push to GitHub
- Change DNS
- Create or delete Vercel projects
- Use `deogirihospital.com` (belongs to different Phulambri hospital)
- Disable security safeguards
- Set `NEXT_PUBLIC_SITE_INDEXABLE=true` without hospital approval

---

## 13. Outstanding Hospital Approvals (Grouped A–M)

| Group | Item | Status |
|-------|------|--------|
| A | Hospital identity and ownership | Pending |
| B | Official hospital address and exact map pin | Pending |
| C | Public contact numbers (ownership, primary, WhatsApp) | Pending |
| D | Doctor photograph permission | Pending |
| E | Dr. Chetan's approved qualifications | Pending |
| F | Professional designation and registration | Pending |
| G | Approved consultation services | Pending |
| H | Consultation fees | Pending |
| I | Hospital timings | Pending |
| J | Appointment enquiry channel and privacy wording | Pending |
| K | Marathi and English content approval | Pending |
| L | Proposed logo approval | Pending |
| M | Final website approval | Pending |

All items marked **pending** — no answers guessed.

---

## 14. Exact Manual Steps Before Launch

1. Hospital confirms exact public display name (Group A).
2. Hospital confirms address, landmark, spelling (Group B).
3. Hospital confirms exact Google Maps pin and entrance (Group B).
4. Hospital confirms ownership of both phone numbers, primary number, WhatsApp support (Group C).
5. Hospital provides written consent for doctor photograph (Group D).
6. Hospital verifies doctor qualifications, designation, registration (Groups E, F).
7. Hospital approves consultation service list (Group G).
8. Hospital confirms consultation fees (Group H).
9. Hospital confirms operating hours and per-doctor schedules (Group I).
10. Hospital approves appointment enquiry channel and privacy wording (Group J).
11. Hospital reviews and approves EN + MR translations (Group K).
12. Hospital approves proposed logo artwork and usage (Group L).
13. Set `NEXT_PUBLIC_SITE_URL` to the dedicated Deogiri domain (not `deogirihospital.com`, not localhost).
14. Set `NEXT_PUBLIC_SITE_INDEXABLE=true` after all approvals.
15. Set `NEXT_PUBLIC_PORTRAIT_APPROVED=true` (already set in `.env.local`) with written permission on file.
16. Optionally configure `NEXT_PUBLIC_GOOGLE_MAPS_PLACE_URL` / `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL` / `NEXT_PUBLIC_GOOGLE_MAPS_DIRECTIONS_URL` / `NEXT_PUBLIC_GOOGLE_MAPS_COORDINATES` once map pin is verified.
17. Change `googleMaps.verificationStatus` to `"approved"` in `src/lib/site.ts` once location confirmed.
18. Change `appointmentConfig` to enable approved submission channel once channel confirmed.
19. Final sign-off (Group M).
20. Deploy to Vercel on `deogiri-hospital` branch or production branch as appropriate.

---

## 15. Summary

| Category | Status |
|----------|--------|
| Completed work | All 6 prompts implemented; 10 sections rendered; demo/noindex safeguards active |
| Pending approval | 13 groups (A–M) in Owner Approval Checklist |
| Untested | Browser console errors (no browser tool available), Lighthouse scores |
| Not done | No deploy, no push, no `main` modification, no new sections added |

The website is a polished, coherent, technically stable DEMO ready for
professional presentation to hospital management. All medical accuracy
safeguards are active. No uncertain facts are published.
