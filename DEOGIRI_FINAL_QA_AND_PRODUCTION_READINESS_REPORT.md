# Deogiri Hospital — Final QA & Production Readiness Report

**Branch:** `deogiri-hospital`  
**Commit:** (created locally after this report)  
**Date:** 30 December 2026  
**Status:** Functionally complete for hospital final review — pending hospital confirmation on map/credentials

---

## 1. Current-state audit (completed)

- Active branch confirmed as `deogiri-hospital`; working tree clean before edits.
- `git status` clean; 18 commits ahead of `origin/main` (Prompt 1 work preserved).
- Inspected latest commits and `DEOGIRI_PREMIUM_DESIGN_REFINEMENT_REPORT.md`.
- Inspected all page components and shared utilities: Header, Navigation, Hero, HeroButtons, DoctorPortrait, InformationStrip, About, DoctorProfile, MedicalServices, AppointmentEnquiry, Contact, Location, FAQ, BeforeYourVisit, Footer, LanguageSwitcher, ResponsiveMobileMenu, Logo, SectionHeader.
- Confirmed Prompt 1 premium composition preserved: hero with doctor photograph, floating information cards, navy/teal identity.
- No reset, no `main` changes, no Tawde/Mane project changes, no push, no deploy.

---

## 2. Functional fixes applied (5 files)

### `src/lib/site.ts` — Google Maps address-based (critical)
- The Place ID `ChIJS9yrybzZ2jsRh-H-7_6vo6Y` and Plus Code `7Q62+7M6` are treated as **candidate identifiers only**, NOT independently verified.
- All Google Maps links (search, directions, embed) are now **address-based** — no `place_id`, no `destination_place_id`, no invented coordinates/fallback pins.
- `googleMaps.verificationStatus` changed from `"approved"` to `"needsConfirmation"`.
- Embed URL is address-based (`https://www.google.com/maps/search/?output=embed&q=...`) — works without an API key.
- This prevents the map from resolving to Sub District Hospital, Georai or any unrelated listing.

### `src/components/location/LocationSection.tsx`
- Removed "Verified on Google Maps" label and note (the pin is not verified).
- Map preview panel now describes an address-based map; exact-entrance confirmation left to the hospital.
- Get Directions remains exclusively in the Location section.

### `src/components/layout/ResponsiveMobileMenu.tsx` + `src/components/layout/Header.tsx`
- Added `exclude` prop; FAQ excluded from mobile menu (FAQ lives only in the footer).
- Mobile menu opens/closes, closes after navigation, supports keyboard (Escape, focus trap), accessible labels, no overlapping buttons, no horizontal overflow.

### `src/lib/translations.ts`
- Fixed contradictory Contact demo text: now states the approved number is active for calls/WhatsApp; other directory numbers await confirmation (previously said all numbers inactive).
- Added English + Marathi address-based map translations (`locationMapPendingBadge`, `locationMapPending`, `locationMapPendingDetail`, `locationDirectionsNote`, `locationVerifiedNote`).
- No raw translation keys render publicly.

---

## 3. Section-by-section audit

| Section | Status | Notes |
|---|---|---|
| Header / Navigation | ✅ | All links correct; FAQ excluded from header & mobile; Get Directions absent; sticky header with scroll-padding; active-section tracking |
| Hero | ✅ | Hospital name, "General & Surgical Trauma", Georai/Beed location, Call Hospital (`tel:+919067686975`), About Hospital (`#about`), public contact number; doctor photo exactly once; floating info card |
| Information Strip | ✅ | Four factual cards (Hospital, Associated Doctor, Hospital Information, Location) |
| About Hospital | ✅ | Correct address, designation, location summary; no doctor photo duplication |
| Doctor Profile | ✅ | Dr. Chetan S. Pawar name consistent; hospital association clean; no permission-pending/draft wording; no image; no invented credentials |
| Medical Services | ✅ | Four factual categories only; no unverified ICU/NICU/OT/ambulance/beds claims |
| Appointment Enquiry | ✅ | Mobile validation `/^[0-9]{10}$/`; WhatsApp message from actual values; patient-controlled send; no storage |
| Contact | ✅ | Approved number `+91 90676 86975` as tel: and wa.me links; no contradictory "number not active" messages |
| Location | ✅ | Correct name/address; address-based Google Maps; one Get Directions button; Open in Google Maps link |
| FAQ | ✅ | 8 questions, accessible accordion, keyboard nav; not in header nav; footer link present |
| Before Your Visit | ✅ | Factual, readable; no DEMO wording; no unsupported requirements; no Diabetes Care section |
| Footer | ✅ | Quick links, location, logo; FAQ link present |

