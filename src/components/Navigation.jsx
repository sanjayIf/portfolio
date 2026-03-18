import { useState, useEffect } from 'react'
import { SECTION_LIST } from '../utils/constants'

export function Navigation() {
  const [active, setActive] = useState('hero')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 50)

      const sections = SECTION_LIST.map((id) => document.getElementById(id))
      const scrollPos = window.scrollY + window.innerHeight / 3

      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i] && sections[i].offsetTop <= scrollPos) {
          setActive(SECTION_LIST[i])
          break
        }
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={`nav-bar ${scrolled ? 'nav-scrolled' : ''}`}>
      <div className="nav-logo" onClick={() => scrollTo('hero')}>SP</div>
      <div className="nav-links">
        {SECTION_LIST.filter((s) => s !== 'hero').map((section) => (
          <button
            key={section}
            className={`nav-link ${active === section ? 'active' : ''}`}
            onClick={() => scrollTo(section)}
          >
            {section}
          </button>
        ))}
      </div>
    </nav>
  )
}
