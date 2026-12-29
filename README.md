# Signature 3D Kit

Production-grade **Signature 3D** immersive website kit and live showcase demos built for high-ticket ($5k–$60k) agency web experiences.

## Stack
- **Next.js (App Router, TypeScript)** — semantic HTML content layer, metadata, OG, `sitemap.xml`, `robots.txt`, dynamic client-only 3D imports.
- **React Three Fiber + drei + @react-three/postprocessing + Three.js GLSL** — custom shaders, scroll-driven Catmull-Rom camera rail, clamped ACES Filmic bloom (zero white-outs).
- **GSAP + ScrollTrigger + Lenis** — silky smooth scroll synced to 3D camera progress via refs (zero React re-renders per scroll/mousemove).
- **Framer Motion + Tailwind CSS** — crisp UI choreography, page transitions, and accessible controls.

## Live Showcase Routes
- `/` — **Kit Gallery Index** with live 4-scene hero switcher and full section library preview.
- `/demo/relay` — **Relay** (dark neon automation agency, sweeping GLSL light streams + live workflow-node inspector).
- `/demo/astra` — **Astra Spatial** (futuristic floating 3D monolith studio with holographic glass & camera rail).
- `/demo/summit` — **Summit Estates** (luxury local home engineering brand proving 3D works for high-ticket local services).

## Engine Safeguards
- **Zero White-Outs**: Every particle shader clamps `gl_PointSize`, fades/discards particles near the camera near-plane, uses `NormalBlending` with bounded alpha, and runs under clamped ACES Filmic tone mapping.
- **Adaptive Performance Tiers** (`src/components/engine/usePerformanceTier.ts`): Detects GPU/device/mobile/`prefers-reduced-motion`/WebGL support and automatically scales DPR, particle counts, and bloom—falling back to an architectural static layer when needed.
- **Instant Reachability**: Persistent `FastNav` with keyboard skip-to-content, above-the-fold CTAs, and one-click Static Reader toggle so buyers never fight animations to reach pricing or booking.
- **KTX2 + Draco Ready** (`src/lib/assetLoaders.ts`): Drop client `.glb` models into `/public/models/` and load them with `createSignatureGLTFLoader`.

## How to Start a New Client Build from This Kit
1. **Clone or copy** this repository into a new client folder.
2. **Edit one file — `src/config/themes.ts`**:
   - Add a new entry to `BRAND_THEMES` (or replace an existing one) with the client's `colors`, `scenePalette`, `heroScene` (`"light-stream" | "monolith-cluster" | "particle-morph" | "holographic-globe"`), `hero`, `workflow`, `chapters`, `services`, `caseStudies`, `testimonials`, `pricing`, and `contact`.
3. **Point `src/app/page.tsx`** to `<DemoExperienceShell theme={BRAND_THEMES.yourClient} />`.
4. **Optional custom 3D model**: Compress client `.glb` with Draco/KTX2, place in `/public/models/`, and mount via `createSignatureGLTFLoader` inside `src/components/scenes/`.
5. **Verify & Deploy**:
   ```bash
   npm install
   npm run typecheck
   npm run build
   npm run start
   ```
