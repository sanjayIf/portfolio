import { motion } from 'framer-motion'
import { Mail, ArrowUp } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './icons'
import { MagneticButton } from './MagneticButton'
import { profile } from '../data/profile'

const rev = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
}

export function Footer() {
  function toTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const loop = [...profile.marquee, ...profile.marquee]

  return (
    <footer className="site-footer" id="contact">
      <div className="footer-aurora" />
      <div className="footer-giant" aria-hidden="true">SANJAY</div>

      <motion.div
        className="wrap footer-inner"
        variants={rev}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
      >
        <span className="eyebrow">contact</span>
        <h2 className="footer-heading">{profile.contact.heading}</h2>
        <p className="footer-note">{profile.contact.note}</p>

        <div className="footer-pills">
          <MagneticButton as="a" href={`mailto:${profile.email}`} className="pill primary">
            <Mail size={16} /> {profile.email}
          </MagneticButton>
          <MagneticButton as="a" href={profile.github} target="_blank" rel="noreferrer" className="pill" aria-label="GitHub profile">
            <GithubIcon size={16} /> GitHub
          </MagneticButton>
          <MagneticButton as="a" href={profile.linkedin} target="_blank" rel="noreferrer" className="pill" aria-label="LinkedIn profile">
            <LinkedinIcon size={16} /> LinkedIn
          </MagneticButton>
        </div>
      </motion.div>

      <div className="footer-marquee">
        <div className="marquee-track">
          {loop.map((m, i) => <span key={i}>{m}</span>)}
        </div>
      </div>

      <div className="wrap footer-bottom">
        <span className="footer-credit">{profile.contact.footer}</span>
        <span className="footer-credit">{profile.location}</span>
        <MagneticButton as="button" className="back-top" onClick={toTop} aria-label="Back to top">
          <ArrowUp size={18} />
        </MagneticButton>
      </div>
    </footer>
  )
}
