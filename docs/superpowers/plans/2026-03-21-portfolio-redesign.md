# Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform portfolio from dark, AI-generated aesthetic to warm, type-forward, raw/honest design with dramatic typography, hybrid animations, and approachable palette.

**Architecture:** Redesign in three layers: (1) Color & Typography foundation (CSS variables, Tailwind), (2) Component styling updates (sections), (3) Content rewrite + animations. Each section updated independently, committed frequently.

**Tech Stack:** React, Tailwind CSS, GSAP, Vite

---

## File Structure

**Files to modify:**
- `src/styles/index.css` — CSS variables, typography scales, color palette
- `tailwind.config.js` — Tailwind color palette
- `src/components/Navigation.jsx` — Update nav styling
- `src/components/sections/Hero.jsx` — Remove 3D, add serif headline + content
- `src/components/sections/About.jsx` — Remove 3D, restyle, rewrite content
- `src/components/sections/Skills.jsx` — Restyle, rewrite content, remove badges
- `src/components/sections/Projects.jsx` — Restyle, add surprise animation
- `src/components/sections/Timeline.jsx` — Restyle, remove glow effects, rewrite content
- `src/components/sections/Contact.jsx` — Restyle, rewrite content
- `src/components/Loader.jsx` — Optional: update to match new palette
- `src/App.jsx` — Remove unused 3D imports

**Files to create:**
- `src/animations/surprises.js` — GSAP animations for surprise moments (jiggles, glitches, delays)

**Files to delete:**
- `src/components/CosmosScene.jsx` (already deleted)
- `src/components/Effects.jsx` (already deleted)
- `src/components/Hero3D.jsx` (already deleted)
- `src/components/HtmlContent.jsx` (already deleted)
- `src/components/MagneticField.jsx` (already deleted)
- `src/components/NetworkOrb.jsx` (already deleted)
- `src/components/ProjectModal.jsx` (already deleted)
- `src/components/Scene.jsx` (already deleted)
- `src/components/SectionTracker.jsx` (already deleted)
- `src/components/TorusScene.jsx` (already deleted)

---

## Task 1: Update CSS Variables & Color Palette

**Files:**
- Modify: `src/styles/index.css:5-17`

**Description:** Replace dark theme variables with warm light palette.

- [ ] **Step 1: Update CSS variables in index.css**

Replace the `:root` color variables (lines 5-17):

```css
:root {
  --bg: #faf7f2;
  --surface: #f5f0e8;
  --border: #e8dcd0;
  --border-light: #e8dcd0;
  --text: #2d2622;
  --text-2: #7a6f68;
  --text-3: #9a8f85;
  --accent: #c85a3a;
  --accent-dim: rgba(200, 90, 58, 0.1);
  --serif: 'Instrument Serif', Georgia, serif;
  --sans: 'Inter', system-ui, -apple-system, sans-serif;
}
```

- [ ] **Step 2: Commit**

```bash
git add src/styles/index.css
git commit -m "feat: update color palette to warm light theme"
```

---

## Task 2: Update Tailwind Colors

**Files:**
- Modify: `tailwind.config.js:5-30` (theme colors section)

**Description:** Add warm palette to Tailwind config so components can use utility classes.

- [ ] **Step 1: Update Tailwind color palette**

In `tailwind.config.js`, update the `theme.extend.colors` section:

```javascript
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'warm-bg': '#faf7f2',
        'warm-surface': '#f5f0e8',
        'warm-text': '#2d2622',
        'warm-text-2': '#7a6f68',
        'warm-text-3': '#9a8f85',
        'warm-accent': '#c85a3a',
        'warm-border': '#e8dcd0',
      },
      fontFamily: {
        serif: ['Instrument Serif', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
```

- [ ] **Step 2: Commit**

```bash
git add tailwind.config.js
git commit -m "feat: add warm color palette to tailwind config"
```

---

## Task 3: Update Navigation Styling

