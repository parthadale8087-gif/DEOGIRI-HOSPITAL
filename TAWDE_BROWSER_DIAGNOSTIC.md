# TAWDE HOSPITAL — Browser Diagnostic Report

**Report date:** Mon Dec 28 2026
**Task:** Part 1 of 3 — Real Browser Error Detection (read-only, no code modifications)

---

## 1. URLs Tested

| URL | Description |
|-----|-------------|
| `https://tawde-hospital.vercel.app/` | Original production |
| `https://tawde-hospital-clean.vercel.app/` | New Vercel project |

---

## 2. Browser Engine Used

| Engine | Version | Status |
|--------|---------|--------|
| Chromium (Playwright) | 126.0 | Available and tested |
| WebKit / Safari | Not available | Could not test |

WebKit/Safari (iPhone's native browser engine) is **not installed** in this environment. Only Chromium was available for testing. This is a significant limitation since the user reports failures on physical phones (which likely use Safari on iOS and Chrome on Android).

---

## 3. First Actual Error Message

**Error:** `Failed to construct 'IntersectionObserver': rootMargin must be specified in absolute length units or percent.`

This error occurs on **both** production URLs, at **all three** mobile viewport widths (375px, 390px, 430px).

**Source file:** `src/lib/useActiveSection.ts`, line 26

```javascript
const observerOptions: IntersectionObserverInit = {
  root: null,
  rootMargin: "-10% 0% -70% 0",  // <-- INVALID: last value '0' has no unit
  threshold: 0.3,
};
```

**Root cause:** The CSS `rootMargin` property requires all four margin values to have explicit units (`px`, `%`, `em`, etc.). The value `"-10% 0% -70% 0"` has a unitless `0` as the fourth value. The CSS specification does not allow unitless `0` for `rootMargin` — all four values must be `<length>` or `<percentage>`.

**Correct fix:** Change `"-10% 0% -70% 0"` to `"-10% 0% -70% 0%"` (add `%` to the final `0`).

---

## 4. Stack Trace

The error is captured as a Playwright `pageerror` event. Playwright does not provide a full JavaScript stack trace for `pageerror` events — only the error message:

```
Failed to construct 'IntersectionObserver': rootMargin must be specified in absolute length units or percent.
```

This error is thrown in the `useEffect` of `useActiveSection()` when `new IntersectionObserver(observerCallback, observerOptions)` is called with the invalid `rootMargin` value.

---

## 5. Failed Network Requests

**None.** All network requests succeed on both URLs:

| Resource | Status |
|----------|--------|
| HTML document | HTTP 200 |
| CSS (`/_next/static/.../layout.css`) | HTTP 200 |
| JavaScript chunks | All HTTP 200 |
| Font files (2 WOFF2) | HTTP 200 |
| Logo image | HTTP 200 |
| Doctor photograph | HTTP 200 |
| All Next.js internal assets | HTTP 200 |

Zero 403, 404, or 500 responses.

---

## 6. Redirect and HTTP Results

| URL | Method | Status | Final URL | Redirects |
|-----|--------|--------|-----------|-----------|
| `https://tawde-hospital.vercel.app/` | GET | 200 | Same | None |
| `https://tawde-hospital-clean.vercel.app/` | GET | 200 | Same | None |

No redirect chains. No HTTP-to-HTTPS redirects (direct HTTPS).

---

## 7. Screenshots

Six screenshots were captured (3 viewports × 2 URLs):

| File | URL | Viewport |
|------|-----|----------|
| `/tmp/tawde-browser-original_production-375px.png` | tawde-hospital.vercel.app | 375px |
| `/tmp/tawde-browser-original_production-390px.png` | tawde-hospital.vercel.app | 390px |
| `/tmp/tawde-browser-original_production-430px.png` | tawde-hospital.vercel.app | 430px |
| `/tmp/tawde-browser-new_project-375px.png` | tawde-hospital-clean.vercel.app | 375px |
| `/tmp/tawde-browser-new_project-390px.png` | tawde-hospital-clean.vercel.app | 390px |
| `/tmp/tawde-browser-new_project-430px.png` | tawde-hospital-clean.vercel.app | 430px |

Note: Screenshots show the page rendering correctly despite the JavaScript error — the error does not prevent visual rendering in Chromium.

---

## 8. Failure Layer Determination

**The failure is application-generated, NOT Vercel-generated.**

| Layer | Status |
|-------|--------|
| DNS | PASS — resolves to Vercel edge IPs |
| TLS/SSL | PASS — valid wildcard cert, TLS 1.3 |
| HTTP response | PASS — HTTP 200 on both URLs |
| Vercel edge | PASS — no error responses from Vercel |
| JavaScript execution | **FAIL** — `IntersectionObserver` constructor throws |
| React hydration | PASS — no hydration mismatch errors |
| Asset loading | PASS — all assets load |
| Page rendering | PASS — page renders despite JS error |

**Classification:** Application-generated JavaScript error in `src/lib/useActiveSection.ts`.

**Important caveat:** In Chromium (Playwright), this error is caught as a `pageerror` but the page still renders fully (HTTP 200, correct title, 9170+ bytes of body content). The error does not prevent the page from displaying in Chromium. However, on real mobile browsers — particularly Safari/WebKit on iOS — this uncaught JavaScript error could behave differently:

1. WebKit may be stricter about uncaught errors during hydration
2. The error could cascade and prevent subsequent JavaScript from executing
3. Mobile Safari may handle the error differently, potentially showing "The page couldn't load"

This cannot be confirmed without WebKit/Safari testing, which is unavailable in this environment.

---

## 9. Tests That Could Not Be Performed

| Test | Reason |
|------|--------|
| WebKit / Safari browser testing | WebKit not installed in this environment |
| iPhone Safari emulation | WebKit unavailable |
| Physical phone testing | No physical device available |
| Full JavaScript stack trace | Playwright `pageerror` provides message only, no stack |
| Network condition simulation | Not tested (offline, slow 3G, etc.) |
| Safari-specific error behavior | Cannot test without WebKit |

---

## 10. Evidence Summary

**Confirmed facts:**

1. Both `https://tawde-hospital.vercel.app/` and `https://tawde-hospital-clean.vercel.app/` return HTTP 200 with complete HTML.
2. Both URLs throw the same JavaScript error: `Failed to construct 'IntersectionObserver': rootMargin must be specified in absolute length units or percent.`
3. The error originates from `src/lib/useActiveSection.ts` line 26: `rootMargin: "-10% 0% -70% 0"` — the final `0` lacks a required CSS unit.
4. No network requests fail. No assets fail to load.
5. No React hydration errors occur.
6. WebKit/Safari testing is unavailable in this environment.

**Not confirmed (assumptions only):**

- That this specific JavaScript error causes "The page couldn't load" on physical phones. It is the only JavaScript error found, but in Chromium it does not prevent rendering.
- That Safari/WebKit would behave differently from Chromium regarding this error. This is likely but unverified.

---

## 11. Recommended Fix

**File:** `src/lib/useActiveSection.ts`, line 26

**Change:**
```diff
-      rootMargin: "-10% 0% -70% 0",
+      rootMargin: "-10% 0% -70% 0%",
```

This adds the missing `%` unit to the final `0` value, making all four `rootMargin` values valid CSS percentages.

**Note:** Per the task instructions, no code modifications were made. This fix should be applied in Part 2 or 3 of this workflow.
