# Portfolio Redesign Implementation Blueprint

**Project:** `bhargav-portfolio` (`C:\Bhargav\01_Development\portfolio`)  
**Branch:** `feat/portfolio-refresh-dec-2026`  
**Creative Direction:** Hybrid Editorial + Interactive 3D (`Silver / Monochrome`)  
**Identity:** Premium, experimental, technical, personal  
**Stack:** React `^18.2.0` + Vite `^6.1.0` + Tailwind CSS `^3.4.17` + Framer Motion `^11.16.4` + Three.js `^0.171.0` (already installed)  
**Status:** Approved Blueprint (decisions locked) — no source files modified.

---

## 1. Design System Proposal

Grounded in `frontend-design`, `ui-ux-pro-max`, `unslop`, and `web-design-guidelines`, the system refines the existing monochrome editorial foundation into a disciplined, high-contrast token architecture.

### 1.1 Colour Tokens (Graphite & Silver Monochrome Ramp)

Pure `#000000` everywhere flattens depth. We introduce a 4-step tinted-neutral surface ramp paired with crisp silver/white ink roles and hairline borders:

| Token | Value | Role |
| :--- | :--- | :--- |
| `--bg-canvas` | `#050506` | Primary page background (matches `theme-color` `#050505`) |
| `--bg-surface-1` | `#0B0B0D` | Raised cards, project showcase containers |
| `--bg-surface-2` | `#121216` | Interactive hover states, glass pill surfaces |
| `--bg-surface-3` | `#1A1A20` | Active selection / focused control fill |
| `--text-primary` | `#F4F4F5` | Headlines, primary body copy (17.8:1 contrast on `#050506`) |
| `--text-secondary` | `#A1A1AA` | Supporting paragraphs, descriptions (7.6:1 contrast) |
| `--text-muted` | `#71717A` | Mono metadata, timestamps, labels (4.5:1+ contrast on `#050506` — replaces unreadable `white/20`–`white/30`) |
| `--accent-silver` | `#E4E4E7` | Primary interactive highlight, active nav indicator, 3D specular rim |
| `--accent-chrome` | `linear-gradient(135deg, #FFFFFF 0%, #A1A1AA 50%, #52525B 100%)` | Reserved strictly for 3D metallic shaders & key signature borders (never body text) |
| `--border-hairline` | `rgba(255, 255, 255, 0.08)` | Section dividers, card outlines (`0.5px` / `1px`) |
| `--border-active` | `rgba(255, 255, 255, 0.24)` | Hover/focus container borders |

> **Contrast Rule (`web-design-guidelines` & `unslop`):** Replace all `text-white/20`, `text-white/25`, and `text-white/30` on readable copy with `--text-muted` (`#71717A` or `text-zinc-400`/`text-white/55`) so every label meets WCAG AA `4.5:1`.

### 1.2 Typography System

Retains the existing editorial trio (`Cormorant Garamond` + `Inter` + `JetBrains Mono`) with stricter scale, weight, and casing discipline:

- **Display / Editorial Headings (`--font-heading`):** `Cormorant Garamond` (weights `300`, `400`, `500`; italic reserved for intentional contrast pairs like `Bhargav` roman + `Tanniru` italic, or section titles).
- **Body / UI (`--font-body`):** `Inter` (weights `400`, `500`; line-height `1.6` for prose, max measure `62ch`).
- **Technical Metadata (`--font-mono`):** `JetBrains Mono` (weights `400`, `500`; `tabular-nums` for all metrics, indices, and dates).
- **Fluid Type Scale:**
  - Hero Display: `clamp(3.25rem, 8vw, 8.5rem)`, `leading-[0.9]`, `tracking-[-0.02em]`
  - Section Title (`h2`): `clamp(2.25rem, 5vw, 4.5rem)`, `leading-[0.95]`
  - Card Title (`h3`): `clamp(1.5rem, 2.4vw, 2.25rem)`
  - Body Lead: `1.0625rem` (`17px`), Body Standard: `0.9375rem` (`15px`)
  - Mono Meta: `0.6875rem` (`11px`, never `<11px` for readable UI text)

