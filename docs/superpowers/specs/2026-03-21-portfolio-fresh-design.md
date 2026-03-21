# Portfolio Fresh Design: "Showcase First"

**Date:** 2026-03-21
**Scope:** Complete redesign (layout, structure, content approach)
**Goal:** Pure 2D, minimal grid-based portfolio that lets projects speak for themselves

---

## Design Direction

**Philosophy:** Minimal grid layout, typography-driven, contemporary professional aesthetic. No fluff, no 3D, no complexity. Let the work tell the story.

**Target Audience:** Employers + clients + creative collaborators (equally)

**Visual Approach:** Clean whitespace, generous margins, high-contrast typography, one accent color for CTAs.

---

## Structure

**Three main sections only:**
1. Hero (introduction)
2. Projects Grid (showcase)
3. Contact (footer)

**Navigation:** Fixed minimal header (appears on scroll)

---

## Hero Section

### Layout
- Centered, prominent positioning (~60vh height)
- Generous whitespace above and below
- No imagery, no 3D elements

### Content
```
Sanjay

I build backends that scale. Experiment with VR. Ship fast.

[View Work] →
```

### Typography
- **Name:** Large serif or bold sans, uppercase
- **Mission:** 1-2 sentences, descriptive, conversational
- **CTA:** Text link with arrow, one accent color

### Details
- No "about" section — projects show who you are
- Mission statement replaces bio/intro
- Single CTA scrolls to projects section
- Minimal, statement-focused approach

---

## Projects Grid Section

### Layout
- **Desktop (1440px+):** 3-column grid
- **Tablet (768px+):** 2-column grid
- **Mobile (<768px):** 1-column, full-width cards
- **Gap:** 48px between cards
- **Padding:** Consistent spacing on all sides

### Project Card Design

**Structure:**
```
┌─────────────────────────┐
│   [Thumbnail Image]     │
├─────────────────────────┤
│ Project Title           │
│ Tech Stack (small)      │
│ One-line description    │
└─────────────────────────┘
```

**Content per card:**
- Project thumbnail/screenshot (high-quality)
- Project title (bold, dark text)
- Tech stack (small, muted, comma-separated)
- Brief 1-line description (not paragraph, shows impact/learning)

**Example:**
```
[IMAGE: Data Pipeline Architecture]
Real-time Data Pipeline
Go, PostgreSQL, Redis, gRPC
100k+ events/sec, learned about backpressure & when optimization matters
```

### Interaction
- Hover: subtle elevation (box-shadow) or slight scale
- Click: navigate to project details or external link
- No heavy animations, focus on clarity

### Image Requirements
- All project images must be high-quality screenshots/demos
- **Consistent aspect ratio: 16:9** (standard, scannable in grid)
- Optimized for web (WebP, lazy-loaded)
- Use CSS object-fit: cover for consistent display

---

## Contact Section

### Layout
- Simple footer below projects
- Minimal, scannable format
- No form, no complexity

### Content
```
Let's work together

[YOUR_EMAIL@domain.com]

GitHub    LinkedIn    Twitter

© 2026 Sanjay
```

### Details
- Email as large clickable link (mailto:)
- Social links: GitHub, LinkedIn, Twitter (to be added)
- All links are external (target="_blank")
- No newsletter signup, no forms
- Direct and simple

### TODO
- [ ] Add real email address
- [ ] Add GitHub, LinkedIn, Twitter URLs

---

## Navigation (Header)

### Behavior
- Fixed position, sticky on scroll
- Appears when scrolling down, hides at top
- Minimal, clean styling
- **Mobile:** Collapses to hamburger menu icon (click expands/collapses)

### Content
- Logo/name on left (clickable, scrolls to hero)
- Right side: small menu links
  - Projects (scroll to projects section)
  - Contact (scroll to contact section)
  - GitHub (external, to be added)
- Minimal spacing, no clutter
- Mobile: Hamburger toggles full-screen overlay menu

### Styling
- Same background as page
- Subtle border or shadow on scroll
- Small font size, uppercase optional

---

## Visual System

### Color Palette
- **Background:** Off-white (#faf7f2)
- **Text Primary:** Dark brown/black (#2d2622)
- **Text Secondary:** Muted gray (#7a6f68)
- **Accent:** Warm terracotta (#c85a3a) for CTAs, hovers, highlights
- **No busy palette** — contrast and hierarchy only
- Remove old red accent (#e63946) from config

### Typography
- **Headlines:** Bold sans-serif or serif (Instrument Serif, Georgia, or system)
- **Body:** Clean sans-serif (Inter, system fonts)
- **Sizing:** Generous, let text breathe
- **Line-height:** 1.6-1.8 for readability
- **Letter-spacing:** Minimal, natural

### Spacing & Layout
- **Section margins:** 80px+ between major sections
- **Card padding:** 24px inside cards
- **Gap between grid items:** 48px
- **Whitespace is intentional** — part of design
- Breathing room makes design feel sophisticated

---

## Interactions & Animations

### Animation Philosophy
**95% Static, 5% Polish** — Focus on performance and clarity

### Interactions
- **Scroll behavior:** Native smooth scroll (no heavy JS)
- **Hover states:**
  - Project cards: subtle elevation (box-shadow increase) or slight scale (1.02x)
  - Links: color transition to accent color (0.3s ease)
  - Buttons: opacity or color change
  - Social footer links: color → accent on hover
- **Scroll reveals:** Projects fade-in as user scrolls (GSAP ScrollTrigger, **required for MVP**)
- **No jiggle, no glitch, no surprise animations** — keep it professional

### Performance Constraints
- Minimize JavaScript
- No heavy libraries (only GSAP if needed for scroll reveals)
- All animations GPU-accelerated (transform, opacity only)
- Mobile: disable complex animations below 768px

---

## Responsive Design

### Breakpoints
- **1440px+:** Desktop (3-column grid, full spacing)
- **1024px-1439px:** Large tablet (3-column grid, reduced margins)
- **768px-1023px:** Tablet (2-column grid, adjusted padding)
- **<768px:** Mobile (1-column, card-full-width)

### Mobile Considerations
- Cards remain scannable and clickable
- Typography scales down appropriately
- Padding adjusted for smaller screens
- Navigation header collapses to hamburger (or stays minimal)
- No whitespace loss on mobile — maintain breathing room

---

## Success Criteria

✅ Design feels minimal and professional
✅ Projects are the hero, not the designer
✅ Whitespace is generous and intentional
✅ Typography is clear and hierarchy is obvious
✅ Interactions are smooth, not flashy
✅ Mobile-responsive and performant
✅ Fast load time (< 2s target)
✅ Let the work speak for itself

---

## Implementation Notes

- Remove About, Skills, Timeline sections
- Keep Navigation, Loader
- Create new Projects grid component
- Simplify Contact to footer
- Update Hero with mission statement
- Optimize all project images
- Use CSS Grid for responsive layout
- GSAP ScrollTrigger for fade-in (optional)
- Tailwind CSS for styling
