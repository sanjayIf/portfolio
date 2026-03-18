# Sanjay Pateliya — Portfolio

My personal 3D portfolio site. Full scroll-driven Three.js experience with postprocessing, particle systems, and per-section camera choreography.

**Live:** _coming soon_

## What it does

You scroll through a continuous 3D world. The camera flies along a choreographed path through six distinct environments — each section is its own 3D scene with interactive elements. Bloom makes emissive surfaces glow, chromatic aberration adds cinematic edge fringing, and a vignette darkens the corners.

Sections:
- **Hero** — 3D text with bloom glow, spiral galaxy particles, wireframe geometry ring orbiting the name, reflective grid floor
- **About** — floating terminal screen with bio and stat cards, orbiting tech cubes (Laravel, React, Python, etc.)
- **Skills** — cylindrical towers rising from a circular reflective platform, height = skill level, glowing tip caps, radial layout
- **Projects** — corridor of 8 project panels (4 left, 4 right), click any to open a full modal with details
- **Timeline** — glowing tube path with pulsing milestone nodes, CatmullRomCurve3 for the spline
- **Contact** — terminal-style form, wireframe social cubes for GitHub/LinkedIn/Email

## Tech

- React 19 + Vite
- React Three Fiber + Drei (ScrollControls, Text, Float, MeshReflectorMaterial, Stars, Html)
- @react-three/postprocessing (Bloom, ChromaticAberration, Vignette)
- GSAP (camera timeline synced to scroll offset)
- Zustand (state management)
- Tailwind CSS

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Structure

```
src/
├── components/
│   ├── Experience.jsx         # ScrollControls root, all 3D content
│   ├── CameraRig.jsx          # GSAP timeline driven by scroll offset
│   ├── Effects.jsx            # Bloom + ChromaticAberration + Vignette
│   ├── Particles.jsx          # 2000 particles in spiral galaxy formation
│   ├── Navigation.jsx         # fixed nav bar overlay
│   ├── ScrollProgress.jsx     # dot indicators on the right edge
│   ├── ProjectModal.jsx       # HTML modal for project details
│   ├── Loader.jsx
│   └── sections/
│       ├── Hero.jsx
│       ├── About.jsx
│       ├── Skills.jsx
│       ├── Projects.jsx
│       ├── Timeline.jsx
│       └── Contact.jsx
├── data/
│   ├── projects.js
│   └── skills.js
├── store/
│   └── useStore.js
├── styles/
│   └── index.css
└── utils/
    └── constants.js
```

## Notes

- No external 3D models. Everything is procedural R3F geometry
- Selective bloom: only materials with emissiveIntensity > 1 glow (luminanceThreshold = 1)
- Camera path uses GSAP timeline seek'd to drei scroll offset each frame
- Contact form opens mailto (no backend needed)
- Social links need real URLs

## License

MIT
