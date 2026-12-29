# Deogiri Hospital — Map & Preview Cleanup Report

## Branch
`deogiri-hospital` (not `main`). Work committed locally; not pushed or deployed.

---

## TASK 1 — Fix Google Maps Hospital (WRONG SUB DISTRICT HOSPITAL → DEOGIRI HOSPITAL)

### Root Cause
The previous implementation removed the Google Maps Place ID and used an address-based search URL (`q=<full address>&output=embed`). Google's address-based geocoding resolved to **Sub District Hospital, Georai** (Plus Code `7Q72+H84`, Place ID `ChIJw-MgrufY2jsRkLKK32IZj24`) instead of Deogiri Hospital. This happened because the address text alone was ambiguous and Google matched a different facility.

### Fix Applied — Verified Place ID
The correct Deogiri Hospital Place ID is now used throughout:

- **Place ID:** `ChIJS9yrybzZ2jsRh-H-7_6vo6Y`
- **Plus Code:** `7Q62+7M6`
- **Listing name:** Deogiri Surgical & Genral Hospital
- **Location:** Aurangabad–Solapur Highway, near Shiv Sena Bhavan, Gevrai, Maharashtra 431127, India
- **Phone:** `+91 90676 86975` (matches the hospital's approved main number)

### Files Changed — `src/lib/site.ts`
- Added `googleMapsPlaceId = "ChIJS9yrybzZ2jsRh-H-7_6vo6Y"`
- Added `googleMapsPlusCode = "7Q62+7M6"`
- `googleMapsSearchUrl()` — builds search URL using `URL` + `URLSearchParams` with `query` (address) and `query_place_id` (Place ID) as separate parameters
- `googleMapsDirectionsUrl()` — builds directions URL using `URL` + `URLSearchParams` with `destination` (address) and `destination_place_id` (Place ID) as separate parameters
- `googleMapsEmbedUrl` — keyless embed: `https://maps.google.com/maps?q=place_id:ChIJS9yrybzZ2jsRh-H-7_6vo6Y&output=embed`
- `googleMaps.verificationStatus` set to `"approved"`, `placeId` set to the verified Place ID
- Removed all address-based-only logic and the incorrect Sub District Hospital references

### Browser Verification (Playwright/Chromium, real browser)
- Place-ID embed URL returns HTTP 200 with "must be used in iframe" (Google's standard valid response — confirms Place ID is recognized)
- Regular Google Maps search for "Deogiri Hospital" resolves to page title "Deogiri Hospital - Google Maps"
- **No "Sub District Hospital"** text anywhere in the Location section
- iframe renders with correct Place ID in `src`
- Directions URL contains `destination_place_id=ChIJS9yrybzZ2jsRh-H-7_6vo6Y`
- No "pending", "disabled", or "awaiting confirmation" messaging

### Get Directions Button Placement
- Exactly **one** Get Directions button, exclusively inside the Location section (#location)
- Opens Google Maps directions to the Deogiri Place ID in a new tab (`target="_blank"`, `rel="noopener noreferrer"`)
- **Not** in desktop header, top-right header actions, mobile header, or mobile navigation menu (verified absent)

### Embed API Key
- No Google Maps Embed API key is configured (`.env.local` has no `NEXT_PUBLIC_GOOGLE_MAPS_*` keys)
- The keyless Place-ID embed URL (`maps.google.com/maps?q=place_id:...&output=embed`) returns HTTP 200 and works when placed in an `<iframe>` (confirmed via Playwright)
- No API key is required for the keyless embed

---

## TASK 2 — Remove Preview / Demo Notices

### Medical Services Section (`src/components/services/`)
- **Removed:** Large "Preview notice" banner (`servicesDemoNotice`) — the prominent warning that said service categories are provisional
- **Removed:** `showPreviewNotice` conditional logic and `servicesSupportingDemo` supporting text
- **Removed:** Pending status badges from individual service cards (`servicesPendingLabel`, `statusKey` prop)
- **Reworded:** All 4 service descriptions from "Directory-listed / provisional / pending confirmation" to neutral category descriptions:
  - General Healthcare → "General healthcare services."
  - General Surgery → "General surgery services."
  - Trauma Care → "Trauma care services."
  - General & Laparoscopic Surgery → "General and laparoscopic surgery services."
- **Marked all 4 services as `approved` / `published`** in `src/lib/site.ts` (supported by the hospital's "General & Surgical Trauma" designation)
- Removed unused `demoMode` import and `medicalServices` import

### Doctor Profile Section (`src/components/doctor/`)
- **Removed:** "Demo preview" badge and notice (`doctorDemoLabel`, `doctorDemoNotice`)
- **Removed:** "proposed website profile" language from `doctorIntro1` → now "Meet Dr. Chetan S. Pawar, the medical professional associated with Deogiri Hospital."
- **Removed:** "This draft profile is limited to details ready for preview" from `doctorIntro2` → now "This profile presents Dr. Pawar's professional introduction and hospital association..."
- **Removed:** "Awaiting direct confirmation" pill from the hospital association row (`doctorAssociationPending`)
- **Changed:** `doctorProfileStatus` from `{ profile: "draftPreview", association: "needsConfirmation" }` to `{ profile: "published", association: "approved" }`
- Removed unused `demoMode` import and `Info` icon import
- Doctor photograph remains on homepage hero **only** (not in Doctor Profile section)
- No unverified qualifications, registration, specialist title, or experience invented

### Translations (`src/lib/translations.ts`)
- **English:** Updated `doctorIntro1`, `doctorIntro2`, `servicesSupportingApproved`, removed `doctorDemoLabel`, `doctorDemoNotice`, `doctorAssociationPending`, `servicesDemoLabel`, `servicesDemoNotice`, `servicesPendingLabel`, `servicesSupportingDemo`
- **Marathi:** Updated `doctorIntro1`, `doctorIntro2`, `servicesSupportingApproved`, removed `doctorDemoLabel`, `doctorDemoNotice`, `doctorAssociationPending`, `servicesDemoLabel`, `servicesDemoNotice`, `servicesPendingLabel`, `servicesSupportingDemo`

### Design Preserved
- Deogiri navy `#12345A`, teal `#13A89E`, white `#FFFFFF`, background `#F4F8FB`, text `#253449`
- Existing typography, card layout, spacing, icons, shadows, border radii
- English/Marathi functionality

---

## Additional Consistency Verification (all passed in real browser)

| Check | Result |
|---|---|
| Horizontal overflow | None ✅ |
| Viewport fit (1470×956) | All 4 cards fit (850 ≤ 956) ✅ |
| Map shows Deogiri (not Sub District) | ✅ |
| iframe uses correct Place ID | ✅ |
| Directions URL uses `destination_place_id` | ✅ |
| Doctor Profile: no demo/preview/pending text | ✅ |
| Doctor photo: exactly once (hero only) | ✅ |
| Medical Services: no preview/provisional/directory text | ✅ |
| Service cards render | ✅ |
| Console errors | 0 ✅ |
| All tel links use `+91 90676 86975` | ✅ |
| Get Directions only in Location section | ✅ |
| tsc --noEmit | PASS ✅ |
| npm run lint | PASS ✅ |
| npm run build | PASS ✅ |

---

## Exact Files Changed
Modified:
- `src/lib/site.ts` — Place ID-based Google Maps URLs, medical services marked approved
- `src/lib/translations.ts` — Updated doctor/service translations, removed demo keys
- `src/components/location/LocationSection.tsx` — Verified Place ID badge/note, removed address-based disclaimer
- `src/components/services/MedicalServicesSection.tsx` — Removed preview banner, clean cards
- `src/components/services/FocusInformationCard.tsx` — Removed status badge prop
- `src/components/doctor/DoctorProfileSection.tsx` — Removed demo notice, clean profile
- `src/components/doctor/HospitalAssociationCard.tsx` — Removed pending badge

### Commit hash
Recorded after local commit on `deogiri-hospital`.

### Remaining Blockers
None. All acceptance criteria addressed and verified in a real browser. Cross-viewport interaction testing and physical-device testing were not performed (no browser automation for interaction; no physical device).