**Files:**
- Modify: `src/components/Navigation.jsx`
- Modify: `src/styles/index.css:71-111` (nav styles)

**Description:** Update nav to work with light background.

- [ ] **Step 1: Update nav CSS in index.css**

Update `.nav` and `.nav-item` classes:

```css
.nav {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 100;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px 48px;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.4s ease;
  background: rgba(250, 247, 242, 0.95);
}
.nav.visible { opacity: 1; pointer-events: auto; }

.nav-brand {
  font-size: 14px;
  font-weight: 600;
  color: var(--text);
  letter-spacing: 1px;
  background: none;
  border: none;
  cursor: pointer;
  transition: color 0.3s;
}
.nav-brand:hover { color: var(--accent); }

.nav-menu { display: flex; gap: 6px; }

.nav-item {
  font-size: 12px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: var(--text-3);
  background: none;
  border: none;
  padding: 6px 12px;
  cursor: pointer;
  transition: color 0.3s;
}
.nav-item:hover { color: var(--text-2); }
.nav-item.active { color: var(--accent); }
```

- [ ] **Step 2: Commit**

```bash
git add src/styles/index.css src/components/Navigation.jsx
git commit -m "style: update navigation for light theme"
```

---

## Task 4: Rewrite & Restyle Hero Section

**Files:**
- Modify: `src/components/sections/Hero.jsx`
- Modify: `src/styles/index.css:132-210` (hero styles)

**Description:** Remove 3D visual, add serif headline with raw/honest content, update animations.

- [ ] **Step 1: Update hero CSS in index.css**

Update `.hero`, `.hero-name`, `.hero-role`, `.hero-text` classes:

```css
.hero {
  height: 100vh;
  max-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  padding: 0 48px;
}

.hero-text {
  text-align: center;
  max-width: 600px;
}

.hero-role {
  font-size: 13px;
  color: var(--text-2);
  margin-bottom: 16px;
  letter-spacing: 0.3px;
  clip-path: inset(100% 0 0 0);
}

.hero-name {
  font-family: var(--serif);
  font-size: clamp(48px, 8vw, 72px);
  font-weight: 400;
  color: var(--text);
  line-height: 1.1;
  letter-spacing: -1px;
  margin-bottom: 24px;
  clip-path: inset(100% 0 0 0);
}

.hero-cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--accent);
  font-size: 13px;
  text-decoration: none;
  cursor: pointer;
  background: none;
  border: none;
  font-family: var(--sans);
  transition: gap 0.3s;
  margin-top: 24px;
  /* CTA surprise: slight delay before color change */
}
.hero-cta:hover {
  gap: 12px;
  transition-delay: 0.1s;
}

.hero-visual { display: none; }
.hero-scroll { display: none; }
```

- [ ] **Step 2: Rewrite Hero.jsx**

Replace content with raw/honest headline and CTA:

```jsx
import { useState, useEffect } from 'react'

export function HeroSection() {
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    setShowContent(true)
  }, [])

  return (
    <section className="hero">
      <div className="hero-text">
        <div className={`hero-role ${showContent ? 'animated' : ''}`}>
          Backend engineer, VR experimenter, always learning
        </div>
        <h1 className={`hero-name ${showContent ? 'animated' : ''}`}>
          I build backends and experiment with VR.
        </h1>
        <p style={{
          fontSize: '12px',
          color: 'var(--text-2)',
          lineHeight: '1.7',
          margin: '16px 0 0',
          maxWidth: '400px',
          marginLeft: 'auto',
          marginRight: 'auto'
        }}>
          Some work. Some taught me expensive lessons. I'm still learning how to build at scale.
        </p>
        <button
          className="hero-cta"
          onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
        >
          See my work →
        </button>
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Add animation keyframes**

Add to `src/styles/index.css` after the existing keyframes:

```css
@keyframes slideUp {
  from {
    clip-path: inset(100% 0 0 0);
  }
  to {
    clip-path: inset(0 0 0 0);
  }
}

