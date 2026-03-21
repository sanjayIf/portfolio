import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function heroEntrance() {
  const tl = gsap.timeline({ defaults: { ease: 'power2.out' } })
  tl.from('.hero-role', { clipPath: 'inset(100% 0 0 0)', duration: 0.6 }, 0.2)
    .from('.hero-name', { clipPath: 'inset(100% 0 0 0)', duration: 0.9 }, 0.4)
    .from('.hero-cta', { opacity: 0, y: 8, duration: 0.5 }, 1.0)
    .from('.hero-scroll', { opacity: 0, duration: 0.5 }, 1.3)
}

function setupScrollReveal() {
  // about — pull quote gets a slow, wide reveal
  gsap.from('.about-lead', {
    clipPath: 'inset(100% 0 0 0)',
    duration: 1.0,
    ease: 'power2.out',
    scrollTrigger: { trigger: '.about-lead', start: 'top 82%', once: true },
  })

  // about body slides in gently from the right (since it's offset right)
  gsap.from('.about-body-wrap', {
    opacity: 0,
    x: 24,
    duration: 0.7,
    ease: 'power2.out',
    scrollTrigger: { trigger: '.about-body-wrap', start: 'top 80%', once: true },
  })

  // skills — quick, compact, staggered
  gsap.from('.skills-label', {
    opacity: 0,
    duration: 0.4,
    scrollTrigger: { trigger: '.skills-label', start: 'top 88%', once: true },
  })

  gsap.from('.sk-group', {
    opacity: 0,
    y: 10,
    duration: 0.35,
    stagger: 0.05,
    ease: 'power2.out',
    scrollTrigger: { trigger: '.sk-group', start: 'top 85%', once: true },
  })

  // projects — heading gets a clip reveal, featured items stagger
  gsap.from('.projects-heading', {
    clipPath: 'inset(100% 0 0 0)',
    duration: 0.8,
    ease: 'power2.out',
    scrollTrigger: { trigger: '.projects-heading', start: 'top 84%', once: true },
  })

  gsap.from('.featured-item', {
    opacity: 0,
    y: 20,
    duration: 0.6,
    stagger: 0.12,
    ease: 'power2.out',
    scrollTrigger: { trigger: '.featured-list', start: 'top 78%', once: true },
  })

  gsap.from('.proj-row', {
    opacity: 0,
    y: 8,
    duration: 0.3,
    stagger: 0.03,
    ease: 'power2.out',
    scrollTrigger: { trigger: '.proj-list', start: 'top 85%', once: true },
  })

  // timeline — entries fade in slowly, each one a bit different
  gsap.from('.tl-entry', {
    opacity: 0,
    y: 14,
    duration: 0.55,
    stagger: 0.1,
    ease: 'power2.out',
    scrollTrigger: { trigger: '.tl-entries', start: 'top 80%', once: true },
  })

  // contact — heading clips, rest fades
  gsap.from('.contact-heading', {
    clipPath: 'inset(100% 0 0 0)',
    duration: 0.8,
    ease: 'power2.out',
    scrollTrigger: { trigger: '.contact-heading', start: 'top 85%', once: true },
  })

  gsap.from('.contact-note', {
    opacity: 0,
    y: 10,
    duration: 0.5,
    ease: 'power2.out',
    scrollTrigger: { trigger: '.contact-note', start: 'top bottom', once: true },
  })

  gsap.from('.contact-email', {
    opacity: 0,
    duration: 0.6,
    delay: 0.1,
    ease: 'power2.out',
    scrollTrigger: { trigger: '.contact-email', start: 'top bottom', once: true },
  })
}

export function ScrollAnimations() {
  useEffect(() => {
    const delay = setTimeout(() => {
      heroEntrance()
      setupScrollReveal()
    }, 200)

    return () => {
      clearTimeout(delay)
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return null
}
