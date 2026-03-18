import { useFrame } from '@react-three/fiber'
import { useScroll } from '@react-three/drei'
import { useStore } from '../store/useStore'
import { SECTIONS } from '../utils/constants'
import { useRef } from 'react'

export function SectionTracker() {
  const scroll = useScroll()
  const setActive = useStore((s) => s.setActiveSection)
  const setLoaded = useStore((s) => s.setLoaded)
  const didLoad = useRef(false)

  useFrame(() => {
    if (!didLoad.current) {
      didLoad.current = true
      setLoaded()
    }

    const page = Math.floor(scroll.offset * SECTIONS.length)
    const clamped = Math.min(page, SECTIONS.length - 1)
    setActive(SECTIONS[clamped])
  })

  return null
}