.hero-role.animated,
.hero-name.animated {
  animation: slideUp 0.8s ease-out forwards;
}

.hero-role.animated {
  animation-delay: 0.2s;
}
```

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/Hero.jsx src/styles/index.css
git commit -m "feat: redesign hero section with serif headline and raw content"
```

---

## Task 5: Rewrite & Restyle About Section

**Files:**
- Modify: `src/components/sections/About.jsx`
- Modify: `src/styles/index.css:212-243` (about styles)

**Description:** Remove 3D elements, add warm background, update content tone.

- [ ] **Step 1: Update about CSS**

```css
.about {
  padding: 140px 0 120px;
  background: var(--bg);
}

.about-lead {
  font-family: var(--serif);
  font-size: clamp(32px, 4vw, 48px);
  font-weight: 400;
  font-style: italic;
  color: var(--accent);
  line-height: 1.2;
  letter-spacing: -0.5px;
  margin-bottom: 64px;
  max-width: 860px;
}

.about-body-wrap {
  max-width: 580px;
  margin-left: auto;
  background: var(--surface);
  padding: 48px;
  border-radius: 2px;
}

.about-body {
  font-size: 13px;
  line-height: 1.8;
  color: var(--text-2);
  margin-bottom: 20px;
}

.about-stats {
  font-size: 11px;
  color: var(--text-3);
  margin-top: 36px;
  letter-spacing: 0.5px;
}
```

- [ ] **Step 2: Rewrite About.jsx with raw/honest content**

```jsx
export function AboutSection() {
  return (
    <section className="about">
      <div className="container">
        <h2 className="about-lead">
          I don't always get it right on the first try.
        </h2>
        <div className="about-body-wrap">
          <p className="about-body">
            But I learn fast and I'm honest about where I struggle. I've built backends that scale (usually).
            I've also built backends that didn't, which taught me things no tutorial could.
          </p>
          <p className="about-body">
            I'm comfortable with Go and React. I tinker with VR and AR because the edges are where interesting things happen.
            Still learning how to balance performance with maintainability. That journey is ongoing.
          </p>
          <p className="about-stats">
            📍 Based in San Francisco<br />
            ⚙️ 5+ years building systems<br />
            🎓 Always learning something new
          </p>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/sections/About.jsx src/styles/index.css
git commit -m "feat: redesign about section with raw honest tone"
```

---

## Task 6: Rewrite & Restyle Skills Section

**Files:**
- Modify: `src/components/sections/Skills.jsx`
- Modify: `src/styles/index.css:245-303` (skills styles)

**Description:** Remove badges, list skills naturally, add hover color effect.

- [ ] **Step 1: Update skills CSS**

```css
.skills {
  padding: 72px 0 80px;
  background: var(--bg);
}

.skills-label {
  font-size: 11px;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: var(--text-3);
  margin-bottom: 32px;
}

.sk-group { margin-bottom: 40px; }

.sk-category {
  font-size: 10px;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: var(--text-3);
  margin-bottom: 12px;
  font-weight: 600;
}

.sk-list {
  font-size: 14px;
  color: var(--text-2);
  line-height: 1.9;
  display: flex;
  flex-wrap: wrap;
  gap: 16px 0;
}

.sk-item {
  transition: color 0.2s;
  cursor: default;
}
.sk-item:hover { color: var(--accent); }

.sk-dot {
  margin: 0 8px;
  color: var(--text-3);
  font-size: 8px;
  vertical-align: middle;
}

.sk-tools-section {
  margin-top: 40px;
  padding-top: 28px;
  border-top: 1px solid var(--border);
}

.sk-tools-label {
  font-size: 10px;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: var(--text-3);
  margin-bottom: 12px;
}

.sk-tools-text {
  font-size: 12px;
  color: var(--text-2);
  line-height: 1.8;
}
```

