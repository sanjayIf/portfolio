import { useEffect, useRef, useState, lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { MagneticButton } from '../MagneticButton'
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

export function HeroSection() {
  const ref = useRef(null)
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ob = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.05 })
    ob.observe(el)
    return () => ob.disconnect()
  }, [])

  const h = profile.hero

  return (
    <section className="hero" id="hero" ref={ref}>
      <div className="hero-canvas">
        <Suspense fallback={null}><ParticleField active={inView} /></Suspense>
      </div>
      <div className="hero-fade" />

      <motion.div className="wrap hero-inner" variants={container} initial="hidden" animate="show">
        <motion.div className="hero-role" variants={item}>
          <span className="blip" />{h.role}
        </motion.div>
        <motion.h1 className="hero-title" variants={item}>{h.headline}</motion.h1>
        <motion.p className="hero-sub" variants={item}>{h.sub}</motion.p>
        <motion.div variants={item}>
          <MagneticButton
            as="button"
            className="btn"
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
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
