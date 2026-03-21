import { useEffect, useRef, useState } from 'react'
import { useStore } from '../store/useStore'
import { SECTIONS } from '../utils/constants'

export function Navigation() {
  const active = useStore((s) => s.activeSection)
  const setActive = useStore((s) => s.setActiveSection)
  const [visible, setVisible] = useState(false)
  const obs = useRef(null)

  useEffect(() => {
    const els = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean)
    obs.current = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }),
      { rootMargin: '-10% 0px -60% 0px', threshold: 0 }
    )
    els.forEach((el) => obs.current.observe(el))
    return () => obs.current?.disconnect()
  }, [setActive])

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > window.innerHeight * 0.85)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function go(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className={`nav ${visible ? 'visible' : ''}`}>
      <button className="nav-brand" onClick={() => go('hero')}>SP</button>
      <nav className="nav-menu">
        {SECTIONS.filter((s) => s !== 'hero').map((s) => (
          <button
            key={s}
            className={`nav-item ${active === s ? 'active' : ''}`}
            onClick={() => go(s)}
          >
            {s}
          </button>
        ))}
      </nav>
    </header>
  )
}
