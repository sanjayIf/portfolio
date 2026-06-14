import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import { AdditiveBlending } from 'three'
import { useReducedMotion } from '../hooks/useReducedMotion'

function Cloud({ count = 3400 }) {
  const ref = useRef()
  const aim = useRef({ x: 0, y: 0 })

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 4 + Math.pow(Math.random(), 0.6) * 9
      const th = Math.random() * Math.PI * 2
      const ph = Math.acos(2 * Math.random() - 1)
      arr[i * 3] = r * Math.sin(ph) * Math.cos(th)
      arr[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th) * 0.7
      arr[i * 3 + 2] = r * Math.cos(ph)
    }
    return arr
  }, [count])

  useFrame((state, dt) => {
    if (!ref.current) return
    ref.current.rotation.y += dt * 0.025

    aim.current.x += (state.pointer.x * 0.35 - aim.current.x) * 0.03
    aim.current.y += (state.pointer.y * 0.25 - aim.current.y) * 0.03
    ref.current.rotation.x = -aim.current.y
    ref.current.rotation.z = aim.current.x * 0.15

    const cam = state.camera
    cam.position.x += (state.pointer.x * 0.8 - cam.position.x) * 0.03
    cam.position.y += (state.pointer.y * 0.5 - cam.position.y) * 0.03
    cam.lookAt(0, 0, 0)
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#22d3ee"
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  )
}

export function ParticleField({ active = true }) {
  const reduced = useReducedMotion()
  const still = reduced || !active

  return (
    <Canvas
      camera={{ position: [0, 0, 12], fov: 55 }}
      dpr={[1, 1.5]}
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      frameloop={still ? 'demand' : 'always'}
      style={{ background: 'transparent' }}
    >
      <Cloud />
      <EffectComposer>
        <Bloom intensity={1.1} luminanceThreshold={0.12} luminanceSmoothing={0.5} mipmapBlur />
      </EffectComposer>
    </Canvas>
  )
}
