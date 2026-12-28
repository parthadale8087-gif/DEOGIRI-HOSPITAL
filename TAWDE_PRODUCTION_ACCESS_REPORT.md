# TAWDE HOSPITAL — Production Access Diagnostic Report

**Report date:** Mon Dec 28 2026
**Repository:** `parthadale8087-gif/TAWDE-HOSPITAL` (branch: `main`)
**Vercel project:** `psa-0a4a/tawde-hospital`
**Production domain:** `https://tawde-hospital.vercel.app/`

---

## 1. Exact Root Cause Identified

**The production website `https://tawde-hospital.vercel.app/` is fully operational.** No application-level, DNS, SSL, or Vercel configuration fault was found that would cause "The page couldn't load" on mobile devices.

The most likely cause of the reported mobile access failure is **one or more of the following external/network factors**, none of which are problems with the deployed application:

| Possible Cause | Evidence |
|----------------|----------|
| User accessed an individual deployment URL (e.g. `...psa-0a4a.vercel.app`) instead of the production alias `tawde-hospital.vercel.app` | Individual deployment URLs return **HTTP 302 → Vercel SSO login** (expected Vercel behavior for deployment-specific URLs). The production alias returns **HTTP 200** directly. |
| Mobile network DNS caching or resolution failure | DNS returns only IPv4 A records (no AAAA). Mobile carriers sometimes cache stale DNS. |
| No IPv6 (AAAA records) | `nslookup -query=AAAA` returns no answer. If a phone attempts IPv6 first, resolution may fail before falling back to IPv4. |
| Mobile browser cache holding a stale/error page | Not testable from this environment. |

No code change, Vercel configuration change, or redeployment is required to fix the root cause because **none exists on the production side**.

---

## 2. Evidence Supporting the Diagnosis

### Production domain test (direct, from this network)
```
HTTP/2 200
cache-control: public, max-age=0, must-revalidate
content-type: text/html; charset=utf-8
server: Vercel
strict-transport-security: max-age=63072000; includeSubDomains; preload
x-vercel-cache: HIT
```
- Page size: 129,091 bytes
- Load time: ~0.19s

### Individual deployment URL test (behind SSO)
```
HTTP/2 302
location: https://vercel.com/sso-api?url=https://tawde-hospital-6ilhyt8o1-psa-0a4a.vercel.app/&nonce=...
server: Vercel
```
All non-alias deployment URLs (`...psa-0a4a.vercel.app`) return a 302 redirect to Vercel SSO. This is **expected Vercel behavior** — deployment-specific preview URLs are protected, but the production alias is not.

### DNS resolution
```
Name: tawde-hospital.vercel.app
Address: 216.198.79.131
Address: 64.29.17.131
```
- IPv4 A records: resolve correctly to Vercel edge IPs
- IPv6 AAAA records: **none exist** (no answer)

### SSL/TLS
- Certificate: `*.vercel.app` (Wildcard)
- Issuer: Google Trust Services (WR1)
- Valid: Oct 31 2026 – Jan 29 2027
- Hostname match: `tawde-hospital.vercel.app` ✅
- Protocol: TLSv1.3, HTTP/2 ✅

### No redirect loops
```
curl -L -v https://tawde-hospital.vercel.app/ → HTTP/2 200 (single request, no Location header)
```

---

## 3. GitHub Commit Inspected

| Field | Value |
|-------|-------|
| Latest commit SHA | `606bf264c8742a4f546795a72375b00dae2bae50` |
| Latest commit message | "Fix LayoutProps type in root layout" |
| Branch | `main` |
| Working tree | Clean (no uncommitted changes) |
| Remote | `https://github.com/parthadale8087-gif/TAWDE-HOSPITAL.git` |

---

## 4. Vercel Project and Deployment ID

| Field | Value |
|-------|-------|
| Vercel project | `psa-0a4a/tawde-hospital` |
| Latest production deployment ID | `dpl_GYCqYQPFHk25ybtFmD6wF7owyUjG` |
| Deployment URL | `https://tawde-hospital-6ilhyt8o1-psa-0a4a.vercel.app` |
| Deployment status | **Ready** |
| Deployment target | Production (Current) |
| Deployment created | Tue Dec 29 2026 01:03:45 GMT+0530 (11 minutes ago) |
| Build duration | 12s (no warnings, no errors) |
| Aliases assigned to this deployment | `https://tawde-hospital.vercel.app` ✅<br>`https://tawde-hospital-psa-0a4a.vercel.app` |