---

## 4. Appointment validation test results

Tested via real browser (Chromium, headless):

| Test | Result |
|---|---|
| Empty mobile | ❌ Error shown: "Please enter a mobile number." / "कृपया मोबाईल क्रमांक प्रविष्ट करा." |
| 9 digits | ❌ Error shown: 10-digit validation |
| 11 digits | ✅ Trimmed to 10 digits (`maxLength={10}`) |
| Alphabetic input | ✅ Rejected (non-numeric stripped on input) |
| Special characters | ✅ Stripped on input |
| 10 valid digits | ✅ Accepted; no error on submit |
| Pasted mixed input | ✅ Non-digits stripped; only digits retained |
| Numeric keyboard | ✅ `type="tel"`, `inputMode="numeric"`, `pattern="[0-9]{10}"` |
| Validation on submission | ✅ Re-run before WhatsApp URL generation |
| Data preserved on failure | ✅ State retained; field focused |

**Validation regex:** `/^[0-9]{10}$/`  
**Error message:** "Please enter a valid 10-digit mobile number." (Marathi: "कृपया वैध १० अंकी भारतीय मोबाईल क्रमांक प्रविष्ट करा.")

---

## 5. WhatsApp message-generation test results

- Destination: `919067686975` (approved main number).
- Message built from actual entered values (not hardcoded).
- Includes: greeting, enquiry intent, Patient Name, Patient Mobile Number, Preferred Date, Preferred Time, closing, hospital name/designation.
- Empty optional fields omitted; required fields guaranteed present (validation runs first).
- `encodeURIComponent` used; line breaks and punctuation preserved.
- WhatsApp not auto-sent: patient opens `window.open(url, "_blank")`, reviews, taps Send themselves.
- No "appointment confirmed" claim; no local/session storage; no backend submission.
- Message language follows current site language (EN/मराठी).

---

## 6. Phone-link verification

All active call/WhatsApp actions use `+91 90676 86975` (`tel:+919067686975`, `wa.me/919067686975`):

| Location | Verified |
|---|---|
| Homepage Call Hospital button | ✅ `tel:+919067686975` |
| Homepage public contact number link | ✅ `tel:+919067686975` |
| Contact section approved number | ✅ `tel:+919067686975` + `wa.me/919067686975` |
| Footer phone link | — footer intentionally has no phone action (by design) |
| Appointment WhatsApp destination | ✅ `wa.me/919067686975` |

No Tawde/Mane number; unconfirmed alternative `+91 90755 34981` retained only as a non-interactive, non-primary directory listing marked `needsConfirmation` and `publicActionEnabled: false`.

---

## 7. Google Maps destination & embed verification

- Map links are **address-based** (Place ID not bound): `https://www.google.com/maps/dir/?api=1&destination=<full address>`.
- Verified via browser: directions href contains `google.com/maps/dir`, does NOT contain `place_id` or `destination_place_id`.
- Get Directions count on page: exactly **1** (Location section only). Absent from header and mobile menu.
- Embed: address-based `output=embed` iframe — works without an API key.
- **Blocker:** An Embed API key is still required for a fully verified Place-ID pin / Places details. Until the hospital independently verifies the Place ID, the address-based map is used and is clearly labelled as not a verified entrance pin. The hospital must confirm the exact entrance.