### 1.3 Spacing, Layout & Borders

- **4px Grid:** All padding, gaps, and section rhythms use multiples of `4px` (`16px`, `24px`, `32px`, `48px`, `64px`, `96px`).
- **Container:** `max-w-[1360px]` centered, with **asymmetric left rail clearance** on `lg+` (`lg:pl-24 lg:pr-12`) so the fixed `SideNav` (`left-6`) **never** overlaps headings (fixing the `01 HERO` / `Tanniru` overlap observed at `1440×900` and `1280×800`).
- **Section Vertical Rhythm:** `py-24 md:py-36` (consistent, predictable scroll cadence instead of `15vh`–`20vh` jumps).
- **Radius Hierarchy:**
  - Buttons / Pills / Tags: `rounded-sm` (`2px`) or `rounded-md` (`6px`)
  - Showcase Cards / Bento Containers: `rounded-lg` (`8px`–`12px`)
  - Portrait Frame: Architectural crop (`aspect-[4/5] rounded-lg` or masked frame) rather than a generic `rounded-[50%]` oval.

### 1.4 Responsive Behaviour

- **Mobile (`375px–767px`):** Single-column stack; `SideNav` hidden; `Navbar` collapses to hamburger drawer with `aria-expanded`; 3D hero renders either a lightweight static/low-poly canvas or portrait-first layout with subtle ambient 3D behind.
- **Tablet (`768px–1023px`):** 2-column grids for projects/experience; `SideNav` remains hidden to preserve horizontal breathing room.
- **Desktop (`1024px–1440px+`):** Full `lg:pl-24` left rail clearance for `SideNav`, 12-column editorial grids, split Hero (`7 cols` typography / `5 cols` 3D sculpture + portrait toggle/layer).

---

## 2. Detailed Hero Concept (Interactive Three.js + Editorial Typography)