---

## 5. Production Domain Assignment Result

**Confirmed correct.** The production domain `https://tawde-hospital.vercel.app/` is aliased to the latest production deployment `dpl_GYCqYQPFHk25ybtFmD6wF7owyUjG` and returns HTTP 200 with complete, correct HTML.

No custom domains are configured (0 custom domains found under the project). The project uses only `*.vercel.app` subdomains.

---

## 6. DNS and SSL Results

| Check | Result |
|-------|--------|
| DNS A record resolution | PASS — resolves to 216.198.79.131 and 64.29.17.131 |
| DNS AAAA record | NOT PRESENT — no IPv6 records exist |
| TLS handshake | PASS — TLSv1.3, HTTP/2 |
| SSL certificate validity | PASS — valid until Jan 29 2027 |
| Certificate hostname match | PASS — `*.vercel.app` covers `tawde-hospital.vercel.app` |
| HTTP-to-HTTPS redirect | PASS — direct HTTPS, no redirect chain |
| Connection timeout | PASS — ~0.19s response |

---

## 7. Deployment Protection and Firewall Results

| Setting | Value | Impact |
|---------|-------|--------|
| Custom firewall rules | None configured | No blocking rules |
| Bot Protection | Off | Not blocking visitors |
| AI Bots | Allow | Not blocking visitors |
| BotID | Basic | Not blocking visitors |
| Deployment SSO on individual URLs | Enabled (expected) | Individual `...psa-0a4a.vercel.app` URLs require Vercel login; **production alias is not protected** |
| Password protection | None | Not enabled |

**Finding:** No firewall or security rule is blocking public visitors from `https://tawde-hospital.vercel.app/`. The production domain is publicly accessible without authentication.

---

## 8. Environment Variable Verification

| Variable | Production Value | Preview Value |
|----------|-----------------|---------------|
| `NEXT_PUBLIC_SITE_URL` | `https://tawde-hospital.vercel.app` | `https://tawde-hospital.vercel.app` |

Both environments correctly configured. No change needed.

---

## 9. Application Errors Identified

**None.** The following were verified on the production deployment:

| Check | Result |
|-------|--------|
| HTTP status | 200 |
| Exactly one `<html>` element | PASS (1) |
| Exactly one `<body>` element | PASS (1) |
| Canonical URL | `https://tawde-hospital.vercel.app` ✅ |
| OG URL | `https://tawde-hospital.vercel.app` ✅ |
| WhatsApp link | Present, correctly URL-encoded ✅ |
| Call Hospital (`tel:+919359453235`) | Present ✅ |
| "Book Appointment" button | 0 occurrences (correctly removed) ✅ |
| Mane Hospital references | 0 occurrences ✅ |
| localhost references | 0 occurrences ✅ |
| Doctor photograph | HTTP 200 ✅ |
| Hospital logo | HTTP 200 ✅ |
| Font files | HTTP 200 (2 files) ✅ |
| TypeScript (`tsc --noEmit`) | PASS — 0 errors |
| ESLint (`npm run lint`) | PASS — 0 errors, 0 warnings |
| Production build (`npm run build`) | PASS — all 7 routes static, no warnings |

---

## 10. Fixes Applied

**No fixes were required.** The production deployment is correct. The only code change in the current session (`606bf26`, already deployed) was replacing the internal `LayoutProps<"/">` type with `ReactNode` in `src/app/layout.tsx` to resolve a standalone TypeScript check — this was already built and deployed.

**Files modified in this session:** None (no new changes needed).

**Files already deployed:** `src/app/layout.tsx` (LayoutProps → ReactNode fix), `src/app/HtmlShell.tsx`, `src/lib/language.tsx` (hydration fix).

---

## 11. Build and Lint Results

| Check | Command | Result |
|-------|---------|--------|
| TypeScript | `npx tsc --noEmit` | **PASS** — 0 errors |
| ESLint | `npm run lint` | **PASS** — 0 errors, 0 warnings |
| Production build | `npm run build` | **PASS** — all 7 routes prerendered as static content, no warnings |