---

## 8. Doctor profile verification

- Name: Dr. Chetan S. Pawar (consistent).
- Hospital association: Deogiri Hospital, Georai (Gevrai), Beed — clean presentation.
- No permission-pending, draft-preview, or unverified-credential wording.
- No duplicate doctor profile.
- Doctor photograph appears exactly once (homepage hero only); not in Doctor/About/services/footer.
- No invented qualifications, registration number, specialist title, experience, or awards.

---

## 9. English/Marathi verification

- Tested both languages via real browser; language switcher works without reload; `html` lang updates (`en-IN`/`mr-IN`).
- No raw translation keys (`navFAQ`, `appointmentDemo`, `contactDemo`) appear publicly.
- Marathi copy uses Devanagari; no truncated words observed at tested viewports.
- No mixed English/Marathi where unintended.
- Language switching does not lose form input (form state is client-side; language is independent).
- Existing translation architecture preserved.

---

## 10. Accessibility improvements

- Semantic heading hierarchy (h1 hero → h2 sections → h3 cards).
- Native `<button>` for accordions with `aria-expanded`/`aria-controls`; `<a>` for links; `tel:`/`wa.me` links.
- Skip link, visible focus states (`:focus-visible`), sticky header with `scroll-padding-top`.
- Doctor photograph alt: "Portrait of Dr. Chetan S. Pawar"; logo alt on logo.
- Form labels with `htmlFor`; error messages associated via `aria-describedby`/`role="alert"`/`aria-invalid`.
- Iframe has `title`.
- Language selector: `role="group"`, `aria-label`, `aria-pressed`, keyboard-accessible buttons.
- Mobile dialog: `role="dialog"`, `aria-modal`, focus trap, Escape closes, focus restore.
- No redundant ARIA on natively semantic controls.

---

## 11. Performance improvements

- Doctor portrait: `preload`, `fetchPriority="high"`, responsive `sizes`, lazy-loading not needed (above-fold, high priority).
- Logo: `next/image` with `sizes`, eager in header/footer.
- Emblems/icons via `next/image` with explicit width/height (no layout shift).
- No duplicate image downloads; doctor image loaded once.
- No unused CSS/dead dependencies removed (none identified as safe to remove); no unnecessary client-side JS added.
- Fonts: Fraunces + Manrope via `next/font/google` (self-hosted, no duplicate downloads).
- No whole-page scaling or fixed heights that clip content.

---

## 12. SEO metadata changes

No metadata changes were required — existing configuration is accurate:

| Field | Value |
|---|---|
| Title | `Deogiri Hospital, General & Surgical Trauma | Georai, Beed` |
| Description | Accurate hospital description (Georai, Beed, Maharashtra) |
| Canonical | `/` (siteUrl from NEXT_PUBLIC_SITE_URL, localhost in dev) |
| Open Graph | title, description, logo image |
| Robots | **noindex** (demo mode preserved — `NEXT_PUBLIC_SITE_INDEXABLE` not true) |
| Favicon/icons | `/icon.png` (128×128), `/apple-icon.png` (180×180) |
| Language | `en-IN` / `mr-IN` alternates |

No fabricated ratings, reviews, hours, pricing, additional doctors, or credentials. `deogirihospital.com` not used (belongs to a different hospital). No Tawde/Mane metadata.

---

## 13. Security/privacy checks

- No exposed API keys or credentials in source (`.env.local` is gitignored; contains only local dev values + a Vercel OIDC token which is not a secret committed to repo).
- No unnecessary tracking scripts.
- External links use `target="_blank" rel="noopener noreferrer"`.
- Patient form data: not transmitted, not stored (no local/session storage), not logged; only WhatsApp handoff initiated by patient.
- No `console.log` of patient data.
- No unsafe dynamic HTML rendering.
- No third-party services introduced.

---

