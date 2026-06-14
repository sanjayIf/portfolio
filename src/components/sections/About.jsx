import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { profile } from '../../data/profile'

function Word({ progress, range, children }) {
  const opacity = useTransform(progress, range, [0.18, 1])
  return <motion.span className="about-word" style={{ opacity }}>{children} </motion.span>
}

function AnimatedText({ text }) {
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'start 0.35'] })

  if (reduced) return <p className="about-body">{text}</p>

  const words = text.split(' ')
  return (
    <p className="about-body" ref={ref}>
      {words.map((w, i) => {
        const start = i / words.length
        const end = start + 1 / words.length
        return <Word key={i} progress={scrollYProgress} range={[start, end]}>{w}</Word>
      })}
    </p>
  )
}

export function AboutSection() {
  const a = profile.about
  const w = profile.whoami

  return (
    <section className="section about" id="about">
      <div className="wrap">
        <div className="section-head">
          <span className="section-index">01 / about</span>
          <span className="eyebrow">about</span>
        </div>
        <div className="about-grid">
          <div>
            <motion.h2
              className="about-lead"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.6 }}
            >
              {a.lead}
            </motion.h2>
            {a.body.map((t, i) => <AnimatedText key={i} text={t} />)}
          </div>

          <motion.div
            className="whoami"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
          >
            <div className="whoami-bar"><i /><i /><i /><span>~/sanjay — whoami</span></div>
            <div className="whoami-body">
              <div className="whoami-row"><span className="whoami-key">name</span><span className="whoami-val">{w.name}</span></div>
              <div className="whoami-row"><span className="whoami-key">role</span><span className="whoami-val">{w.role}</span></div>
              <div className="whoami-row"><span className="whoami-key">company</span><span className="whoami-val">{w.company}</span></div>
              <div className="whoami-row"><span className="whoami-key">since</span><span className="whoami-val">{w.since}</span></div>
              <div className="whoami-row"><span className="whoami-key">location</span><span className="whoami-val">{w.location}</span></div>
              <div className="whoami-row"><span className="whoami-key">focus</span><span className="whoami-val">{w.focus.join(', ')}</span></div>
              <div className="whoami-comment"># still learning, always</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