- [ ] **Step 2: Rewrite Skills.jsx**

```jsx
export function SkillsSection() {
  const skills = {
    languages: ['Go', 'TypeScript', 'Python', 'JavaScript', 'SQL'],
    frameworks: ['React', 'Node.js', 'Express', 'PostgreSQL'],
    tools: ['Docker', 'AWS', 'Git', 'Linux'],
    exploring: ['Rust', 'WebAssembly', 'Kubernetes', 'gRPC']
  }

  return (
    <section className="skills">
      <div className="container">
        <h2 className="skills-label">Skills & Tools</h2>

        <div className="sk-group">
          <div className="sk-category">Languages & Frameworks</div>
          <div className="sk-list">
            {skills.languages.map((skill, i) => (
              <span key={skill} className="sk-item">
                {skill}
                {i < skills.languages.length - 1 && <span className="sk-dot">·</span>}
              </span>
            ))}
          </div>
          <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
            {skills.frameworks.map((fw, i) => (
              <span key={fw} className="sk-item" style={{ fontSize: '12px' }}>
                {fw}
                {i < skills.frameworks.length - 1 && <span className="sk-dot">·</span>}
              </span>
            ))}
          </div>
        </div>

        <div className="sk-group">
          <div className="sk-category">Infrastructure & Tools</div>
          <div className="sk-list">
            {skills.tools.map((tool, i) => (
              <span key={tool} className="sk-item">
                {tool}
                {i < skills.tools.length - 1 && <span className="sk-dot">·</span>}
              </span>
            ))}
          </div>
        </div>

        <div className="sk-tools-section">
          <div className="sk-tools-label">Currently Exploring</div>
          <div className="sk-tools-text">
            {skills.exploring.join(' • ')}. Interested in systems design, distributed computing, and pushing the boundaries of what's possible with modern tooling.
          </div>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/sections/Skills.jsx src/styles/index.css
git commit -m "feat: redesign skills section with natural listing"
```

---

## Task 7: Rewrite & Restyle Projects Section (with Surprise Animation)

**Files:**
- Modify: `src/components/sections/Projects.jsx`
- Modify: `src/styles/index.css:305-501` (projects styles)
- Create: `src/animations/surprises.js`

**Description:** Update styling, add one surprise animation to project rows.

- [ ] **Step 1: Create surprises.js animation utility**

```javascript
import gsap from 'gsap'

// Surprise: project row hover jiggles slightly before color change
export function setupProjectRowSurprise(rowElement) {
  rowElement.addEventListener('mouseenter', () => {
    // Slight jiggle on hover
    gsap.to(rowElement, {
      x: 2,
      duration: 0.1,
      repeat: 2,
      yoyo: true,
      ease: 'back.inOut'
    })
  })
}

// Surprise: One CTA button has delayed color change
export function setupCtaDelay(buttonElement) {
  const originalColor = gsap.getProperty(buttonElement, 'color')

  buttonElement.addEventListener('mouseenter', () => {
    gsap.delayedCall(0.15, () => {
      gsap.to(buttonElement, {
        color: 'var(--accent)',
        duration: 0.2
      })
    })
  })
}

// Surprise: Glitch effect on one social link
export function setupGlitchEffect(linkElement) {
  linkElement.addEventListener('mouseenter', () => {
    gsap.timeline()
      .to(linkElement, { x: -2, duration: 0.05 })
      .to(linkElement, { x: 2, duration: 0.05 })
      .to(linkElement, { x: 0, duration: 0.05 })
  })
}
```

- [ ] **Step 2: Update projects CSS**

Update `.featured-item`, `.proj-row`, `.proj-title` in index.css:

