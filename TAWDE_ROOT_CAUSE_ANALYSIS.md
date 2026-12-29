# TAWDE HOSPITAL — Root Cause Analysis

**Status:** Investigation complete — confirmed root cause identified.  
**Branch:** `main`  
**Repository:** `parthadale8087-gif/TAWDE-HOSPITAL`  
**Original deployment:** https://tawde-hospital.vercel.app/  
**Fresh deployment:** https://tawde-hospital-clean.vercel.app/  
**Source of evidence:** `TAWDE_BROWSER_DIAGNOSTIC.md` (committed, latest commit `19db31c`, "Add browser diagnostic report")  
**No source files, package versions, DNS, environment variables, or deployment settings were changed.**  
**No deployment was performed.**

---

## 1. Confirmed root cause

**Client-side JavaScript error: `IntersectionObserver` constructor throws because `rootMargin` is invalid.**

Error message:
```
Failed to construct 'IntersectionObserver': rootMargin must be specified
in absolute length units or percent.
```

This is an application-generated JavaScript error, **not** a Next.js server-rendering failure, **not** a React hydration mismatch, **not** a Vercel/network/DNS/TLS issue, and **not** a failed asset chunk.

---

## 2. Evidence and browser stack trace

### Browser error captured (Playwright `pageerror`)

Both production URLs, at all three mobile viewport widths (375px, 390px, 430px):

```
Failed to construct 'IntersectionObserver': rootMargin must be specified in absolute length units or percent.
```

### Originating call

`src/lib/useActiveSection.ts`, line 26, inside the `useEffect` of `useActiveSection()`:

```ts
const observerOptions: IntersectionObserverInit = {
  root: null,
  rootMargin: "-10% 0% -70% 0",   // <-- INVALID: final '0' has no CSS unit
  threshold: 0.3,
};
```

`new IntersectionObserver(observerCallback, observerOptions)` is invoked with this invalid `rootMargin`, and the browser's `IntersectionObserver` constructor throws.

### Why it throws

The CSS `rootMargin` dictionary requires **all four** margin values to be explicit `<length>` or `<percentage>` values (e.g. `px`, `%`, `em`). A bare unitless `0` is **not** permitted for `rootMargin`, even though unitless `0` is valid for some other CSS properties. The string `"-10% 0% -70% 0"` has a unitless fourth value, so construction fails.

### Stack trace availability

Playwright's `pageerror` event provides only the error message, **not** a full JavaScript stack trace. The error is thrown synchronously inside the `useEffect` when the observer is constructed, after the component mounts on the client.

### Corroborating network evidence (all PASS — rules out other layers)

| Check | Result |
|-------|--------|
| DNS resolution | Resolves to Vercel edge IPs |
| TLS/SSL | Valid wildcard cert, TLS 1.3, HTTP/2 |
| HTTP response | HTTP 200 on both URLs, complete HTML (~129 KB) |
| Redirects | None — direct 200, no redirect loops |
| Vercel edge | No error responses from Vercel |
| JS chunks | All HTTP 200 |
| Fonts, images | All HTTP 200 |
| React hydration | No hydration mismatch errors |
| Page rendering (Chromium) | Renders despite the JS error |

No network request fails. No asset fails to load.

---

## 3. Exact source file and component responsible

