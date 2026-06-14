import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'

export function CustomCursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const rp = { ...pos }
    let raf = null
    let running = false

    function move(e) {
      pos.x = e.clientX
      pos.y = e.clientY
      if (dot.current) dot.current.style.transform = `translate(${pos.x - 3}px, ${pos.y - 3}px)`
      if (!running) { running = true; loop() }
    }

    function over(e) {
      const hot = e.target.closest('a, button, .tile, .orbit-node-dot, [data-hot]')
      ring.current?.classList.toggle('hot', !!hot)
    }

    function loop() {
      rp.x += (pos.x - rp.x) * 0.18
      rp.y += (pos.y - rp.y) * 0.18
      if (ring.current) ring.current.style.transform = `translate(${rp.x - 15}px, ${rp.y - 15}px)`
      if (Math.abs(pos.x - rp.x) < 0.1 && Math.abs(pos.y - rp.y) < 0.1) { running = false; return }
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [reduced])

  if (reduced) return null

  return (
    <>
      <div ref={dot} className="cursor-dot" />
      <div ref={ring} className="cursor-ring" />
    </>
  )
}
