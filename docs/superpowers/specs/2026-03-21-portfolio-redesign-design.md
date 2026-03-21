# Portfolio Redesign: Type-Forward, Raw & Honest

**Date:** 2026-03-21
**Scope:** Complete visual and tonal redesign
**Goal:** Replace AI-generated aesthetic with playful, experimental, human-developed feel

---

## Design Direction

**Thesis:** Typography as the hero. Dramatic serif/sans contrast, warm palette, raw/honest voice, hybrid animations that surprise without breaking usability.

Move away from dark void aesthetic toward warm, approachable, confident design that admits struggle and celebrates learning.

---

## Color System

Replace dark theme (#0a0a08, #131311) with warm, light palette:

- **Background:** `#faf7f2` (off-white, warm cream)
- **Surface/Cards:** `#f5f0e8` (slightly warmer, subtle contrast)
- **Text Primary:** `#2d2622` (dark brown, warm black)
- **Text Secondary:** `#7a6f68` (mid-tone brown)
- **Text Tertiary:** `#9a8f85` (lighter brown, muted)
- **Accent:** `#c85a3a` (warm terracotta, replaces red #e63946)
- **Border:** `#e8dcd0` (light warm gray)

**Rationale:** Warm tones feel human. Light background + dark text is more readable and approachable. Terracotta accent is less corporate than pure red.

---

## Typography System

### Fonts
- **Serif:** Instrument Serif (unchanged)
- **Sans:** Inter (unchanged)
- Keep both, maximize contrast

### Scale & Usage

**Dramatic Headlines**
- Serif only
- Sizes: 48px–72px for main headings, 28px–36px for section heads
- Weight: Regular (400), let size do the work
- Line-height: 1.1 (tight, dramatic)
- Color: Accent color (#c85a3a) for emphasis, text-primary (#2d2622) for hierarchy

**Body & Details**
- Sans only (Inter)
- Sizes: 11px–13px for body copy, 9px–11px for metadata
- Weight: Regular (400)
- Line-height: 1.7–1.8 (breathing room)
- Color: Text-secondary (#7a6f68) for main copy, text-tertiary (#9a8f85) for metadata

**Example Pairing:**
```
[Large serif headline: 48px, #2d2622]
[Small sans body: 12px, #7a6f68]
```

The contrast creates drama without rotation or layout tricks.

---

## Content Tone

**Philosophy:** Raw, honest, admits unknowns. Show learning + struggle, not polish.

**Guidelines:**
- Avoid corporate hedging ("We believe," "We're committed to")
- Replace with direct statements ("I build X," "This taught me Y")
- Admit what you don't know yet
- Celebrate failures as learning
- Use "I" not "we" (personal brand)
- No AI-written patterns (perfect grammar, structured lists, overly formal)

**Example sections:**
- **Hero:** "I build backends and experiment with VR. Some work. Some taught me expensive lessons."
- **About:** "I don't always get it right on the first try. But I learn fast and I'm honest about where I struggle."
- **Skills:** List competencies naturally, note areas still exploring
- **Projects:** Explain what you learned, not just what shipped

**Before/After Example:**

*Before (AI-generated tone):*
> "Full-stack engineer with expertise in backend architecture, VR/AR development, and cloud infrastructure. Experienced in React, Go, and modern DevOps practices. Passionate about building scalable systems."

*After (Raw & Honest):*
> "I build backends that scale (usually on the first try, sometimes not). Experimenting with VR and AR. I'm comfortable with Go and React. Still learning how to balance performance with maintainability."

---

## Layout & Grid

**Philosophy:** Typography creates asymmetry, not forced rotation.

- Grid-based layout (no rotation on elements)
- Generous whitespace, but vary padding/margins per section for character
- Serif headlines break the flow naturally by size/weight
- Sections can have different personalities (some tight, some breathing)
- Readability always wins

**Container widths:** Keep existing responsive system (960px max-width)

---

## Animations & Interactions

**Hybrid approach: 95% smooth, 5% surprising.**

### Smooth Micro-Interactions (95%)
- Button hovers: color shift, opacity change
- Scroll transitions: fade-in, slide-up (GSAP timeline synced to scroll)
- Navigation: smooth fade/slide
- Link hovers: color to accent, subtle underline
- Text reveals: staggered word/line reveals on scroll
- **Principle:** Polished, professional, standard interactions

### Surprising Moments (5%)
- Occasional element jiggles on hover (not every button, maybe one or two)
- Load animations with unexpected pause (element waits before animating)
- Rare glitch-like effect on hover (quick double-step, then settle)
- Scroll trigger that reverses animation direction unexpectedly
- One section that has slightly off-beat timing (intentional, not buggy)

**Where surprises go:**
- Project rows (one hover jiggles or pauses)
- Scroll reveal on skills section (one unexpected timing shift)
- CTA button on hero (slight delay before color change)
- One social link on contact (glitch effect on hover)
- *Not* on every interactive element — be selective

**Constraints:**
- Never break usability (surprises must be delightful, not confusing)
- Keep surprises rare and intentional (not every interaction)
- Mobile (below 768px): disable all surprise animations. Use `@media (max-width: 768px)` to revert to standard behavior
- Respect `prefers-reduced-motion` — no surprises if user has motion preference set

---

## Component Changes

### Hero Section
- Remove 3D visual entirely
- Serif headline: "I build backends and experiment with VR"
- Sans subtitle: Small, breathing room
- CTA button with hover effect

### About Section
- Large serif headline with accent color
- Warm background container (surface color)
- Sans body copy
- Remove 3D cubes/elements

### Skills Section
- Keep existing structure but restyle:
  - Category labels in sans, tiny
  - Skills listed naturally (no grid, just flow)
  - Hover effect: skill name → accent color
  - Remove tech badges (integrate into copy instead)

### Projects Section
- Keep featured + compact structure
- Featured: serif headline, sans description
- Compact rows: hover reveals accent highlight
- One "surprise" interaction (maybe expand animation has a jiggle)

### Timeline Section
- Serif years
- Sans role titles and descriptions
- Warm background for better contrast on light theme
- Remove glowing elements

### Contact Section
- Large serif CTA
- Sans supporting text
- Keep email link (color: accent)
- Social links in sans, subtle

---

## Visual Examples

### Hero
```
[Large serif, warm terracotta]
I build backends and experiment with VR

[Small sans, mid-tone]
Some work. Some taught me expensive lessons.
I'm still learning how to build at scale.

[Button with hover color shift]
See my work →
```

### Skills Section
```
[Sans label, tiny, uppercase]
languages & frameworks

[Sans list, flowing]
Go · React · Node · Python · TypeScript

[Hover: items turn terracotta]
```

---

## Implementation Notes

- Remove all 3D (Canvas/R3F components)
- Update CSS variables for new palette
- Rewrite section content to be raw/honest
- Add subtle animation classes for surprises (use GSAP for timing control)
- Keep Tailwind but adjust color palette
- Responsive: typography scales down gracefully on mobile

---

## Success Criteria

✓ Design feels human, not AI-generated
✓ Warm palette is cohesive and approachable
✓ Typography creates visual hierarchy and personality
✓ Content tone is raw and honest
✓ Animations are mostly smooth with rare surprises
✓ Mobile-responsive
✓ Readable and accessible
