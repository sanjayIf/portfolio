# Backend Engineer Portfolio — Design Specification

## Overview

A redesign of Sanjay's single-page portfolio into a dark "systems console" aesthetic that reads
unmistakably as a backend engineer's site — while keeping a Bruno-Simon-style interactive 3D
centerpiece and motion-driven sections.

- **Direction:** 3D Systems Hero + technical, framer-motion-driven content sections.
- **Centerpiece:** a minimal, mouse-reactive R3F particle field (selective bloom, lerped parallax).
- **Accent:** electric cyan on near-black.
- **Content:** the *real* data in `src/data/` is the source of truth. The placeholder text currently
  hardcoded in the section components (Go / San Francisco / "Tech Company" / fictional projects) is
  replaced with Sanjay's actual work.

Stack stays: React 19 + Vite + R3F/three/drei + @react-three/postprocessing + gsap + zustand +
Tailwind 3 (JSX). **Adds** `framer-motion` and `lucide-react`. No shadcn, no TypeScript.

## Source content (the truth)

All real, no invented facts.

- **Name:** Sanjaykumar P. Pateliya ("Sanjay").
- **Role:** Laravel Developer at **Invisible Fiction**, since **1 May 2024**.
- **Location:** Anand, Gujarat.
- **Email:** `sly.sanjay2018@gmail.com`.
- **GitHub / LinkedIn:** placeholder hrefs (`#`) — Sanjay will replace.
- **Stack:** Laravel, PHP, Python, MySQL, Node.js, Express; React, JavaScript, Tailwind, Bootstrap;
  React Three Fiber, Agora.io, WebSockets, Unity WebGL; AWS EC2/S3/Route 53/CloudFront; Git, Postman, Vite.
- **Projects:** the 19 in `src/data/projects.js`, verbatim.
- **Skills:** the 5 categories in `src/data/skills.js`, verbatim.

## Visual System

### Color tokens (replace the current cream palette in `:root`)

| Token | Value | Usage |
|-------|-------|-------|
| `--bg` | `#0a0d12` | page background |
| `--bg-elev` | `#0d1117` | raised panels |
| `--surface` | `#11161d` | cards / tiles |
| `--surface-2` | `#161c24` | nested surface |
| `--border` | `#1e2630` | hairlines, tile borders |
| `--border-2` | `#2a3441` | stronger borders |
| `--text` | `#e6edf3` | primary text |
| `--text-2` | `#8b97a6` | secondary text |
| `--text-3` | `#7e8b9a` | tertiary / labels (≈4.5:1 on surface, AA) |
| `--accent` | `#22d3ee` | electric cyan |
| `--accent-2` | `#0891b2` | deep cyan (gradients) |
| `--accent-glow` | `rgba(34,211,238,0.15)` | hover glow |
| `--signal-wip` | `#f5b342` | WIP status |
| `--signal-muted` | `#5b6672` | discontinued / archived |

### Typography ("Developer Mono" pairing — avoids the overused Space Grotesk/Inter)

- **Display / headings:** IBM Plex Sans (500–700) — clean, technical, readable at scale.
- **Body:** IBM Plex Sans (400).
- **Mono signature:** JetBrains Mono — eyebrows, section indices (`01`), tech badges, category
  labels, nav, identity card, footer credits. This is the element that makes the site read "engineer."
- Loaded via Google Fonts with `display=swap`; system fallbacks so the page stays readable if fonts fail.
- Extreme size contrast: clamp hero headline down to 11px mono labels.

### Texture & ambience

- Keep the SVG `feTurbulence` noise grain overlay; re-tune opacity for the dark base (~0.03).
- Faint dotted/line grid behind hero + footer (CSS background, masked to fade at edges).

### Custom cursor

- Small cyan ring (12px) following the mouse with lerp; grows to ~40px / lowers opacity over
  interactive elements. Native cursor hidden on desktop only.
- Disabled on touch devices and under `prefers-reduced-motion`.
- `requestAnimationFrame` loop, single component (`CustomCursor.jsx`).

## Motion System

- **framer-motion** — section reveals (`whileInView` + stagger), char-by-char About scrub
  (`useScroll`), nav active-section indicator (`layoutId`), project card hover/expand, magnetic
  buttons, intro reveal.
- **R3F + postprocessing** — hero particle field with selective Bloom (`emissiveIntensity`/additive
  points, `luminanceThreshold` tuned so only the points bloom).
- **gsap** — available for the footer scroll parallax (kept from existing dep); otherwise prefer
  framer-motion `useScroll` to avoid running two scroll engines.
- **Reduced motion:** `prefers-reduced-motion: reduce` renders everything in final state; the canvas
  renders a single static frame (or a CSS gradient fallback); no cursor animation; no kinetic text.

## Sections (single page, in order)

Anchors/ids preserved for nav + smooth scroll: `hero`, `about`, `skills`, `projects` (Work),
`experience`, `contact`.

