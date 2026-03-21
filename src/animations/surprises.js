import gsap from 'gsap'

export function setupProjectRowSurprise(rowElement) {
  rowElement.addEventListener('mouseenter', () => {
    gsap.to(rowElement, {
      x: 2,
      duration: 0.1,
      repeat: 2,
      yoyo: true,
      ease: 'back.inOut'
    })
  })
}

export function setupCtaDelay(buttonElement) {
  buttonElement.addEventListener('mouseenter', () => {
    gsap.delayedCall(0.15, () => {
      gsap.to(buttonElement, {
        color: 'var(--accent)',
        duration: 0.2
      })
    })
  })
}

export function setupGlitchEffect(linkElement) {
  linkElement.addEventListener('mouseenter', () => {
    gsap.timeline()
      .to(linkElement, { x: -2, duration: 0.05 })
      .to(linkElement, { x: 2, duration: 0.05 })
      .to(linkElement, { x: 0, duration: 0.05 })
  })
}
