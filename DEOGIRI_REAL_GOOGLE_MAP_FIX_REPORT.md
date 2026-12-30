# Deogiri Hospital — Real Google Map Fix Report

## 1. Problem summary

The Location section (`#location`) on the Deogiri Hospital website did not show a real interactive Google Map. Instead it rendered a grey placeholder card with a map icon and “Address-based map” pending copy. In addition, the Location heading/intro were reported to be hidden behind the sticky header after using the Location navigation link.

## 2. Root cause

### Grey map placeholder

- `src/lib/site.ts` had `googleMaps.verificationStatus: "needsConfirmation"` (reverted in commit `ea285e8`) after the Place ID was temporarily treated as unverified.
- `src/components/location/LocationSection.tsx` computed `const mapApproved = googleMaps.verificationStatus === "approved"` and only rendered the `<iframe>` when `mapApproved && embedUrl`. Otherwise it rendered the grey placeholder card.
- In addition, the old `googleMapsEmbedUrl` used `https://www.google.com/maps/search/?output=embed&q=...`, which is not the correct keyless embed endpoint (the working keyless embed endpoint is `https://maps.google.com/maps?q=...&output=embed`).

### Hidden heading / anchor offset

- `html { scroll-padding-top }` in `src/app/globals.css` was hard-coded to `5.5rem` (88px) and `7rem` at `>=1200px`, while the sticky header heights change at five breakpoints (`70px`, `76px`, `82px`, `92px`, `96px`).
- At the `sm`–`nav` range (640–1199px) this left only ~5px of clearance between the sticky header bottom and the section top, which is fragile and could visually tuck the Location heading/intro under the header depending on browser scroll behaviour/fonts.
- The fix derives `scroll-padding-top` from a per-breakpoint `--header-height` CSS variable matching the header classes in `Header.tsx`, plus a consistent `1rem` breathing room: `scroll-padding-top: calc(var(--header-height) + 1rem)`.

## 3. Implementation

### `src/lib/site.ts`

- Kept the canonical `hospitalMapAddress`.
- Independently verified the Google Maps listing for Place ID `ChIJS9yrybzZ2jsRh-H-7_6vo6Y`:
  - Resolves to “Deogiri Surgical & Genral Hospital” (Google listing name), Plus Code `7Q62+7M6`, Aurangabad–Solapur Hwy, near Shiv Sena Bhavan, Gevrai, Maharashtra 431127.
  - Listing phone `090676 86975` matches the approved main hospital number `+91 90676 86975`.
  - Coordinates: 19.2589477, 75.7518902.
  - This is Deogiri Hospital in Georai (Gevrai), not Sub District Hospital, Georai.
- `googleMapsSearchUrl()` now binds the verified Place ID via `query_place_id` using `URLSearchParams`.
- `googleMapsDirectionsUrl()` now binds the verified Place ID via `destination_place_id` using `URLSearchParams`; no origin is invented.
- `googleMapsEmbedUrl`:
  - With `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_API_KEY` set: uses the official Google Maps Embed API (`https://www.google.com/maps/embed/v1/place`) with the verified Place ID.
  - Without a key (current state): uses the tested keyless address-based embed `https://maps.google.com/maps?q=<address>&output=embed` built with `URLSearchParams`.
  - `q=place_id:...` is intentionally NOT used for the keyless embed because that variant rendered world-scale/blank in browser testing.
- `googleMaps.verificationStatus` set to `"approved"` now that the listing is independently verified.

### `src/components/location/LocationSection.tsx`

- Removed the `mapApproved` placeholder branch entirely; the Location section always renders the live Google Maps `<iframe>`.
- Added required iframe attributes:
  - `loading="lazy"`
  - `allowFullScreen`
  - `referrerPolicy="strict-origin-when-cross-origin"`
  - accessible `title` (`Deogiri Hospital location — Deogiri Hospital`)
  - responsive sizes: `h-[280px] w-full` on mobile, `sm:h-[320px]`, `lg:h-[350px]`; `w-full`, inside rounded `22px` container with matching border.
