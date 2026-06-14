function reduced() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' })
}

export function scrollTop() {
  window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' })
}