### 0. Loader → intro
Re-skin the existing `Loader`: a short mono "boot" line (e.g. a thin cyan progress rule + a
`booting…` → `ready` flip) that fades into the hero. Keep it brief.

### 1. Navigation
Fixed top bar, mono. Left: `sanjay` wordmark with a blinking cyan caret. Right: links
`about · work · experience · contact` (uppercase mono, tracked) + a GitHub icon (lucide). Active
section gets a cyan underline/pill via framer `layoutId`. Reuse the existing IntersectionObserver +
zustand `activeSection`. Mobile: condensed; menu may collapse but stays usable.

### 2. Hero (100vh)
- **Background:** R3F `ParticleField` — a low-density field of additive cyan points drifting in 3D.
  Mouse moves the camera/field via lerp (parallax); subtle displacement near the pointer. Bloom
  post-processing. DPR capped; paused when offscreen; static under reduced motion.
- **Foreground (keep copy):**
  - Role line (mono, cyan dot separators): "Backend engineer, VR experimenter, always learning"
  - Headline (Space Grotesk, clamp huge): "I build backends and experiment with VR."
  - Sub: "Some work. Some taught me expensive lessons. I'm still learning how to build at scale."
  - CTA (magnetic): "See my work →" scrolls to Work.
- **Stat strip** (mono, derived from real facts, no new claims): `Laravel · Python · AWS · Real-time · 19 systems shipped`.
- Entrance: line/letter stagger via framer-motion.

### 3. About
Keep Sanjay's voice; correct the placeholder facts.
- Lead (kept): "I don't always get it right on the first try."
- Body (kept, with one factual fix): keep both paragraphs, but change "comfortable with Go and React"
  → "comfortable with **Laravel, PHP, and React**". Keep the VR/AR line and the
  performance-vs-maintainability line.
- Real facts (location, role, company, since) are consolidated into the mono **whoami identity
  card** rather than a separate emoji stat list — same information, one technical treatment. The
  unverifiable "5+ years" line is dropped.
- Treatment: char-by-char scroll-driven opacity reveal on the body (framer `useScroll`), plus a small
  mono **identity card** to the side — a stylized `whoami` / JSON-ish block built from the real facts
  (name, role, location, focus). Decorative, content-derived.

### 4. Skills
Data source: `src/data/skills.js` (Backend / Frontend / Database / Cloud · Infra / Real-time), verbatim.
- Technical tile grid: each category is a labeled group — mono uppercase category label (cyan), then
  skill pills (mono, bordered, hover → cyan border + text).
- Staggered `whileInView` reveal.

### 5. Work (Projects) — id `projects`
Data source: `src/data/projects.js` (all 19), verbatim. Display-only (data has no URLs).
- **Bento grid** (adapted from the `bento_grid` recipe, ported to JSX + cyan): a responsive grid of
  varying tile sizes.
- **8 featured tiles:** Behind The Wall, Fiction OT, JADAI, EzSales, Fiction Mech, Streaming App,
  T-Shirt Customizer, React Chat App. Each tile: mono index `01`, title (Space Grotesk), subtitle,
  description (line-clamped), tech badges (mono pills), and a category/status chip driven by
  `category` + `status` (Live / WIP / Discontinued / Prototype / Design).
- **"View all 19" tile:** dashed cyan border; opens a focus-trapped **modal** (`ProjectsModal`)
  listing every project (title + tech + status badge), Escape to close, body scroll locked, focus
  returns to the tile on close.
- Hover: lift + cyan border-glow + faint dotted radial texture. Entrance: staggered reveal. Tile tilt
  optional (disabled on touch / reduced motion).

### 6. Experience — id `experience`
Reframed from a multi-job timeline (Sanjay has one professional role) into a **project constellation**
using the `Radial_Orbital_Timeline` recipe, adapted to JSX + cyan.
- **Center hub:** "Invisible Fiction — Laravel Developer — since May 2024".
- **Orbiting nodes:** the real Invisible-Fiction projects (Behind The Wall, Fiction OT, Fiction Mech,
  Fiction Archwiz, JADAI, EzSales, Invisible Fiction 3D, Streaming App, DXF→JSON, …). Each node:
  name + category + status; **no fabricated dates**.
- **Connections (`relatedIds`)** express shared tech/domain, e.g. VR cluster {Fiction OT, Fiction
  Mech, Streaming App}; web/CRM cluster {EzSales, JADAI, Invisible Fiction 3D, Fiction Archwiz}; AR
  {Behind The Wall}. Clicking a node expands a card and highlights connected nodes (auto-rotation
  pauses).
- Personal/side projects (React Chat, WebSocket Cursor, T-Shirt Customizer) live in Work, not here.
- **Mobile fallback:** a clean vertical list (role header + grouped projects) — the radial layout does
  not fit small screens.
- New data file `src/data/timeline.js` holds the hub + nodes + relations + status mapping.

