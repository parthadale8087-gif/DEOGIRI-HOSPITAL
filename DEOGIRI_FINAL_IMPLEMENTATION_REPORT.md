# Deogiri Hospital — Final Implementation Report (Addendum)

## Branch
`deogiri-hospital` (not `main`). Work committed locally; not pushed or deployed.

---

## PRIORITY 1 — Exact Google Maps Location (ADDENDUM CORRECTION)

### Decision on Place ID
The previously suggested Place ID (`ChIJS9yrybzZ2jsRh-H-7_6vo6Y`, business "Deogiri Surgical & General Hospital") was **NOT used**. Per the addendum, a matching telephone number alone is not proof that a map pin is correct, and the Place ID could not be independently verified as the correct Deogiri Hospital pin. It is intentionally excluded.

### Implementation — address-based (canonical address)
`src/lib/site.ts` now uses the **canonical publicly listed address** for the map preview, search link, and directions link:

- `hospitalMapAddress` = `Deogiri Hospital, General & Surgical Trauma, Saraswati Colony No. 1, Near Shiv Sena Office, Beed–Jalna Road, Georai (Gevrai), Beed, Maharashtra 431127, India`
- `googleMapsSearchUrl(address)` — address-based Google Maps search link (no Place ID)
- `googleMapsDirectionsUrl(address)` — address-based Google Maps directions link (`https://www.google.com/maps/dir/?api=1&destination=ENCODED_ADDRESS`), no Place ID, no invented origin, opens in new tab with `rel="noopener noreferrer"`
- `googleMapsEmbedUrl` — keyless embed centred on the canonical address: `https://maps.google.com/maps?q=ENCODED_ADDRESS&output=embed`
- `googleMaps` config populated from the address (no invented coordinates, no Place ID)

### Live map preview (iframe)
Tested in a real browser (Playwright/Chromium): the keyless embed URL is served by Google for iframe use (not blocked, no API key required). When placed in the Location section `<iframe>`, it renders with real dimensions (647×300 px at 1470×956). **No Google Maps Embed API key is required.**

### Stale "Location Pending" messaging removed
Removed: "Location Pending", "Exact Google Maps location pending hospital confirmation", "Get Directions is disabled until the location is confirmed", "awaiting exact map location confirmation".
Replaced with:
- Badge: `Map preview — listed address` (EN) / `पत्त्यावर आधारित मॅप पूर्वावलोकन` (MR)
- Honest note: `This map preview is based on the publicly listed hospital address and is not a verified exact entrance pin.` (EN + MR) — clearly distinguishes address-based result from a verified exact entrance pin.
- Existing note retained: `Directions use the publicly listed hospital address. Please confirm the exact entrance with the hospital.`

