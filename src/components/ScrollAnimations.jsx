import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function ScrollProgressBar() {
  const bar = useRef()

  useEffect(() => {
    const update = () => {
      const scrolled = document.documentElement.scrollTop
      const total = document.documentElement.scrollHeight - document.documentElement.clientHeight
      if (bar.current) bar.current.style.width = `${(scrolled / total) * 100}%`
    }
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return <div ref={bar} className="scroll-progress" />
}

function setup() {
  const trig = (el, extra = {}) => ({
    trigger: el,
    start: 'top 86%',
    once: true,
    ...extra,
  })

  // section labels
  gsap.utils.toArray('.section-label').forEach((el) => {
    gsap.from(el, {
      x: -24,
      opacity: 0,
      duration: 0.55,
      ease: 'power2.out',
      scrollTrigger: trig(el),
    })
  })

  // section headings
  gsap.utils.toArray('.section-heading').forEach((el) => {
    gsap.from(el, {
      y: 28,
      opacity: 0,
      duration: 0.7,
      ease: 'power3.out',
      scrollTrigger: trig(el),
    })
  })

  // intro / sub text
  gsap.utils.toArray('.section-sub, .section-intro').forEach((el) => {
    gsap.from(el, {
      y: 18,
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out',
      scrollTrigger: trig(el),
    })
  })

  // about — split slide
  gsap.from('.about-left', {
    x: -40, opacity: 0, duration: 0.8, ease: 'power3.out',
    scrollTrigger: trig('.about-left'),
  })
  gsap.from('.about-right', {
    x: 40, opacity: 0, duration: 0.8, ease: 'power3.out',
    scrollTrigger: trig('.about-right'),
  })

  // stat items — stagger up + count animation
  gsap.from('.stat-item', {
    y: 22, opacity: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out',
    scrollTrigger: trig('.stats-row'),
  })

  gsap.utils.toArray('.stat-n').forEach((el) => {
    const raw = el.textContent.trim()
    const num = parseInt(raw)
    if (!isNaN(num)) {
      const suffix = raw.replace(/^[\d]+/, '')
      const obj = { val: 0 }
      gsap.to(obj, {
        val: num,
        duration: 1.4,
        ease: 'power2.out',
        onUpdate() { el.textContent = Math.round(obj.val) + suffix },
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      })
    }
  })

  // skills — stagger rows
  gsap.from('.sk-row', {
    x: -20, opacity: 0, duration: 0.45, stagger: 0.08, ease: 'power2.out',
    scrollTrigger: trig('.sk-table'),
  })
  gsap.from('.sk-tool', {
    scale: 0.85, opacity: 0, duration: 0.3, stagger: 0.025, ease: 'back.out(1.5)',
    scrollTrigger: trig('.sk-tools'),
  })

  // project cards — stagger up
  gsap.from('.proj-card', {
    y: 24, opacity: 0, duration: 0.4, stagger: 0.04, ease: 'power2.out',
    scrollTrigger: trig('.proj-grid'),
  })

  // timeline — slide from left one by one
  gsap.from('.tl-row', {
    x: -32, opacity: 0, duration: 0.55, stagger: 0.14, ease: 'power3.out',
    scrollTrigger: trig('.timeline'),
  })

  // contact — split (use bottom of viewport as start so it always fires)
  gsap.from('.contact-left', {
    x: -32, opacity: 0, duration: 0.7, ease: 'power3.out',
    scrollTrigger: { trigger: '.contact-split', start: 'top bottom', once: true },
  })
  gsap.from('.contact-form', {
    x: 32, opacity: 0, duration: 0.7, ease: 'power3.out',
    scrollTrigger: { trigger: '.contact-split', start: 'top bottom', once: true },
  })
}

function heroEntrance() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
  tl.from('.hero-label',  { y: 16, opacity: 0, duration: 0.5 }, 0.2)
    .from('.hero-name',   { y: 32, opacity: 0, duration: 0.7 }, 0.35)
    .from('.hero-sub',    { y: 20, opacity: 0, duration: 0.6 }, 0.6)
    .from('.hero-cta',    { y: 16, opacity: 0, duration: 0.5 }, 0.8)
    .from('.hero-facts',  { y: 14, opacity: 0, duration: 0.5 }, 0.95)
    .from('.hero-scroll', { opacity: 0, duration: 0.5 }, 1.2)
    .from('.ttt-ui',      { opacity: 0, duration: 0.5 }, 1.2)
}

export function ScrollAnimations() {
  useEffect(() => {
    const delay = setTimeout(() => {
      heroEntrance()
      setup()
    }, 200)

    return () => {
      clearTimeout(delay)
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return <ScrollProgressBar />
}