### 2.1 Visual & Conceptual Direction
Instead of a floating portrait next to plain text, the Hero becomes an **interactive monochrome studio**:
- **Left Column (7 cols):** Strong editorial typography (`Bhargav` / *`Tanniru`*), refined role statement (`AI Product Developer · Full-Stack Developer`), quiet status line (`Currently building: Code-RAG · Document AI` — removing the generic `animate-pulse` dot in favor of a crisp static hairline indicator), and two clear actions (`Download CV`, `Explore Work`).
- **Right Column (5 cols) — The 3D Sculpture ("Latent Monolith"):**
  - **Geometry:** A procedural, multi-layered **faceted icosahedral / torus-knot lattice** or **nested wireframe + solid chrome core** (`IcosahedronGeometry(1.4, 2)` outer wireframe cage + `TorusKnotGeometry(0.75, 0.22, 160, 32)` brushed-silver inner core, surrounded by ~120 `InstancedMesh` micro-particles representing vector/geospatial nodes).
  - **Materials (`threejs-materials`):**
    - Inner core: `MeshPhysicalMaterial` (`color: 0xd4d4d8`, `metalness: 0.92`, `roughness: 0.18`, `clearcoat: 0.8`, `clearcoatRoughness: 0.12`, `iridescence: 0.15` for subtle silver-pearl highlights).
    - Outer lattice: `MeshStandardMaterial` (`color: 0x71717a`, `wireframe: true`, `transparent: true`, `opacity: 0.28`).
    - Orbiting nodes: `InstancedMesh` with `MeshBasicMaterial` (`color: 0xe4e4e7`).
  - **Lighting (`threejs-lighting`):**
    - Procedural studio environment map generated via `PMREMGenerator` + `RoomEnvironment` (from `three/addons/environments/RoomEnvironment.js`, zero external `.hdr` download!).
    - Key `DirectionalLight` (`#ffffff`, intensity `2.2`, top-right), cool rim `DirectionalLight` (`#d4d4d8`, intensity `1.4`, back-left), and subtle `AmbientLight` (`0.25`).
  - **Camera & Renderer (`threejs-core`):**
    - `PerspectiveCamera(40, width/height, 0.1, 100)`, `ACESFilmicToneMapping`, `toneMappingExposure: 1.1`, `alpha: true`, `antialias: true`, `dpr` capped at `Math.min(window.devicePixelRatio, 2)`.
  - **Interaction:**
    - Subtle **pointer-driven parallax tilt** (lerped smoothly in `requestAnimationFrame` with `delta` clamping, never jarring).
    - Continuous slow axial rotation (`0.08 rad/s`).
    - **Scroll-linked transition:** As the user scrolls past `#hero`, the sculpture gently scales down and recedes in opacity (`scrollY` progress), handing visual focus cleanly to `#about`.
  - **Portrait Relocation (Approved Decision #1):** Remove `hero_portrait.jpeg` from `HeroSection` and relocate it into `AboutSection` (cleanly framed alongside the editorial bio) so the `Latent Monolith` 3D sculpture holds primary visual focus in `#hero`.
  - **Fallback Strategy:**
    - If `WebGL` context creation fails, `prefers-reduced-motion: reduce` is active, or the device has `hardwareConcurrency <= 2`: render a crisp static SVG/CSS radial-metallic emblem + `hero_portrait.jpeg` fallback with zero WebGL overhead.

---

## 3. Redesigned Projects Section (`#projects`)

Moves away from the uniform 3×3 logo-on-black grid (`ProjectCard.jsx`) into a **tiered editorial showcase**:

### 3.1 Tier 1 — Flagship Case Studies (2-column asymmetric or full-width alternating showcase cards)
Each flagship card displays: index (`01`–`04`), status pill, title, `microDescription` (currently unused in `projectsData.js`!), top 4 tech tags, and a **tailored visual treatment**:

1. **01 — Accessibility Gap Analyzer (`AGA`)**
   - **Visual Direction:** Urban cartographic precision. Uses `landing_dashboard.png` / `ward_intelligence.png` framed in a dark silver-bordered viewport with subtle monochrome duotone treatment (`grayscale-[30%] contrast-105` lifting to full color on hover), paired with key real metrics (`50 Cities`, `4 Phases`, `Railway`).
2. **02 — Code-RAG**
   - **Visual Direction:** Architectural code-intelligence. Since `images: []` currently, render a **live-styled terminal/AST citation preview** built in React/CSS (showing a deterministic Tree-sitter chunk → ChromaDB vector match → `POST /query` cited response motif) rather than a bare `"RAG"` letter fallback.
3. **03 — Saathi**
   - **Visual Direction:** Calm, human-centered product craft. Since `images: []` currently, render an **editorial UI motif card** (soft graphite surface, `Overload Mode` / `Calm Center` pill preview + local-first hybrid architecture badge) until real screenshots are supplied.
4. **04 — Intelligent Document Summarisation (`PRJ-005`)**
   - **Visual Direction:** Systems architecture blueprint. Render a clean **monochrome service-topology diagram** (`React` → `GraphQL` → `Python / gRPC` → `PostgreSQL`) explicitly badged `In Progress · Architecture`.

### 3.2 Tier 2 — Earlier & Community Builds (Compact 5-item editorial index / 2–3 col grid)
`EchoSoul`, `NSS Web App`, `CS Connect`, `Class-Notify`, and `Brain-Bot` appear in a tighter, scannable **Archive / Earlier Builds** sub-grid below the flagship 4, preserving their screenshots and detail routes (`/projects/:id`) while establishing clear hierarchy.

---

## 4. Section-by-Section Redesign Specification

1. **`Navbar`:** Fixed top glass bar (`bg-[#050506]/75 backdrop-blur-xl border-b border-white/[0.08]`). Add `aria-label="Home"` on the globe/brand button and `aria-label` + `aria-expanded` on the mobile menu button.
2. **`SideNav`:** Fixed left rail (`left-6`), visible `lg+`, with `lg:pl-24` clearance on main sections so it never overlaps text. Keep `01`–`08` indicators crisp with `--text-muted` / `--accent-silver`.
3. **`HeroSection`:** Split editorial + 3D sculpture (`Latent Monolith`), `Portfolio — 2026`, `Bhargav Tanniru`, role statement, static-dot building ticker, `Download CV` + `Explore Work`.
4. **`AboutSection`:** 12-col editorial bio + relocated `hero_portrait.jpeg` (clean monochrome architectural frame) + 2-row tech stack tags + 4-stat strip. **Decision #4:** Retain `47 Focused Code-RAG Tests` only after verifying the `Code-RAG` repository test suite and passing results; otherwise replace or update with the verified figure.
5. **`ProjectsSection` (`#projects` & `#initiatives` & `#experience`):**
   - `#projects`: Tier 1 Flagship 4 + Tier 2 Archive 5 (each card wrapped in `<Link to={...}>` for full keyboard/screen-reader accessibility).
   - `#initiatives`: Refined `WizBo` card with `100+ Students Trained`, `5 Schools`, `Paused` badge.
   - `#experience`: `WizBo`, `NSS · VVIT`, `SmartBridge` 3-col cards + `Selected Certifications & Programmes` list.
6. **`ProcessSection`:** Keep 4-step workflow (`01`–`04`) with `ParallaxImage` frames, tightening vertical spacing and ensuring `prefers-reduced-motion` disables parallax transform.
7. **`VisionSection`:** Keep typographic centerpiece (`A Man / Who Brings / Ideas Into Existence`) with updated engineering copy and cleaner hairline framing.
8. **`ContactSection`:** Fix GitHub display handle (`github.com/Bhargav-1438`), keep `MagneticButton` rows (disable magnetic translate on touch/reduced-motion), update footer (`© 2026 Bhargav Tanniru`).
9. **`ProjectDetail` (`/projects/:id`):** Fix `Back to Featured Work` hash navigation (`/#projects`), replace clickable-looking `PlaceholderBox` (`cursor-pointer` on non-interactive div) with a static informational state when `images: []`, and improve `font-mono` contrast.

---

## 5. Animation & Scroll-Interaction Plan

- **Motion Tokens:**
  - `EASE_EDITORIAL`: `[0.16, 1, 0.3, 1]` (crisp deceleration, already used in `FadeIn` — standardize everywhere).
  - `DURATION_MICRO`: `0.2s`–`0.25s` (hover, focus, border shifts).
  - `DURATION_REVEAL`: `0.6s`–`0.75s` (section entrances, `y: 20px` max so it reads as an editorial reveal rather than a slide).
- **Rules (`unslop` & `frontend-design`):**
  - **No** `transition-all` — explicitly animate `transition-colors`, `transition-transform`, or `transition-opacity`.
  - **No** infinite `animate-pulse` on non-live decorative dots.
  - **One orchestrated Hero entrance** (`0.1s`–`0.6s` stagger), not scattered delays past `1.0s`.
  - **Scroll Storytelling:** Use `IntersectionObserver` (`useInView`) for one-shot reveals and `Three.js` scroll-progress modulation in `#hero` only.
  - **Reduced Motion:** Wrap `App` in Framer Motion's `<MotionConfig reducedMotion="user">` and guard `useParallax` + `ThreeHeroCanvas` with `window.matchMedia('(prefers-reduced-motion: reduce)')`.

---

## 6. 3D Technical Architecture & Performance Plan

- **Library Choice (Approved Decision #2):** Use **vanilla `three` (`^0.171.0`) directly** (already in `package.json`) with a dedicated React canvas component (`ThreeHeroCanvas.jsx`). **Do not install `@react-three/fiber` or `@react-three/drei`.**
  - *Justification:* Zero new dependencies, zero React 18/19 peer-dependency friction, smaller bundle (`three` tree-shaken + `RoomEnvironment`), and full control over lifecycle, offscreen pausing, and WebGL disposal.
- **Lazy Loading (`react-best-practices`):**
  - `const ThreeHeroCanvas = lazy(() => import('./ThreeHeroCanvas'));` wrapped in `<Suspense fallback={<HeroVisualFallback />}>` so Three.js (~150KB gzipped) does not block initial HTML/FCP.
- **GPU & Memory Discipline (`threejs-performance`):**
  - Cap pixel ratio: `renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))`.
  - **Pause render loop when offscreen:** Use `IntersectionObserver` on the hero container + `document.visibilityState` listener to cancel `requestAnimationFrame` when scrolled past `#hero` or tab is hidden.
  - **Deterministic cleanup:** On unmount, traverse scene and `.dispose()` all geometries, materials, `PMREMGenerator` render targets, and call `renderer.dispose()`.
  - **Zero external 3D asset fetches:** Procedural geometry + `RoomEnvironment` means 0 `.glb` / `.hdr` network waterfalls.

---

## 7. Component Inventory (Retain, Modify, Replace, Create)

| Component / File | Action | Notes |
| :--- | :--- | :--- |
| `src/pages/Home.jsx` | **Retain** | Minor layout wrapper adjustment if needed. |
| `src/App.jsx` | **Modify** | Wrap in `<MotionConfig reducedMotion="user">`. |
| `src/components/ScrollToTop.jsx` | **Modify** | Handle hash scrolling (`/#projects`) on route navigation. |
| `src/index.css` & `tailwind.config.js` | **Modify** | Add silver/graphite semantic tokens & `lg:pl-24` rail helper. |
| `src/components/portfolio/Navbar.jsx` | **Modify** | Add `aria-label` / `aria-expanded`, refine glass border. |
| `src/components/portfolio/SideNav.jsx` | **Modify** | Fix rail spacing/contrast so it never overlaps content. |
| `src/components/portfolio/HeroSection.jsx` | **Modify** | Integrate lazy `ThreeHeroCanvas` + refined editorial layout. |
| `src/components/portfolio/AboutSection.jsx` | **Modify** | Integrate portrait cleanly + fix contrast/stat wording. |
| `src/components/portfolio/ProjectsSection.jsx` | **Modify** | Split into Tier 1 Flagship (4) + Tier 2 Archive (5). |
| `src/components/portfolio/ProjectCard.jsx` | **Replace / Refactor** | Convert `<div onClick>` to `<Link>`, render `microDescription` & custom visual motifs (`FlagshipProjectCard.jsx` + `ArchiveProjectCard.jsx`). |
| `src/components/portfolio/ContactSection.jsx` | **Modify** | Fix `github.com/Bhargav-1438` handle, reduced-motion guard. |
| `src/pages/ProjectDetail.jsx` | **Modify** | Fix hash back-link, non-clickable placeholder box, contrast. |
| `src/components/portfolio/FadeIn.jsx` | **Modify** | Tighten `y: 20` offset, respect reduced motion. |
| `src/components/portfolio/ParallaxImage.jsx` | **Retain** | Already respects `prefers-reduced-motion`. |
| `src/components/portfolio/ProcessSection.jsx` | **Retain / Polish** | Minor spacing & contrast polish. |
| `src/components/portfolio/VisionSection.jsx` | **Retain / Polish** | Minor contrast polish. |
| `src/components/portfolio/MetricsSection.jsx` | **Remove (or archive)** | Unused dead component. |
| `src/components/portfolio/ThreeHeroCanvas.jsx` | **Create** | Lazy-loaded Three.js `Latent Monolith` scene + `IntersectionObserver` pause. |
| `src/components/portfolio/HeroVisualFallback.jsx` | **Create** | Static/reduced-motion/WebGL-fallback visual. |

---

## 8. Phased Implementation Sequence

1. **Phase 1 — Foundation, Hygiene & Accessibility:**
   - **Files:** `src/index.css`, `tailwind.config.js`, `index.html`, `src/App.jsx`, `src/components/ScrollToTop.jsx`, `src/components/portfolio/Navbar.jsx`, `src/components/portfolio/SideNav.jsx`, `src/components/portfolio/ContactSection.jsx`.
   - **Scope:** Add graphite/silver CSS tokens and `lg:pl-24` left-rail clearance; fix broken `/manifest.json` link, `ContactSection.jsx` GitHub handle (`github.com/Bhargav-1438`), `ScrollToTop.jsx` hash routing (`/#projects`), `Navbar.jsx` ARIA labels, and `<MotionConfig reducedMotion="user">` in `App.jsx`.
2. **Phase 2 — 3D Hero Experience (`Latent Monolith`) & Portrait Relocation:**
   - **Files:** `src/components/portfolio/ThreeHeroCanvas.jsx` (new), `src/components/portfolio/HeroVisualFallback.jsx` (new), `src/components/portfolio/HeroSection.jsx`, `src/components/portfolio/AboutSection.jsx`.
   - **Scope:** Implement lazy-loaded vanilla Three.js `0.171.0` sculpture (`Icosahedron` + `TorusKnot` + `InstancedMesh` + `RoomEnvironment`, DPR cap `<= 2`, `IntersectionObserver` pause, full `.dispose()` cleanup), reduced-motion/low-power/WebGL fallback, and relocate `hero_portrait.jpeg` from `HeroSection.jsx` to `AboutSection.jsx`. Verify `Code-RAG` test suite before locking the `47 Focused Code-RAG Tests` stat.
3. **Phase 3 — Tiered Projects Showcase & Detail Page:**
   - **Files:** `src/components/portfolio/FlagshipProjectCard.jsx` (new), `src/components/portfolio/ProjectCard.jsx`, `src/components/portfolio/ProjectsSection.jsx`, `src/pages/ProjectDetail.jsx`, `src/lib/projectsData.js` (if needed for verified links/media).
   - **Scope:** Split `#projects` into Tier 1 Flagship Case Studies (`AGA`, `Code-RAG`, `Saathi`, `PRJ-005` with custom visual directions) and Tier 2 Archive Builds (`EchoSoul`, `NSS Web App`, `CS Connect`, `Class-Notify`, `Brain-Bot`) using semantic `<Link>` cards; fix `ProjectDetail.jsx` back-link and placeholder states.
4. **Phase 4 — Motion Polish, Cautious Asset Optimization & Final QA:**
   - **Files:** `src/components/portfolio/FadeIn.jsx`, `src/components/portfolio/ProcessSection.jsx`, `src/components/portfolio/VisionSection.jsx`, `public/images/projects/aga/*.png` (→ `.webp` alongside originals), and verified unused assets/components (`MetricsSection.jsx`, `hero_portrait.png`, `code.png` only after reference check).
   - **Scope:** Standardize motion tokens (`EASE_EDITORIAL`), convert large AGA PNGs to WebP while **preserving original PNGs until visual QA passes**, verify all references before removing any unused files, run `npm run build` + `npm run lint`, and run desktop (`1440×900`) + mobile (`375×812`) visual & accessibility QA.

---

## 9. Performance & Accessibility Acceptance Criteria

### Performance
- **LCP:** `<= 2.5s` on desktop/mobile (Hero text paints immediately; 3D canvas is lazy-loaded).
- **CLS:** `< 0.05` (explicit aspect ratios on portrait, 3D container, and project cards).
- **3D Frame Budget:** Steady `60fps` on desktop with `<= 10` draw calls (using `InstancedMesh`), `0` WebGL memory leaks on route navigation, and `0%` GPU usage when scrolled past `#hero`.
- **Bundle:** `npm run build` succeeds with zero warnings/errors; Three.js isolated in its own async chunk.

### Accessibility (`web-design-guidelines`)
- **Contrast:** All text and mono metadata meet `>= 4.5:1` contrast against `#050506` / `#0B0B0D`.
- **Keyboard Navigation:** All project cards (`<Link>`), nav links, CV download, and mobile menu controls are reachable via `Tab` with visible `focus-visible` outlines.
- **ARIA & Semantics:** Landmark `<main>`, `<nav>`, `<section>`, proper heading hierarchy (`h1` once in Hero, `h2` per section), `aria-label` on icon buttons, `aria-hidden="true"` on purely decorative 3D canvas.
- **Reduced Motion:** With `prefers-reduced-motion: reduce`, `ThreeHeroCanvas` falls back to static `HeroVisualFallback`, `ParallaxImage` freezes, and `FadeIn` renders immediately.
