import { useRef, useEffect } from 'react'
import gsap from 'gsap'

export function Hero() {
  const titleRef = useRef()
  const subtitleRef = useRef()
  const ctaRef = useRef()

  useEffect(() => {
    const tl = gsap.timeline({ delay: 1.5 })
    tl.fromTo(titleRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' })
    tl.fromTo(subtitleRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.3')
    tl.fromTo(ctaRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }, '-=0.2')
  }, [])

  function scrollToProjects() {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="section hero-section">
      <div className="hero-content">
        <div className="hero-tag">BACKEND DEVELOPER</div>
        <h1 ref={titleRef} className="hero-title">
          Sanjay<br />
          <span className="hero-title-accent">Pateliya</span>
        </h1>
        <p ref={subtitleRef} className="hero-subtitle">
          I build backends for VR/AR apps, medical platforms,
          and real-time systems. Laravel, Python, Node.js — 19 projects shipped.
        </p>
        <div ref={ctaRef} className="hero-cta">
          <button className="btn-primary" onClick={scrollToProjects}>View Projects</button>
          <button className="btn-ghost" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
            Get in Touch
          </button>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="scroll-line" />
        <span>scroll</span>
      </div>
    </section>
  )
}
