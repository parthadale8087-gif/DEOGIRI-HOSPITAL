# TAWDE HOSPITAL — Fresh Vercel Deployment Report

**Report date:** Mon Dec 28 2026
**GitHub repository:** `parthadale8087-gif/TAWDE-HOSPITAL` (branch: `main`)
**Latest commit:** `79540f12138d8ac57fa9a89acbd179b605a901a5` — "Add production access diagnostic report"

---

## 1. New Vercel Project

| Field | Value |
|-------|-------|
| Project name | `tawde-hospital-clean` |
| Project ID | `psa-0a4a/tawde-hospital-clean` |
| Team/org | `psa-0a4a` |
| Framework | Next.js 16.5.3 (auto-detected) |
| Build command | `next build` |
| Install command | default (npm install) |
| Output directory | Next.js default (`.next`) |
| Node.js version | 26.x |
| Git integration | Connected to `parthadale8087-gif/TAWDE-HOSPITAL` |
| Production branch | `main` |

---

## 2. Environment Variables Restored

| Variable | Production Value | Preview Value | Scope |
|----------|-----------------|---------------|-------|
| `NEXT_PUBLIC_SITE_URL` | `https://tawde-hospital-clean.vercel.app` | `https://tawde-hospital-clean.vercel.app` | Production + Preview |

No other environment variables were found on the original project. The old project (`tawde-hospital`) remains untouched with its own `NEXT_PUBLIC_SITE_URL` set to `https://tawde-hospital.vercel.app`.

---

## 3. Build and Deployment Results

| Check | Command | Result |
|-------|---------|--------|
| TypeScript | `npx tsc --noEmit` | PASS — 0 errors |
| ESLint | `npm run lint` | PASS — 0 errors, 0 warnings |
| Production build | `npm run build` | PASS — all 7 routes static, no warnings |
| Vercel deployment | `vercel deploy --prod` | PASS — READY |

**Deployment details:**
- Deployment ID: `dpl_Fn7aqbrgpE7SAzeKS9PB7KjcWfEo`
- Deployment URL: `https://tawde-hospital-clean-abn4976ft-psa-0a4a.vercel.app`
- Production URL: `https://tawde-hospital-clean.vercel.app`
- Status: **READY**
- Target: production
- Build duration: ~76s
- Post-build: ~17s

---

## 4. New Deployment URL

**Temporary production URL:** `https://tawde-hospital-clean.vercel.app/`

This URL is publicly accessible without authentication. Please test this on both physical phones before proceeding with domain transfer.

---

## 5. Production Domain Status

| Check | Result |
|-------|--------|
| Domain configured | `tawde-hospital-clean.vercel.app` (Vercel-managed) |
| Custom domains | None (0) — same as original project |
| SSL certificate | Valid wildcard `*.vercel.app` (Google Trust Services WR1) |
| Certificate valid until | Jan 29 2027 |
| Protocol | TLS 1.3, HTTP/2 |
| Public access | Yes — no authentication required |
| Deployment protection | `vercel_authentication` (only on individual deployment URLs, NOT on production alias) |
| Firewall rules | None configured — Bot Protection Off |

---

## 6. SSL and Public Access Status

| Check | Result |
|-------|--------|
| DNS resolution | Resolves to Vercel edge IPs |
| HTTPS/TLS handshake | PASS |
| Certificate hostname match | PASS (`tawde-hospital-clean.vercel.app` matches `*.vercel.app`) |
| No auth challenge | PASS — full HTML served without redirect |
| No redirect loops | PASS |

---

## 7. Mobile Browser Test Results

**Testing method:** curl with mobile user agents against `https://tawde-hospital-clean.vercel.app/`

| Device / User Agent | HTTP Status | Result |
|---------------------|-------------|--------|
| Desktop Chrome | 200 | PASS |
| iPhone Safari (iOS 17) | 200 | PASS |
| Android Chrome (Pixel 7) | 200 | PASS |
| No-cache request | 200 | PASS |

**Asset loading:**

| Asset | Status |
|-------|--------|
| Hospital logo (`tawde-hospital-logo.png`) | HTTP 200 ✅ |
| Doctor photograph (`doctor-pradip-tawde.jpg`) | HTTP 200 ✅ |
| Font file 1 (`77325a6a...woff2`) | HTTP 200 ✅ |
| Font file 2 (`82450a18...woff2`) | HTTP 200 ✅ |

**Page content verification:**

| Check | Result |
|-------|--------|
| Exactly one `<html>` element | PASS (1) |
| Exactly one `<body>` element | PASS (1) |
| Viewport meta tag | `width=device-width, initial-scale=1` ✅ |
| Canonical URL | `https://tawde-hospital-clean.vercel.app` ✅ |
| OG URL | `https://tawde-hospital-clean.vercel.app` ✅ |
| WhatsApp link | Present, correctly URL-encoded ✅ |
| Call Hospital (`tel:+919359453235`) | Present ✅ |
| "Book Appointment" button | 0 occurrences ✅ |
| Mane Hospital references | 0 occurrences ✅ |
| localhost references | 0 occurrences ✅ |
| Page size | 129,181 bytes |

---

## 8. Original Domain Transfer Status

**NOT YET COMPLETED.** The original domain `https://tawde-hospital.vercel.app` remains attached to the old project `psa-0a4a/tawde-hospital`.

**Next steps (requires your approval):**

1. **Physical phone test:** Test `https://tawde-hospital-clean.vercel.app/` on both physical phones.
2. **Approve domain transfer:** Confirm the new deployment works on your phones.
3. **Domain transfer:** Move `tawde-hospital.vercel.app` from old project to new project.
4. **Update env var:** Change `NEXT_PUBLIC_SITE_URL` to `https://tawde-hospital.vercel.app` on the new project.
5. **Redeploy:** Deploy the latest commit with the updated env var.
6. **Verify:** Test `https://tawde-hospital.vercel.app/` again after transfer.
7. **Old project deletion:** Delete `psa-0a4a/tawde-hospital` only after everything is verified.

---

## 9. Missing Settings

| Setting | Status |
|---------|--------|
| NEXT_PUBLIC_SITE_URL (Production) | ✅ Configured |
| NEXT_PUBLIC_SITE_URL (Preview) | ✅ Configured |
| Custom domains | None (matches original project) |
| Middleware | None (matches original project) |
| Redirects/rewrites | None (matches original project) |
| Firewall rules | None (matches original project — Bot Protection Off) |

No missing settings detected. The new project configuration matches the original project's settings.

---

## 10. Old Project Deletion Readiness

**NOT SAFE TO DELETE YET.** The old project `psa-0a4a/tawde-hospital` must remain available until:

1. You have tested `https://tawde-hospital-clean.vercel.app/` on both physical phones and confirmed it works.
2. The domain `tawde-hospital.vercel.app` has been transferred to the new project.
3. The original URL `https://tawde-hospital.vercel.app/` has been verified after the transfer.

Once all three steps are complete and you give approval, the old project can be deleted as a separate final operation.

---

## Instructions for Physical Phone Testing

**Test URL:** `https://tawde-hospital-clean.vercel.app/`

1. Open Chrome (Android) or Safari (iPhone) directly — not inside WhatsApp, Instagram, or any in-app browser.
2. Type or tap the URL above in the address bar.
3. Verify the page loads without "The page couldn't load" error.
4. Test: hamburger menu, language switcher (EN/मराठी), WhatsApp button, Call Hospital button.
5. Try both Wi-Fi and cellular data to rule out network-specific issues.

Please report back whether the new URL works on both phones before proceeding with domain transfer.
