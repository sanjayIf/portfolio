import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { GithubIcon } from './icons'
import { useStore } from '../store/useStore'
import { SECTIONS, NAV_LABELS } from '../utils/constants'
import { profile } from '../data/profile'

export function Navigation() {
  const active = useStore((s) => s.activeSection)
  const setActive = useStore((s) => s.setActiveSection)
  const [visible, setVisible] = useState(false)
  const obs = useRef(null)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 450)
    const els = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean)
    obs.current = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }),
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
    )
    els.forEach((el) => obs.current.observe(el))
    return () => { clearTimeout(t); obs.current?.disconnect() }
  }, [setActive])

  function go(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const items = SECTIONS.filter((s) => s !== 'hero')

  return (
    <header className={`nav ${visible ? 'visible' : ''}`}>
      <button className="nav-brand" onClick={() => go('hero')}>
        sanjay<span className="caret">_</span>
      </button>
      <nav className="nav-menu">
        {items.map((s) => (
          <button key={s} className={`nav-item ${active === s ? 'active' : ''}`} aria-current={active === s ? 'true' : undefined} onClick={() => go(s)}>
            {active === s && (
              <motion.span layoutId="nav-dot" className="nav-dot" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
            )}
            <span style={{ position: 'relative' }}>{NAV_LABELS[s]}</span>
          </button>
        ))}
        <a className="nav-gh" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
          <GithubIcon size={16} />
        </a>
      </nav>
    </header>
  )
}