```css
.projects {
  padding: 120px 0 140px;
  background: var(--bg);
}

.projects-heading {
  font-family: var(--serif);
  font-size: clamp(36px, 5vw, 52px);
  font-weight: 400;
  color: var(--text);
  line-height: 1.15;
  letter-spacing: -0.5px;
  margin-bottom: 48px;
}

.featured-item {
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  gap: 48px;
  align-items: start;
  padding-bottom: 48px;
  border-bottom: 1px solid var(--border);
}

.featured-title {
  font-family: var(--serif);
  font-size: 28px;
  color: var(--text);
  line-height: 1.15;
  margin-bottom: 8px;
}

.featured-subtitle {
  font-size: 11px;
  color: var(--text-3);
  margin-bottom: 16px;
}

.featured-tech {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.featured-tech span {
  font-size: 10px;
  color: var(--text-3);
  border: 1px solid var(--border);
  border-radius: 3px;
  padding: 3px 8px;
}

.featured-desc {
  font-size: 13px;
  line-height: 1.8;
  color: var(--text-2);
}

.proj-row {
  border-bottom: 1px solid var(--border);
  cursor: pointer;
  transition: background 0.2s;
  padding: 16px 0;
}
.proj-row:hover { background: var(--surface); }

.proj-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--text);
  transition: color 0.2s;
}
.proj-row:hover .proj-title { color: var(--accent); }
```

- [ ] **Step 3: Rewrite Projects.jsx**

```jsx
import { useState, useEffect } from 'react'
import { setupProjectRowSurprise } from '../../animations/surprises'

export function ProjectsSection() {
  const [openId, setOpenId] = useState(null)

  const featured = [
    {
      id: 1,
      title: 'Real-time Data Pipeline',
      subtitle: 'Go, PostgreSQL, Redis',
      desc: 'Built a distributed data ingestion system handling 100k+ events/sec. Learned a lot about backpressure, buffering, and when premature optimization actually matters.',
      tech: ['Go', 'PostgreSQL', 'Redis', 'gRPC']
    },
    {
      id: 2,
      title: 'VR Collaboration Platform',
      subtitle: 'React, Node.js, WebXR',
      desc: 'Explored WebXR APIs and spatial networking. The VR part is cool, but the hard part was latency-tolerant interaction models. Still iterating on this one.',
      tech: ['React', 'Node.js', 'WebXR', 'WebSockets']
    }
  ]

  const projects = [
    { id: 3, name: 'API Gateway', tech: 'Go, Docker' },
    { id: 4, name: 'CLI Tools', tech: 'TypeScript, Node' },
    { id: 5, name: 'Dashboard', tech: 'React, D3' }
  ]

  useEffect(() => {
    const rows = document.querySelectorAll('.proj-row')
    rows.forEach((row, idx) => {
      if (idx === 0) setupProjectRowSurprise(row)
    })
  }, [])

  return (
    <section className="projects" id="projects">
      <div className="container">
        <h2 className="projects-heading">Recent Work</h2>

        <div style={{ marginBottom: '72px' }}>
          {featured.map(p => (
            <div key={p.id} className="featured-item">
              <div>
                <h3 className="featured-title">{p.title}</h3>
                <div className="featured-subtitle">{p.subtitle}</div>
                <div className="featured-tech">
                  {p.tech.map(t => <span key={t}>{t}</span>)}
                </div>
              </div>
              <p className="featured-desc">{p.desc}</p>
            </div>
          ))}
        </div>

        <div style={{ marginBottom: '24px' }}>
          <div className="proj-filter-label" style={{ fontSize: '11px', color: 'var(--text-3)', marginBottom: '16px' }}>
            Other projects
          </div>
        </div>

        <div>
          {projects.map(p => (
            <div key={p.id} className="proj-row">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="proj-title">{p.name}</span>
                <span style={{ fontSize: '11px', color: 'var(--text-3)' }}>{p.tech}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/Projects.jsx src/animations/surprises.js src/styles/index.css
git commit -m "feat: redesign projects section with raw content and subtle surprise animation"
```

---

## Task 8: Rewrite & Restyle Timeline Section