- Left card: hospital name, “General & Surgical Trauma” designation, full address lines, location icon. Removed the duplicate second `locationAddressNote` paragraph and the `h-full`/auto-margin blank space.
- Right card: “Map Preview” label, heading “Find Our Hospital on Google Maps”, live map, Get Directions button (primary) plus Open in Google Maps (secondary), and a single accurate location note.
- Exactly one Get Directions link exists on the entire site, inside the Location section only; it opens in a new tab with `target="_blank"` and `rel="noopener noreferrer"`.
- Grid uses `lg:items-start` so the left info card hugs its content rather than stretching with blank space.

### `src/lib/translations.ts`

- Removed obsolete placeholder/pending keys (`locationMapPending`, `locationMapPendingDetail`, `locationMapPendingBadge`, `locationVerifiedLabel`, `locationVerifiedNote`, `locationDirectionsDisabledNote`).
- Updated `locationDirectionsNote` (EN + MR) to accurately state the map and directions use Deogiri Hospital’s Google Maps listing in Georai (Gevrai), with a note to confirm the exact entrance with the hospital.
- Added `openInGoogleMaps` (EN + MR).

### `src/app/globals.css`

- Added breakpoint-matched `--header-height` values mirroring the sticky header (`70px`, `76px`, `82px`, `92px`, `96px`) and changed `html` `scroll-padding-top` to `calc(var(--header-height) + 1rem)`.

### `.env.example`

- Replaced the old unverified map-placeholder comments with documentation for the verified Place ID links and the optional browser-restricted `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_API_KEY`.

## 4. Google Maps API key availability / need

- No Google Maps Embed API key exists in `.env.local` or `.env.example` (only unrelated site flags / `NEXT_PUBLIC_SITE_URL` / `VERCEL_OIDC_TOKEN` were present).
- Option A (Embed API with a valid key) was therefore not available.
- Option B (keyless address-based embed) was implemented and verified in a real browser iframe.
- If the hospital later supplies a browser-restricted Maps Embed API key (restricted to the site’s origins and the Maps Embed API), setting `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_API_KEY` automatically switches the embed to the official Embed API `place` mode using the verified Place ID. No code change is required.
- No fake map fallback (grey box, icon, screenshot, blank iframe or generic map) is displayed at any time.

## 5. Verified destination

- Google Maps Place ID: `ChIJS9yrybzZ2jsRh-H-7_6vo6Y`
- Listing: “Deogiri Surgical & Genral Hospital” (Google’s spelling)
- Plus Code: `7Q62+7M6`
- Address context: Aurangabad–Solapur Hwy, near Shiv Sena Bhavan, Gevrai, Maharashtra 431127
- Phone: `090676 86975` (matches approved `+91 90676 86975`)
- Coordinates: 19.2589477, 75.7518902
- Confirmed not Sub District Hospital, Georai.

### Embed tests

- Address embed in a real iframe: renders real map tiles, marker and popup “Deogiri Surgical & Genral Hospital”, locality-level zoom, plus code `7Q62+7M6`, near Shivsena Bhavan, Gevrai 431127.
- `q=place_id:...` keyless embed: renders world-scale/blank (rejected).

## 6. Browser render / marker verification

Verified in Chromium (Playwright) against the running app after changes:

- Location section renders a live iframe with `src` = keyless address embed.
- Real Google map tiles loaded (26–32 map responses across mobile/tablet/desktop; 0 failed, 0 HTTP 4xx/5xx).
- Correct listing marker and popup shown on desktop and mobile screenshots (`Deogiri Surgical & Genral Hospital`), not Sub District Hospital.
- Zoom is locality-level (not world-scale).
- `Open in Google Maps` link resolves to `Deogiri Surgical & Genral Hospital` on Google Maps.
- Exactly 1 `Get Directions` link on the page, outside the header, inside `#location`.
- No console errors, no page errors, no failed map requests.
- No horizontal overflow at any checked viewport.
- Marathi locale (mobile + desktop) also renders the live map, correct labels and note, no overflow, no console errors.

## 7. Directions URL test

Directions URL generated with `URLSearchParams`:

```
https://www.google.com/maps/dir/?api=1&destination=Deogiri+Hospital%2C+General+%26+Surgical+Trauma%2C+Saraswati+Colony+No.+1%2C+Near+Shiv+Sena+Office%2C+Beed%E2%80%93Jalna+Road%2C+Georai+%28Gevrai%29%2C+Beed%2C+Maharashtra+431127%2C+India&destination_place_id=ChIJS9yrybzZ2jsRh-H-7_6vo6Y
```

- Opened in a real browser: resolves to directions route ending at `Deogiri Surgical & Genral Hospital` (Google listing name), page title `Your location to Deogiri Surgical & Genral Hospital - Google Maps`.
- Uses the visitor’s location as origin (no invented origin).
- Link opens in a new tab with `rel="noopener noreferrer"`.

## 8. Sticky-header anchor fix

- `scroll-padding-top` is now derived from the actual sticky header height at every breakpoint (`--header-height`), plus `1rem`.
- Verified at all required viewports that after clicking the Location navigation link:
  - the Location heading and intro sit fully below the sticky header with consistent clearance (~15–16px between header bottom and section top),
  - `headingVisible: true`, `introVisible: true` at 375, 390, 414, 768, 1024, 1366, 1440px,
  - section spacing/padding was left consistent (no random extra margin was added).

## 9. Responsive results

| Viewport | Heading visible (above header bottom) | Intro visible | Iframe size | Iframe attrs | Get Directions count | Horizontal overflow | Console/network errors |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 375px | yes | yes | 283 × 280 | lazy, allowFullScreen, strict-origin-when-cross-origin, title present | 1 (outside header) | none | none |
| 390px | yes | yes | 298 × 280 | same | 1 | none | none |
| 414px | yes | yes | 322 × 280 | same | 1 | none | none |
| 768px | yes | yes | 636 × 320 | same | 1 | none | none |
| 1024px | yes | yes | width fits column; 320px height | same | 1 | none | none |
| 1366px | yes | yes | width fits column; 350px height | same | 1 | none | none |
| 1440px | yes | yes | 647 × 350 | same | 1 | none | none |

All viewports: `loading="lazy"`, `allowFullScreen`, `referrerPolicy="strict-origin-when-cross-origin"`, accessible `title` present; map tiles/marker loaded; no placeholder copy present; no failed or 4xx/5xx map requests.

## 10. Type-check / lint / build

- `npx tsc --noEmit` → exit 0, no errors.
- `npm run lint` → exit 0, no warnings/errors.
- `npm run build` → exit 0, Next.js 16.5.3 production build compiled and static routes generated (`/`, `/_not-found`, `/apple-icon.png`, `/icon.png`, `/robots.txt`, `/sitemap.xml`).

## 11. Exact files changed

- `.env.example`
- `src/app/globals.css`
- `src/components/location/LocationSection.tsx`
- `src/lib/site.ts`
- `src/lib/translations.ts`
- `DEOGIRI_REAL_GOOGLE_MAP_FIX_REPORT.md` (this report)

Branch: `deogiri-hospital` (no changes to `main`, Tawde project, or unrelated components; no push; no Vercel deploy).

## 12. Commit hash

See the local commit created with this report on branch `deogiri-hospital` (commit message: `Fix Location section with live Google Map and verified directions`). The commit hash is recorded in the final handoff message.

## 13. Remaining blockers / notes

- No Google Maps Embed API key is configured. The keyless address-based embed works in real browsers and resolves to the correct Deogiri Hospital listing at locality zoom; however, for production-grade guarantees against keyless embed policy changes or quota limits, the hospital should eventually provision a browser-restricted Google Maps Embed API key and set `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_API_KEY`.
- The Google listing name uses Google’s spelling “Deogiri Surgical & Genral Hospital” with phone `090676 86975`; the website continues to display the approved hospital name/designation and main number. Hospital should confirm the Google Business Profile details (name spelling, exact entrance marker) remain accurate.
- Marathi copy was updated to match the new location note; as with the rest of the site, Marathi copy should be reviewed by the hospital before publication.
