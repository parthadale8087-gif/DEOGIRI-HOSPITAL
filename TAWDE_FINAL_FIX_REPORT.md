# TAWDE HOSPITAL — Final Fix Report

**Report date:** Tue Dec 29 2026  
**Repository:** `parthadale8087-gif/TAWDE-HOSPITAL` (branch: `main`)  
**Fix commit:** `da2ed73` — "Fix IntersectionObserver rootMargin invalid unit in useActiveSection"  
**Vercel project (deploy target):** `psa-0a4a/tawde-hospital-clean` (linked locally via `.vercel/project.json`)  
**Deployment ID:** `dpl_BKeVs7Bob7yNjtuENexEFmSxXwKk`  
**Production URL:** `https://tawde-hospital-clean.vercel.app/`

---

## 1. Original root cause

**Client-side JavaScript error: `IntersectionObserver` constructor throws because `rootMargin` is invalid.**

Error message captured in a real browser:
```
Failed to construct 'IntersectionObserver': rootMargin must be specified
in absolute length units or percent.
```

This is an application-generated JavaScript error — **not** a Next.js server-rendering failure, **not** a React hydration mismatch, **not** a Vercel/network/DNS/TLS issue, and **not** a failed asset chunk.

**Responsible code:** `src/lib/useActiveSection.ts`, line 26, inside the `useEffect` of the `useActiveSection()` hook (called by `src/app/page.tsx`, the client homepage):

```ts
const observerOptions: IntersectionObserverInit = {
  root: null,
  rootMargin: "-10% 0% -70% 0",   // INVALID: final '0' has no CSS unit
  threshold: 0.3,
};
```

`new IntersectionObserver(callback, observerOptions)` is invoked with this invalid `rootMargin`, and the browser's `IntersectionObserver` constructor throws synchronously after the component mounts on the client. There is no `error.tsx` or `global-error.tsx` boundary in the app, so the exception is uncaught.

**Why it throws:** The `IntersectionObserverInit.rootMargin` dictionary requires **all four** margin values to be explicit `<length>` or `<percentage>` values (e.g. `px`, `%`, `em`). A bare unitless `0` is not permitted for `rootMargin`. The string `"-10% 0% -70% 0"` has a unitless fourth value, so construction fails.

**Evidence:** Confirmed independently with a real JavaScript-enabled browser (Chrome via DevTools protocol) against both `http://localhost:3000/` (local production server) and `https://tawde-hospital-clean.vercel.app/` (deployed production URL). The exception was observed before the fix and is gone after. This corroborates `TAWDE_ROOT_CAUSE_ANALYSIS.md`.

---

## 2. Exact code or configuration fix

**One-character change** in `src/lib/useActiveSection.ts`, line 26 — append `%` to the final `0` so all four `rootMargin` values are valid CSS percentages:

```diff
   const observerOptions: IntersectionObserverInit = {
     root: null,
-    rootMargin: "-10% 0% -70% 0",
+    rootMargin: "-10% 0% -70% 0%",
     threshold: 0.3,
   };
```

The JSDoc comment on the same line was updated to match (`"-10% 0% -70% 0%"`).

**No other file was modified.** No new dependencies, no Vercel configuration changes, no environment variable changes, no rewrites/redirects. Per `TAWDE_ROOT_CAUSE_ANALYSIS.md` §7, all Vercel/project settings are already correct and require no correction.

---

## 3. Files modified

| File | Change |
|------|--------|
| `src/lib/useActiveSection.ts` | Line 26: `rootMargin` `"-10% 0% -70% 0"` → `"-10% 0% -70% 0%"` (plus matching JSDoc comment) |

Commit `da2ed73`, pushed to `origin/main`. The unrelated, pre-existing untracked diagnostic file `TAWDE_ROOT_CAUSE_ANALYSIS.md` was left untouched (not part of the fix).

---

## 4. TypeScript result

**PASS** — 0 errors.

Command: `npx tsc --noEmit`  
Exit code: 0

---

## 5. ESLint result

**PASS** — 0 errors, 0 warnings.

Command: `npm run lint`  
Exit code: 0

---

## 6. Production build result

**PASS** — all 7 routes prerendered as static content, no warnings.

Command: `npm run build`  
Routes: `/`, `/_not-found`, `/apple-icon.png`, `/icon.png`, `/robots.txt`, `/sitemap.xml` (all static)  
Exit code: 0

---

## 7. Browser test result

**PASS** — tested in a real JavaScript-enabled browser (Google Chrome via Chrome DevTools Protocol) against the deployed production URL `https://tawde-hospital-clean.vercel.app/`.

| Check | Result |
|-------|--------|
| Initial page load | PASS — page loads |
| JavaScript exceptions | **None** (the `IntersectionObserver` SyntaxError is gone) |
| Console errors | **None** |
| Failed essential JS chunks / assets | **None** — all essential assets loaded |
| Page rendering | PASS — correct server-rendered HTML |
| Page title | `Tawde Hospital \| Dr. Pradip Tawde – Hadgaon, Nanded` |
| Logo | Present (`img[src*="tawde-hospital-logo"]`) |
| Doctor photograph | Present (`img[src*="doctor-pradip-tawde"]`) |
| Navigation | Present (header links, hamburger menu trigger) |
| Language switch (EN / मराठी) | Present — both EN and मराठी in page text |
| WhatsApp Appointment Enquiry | Present (`a[href*="wa.me"]`) |
| Call Hospital | Present (`a[href^="tel:"]`, `tel:+919359453235`) |
| Google Maps | Present (`a[href*="google.com/maps"]`) |