**Files:**
- Modify: `src/components/sections/Timeline.jsx`
- Modify: `src/styles/index.css:503-565` (timeline styles)

**Description:** Update styling for light theme, remove glow, add warm background.

- [ ] **Step 1: Update timeline CSS**

```css
.timeline {
  padding: 100px 0;
  background: var(--bg);
}

.timeline-heading {
  font-size: 12px;
  color: var(--text-3);
  letter-spacing: 0.5px;
  margin-bottom: 56px;
  text-transform: uppercase;
}

.tl-entries {
  display: flex;
  flex-direction: column;
  gap: 64px;
}

.tl-entry {
  display: grid;
  grid-template-columns: 72px 1fr;
  gap: 36px;
}

.tl-year {
  font-family: var(--serif);
  font-size: 24px;
  color: var(--text-3);
  padding-top: 2px;
}

.tl-role {
  font-size: 15px;
  font-weight: 600;
  color: var(--text);
  margin-bottom: 3px;
}

.tl-place {
  font-size: 12px;
  color: var(--text-3);
  margin-bottom: 10px;
}

.tl-desc {
  font-size: 13px;
  line-height: 1.8;
  color: var(--text-2);
  max-width: 520px;
  margin-bottom: 12px;
}

.tl-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tl-chip {
  font-size: 10px;
  color: var(--text-3);
  border: 1px solid var(--border);
  border-radius: 3px;
  padding: 2px 7px;
}
```

- [ ] **Step 2: Rewrite Timeline.jsx**

```jsx
export function TimelineSection() {
  const timeline = [
    {
      year: '2024',
      role: 'Senior Backend Engineer',
      place: 'Tech Company',
      desc: 'Led redesign of data pipeline. Reduced latency by 60%. Also learned that good documentation is as important as good code.',
      skills: ['Go', 'PostgreSQL', 'System Design']
    },
    {
      year: '2022',
      role: 'Full-stack Engineer',
      place: 'StartUp',
      desc: 'Built product from scratch. Wore every hat imaginable. Made mistakes, learned quickly, shipped features. This is where I learned that speed matters.',
      skills: ['React', 'Node.js', 'AWS']
    },
    {
      year: '2020',
      role: 'Junior Developer',
      place: 'First Job',
      desc: 'Started here knowing nothing. Pair programming saved me. Writing bad code and having it reviewed changed how I think.',
      skills: ['JavaScript', 'SQL', 'Git']
    }
  ]

  return (
    <section className="timeline">
      <div className="container">
        <h2 className="timeline-heading">Experience</h2>
        <div className="tl-entries">
          {timeline.map(entry => (
            <div key={entry.year} className="tl-entry">
              <div className="tl-year">{entry.year}</div>
              <div>
                <div className="tl-role">{entry.role}</div>
                <div className="tl-place">{entry.place}</div>
                <p className="tl-desc">{entry.desc}</p>
                <div className="tl-chips">
                  {entry.skills.map(skill => (
                    <span key={skill} className="tl-chip">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/sections/Timeline.jsx src/styles/index.css
git commit -m "feat: redesign timeline section with raw honest content"
```

---

## Task 9: Rewrite & Restyle Contact Section

**Files:**
- Modify: `src/components/sections/Contact.jsx`
- Modify: `src/styles/index.css:567-662` (contact styles)

**Description:** Update styling for light theme, add glitch effect to one social link.

- [ ] **Step 1: Update contact CSS**

