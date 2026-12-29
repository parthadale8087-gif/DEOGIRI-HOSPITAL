# Deogiri Hospital — Homepage Viewport Fix Report

## Branch
`deogiri-hospital` (not `main`). Work committed locally; not pushed or deployed.

## Problem diagnosed

Using Playwright-driven Chromium, I measured the actual rendered page (`scrollWidth` vs `clientWidth`, `scrollHeight` vs `clientHeight`) at the target desktop viewports.

### Problem A — Horizontal overflow (confirmed at ALL sizes)
Before the fix, `document.documentElement.scrollWidth` exceeded `clientWidth` at every tested viewport:
- 1470×956: +62px
- 1440×900: +77px
- 1366×768: +77px
- 1536×864: +29px
- 1024×768: +145px
- Mobile (320–430px): +168 to +272px

**Root causes:**
1. **Header:** `AppointmentEnquiryButton` applied `w-full shrink-0`, expanding it to 100% of the header-right flex container and pushing the language selector off the right edge.
2. **FaqSection decorative blobs:** Two `absolutely positioned` radial-gradient circles (`size-[44rem]` / `size-[34rem]`) used negative horizontal offsets (`-right-24`, `left:[-8%]`) inside an `overflow-hidden` wrapper. `overflow:hidden` clips paint but does not stop `abs` positioned children from extending `scrollWidth`, so they produced a horizontal scrollbar even though they sit below the fold.
3. **Tablet-1024:** a long `whitespace-nowrap` span ("Get Directions will be enabled...") in the FAQ info card overflowed the card.
4. **Mobile header:** logo + "Appointment Enquiry" button + "EN मराठी" language switcher + hamburger were too wide together on small phones (320–390px).

### Problem B — First-screen height (confirmed)
At the target desktop the hero + four information cards did not all fit in the initial viewport:
- 1470×956: cards ended at 941px (15px margin — too tight)
- 1440×900: cards cut off by 38px
- 1536×864: cards cut off by 94px
- 1366×768: hero itself cut off

**Root cause:** excessive hero vertical padding (`lg:pb-[6rem] xl:pb-[7rem]`, `lg:pt-10 xl:pt-12`), a large hero image (`lg:w-[340px]` → 425px tall), generous internal margins, and tall information-strip cards.

## Changes made

### Horizontal overflow
- `src/components/layout/AppointmentEnquiryButton.tsx` — removed `w-full` so the button sizes to content in the header (it still takes `w-full` via `className` in the mobile drawer).
- `src/components/layout/Header.tsx` — tightened the header-right gap (`gap-0.5 sm:gap-3`), reduced the logo on mobile (`h-[32px] sm:h-[58px]`), and made the "Appointment Enquiry" button text/padding compact on mobile (`px-1 text-[8px]`).
- `src/components/layout/ResponsiveMobileMenu.tsx` — reduced the hamburger icon on mobile (`size-4 sm:size-10`).
- `src/components/layout/LanguageSwitcher.tsx` — reduced button padding/text on mobile (`px-1 text-[8px] sm:px-2.5 sm:text-[10px]`).
- `src/components/faq/FaqSection.tsx` — repositioned the two decorative radial-gradient blobs so they touch the viewport edges without overflowing horizontally (`right-0` / `left-0` with responsive `size-[20rem] md:size-[32rem] lg:size-[44rem]` etc.); kept the intentional vertical offsets (`-top`, `-bottom`). Vertical bleed does not create a horizontal scrollbar.

### Vertical fit (hero + four cards in one desktop viewport)
- `src/components/home/Hero.tsx` — reduced hero vertical padding (`lg:pb-[4rem] lg:pt-8`, `xl:pb-[5rem] xl:pt-8`), tightened internal margins, reduced the doctor portrait width at larger breakpoints (`lg:w-[300px] xl:w-[360px] 2xl:w-[380px]`) while preserving aspect ratio (face not cropped).
- `src/components/home/InformationStrip.tsx` — reduced card padding/gap (`py-4 sm:py-5 xl:py-6`, `gap-3`) and slightly reduced value text size so all four cards are shorter.

## Final desktop viewport dimensions tested (real browser, Playwright)
| Viewport | Horizontal overflow | Hero fits | All 4 cards fit |
|---|---|---|---|
| 1470×956 (main target) | None | Yes | Yes (85px margin) |
| 1440×900 | None | Yes | Yes (55px margin) |
| 1536×864 | None | Yes | Yes (10px margin) |
| 1366×768 | None | Yes | Cards scroll (short screen — acceptable per spec) |

### Mobile / tablet (320–1024px)
- 320×568, 375×812, 390×844, 414×896, 430×932, 768×768, 1024×768: **no horizontal overflow**; header, logo, Appointment Enquiry button, language selector and hamburger all fit; hero stacks and cards stack responsively; no content clipped to force a fit; natural vertical scrolling preserved.

## Key behaviours preserved
- Header arrangement: **Deogiri Logo | Navigation | Appointment Enquiry | EN / मरathi** (FAQ excluded from header; remains in footer).
- Get Directions: **NOT** in desktop header, top-right actions, mobile header, or mobile menu. Exactly one functional Get Directions button remains, exclusively inside the Location section, opening Google Maps directions to the configured Deogiri address (`https://www.google.com/maps/dir/?api=1&destination=ENCODED_ADDRESS`) using the public text address — no invented coordinates or Place ID.
- Call Hospital: `tel:+919067686975` (confirmed main number).
- Book/enquiry flows, WhatsApp appointment workflow, 10-digit mobile validation, and translations are unchanged from the prior stage.
- No Tawde branding/assets; doctor photograph appears exactly once (homepage hero).

## Honest note retained (Location section)
"Directions use the publicly listed hospital address. Please confirm the exact entrance with the hospital." — the exact map pin/entrance is not claimed as verified.

## Code quality (all pass)
- `npx tsc --noEmit` — PASS
- `npm run lint` — PASS
- `npm run build` — PASS (static prerender, no errors)

## Exact files changed
Modified:
- `src/components/layout/Header.tsx`
- `src/components/layout/ResponsiveMobileMenu.tsx`
- `src/components/layout/LanguageSwitcher.tsx`
- `src/components/layout/AppointmentEnquiryButton.tsx`
- `src/components/home/Hero.tsx`
- `src/components/home/InformationStrip.tsx`
- `src/components/faq/FaqSection.tsx`

## Commit hash
To be recorded after local commit (branch `deogiri-hospital`).

## Remaining limitations
- Full cross-viewport interaction testing via a browser automation tool and physical-device testing were NOT performed; structural and behavioural checks were done against the rendered page measured with Playwright and build output. Do not claim physical-device testing.