| Item | Value |
|------|-------|
| **Source file** | `src/lib/useActiveSection.ts` |
| **Line** | 26 |
| **Component/hook** | `useActiveSection()` hook (called by `src/app/page.tsx` → `HomePage`) |
| **Responsible code** | `rootMargin: "-10% 0% -70% 0"` |
| **Calling context** | `useEffect` → `new IntersectionObserver(callback, observerOptions)` |
| **File is `"use client"`?** | No (it's a plain hook imported into the `"use client"` page) |
| **Error boundary present?** | **No** — neither `src/app/error.tsx` nor `src/app/global-error.tsx` exists |

`useActiveSection` is invoked in `src/app/page.tsx` (line 48: `const activeSection = useActiveSection(sectionIds);`). Since `page.tsx` is `"use client"`, the hook runs on the client after hydration, inside a `useEffect`. There is no `error.tsx` or `global-error.tsx` boundary anywhere in the app, so an uncaught exception here has nothing to catch it.

---

## 4. Why the failure occurs

1. The server renders the page successfully (HTTP 200, complete HTML) — `useActiveSection` is a client-side hook and does not run during SSR.
2. On the client, React hydrates the page without a hydration mismatch (the hook's state is `null` initially on both server and client).
3. After mount, `useActiveSection`'s `useEffect` runs and constructs `new IntersectionObserver(..., { rootMargin: "-10% 0% -70% 0" })`.
4. The browser rejects the invalid `rootMargin` (unitless final `0`) and throws synchronously.
5. Because the throw is uncaught (no error boundary), it surfaces as an uncaught JavaScript error.

**Layer classification:** Client-side JavaScript / browser API usage (`IntersectionObserver`). Not server rendering, not hydration mismatch, not Vercel, not DNS/TLS.

### Behavior difference by browser

- **Chromium (Playwright):** The error is caught as a `pageerror` but the page continues to render fully (HTTP 200, correct title, body content present). The error does **not** always prevent visual rendering in Chromium.
- **Safari/WebKit (iPhone):** Not testable in this environment (WebKit not installed). WebKit may be stricter about uncaught errors during/after hydration; the error could cascade and prevent subsequent JavaScript from executing, potentially surfacing as "The page couldn't load" on physical iPhones. This is the likely explanation for the user-reported mobile loading failure, but it is **unconfirmed** without WebKit/physical-device testing.

---

## 5. Minimal changes required

**File:** `src/lib/useActiveSection.ts`, line 26

```diff
   const observerOptions: IntersectionObserverInit = {
     root: null,
-    rootMargin: "-10% 0% -70% 0",
+    rootMargin: "-10% 0% -70% 0%",
     threshold: 0.3,
   };
```

**Rationale:** Adding `%` to the final `0` makes all four `rootMargin` values valid CSS percentages (`-10%`, `0%`, `-70%`, `0%`), satisfying the `IntersectionObserverInit.rootMargin` requirement.

**This is a one-character change** (append `%`). No other file needs modification. No new dependencies, no config changes, no environment changes.

---

## 6. Tests needed after fixing

1. **TypeScript / lint / build:** `npx tsc --noEmit`, `npm run lint`, `npm run build` must all pass (0 errors).
2. **Local production rendering:** `npm run build` + `npm run start`, then open `http://localhost:3000/` and confirm no console errors.
3. **Browser console check (Chromium):** Load both production URLs at 375px/390px/430px viewports and confirm the `IntersectionObserver` pageerror no longer appears.
4. **WebKit/Safari:** Test in Safari (real iPhone or Safari browser) since WebKit is unavailable in this environment — confirm no uncaught error and that the page loads.
5. **Physical phone testing:** Test both URLs on physical iPhone (Safari) and Android (Chrome), on Wi-Fi and cellular, confirming the page loads without "The page couldn't load" and that the hamburger menu, language switcher, WhatsApp, and Call Hospital buttons work.
6. **No regression:** Verify the IntersectionObserver still correctly tracks section visibility (active-section highlighting in the header) after the fix.

---

## 7. Whether Vercel settings need correction

**No.** All Vercel/project settings are already correct and require no change:

- `NEXT_PUBLIC_SITE_URL` is set on both Production and Preview for both projects (verified).
- No middleware, no redirects/rewrites, no `vercel.json` (none needed).
- No firewall rules, Bot Protection off, no deployment protection on the production alias.
- DNS (A records) and TLS (wildcard `*.vercel.app`, valid to Jan 29 2027) are correct.
- Both deployments return HTTP 200 directly with no redirect loop.
- The production domain is correctly aliased to the latest deployment.

The failure is entirely in application client-side JavaScript, not in any Vercel configuration.

---

## 8. Uncertainty and unavailable evidence

| Item | Status |
|------|--------|
| Full JavaScript stack trace | **Unavailable** — Playwright `pageerror` provides message only |
| WebKit / Safari testing | **Not performed** — WebKit not installed in this environment |
| Physical-device testing | **Not performed** — no physical phone available |
| Whether this exact error causes "The page couldn't load" on physical phones | **Unconfirmed** — it is the only JS error found, but in Chromium it does not prevent rendering; Safari behavior is assumed stricter but unverified |
| Whether the error cascades to block other client JS | **Unconfirmed** — possible but not observed in Chromium |

**Bottom line:** The confirmed, genuine browser error is the invalid `rootMargin` in `src/lib/useActiveSection.ts:26`. It is the smallest technically correct fix (append `%`). Vercel settings need no correction. WebKit/Safari and physical-phone verification remain the only outstanding validation before the fix can be considered complete.