```css
.contact {
  padding: 160px 0 64px;
  background: var(--bg);
}

.contact-heading {
  font-family: var(--serif);
  font-size: clamp(32px, 4vw, 48px);
  font-weight: 400;
  color: var(--text);
  line-height: 1.2;
  margin-bottom: 24px;
}

.contact-note {
  font-size: 13px;
  color: var(--text-2);
  margin-bottom: 48px;
  line-height: 1.8;
  max-width: 520px;
}

.contact-email {
  display: inline-block;
  font-family: var(--serif);
  font-size: clamp(20px, 3vw, 32px);
  color: var(--accent);
  text-decoration: none;
  margin-bottom: 56px;
  transition: opacity 0.2s;
}
.contact-email:hover { opacity: 0.75; }

.contact-links {
  display: flex;
  gap: 32px;
  margin-bottom: 120px;
}

.contact-link {
  font-size: 13px;
  color: var(--text-2);
  text-decoration: none;
  transition: color 0.2s;
}
.contact-link:hover { color: var(--accent); }

.footer {
  padding-top: 24px;
  border-top: 1px solid var(--border);
}

.footer span {
  font-size: 11px;
  color: var(--text-3);
}
```

- [ ] **Step 2: Rewrite Contact.jsx with glitch surprise on first social link**

```jsx
import { useEffect } from 'react'
import { setupGlitchEffect } from '../../animations/surprises'

export function ContactSection() {
  useEffect(() => {
    const links = document.querySelectorAll('.contact-link')
    if (links.length > 0) {
      setupGlitchEffect(links[0])
    }
  }, [])

  return (
    <section className="contact">
      <div className="container">
        <h1 className="contact-heading">Let's talk.</h1>
        <p className="contact-note">
          Got an interesting problem? Want to explore something new? Or just want to chat about backend architecture, VR, or learning? I'm always up for that.
        </p>
        <a href="mailto:sanjay@example.com" className="contact-email">
          sanjay@example.com
        </a>

        <div className="contact-links">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="contact-link">
            GitHub
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="contact-link">
            LinkedIn
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="contact-link">
            Twitter
          </a>
        </div>

        <footer className="footer">
          <span>© 2026 Sanjay. Built human, not by algorithms.</span>
        </footer>
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/sections/Contact.jsx src/styles/index.css
git commit -m "feat: redesign contact section with social glitch surprise"
```

---

## Task 10: Update Responsive Styles & Media Queries

**Files:**
- Modify: `src/styles/index.css:624-662` (responsive section)

**Description:** Ensure light theme works on mobile, disable surprise animations below 768px.

- [ ] **Step 1: Update media queries**

Add/update responsive sections in index.css:

```css
@media (max-width: 768px) {
  /* Disable all surprise animations on mobile */
  .proj-row { pointer-events: none; }
  .contact-link:first-child { animation: none; }

  .container, .container-narrow, .container-wide {
    padding: 0 24px;
  }

  .hero {
    padding: 0 24px;
    justify-content: center;
  }

  .about { padding: 80px 0 60px; }
  .about-body-wrap { margin-left: 0; }
  .skills { padding: 60px 0; }
  .projects { padding: 80px 0 100px; }
  .featured-item { grid-template-columns: 1fr; gap: 24px; }
  .timeline { padding: 80px 0; }
  .tl-entry { grid-template-columns: 56px 1fr; gap: 20px; }
  .tl-entries { gap: 48px; }
  .contact { padding: 100px 0 48px; }
  .contact-links { flex-direction: column; gap: 16px; }
  .nav { padding: 20px 24px; }
}

/* Respect prefers-reduced-motion */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}

@media (max-width: 580px) {
  .hero-name { font-size: 48px; }
  .about-lead { font-size: 28px; }
  .nav-menu { display: none; }
}
```

- [ ] **Step 2: Commit**

```bash
git add src/styles/index.css
git commit -m "feat: update responsive styles for mobile and respect motion preferences"
```

---

## Task 11: Update App.jsx (Remove Unused Imports)

**Files:**
- Modify: `src/App.jsx`

**Description:** Clean up any remaining 3D or unused imports.

- [ ] **Step 1: Verify App.jsx is clean**

Current App.jsx should only import section components and Navigation. No Canvas, R3F, or 3D components.

- [ ] **Step 2: Verify imports match current structure**