### 7. Contact / Footer — id `contact`
**Motion footer** (adapted from `Motion_Footer`, ported to JSX + cyan):
- Giant background wordmark `SANJAY`; aurora glow + masked grid.
- Heading (kept): "Let's talk." + note (kept): "Got an interesting problem? …"
- Real email link `sly.sanjay2018@gmail.com` as a magnetic glass pill; GitHub + LinkedIn pills with
  placeholder hrefs (`#`, clearly marked TODO for Sanjay to replace).
- Tech marquee: `Laravel · Python · Node · AWS · Agora · WebSockets · MySQL`.
- Back-to-top magnetic button.
- Footer line (kept): "© 2026 Sanjay. Built human, not by algorithms." Location `Anand, Gujarat` shown
  in the credits row.

## Architecture (SOLID, data-driven)

- **Single responsibility:** each section renders one thing; layout/animation primitives are separate
  (`ParticleField`, `CustomCursor`, `MagneticButton`, `ProjectCard`, `ProjectsModal`,
  `OrbitalTimeline`, `Footer`).
- **Open/closed:** add projects/skills/timeline nodes by editing data files, not components.
- **Consistent interfaces:** all sections follow the same shape; cards/pills receive only the props
  they need (no big config objects).
- **Dependency inversion:** shared UI state via the existing zustand store; no deep prop drilling.
- Styling continues the current approach — CSS variables + semantic classes in `src/styles/index.css`
  (not utility-class soup), framer-motion for animation. Adapted prompt components are rewritten to
  this convention (no `cn`, no Tailwind v4 `color-mix`, no shadcn primitives).

### Files

**New**
- `src/three/ParticleField.jsx` — hero R3F points + bloom.
- `src/components/CustomCursor.jsx`
- `src/components/MagneticButton.jsx`
- `src/components/ProjectCard.jsx`
- `src/components/ProjectsModal.jsx`
- `src/components/OrbitalTimeline.jsx`
- `src/components/Footer.jsx`
- `src/hooks/useMagnetic.js`
- `src/hooks/useReducedMotion.js`
- `src/hooks/useScrollReveal.js`
- `src/data/profile.js` — single source for hero/about/contact facts.
- `src/data/timeline.js` — Experience hub + nodes + relations.

**Modified**
- `src/App.jsx` — compose sections + cursor + loader.
- `src/components/Navigation.jsx` — restyle, active indicator, GitHub icon.
- `src/components/Loader.jsx` — boot intro.
- `src/components/sections/Hero.jsx` — kinetic headline + canvas mount, from `profile.js`.
- `src/components/sections/About.jsx` — scroll reveal + identity card, from `profile.js`.
- `src/components/sections/Skills.jsx` — tile grid, from `skills.js`.
- `src/components/sections/Projects.jsx` — bento + modal, from `projects.js`.
- `src/components/sections/Timeline.jsx` → renders `OrbitalTimeline`, from `timeline.js` (section kept,
  content swapped).
- `src/components/sections/Contact.jsx` — renders `Footer`, from `profile.js`.
- `src/styles/index.css` — new tokens, fonts, grid, cursor, all section styles.
- `src/utils/constants.js` — `SECTIONS` updated (`experience` replaces/augments as needed).
- `index.html` — fonts, meta, title.
- `package.json` — add `framer-motion`, `lucide-react`.

## Responsive

- **Desktop (1024+):** full animations, custom cursor, particle field, bento + radial orbital.
- **Tablet (768–1023):** reduced durations, cursor off, bento collapses to 2-col, orbital still shown.
- **Mobile (<768):** single-column bento, orbital → vertical list, cursor off, lighter particle field
  (or static), reduced animation distances.

## Accessibility

- `:focus-visible` → `outline: 2px solid var(--accent)`, offset 2px.
- aria-labels on icon-only links (GitHub icon, social pills).
- Modal: `role="dialog"`, `aria-modal`, labelled by heading, focus trap, Escape, focus restore.
- Semantic `header`/`main`/`section`/`footer`; `article` for self-contained tiles.
- Full `prefers-reduced-motion` support; custom cursor is decorative (native interaction intact).
- Contrast: `#e6edf3` on `#11161c` ≈ AAA; `#8b97a3` on `#11161c` meets AA.

## Performance

- Lazy-mount the R3F canvas; pause when hero is offscreen; cap DPR (≈1.5); low point count;
  instance where possible.
- Static canvas frame / CSS fallback under reduced motion and on low-power/mobile.
- Fonts `display=swap`; minimal added JS beyond framer-motion + lucide.
- Targets: Lighthouse Performance > 90, Accessibility > 90.

## Bruno Simon references borrowed

Lerped cursor + camera parallax; additive points with selective bloom; magnetic interactions;
polished intro reveal; DPR cap + offscreen-pause for performance.

## Out of scope / open items

- Real GitHub + LinkedIn URLs (Sanjay replaces the placeholder hrefs).
- No new copywriting beyond correcting placeholder facts to real ones; no invented metrics.