## 14. Desktop & mobile viewport results

Tested via real Chromium browser at:

| Viewport | Horizontal overflow | Clipped buttons | Overlaps | Notes |
|---|---|---|---|---|
| 320px | No | No | No | Mobile menu works |
| 375px | No | No | No | All sections readable |
| 390px | No | No | No | |
| 414px | No | No | No | |
| 430px | No | No | No | |
| 768px | No | No | No | Tablet |
| 1024px | No | No | No | Tablet |
| 1366×768 | No | No | No | Primary desktop — hero + 4 cards fit |
| 1440×900 | No | No | No | |
| 1536×864 | No | No | No | |

- `window.innerWidth`/`innerHeight`, `scrollWidth`, `clientWidth` all consistent (e.g. 1366×768: scrollWidth = clientWidth = 1366, no overflow).
- Doctor image not cropped (4:5 portrait frame, responsive width).
- Map container not broken; no footer overflow; no Marathi overflow.
- No global `overflow-x: hidden` used to mask problems.
- Note: browser emulation used (Chromium headless), not physical-device testing.

---

## 15. TypeScript result

`npx tsc --noEmit` → **PASS** (exit 0, no errors).

---

## 16. ESLint result

`npx eslint src` → **PASS** (exit 0, no errors).

---

## 17. Production build result

`npx next build` → **PASS** (exit 0). All routes prerendered as static (`/`, `/_not-found`, icons, robots, sitemap). No build errors.

---

## 18. Exact files changed

1. `src/components/layout/Header.tsx`
2. `src/components/layout/ResponsiveMobileMenu.tsx`
3. `src/components/location/LocationSection.tsx`
4. `src/lib/site.ts`
5. `src/lib/translations.ts`

Temporary verification scripts (`verify-browser.js`, `verify-mobile.js`, `playwright.config.ts`, `tests/`) were used for testing and removed; not part of the commit.

---

## 19. Commit hash

To be recorded after local commit on `deogiri-hospital`. (Not pushed to GitHub; `main` untouched.)

---

## 20. Remaining blockers & items requiring hospital confirmation

1. **Google Maps Place ID not independently verified.** `ChIJS9yrybzZ2jsRh-H-7_6vo6Y` / `7Q62+7M6` are candidates only. Address-based links used instead. Hospital must confirm the correct Place ID and exact entrance before a verified pin/embed is published.
2. **Google Maps Embed API key.** Currently no API key; address-based embed works without one but lacks Places details. An Embed API key is required for a verified Place-ID embed.
3. **Doctor credentials.** No qualifications, registration number, specialist title, experience, or awards published — none verified. Hospital/Dr. Pawar to confirm if any should be added.
4. **Medical services.** Only four factual category titles published (descriptions are generic). Hospital to confirm actual services offered before more specific claims.
5. **Contact number ownership.** `+91 90676 86975` is marked approved in config, but final operational confirmation (calls/WhatsApp active) rests with the hospital.
6. **Noindex/demo mode.** Robots.txt disallows all; `NEXT_PUBLIC_SITE_INDEXABLE` not set. Hospital must confirm launch approval before enabling indexing and setting a production `NEXT_PUBLIC_SITE_URL`.
7. **Public launch domain.** No production domain configured yet (`NEXT_PUBLIC_SITE_URL` = localhost). `deogirihospital.com` must NOT be used (different hospital).

---

## Conclusion

The Deogiri Hospital website is functionally complete, responsive, accessible, and production-build clean. All critical quality items from the audit are resolved: Google Maps no longer resolves to Sub District Hospital, Get Directions is exclusive to Location, phone/WhatsApp use the approved number consistently, appointment validation and WhatsApp handoff work end-to-end, the doctor photograph appears exactly once, no demo/permission notices remain publicly, and all controls have a real working purpose.

**Not yet claimed fully production-ready** pending the hospital confirmations listed in section 20 (map verification, launch domain, indexing, credentials/services).
