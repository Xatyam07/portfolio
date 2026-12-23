# PORTFOLIO PRODUCTION ROOT CAUSE REPORT

**Investigation Date:** 2026-12-24  
**Production Domains Investigated:** `https://satyam.site/` and `https://www.satyam.site/`  
**Repository:** `https://github.com/Xatyam07/portfolio`  
**Mode:** Read-Only Investigation (no source edits, merges, or deployments performed)

---

## 1. Executive Summary
`https://satyam.site/` and `https://www.satyam.site/` are currently serving an **outdated commit (`df4576a680c7506869cebf9831033ebee1ee72b3`)** on `origin/main` (from Pull Request #1, which merged an earlier commit `1dc3662`). Because `origin/main` has **not** been updated with the 4 subsequent commits on `feature/cinematic-portfolio-v3` (`af6c3e2`, `578feec`, `eead7b7`, `4cf96d1`), production still renders the older blinds-based hero, still displays `"Founder"` in 7 places, and returns **HTTP 404 / 400** for both personal photographs (`/profile/hero-cinematic.webp` and `/profile/recruiter-formal.webp`), which were missing from `origin/main` due to `public/profile/*.webp` in `.gitignore`.

---

## 2. Confirmed Root Causes
1. **Unmerged Latest Redesign (`origin/main` vs `origin/feature/cinematic-portfolio-v3`):**
   - Pull Request #1 (`df4576a`) merged `feature/cinematic-portfolio-v3` at commit `1dc3662` (the earlier blinds-based design with `Founder` branding).
   - Four newer commits exist exclusively on `origin/feature/cinematic-portfolio-v3` (`4cf96d1`) and have **not** been merged into `main`:
     - `af6c3e2` — Original Engineering Intelligence portfolio with Dual Mode, Photo 1 & Photo 2 integration, and complete removal of `Founder` branding.
     - `578feec` — `.gitignore` fix (`!public/profile/hero-cinematic.webp`, `!public/profile/recruiter-formal.webp`) + committing both WebP photographs.
     - `eead7b7` — Reconciled IDE-formatted files.
     - `4cf96d1` — Resend email integration (`POST /api/contact`).
2. **Photographs Missing from `origin/main` (`.gitignore` Exclusion):**
   - `origin/main:portfolio-main/.gitignore` line 44 contains `public/profile/*.webp`, which excluded `hero-cinematic.webp` and `recruiter-formal.webp` from `1dc3662` / `df4576a`.
   - Consequently, `origin/main` only has `image2.jpeg`, `image5.jpeg`, `image6.jpeg`, `imagee.jpeg`, and `originals/*.webp`—NOT `hero-cinematic.webp` or `recruiter-formal.webp`.
3. **Why Previous Verification Reported `hasHeroPhoto: true`, `contactPhotoLoaded: true`, `hasFounder: false`:**
   - `scratch/verify_v3.mjs` tested the **local** Next.js build (`http://127.0.0.1:3005/`) on branch `feature/cinematic-portfolio-v3` (where `hero-cinematic.webp` and `recruiter-formal.webp` existed on disk and `Founder` had been removed), **not** live `https://satyam.site/` (which was serving `origin/main` at `df4576a`).

---

## 3. Git Branch Comparison & Commit SHAs
- **Current Local Branch:** `feature/cinematic-portfolio-v3`
- **Local & Remote `feature/cinematic-portfolio-v3`:** `4cf96d1e5ed15456c7439507b558854c4a7c4998`
- **Remote `origin/main`:** `df4576a680c7506869cebf9831033ebee1ee72b3` (`Merge pull request #1 from Xatyam07/feature/cinematic-portfolio-v3`)
- **Working Tree (`git status --short`):** Clean (only untracked `scratch/` & investigation artifacts outside `src/`).
- **Missing Changes in `origin/main` (`git diff --stat origin/main..origin/feature/cinematic-portfolio-v3`):** 35 files changed (`+2709 / -1775`), including `.gitignore`, `hero-cinematic.webp`, `recruiter-formal.webp`, `Hero.tsx`, `VenueVerseFlagship.tsx`, `EngineeringCommandCentre.tsx`, `RecruiterModeView.tsx`, `ContactSection.tsx`, `ContactForm.tsx`, `ModeProvider.tsx`, `TopologyCanvas.tsx`, `api/contact/route.ts`, `personal.ts`, `projects.ts`, and `site-config.ts`.

---

## 4. Vercel Project Mapping & Deployment Audit
Two Vercel projects are connected to `Xatyam07/portfolio`:
1. **`xatyam07portfolio`** — Serves `https://satyam.site/` and `https://www.satyam.site/`:
   - **Latest Production Deployment:** `8802127878` (`df4576a`, `state: success`) → `https://xatyam07portfolio-7q340ucpf-satyams-projects-cfbfd016.vercel.app`
   - **Latest Preview Deployment:** `8802727872` (`4cf96d1`, `state: success`) → `https://xatyam07portfolio-3f3rdtmbo-satyams-projects-cfbfd016.vercel.app`
2. **`portfolio`** — Secondary connected project:
   - **Latest Production Deployment:** `8802117856` (`df4576a`, `state: success`) → `https://portfolio-o2vtvnl79-satyams-projects-cfbfd016.vercel.app`
   - **Latest Preview Deployment:** `8802611761` / `8802584992` (`eead7b7`, `state: success`)

**Limitation:** Direct Vercel dashboard API settings (root directory, env var values, custom domain bindings) are not accessible without a Vercel API token; mapping is established from GitHub Deployment API records and live HTTP responses. Additionally, `*.vercel.app` preview URLs return `<title>Login – Vercel</title>` to unauthenticated headless requests due to Vercel Deployment Protection.

---

## 5. Photograph Asset Investigation

| Metric | Photo 1 (`hero-cinematic.webp`) | Photo 2 (`recruiter-formal.webp`) |
| --- | --- | --- |
| **Local Path** | `portfolio-main/public/profile/hero-cinematic.webp` | `portfolio-main/public/profile/recruiter-formal.webp` |
| **File Size** | `79,188` bytes | `39,088` bytes |
| **Tracked on `origin/feature/cinematic-portfolio-v3`** | Yes (`blob e17fb955...`) | Yes (`blob 35950a41...`) |
| **Tracked on `origin/main` (`df4576a`)** | **No** (excluded by `.gitignore`) | **No** (excluded by `.gitignore`) |
| **Live Production URL** | `https://satyam.site/profile/hero-cinematic.webp` | `https://satyam.site/profile/recruiter-formal.webp` |
| **Live HTTP Status (Direct)** | **HTTP 404** | **HTTP 404** |
| **Live `/_next/image` Status** | **HTTP 400** | **HTTP 400** |
| **Live Browser `naturalWidth × naturalHeight`** | `0 × 0` (broken) | `0 × 0` (broken, alt text shown) |

---

## 6. Live Production Browser & Screenshot Evidence (`https://satyam.site/`)
Inspected `https://satyam.site/` in headless Chrome (`1440×900` desktop & `390×844` mobile) **without** hovering or moving the cursor:
- **Hero (`prod-desktop-hero.png`, `prod-mobile-hero.png`):** Displays the old blinds-based design (`SATYAM MISHRA`, `"move your cursor to peek through the blinds"`, `"Founder & Lead Developer of VenueVerse (200+ users)"`), with `/_next/image?url=%2Fprofile%2Fhero-cinematic.webp&w=1920&q=75` failing with **HTTP 400** (`naturalWidth: 0`).
- **Profile / Footer (`prod-desktop-profile.png`):** Displays the old `"Two ways in. Pick yours."` footer with a broken image icon (`alt="Satyam Mishra..."`) for `recruiter-formal.webp` (**HTTP 400**).
- **Founder Branding on `origin/main` & Live `satyam.site`:** `founderCount: 7` in rendered DOM (`Hero.tsx`, `MetroJourney.tsx`, `Projects.tsx`, `AudioIntroButton.tsx`, `personal.ts`, `site-config.ts`).
- **Browser Console Errors:** `0` JS exceptions (`consoleErrors: []`), `6` failed image network responses (`HTTP 400` on `/_next/image` for `hero-cinematic.webp` and `recruiter-formal.webp`).
- **Preview Screenshots:** Unauthenticated headless Chrome hit Vercel Deployment Protection (`Login – Vercel`) on `https://xatyam07portfolio-3f3rdtmbo-satyams-projects-cfbfd016.vercel.app/`. Equivalent v3 local production captures are in `scratch/v3/` (`v3-hero.png`, `v3-venueverse.png`, `v3-command.png`, `v3-contact.png`, `v3-recruiter.png`, `v3-mobile.png`).
- **Production Screenshots:** Saved in `scratch/prod-audit/`:
  - `prod-desktop-hero.png`
  - `prod-desktop-profile.png`
  - `prod-mobile-hero.png`

---

## 7. Recommended Corrective Actions (Awaiting Your Approval)
All fixes are **already implemented and verified** on `origin/feature/cinematic-portfolio-v3` (`4cf96d1e5ed15456c7439507b558854c4a7c4998`):
- Both `hero-cinematic.webp` and `recruiter-formal.webp` are un-ignored and committed.
- All 7 `Founder` occurrences are removed (`0` matches in `src/`).
- Original Engineering Intelligence design, Dual Mode (`Immersive` / `Recruiter`), VenueVerse `200+` counter, and Resend `POST /api/contact` are implemented.

**Next Step (requires your approval):**
1. Open and merge a new Pull Request from `feature/cinematic-portfolio-v3` (`4cf96d1`) into `main` (`https://github.com/Xatyam07/portfolio/compare/main...feature/cinematic-portfolio-v3?expand=1`).
2. Wait for `xatyam07portfolio` production deployment to succeed on `satyam.site` and `www.satyam.site`.
3. Re-run browser verification directly against `https://satyam.site/` and `https://www.satyam.site/` to confirm HTTP `200` on both photographs, `naturalWidth > 0`, `founderCount: 0`, and live Resend email delivery.