The exact failing test from Part 1 (the `IntersectionObserver` rootMargin exception) no longer occurs — verified both locally (`http://localhost:3000/`) and on the deployed production URL.

Note: HTTP 200 alone was **not** accepted as proof of success; a full real-browser JS execution test was performed.

---

## 8. Deployment ID and status

| Field | Value |
|-------|-------|
| Deployment ID | `dpl_BKeVs7Bob7yNjtuENexEFmSxXwKk` |
| Deployment URL | `https://tawde-hospital-clean-qr9vitnyi-psa-0a4a.vercel.app` |
| Production URL | `https://tawde-hospital-clean.vercel.app` |
| Status | **READY** |
| Target | production |
| Environment | production |
| Inspector URL | `https://vercel.com/psa-0a4a/tawde-hospital-clean/BKeVs7Bob7yNjtuENexEFmSxXwKk` |

Deployed via `vercel --prod` to the existing linked project `tawde-hospital-clean`. No new project created, no project deleted, no DNS or domain changes.

---

## 9. Production URL

**`https://tawde-hospital-clean.vercel.app/`**

---

## 10. Whether the original error has disappeared

**YES.** The `IntersectionObserver` rootMargin `SyntaxError` ("rootMargin must be specified in absolute length units or percent") no longer occurs. Confirmed with a real JavaScript-enabled browser:
- Before fix: exception thrown at `_next/static/chunks/1whrgqiz1vrdz.js` (originating `useActiveSection`).
- After fix: no JS exceptions, no console errors, no failed network requests on `https://tawde-hospital-clean.vercel.app/`.

---

## 11. Physical-phone verification status

**PENDING — NOT PERFORMED.**

Physical-phone testing has not been performed. All verification was done via a real desktop Chrome browser (DevTools Protocol) and `curl`. No physical iPhone/Android device and no WebKit/Safari runtime is available in this environment.

Per the task requirement, **I am not declaring physical-phone testing successful.** You (the user) must verify the exact production URL on your actual phone:

**Test URL:** `https://tawde-hospital-clean.vercel.app/`

1. Open Chrome (Android) or Safari (iPhone) directly — not inside WhatsApp, Instagram, or any in-app browser.
2. Type or tap the URL above in the address bar.
3. Verify the page loads without "The page couldn't load" error.
4. Test: hamburger menu, language switcher (EN / मराठी), WhatsApp button, Call Hospital button.
5. Try both Wi-Fi and cellular data to rule out network-specific issues.

Please report back whether the URL works on your physical phone(s). Only after your confirmation can physical-phone verification be marked complete.

---

## 12. Remaining limitations

| Limitation | Detail |
|------------|--------|
| Physical-phone verification | Not performed — no physical device available. Awaiting your confirmation on `https://tawde-hospital-clean.vercel.app/`. |
| WebKit / Safari testing | Not performed — WebKit not installed in this environment. The root-cause analysis notes Safari/WebKit may be stricter about uncaught errors; behavior is assumed but unverified. |
| Whether the error causes "The page couldn't load" on physical phones | Unconfirmed. In Chromium the error does not prevent visual rendering; whether it cascades to block other client JS or surfaces as a load failure on Safari/physical phones is unverified. |
| Original domain (`tawde-hospital.vercel.app`) | Still attached to the old project `psa-0a4a/tawde-hospital`. Domain transfer to `tawde-hospital-clean` and the associated `NEXT_PUBLIC_SITE_URL` update/redeploy require a separate user approval step (per the Part 2 deployment report). This fix was deployed to `tawde-hospital-clean` only. |
| Old project | `psa-0a4a/tawde-hospital` is intentionally left untouched and must not be deleted until physical-phone verification and domain transfer are complete and approved. |

---

## Conclusion

**FINAL ACCEPTANCE CONDITION status:**

- ✅ The exact browser error from Part 1 (`IntersectionObserver` rootMargin `SyntaxError`) is resolved — confirmed gone in a real browser on the deployed production URL.
- ✅ The corrected website built successfully (TypeScript, ESLint, production build all pass).
- ✅ The corrected website deployed successfully to the existing Vercel project `tawde-hospital-clean` (Deployment `dpl_BKeVs7Bob7yNjtuENexEFmSxXwKk`, READY).
- ✅ Production URL `https://tawde-hospital-clean.vercel.app/` is live and verified in a real JavaScript-enabled browser (no exceptions, no console errors, no failed chunks, all key content present).
- ⏳ Physical-phone verification: **PENDING** — awaiting your confirmation on a physical iPhone (Safari) or Android (Chrome).

The production URL is ready for your physical-phone verification. Please test `https://tawde-hospital-clean.vercel.app/` on your actual phone and report the result.
