# Portfolio V5 — Hero Root Cause Investigation Report

**Branch:** `feature/cinematic-portrait-v5`  
**Production `origin/main` (preserved):** `031bb59`  
**Supplied Portrait Asset:** `portfolio-main/public/profile/hero-cinematic-v5.webp` (`1086x1448`, WebP)

---

## 1. Confirmed Root Causes of Rejected Hero Implementations

1. **Conventional Two-Column Grid Layout (`lg:grid-cols-12`):**
   - Previous `Hero.tsx` placed all typography in `lg:col-span-6` / `lg:col-span-7` on the left and confined the portrait inside `lg:col-span-5` on the right (`max-w-[420px]` to `max-w-[450px]`), inside a `max-w-7xl` container. This produced a classic 50/50 split portfolio card rather than a full-viewport (`100svh`) cinematic stage.
2. **Container & Aspect-Ratio Boxiness:**
   - Even after removing explicit borders, constraining the portrait to a side column (`max-h-[68vh]`) made the face relatively small (~22–28% of viewport height) and left large empty dark gaps around the portrait.
3. **Outdoor Daylight Brick Background in Earlier Asset:**
   - The earlier `hero-cinematic.webp` contained a bright daylight sky and brick building, which clashed with the `#0D0D10` dark stage and created a visible rectangular cutout boundary whenever radial masks were softened.
4. **`.gitignore` Exclusion Risk:**
   - `portfolio-main/.gitignore` ignores `public/profile/*.webp` with explicit allowlist exceptions. Adding `!public/profile/hero-cinematic-v5.webp` is mandatory so the new asset is tracked and deployed to Vercel.

---

## 2. V5 Architectural Correction Plan

1. **Full-Viewport Layered Stage (`100vw` × `100svh`):**
   - Remove the `max-w-7xl` two-column split for the portrait stage.
   - Layer 1: Full-screen `#0D0D10` atmospheric background with sampled `#123B50` (left cool blue) and `#F47736` (right copper-orange) lighting + subtle film grain.
   - Layer 2: Large centered-right (`~55–60%` viewport horizontal anchor) full-height portrait (`hero-cinematic-v5.webp`, `1086x1448`) extending from near the top of the viewport to the bottom edge, blended seamlessly via multi-directional radial/linear edge feathering so zero rectangular edges exist.
   - Layer 3: Foreground editorial typography (`Hey, I'm` / **Satyam Mishra.** / `Software Engineer · Full-Stack Developer`) in the upper-left, four compact horizontal capability selectors (`01 — Full-Stack`, `02 — AI Systems`, `03 — Cybersecurity`, `04 — Cloud & Real-Time`), vertical right-edge chapter indicator, lower-right active chapter headline & description, and bottom interaction bar (`Listen to my introduction`, GitHub/LinkedIn/Email, `Scroll to explore ↓`).