---

## 12. Production HTTP and Browser Test Results

**HTTP tests (from this network):**

| URL | Method | Status | Notes |
|-----|--------|--------|-------|
| `https://tawde-hospital.vercel.app/` | GET | 200 | 129KB, complete HTML |
| `https://tawde-hospital.vercel.app/` | HEAD | 200 | Valid SSL, no redirects |
| `https://tawde-hospital-6ilhyt8o1-psa-0a4a.vercel.app/` | GET | 302 | Redirects to Vercel SSO (expected for deployment-specific URL) |
| `https://tawde-hospital.vercel.app/` (iPhone UA) | GET | 200 | Mobile user agent works |
| `https://tawde-hospital.vercel.app/` (Pixel 7 UA) | GET | 200 | Mobile user agent works |
| `https://tawde-hospital.vercel.app/` (iPad UA) | GET | 200 | Tablet user agent works |

**Browser automation:** Playwright Chromium was installed but hangs in this sandbox environment — could not complete client-side hydration or console error testing. This is an environment limitation, not a code issue.

---

## 13. Is the New Deployment Ready?

**Yes.** Deployment `dpl_GYCqYQPFHk25ybtFmD6wF7owyUjG` is in `READY` state, target `Production (Current)`, and the production domain `https://tawde-hospital.vercel.app/` is correctly aliased to it.

---

## 14. Does the Production Domain Point to the Latest Deployment?

**Yes.** `https://tawde-hospital.vercel.app/` serves the latest deployment (`dpl_GYCqYQPFHk25ybtFmD6wF7owyUjG`, from commit `606bf26`).

---

## 15. Is Real Physical-Phone Testing Still Necessary?

**Yes.** Physical phone testing has **not** been performed. All verification was done via:
- `curl` with mobile user agents against `https://tawde-hospital.vercel.app/`
- DNS/SSL/network diagnostics from this MacBook

No actual mobile device was used. The user must test on their physical phone to confirm.

---

## 16. Remaining Issues That May Prevent Reliable Mobile Access

| Issue | Status | Description |
|-------|--------|-------------|
| No IPv6 (AAAA records) | NOT FIXED, NOT REQUIRED | Vercel-managed DNS provides only IPv4. If the user's phone/network prefers IPv6, connection may fail. Cannot be changed from this project. |
| Mobile network DNS caching | NOT TESTED | Mobile carriers may cache stale DNS. Cannot be controlled from this project. |
| Individual deployment URLs behind SSO | EXPECTED BEHAVIOR | `...psa-0a4a.vercel.app` URLs require Vercel login. Users must use `https://tawde-hospital.vercel.app/` (production alias) instead. |
| Physical phone verification | PENDING | No physical device available for testing. |

---

## 17. Instructions for Physical Phone Testing

**Open the production URL directly in your phone's browser:**

```
https://tawde-hospital.vercel.app/
```

**Important:** Type or tap this URL directly in Chrome (Android) or Safari (iPhone). Do **not** open it inside WhatsApp, Messenger, Instagram, or any other in-app browser, as those may cache or intercept the request differently.

**What to verify on your phone:**
1. The page loads without "The page couldn't load" error
2. The hospital logo and doctor photograph display
3. The hamburger menu opens and closes
4. The EN / मरathi language switcher works
5. The "APPOINTMENT ENQUIRY" button opens WhatsApp (do not send a message)
6. The "CALL HOSPITAL" button opens the phone dialler

**If the page still fails to load on your phone:**
1. Turn Wi-Fi off and use cellular data (or vice versa) to rule out a local network issue
2. Clear your browser cache and try again
3. Try incognito/private browsing mode
4. Confirm you are visiting `https://tawde-hospital.vercel.app/` (not a `...psa-0a4a.vercel.app` deployment URL)

---

## Conclusion

The production website at `https://tawde-hospital.vercel.app/` is correctly deployed, publicly accessible, and returning HTTP 200 with valid SSL and complete content. **No application or Vercel configuration fault was found.** The reported mobile access failure is most likely due to accessing a deployment-specific URL (behind SSO), mobile network DNS caching, or IPv6 fallback issues — all external to the application. Physical phone testing is required to confirm.