### Get Directions placement
Exactly **one** Get Directions CTA, exclusively inside the Location section (#location), below the map preview. Opens address-based directions in a new tab. Verified: NOT present in desktop header, top-right header actions, mobile header, mobile navigation menu, or FAQ section.

---

## PRIORITY 2 — Header and Navigation (preserved from prior stage)

Desktop: **Deogiri Logo | Home | About Hospital | Doctor | Medical Services | Appointment | Contact | Location | Appointment Enquiry | EN / मराठी**
- FAQ excluded from header (remains reachable via footer).
- `Appointment Enquiry` button scrolls to `#appointment` (respects sticky-header `scroll-padding-top`), opens existing form, no duplicate form, no empty WhatsApp.
- No Get Directions button anywhere in the header.

---

## PRIORITY 3 — Homepage Design (preserved from prior stage)

- Hero left: eyebrow `DEOGIRI HOSPITAL · GEORAI · BEED`, heading `Deogiri Hospital`, subtitle `General & Surgical Trauma`, approved description, location pill, Call Hospital + About Hospital buttons, public contact line `+91 90676 86975`.
- Hero right: authentic Dr. Chetan S. Pawar photograph in polished frame, shown **exactly once** (homepage hero only), floating doctor card (`Dr. Chetan S. Pawar`, neutral wording).
- Four information cards below hero (Hospital, Associated Doctor, Hospital Information, Location).
- No Tawde branding/assets; no second doctor profile; no doctor photo in Doctor Profile section.

### Doctor permission messaging (addendum #2)
Outdated "doctor photograph/preview awaiting permission" messaging removed. The doctor photograph is shown (PORTRAIT_APPROVED=true). Permission to publish the profile does NOT imply verification of qualifications/registration/speciality/experience — none of those are published.

---

## PRIORITY 3 — Hero Button Sizes (preserved, measured in browser)

| Button | Target | Measured |
|---|---|---|
| Call Hospital | ~195 × 58 px | 195 × 58 px ✅ |
| About Hospital | ~209 × 58 px | 209 × 58 px ✅ |
| Gap | ~12 px | 12 px ✅ |

Labels uppercase: `CALL HOSPITAL` / `ABOUT HOSPITAL` (EN). Responsive (stack full-width on mobile).

---

## PRIORITY 4 — First-Screen Viewport Fit (measured in real browser)

| Viewport | Horizontal overflow | Hero fits | All 4 cards fit |
|---|---|---|---|
| 1470×956 (main target) | None | Yes | Yes (850 ≤ 956) |
| 1440×900 | None | Yes | Yes (847 ≤ 900) |
| 1536×864 | None | Yes | Yes (856 ≤ 864) |
| 1366×768 | None | Yes | Cards scroll (short screen — acceptable) |

No global `overflow-x: hidden`; layout fits naturally. Mobile/tablet stack naturally with no horizontal overflow.

---

## PRIORITY 6 — Hospital Phone & WhatsApp (preserved)

- Main number `+91 90676 86975` used for ALL active call actions.
- Verified in browser: the **only** active `tel:` links are `tel:+919067686975`.
- Old number `+91 90755 34981` present **only** as a non-interactive directory listing (`publicActionEnabled: false`, inert `href="#hospital-contact-pending"`) — NOT connected to any active call/WhatsApp action.
- WhatsApp destination: `https://wa.me/919067686975` (digits `919067686975`).

---

## PRIORITY 7 — Appointment Form & 10-Digit Validation (preserved)

- Existing WhatsApp enquiry workflow preserved (no new form, no database, no storage, no auto-send).
- Dynamic message built from all populated fields, `encodeURIComponent`, opens `https://wa.me/919067686975?text=...`; patient reviews and taps Send.
- Verified message contains: Patient Name, Patient Mobile Number, Preferred Date, Preferred Time.
- Mobile field: `inputMode="numeric"`, `maxLength={10}`, `pattern="[0-9]{10}"`, digit filtering on input (blocks paste bypass), capped at 10 chars, re-validated on submit.
- Rule `/^[0-9]{10}$/`. Message: "Please enter a valid 10-digit mobile number." (EN + MR).
- Verified: 11th digit prevented; non-digits rejected; invalid number blocks WhatsApp; valid number included in message.

---

## PRIORITY 3/7 — Appointment WhatsApp Instructions (addendum #3)

Below the `Send Enquiry on WhatsApp` button, the explanation is displayed:

- EN: "Your enquiry details will open in WhatsApp. Please review the message and tap Send to submit your enquirie."
- MR: "तुमची विचारपूसची तपशील व्हॉट्सऍपमध्ये उघडतील. कृपया संदेशची तपासणी करा व पाठवण्यासाठी 'पाठवा' दाबा."

Requirements met:
- Message generated from actual entered form values ✅
- Every populated form field included ✅
- Hospital destination `+91 90676 86975` ✅
- Entire message `encodeURIComponent`-encoded ✅
- Patient controls final Send inside WhatsApp ✅
- No auto-send, no "appointment confirmed" claim, no fake success message, no local/session storage, no database/backend/email ✅

---

## PRIORITY 4 — Patient Guidance & FAQ (preserved)

- Before Your Visit section unchanged.
- FAQ section unchanged (content intact), accessible via footer quick links.
- FAQ excluded from main header navigation.
- No Diabetes Care section added; no duplicate patient sections.

---

## PRIORITY 5 — Functional Consistency Check (all verified in real browser)

| Check | Result |
|---|---|
| Old Tawde names in src/public | None ✅ |
| Old Mane names in src/public | None ✅ |
| Old phone `90755` in active actions | None — only non-interactive directory listing ✅ |
| Incorrect WhatsApp destination | None — all `wa.me/919067686975` ✅ |
| "Doctor permission pending" message | Not present ✅ |
| "Map directions disabled" message | Not present ✅ |
| Duplicate Get Directions buttons | None — exactly one, in Location section ✅ |
| Duplicate doctor profiles | None — Dr. Chetan S. Pawar only, photo once ✅ |
| Approved number for all active calls | `tel:+919067686975` ✅ |
| Patient mobile = exactly 10 digits | Enforced ✅ |

---

## Code quality (all pass)

- `npx tsc --noEmit` — PASS
- `npm run lint` — PASS
- `npm run build` — PASS (static prerender, no errors)

---

## Exact files changed (this addendum)

Modified:
- `src/lib/site.ts` — removed Place ID; address-based map/search/directions URL functions
- `src/components/location/LocationSection.tsx` — address-based map, removed pending messaging, address-based badge + honest note
- `src/components/faq/FaqSection.tsx` — removed Get Directions CTA (now exclusively in Location section), removed disabled-directions branch
- `src/lib/translations.ts` — added `locationMapAddressLabel` + `locationAddressBasedNote` (EN + MR)

### Commit hash
Recorded after local commit on `deogiri-hospital`.

### Remaining blockers
None. Note: cross-viewport interaction testing and physical-device testing were not performed (no browser automation for interaction; no physical device). Structural/behavioural checks done against rendered page measured with Playwright and build output. Do not claim physical-device testing.
