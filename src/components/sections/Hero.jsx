import { useEffect, useRef, useState, lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { MagneticButton } from '../MagneticButton'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { scrollToId } from '../../utils/scroll'
import { profile } from '../../data/profile'

const ParticleField = lazy(() =>
  import('../../three/ParticleField').then((m) => ({ default: m.ParticleField }))
)

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } },
}

function headline(text, accents) {
  if (!accents || !accents.length) return text
  const re = new RegExp(`(${accents.join('|')})`, 'g')
  return text.split(re).map((part, i) =>
    accents.includes(part) ? <span key={i} className="accent">{part}</span> : part
  )
}

function capable() {
  if (window.matchMedia('(pointer: coarse)').matches) return false
  if ((navigator.deviceMemory || 8) <= 4) return false
  if ((navigator.hardwareConcurrency || 8) <= 4) return false
  return true
}

export function HeroSection() {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const [inView, setInView] = useState(true)
  const [heavy, setHeavy] = useState(false)

  useEffect(() => {
    setHeavy(capable())
    const el = ref.current
    if (!el) return
    const ob = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.05 })
    ob.observe(el)
    return () => ob.disconnect()
  }, [])

  const h = profile.hero
  const showField = heavy && !reduced

  return (
    <section className="hero" id="hero" ref={ref}>
      {showField ? (
        <div className="hero-canvas">
          <Suspense fallback={<div className="hero-static"><div className="grid-bg" /></div>}>
            <ParticleField active={inView} />
          </Suspense>
        </div>
      ) : (
        <div className="hero-canvas hero-static"><div className="grid-bg" /></div>
      )}
      <div className="hero-fade" />

      <motion.div className="wrap hero-inner" variants={container} initial="hidden" animate="show">
        <motion.div className="hero-role" variants={item}>
          <span className="blip" />{h.role}
        </motion.div>
        <motion.h1 className="hero-title" variants={item}>{headline(h.headline, h.accent)}</motion.h1>
        <motion.p className="hero-sub" variants={item}>{h.sub}</motion.p>
        <motion.div variants={item}>
          <MagneticButton as="button" className="btn" onClick={() => scrollToId('projects')}>
            {h.cta} <ArrowRight size={15} />
          </MagneticButton>
        </motion.div>
        <motion.div className="hero-stats" variants={item}>
          {profile.stats.map((s) => <span key={s}>{s}</span>)}
        </motion.div>
      </motion.div>

      <div className="hero-scroll"><span>scroll</span><span className="line" /></div>
    </section>
  )
}
