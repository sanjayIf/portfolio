# Sanjay Pateliya — Portfolio

My personal portfolio website. Built with React and Three.js for a bit of visual flair without going overboard.

**Live:** _coming soon_

## What's in here

- Scroll-based single page layout with a fixed 3D background (floating wireframe shapes + particles)
- Sections: Hero, About, Skills, Projects, Timeline, Contact
- Project cards open in a modal with full details and tech stack
- Responsive down to mobile
- GSAP animations on the hero entrance

## Tech

- React 19 + Vite
- React Three Fiber / Drei (3D background layer)
- GSAP (animations)
- Tailwind CSS (utility styles)
- Zustand (state)

## Getting started

```bash
npm install
npm run dev
```

Runs on `localhost:5173` by default.

## Build

```bash
npm run build
npm run preview
```

## Project structure

```
src/
├── components/
│   ├── Background.jsx       # R3F canvas with particles + floating geometry
│   ├── Loader.jsx
│   ├── Navigation.jsx
│   └── sections/
│       ├── Hero.jsx
│       ├── About.jsx
│       ├── Skills.jsx
│       ├── Projects.jsx
│       ├── Timeline.jsx
│       └── Contact.jsx
├── data/
│   ├── projects.js           # 8 selected projects
│   └── skills.js             # skill categories + levels
├── store/
│   └── useStore.js
├── styles/
│   └── index.css
└── utils/
    └── constants.js
```

## Notes

- The 3D background is intentionally lightweight — just wireframes and particles so it doesn't compete with the content
- No external 3D models, everything is procedural geometry through R3F
- Contact form opens the user's mail client (no backend needed for now)
- Social links in the contact section need to be updated with real URLs

## License

MIT