Expected imports:
```jsx
import { Navigation } from './components/Navigation'
import { Loader } from './components/Loader'
import { ScrollAnimations } from './components/ScrollAnimations'
import { HeroSection } from './components/sections/Hero'
import { AboutSection } from './components/sections/About'
import { SkillsSection } from './components/sections/Skills'
import { ProjectsSection } from './components/sections/Projects'
import { TimelineSection } from './components/sections/Timeline'
import { ContactSection } from './components/sections/Contact'
```

- [ ] **Step 3: Commit (if changes made)**

```bash
git add src/App.jsx
git commit -m "cleanup: remove unused 3D imports"
```

---

## Task 12: Update Loader Component (Optional)

**Files:**
- Modify: `src/components/Loader.jsx`

**Description:** Optional: Update loader colors to match new palette.

- [ ] **Step 1: Check current Loader.jsx**

Update loader background and line colors if needed to match warm palette.

- [ ] **Step 2: Commit (if updated)**

```bash
git add src/components/Loader.jsx
git commit -m "style: update loader colors for light theme"
```

---

## Task 13: Test Responsive Design

**Files:**
- Test all sections on mobile (< 768px) and desktop
- Verify animations work on both
- Check color contrast for accessibility

**Steps:**

- [ ] **Step 1: Run dev server**

```bash
npm run dev
```

- [ ] **Step 2: Test on desktop**

- [ ] Open in browser, verify colors are correct
- [ ] Check that all text is readable
- [ ] Hover on interactive elements, verify smooth animations
- [ ] Check surprise animations on: project row, CTA button, social link
- [ ] Scroll through all sections, verify content is clear

- [ ] **Step 3: Test on mobile (< 768px)**

- [ ] Resize browser to < 768px
- [ ] Verify layout stacks correctly
- [ ] Check surprise animations are disabled
- [ ] Verify text scales appropriately
- [ ] Check that links/buttons are tappable

- [ ] **Step 4: Test prefers-reduced-motion**

- [ ] Open DevTools → Rendering → Emulate CSS media feature prefers-reduced-motion
- [ ] Verify all animations are instant/removed
- [ ] Verify surprises don't execute

- [ ] **Step 5: Commit after testing**

```bash
git add -A
git commit -m "test: verified responsive design and animations"
```

---

## Task 14: Final Polish & Review

**Files:**
- Review all CSS for consistency
- Check all section content for tone
- Verify no AI-generated language remains
- Confirm warm palette is cohesive throughout

**Steps:**

- [ ] **Step 1: Visual review**

- [ ] Scroll through full page, check visual cohesion
- [ ] Verify serif/sans contrast is dramatic enough
- [ ] Check whitespace consistency
- [ ] Ensure no 3D artifacts remain

- [ ] **Step 2: Content tone review**

- [ ] Read all section text aloud, ensure it sounds human
- [ ] Check for corporate language ("We believe", "We're committed")
- [ ] Verify "I" statements are used consistently
- [ ] Ensure admissions of struggle/learning are present

- [ ] **Step 3: Animation review**

- [ ] Check smooth animations on 10+ interactions
- [ ] Verify 5% surprise moments feel delightful, not buggy
- [ ] Test on mobile (no surprises)
- [ ] Test with prefers-reduced-motion (no animations)

- [ ] **Step 4: Final commit**

```bash
git add -A
git commit -m "polish: final visual and content review, portfolio redesign complete"
```

---

## Success Criteria

✅ All 6 sections restyled with warm palette
✅ All content rewritten with raw/honest tone
✅ Typography contrast (serif/sans) is dramatic
✅ Animations: 95% smooth, 5% surprising
✅ Mobile-responsive (no surprises below 768px)
✅ Respects prefers-reduced-motion
✅ Zero AI-generated language or patterns
✅ All unused 3D components removed
✅ Visual design feels human-developed, not algorithmic
