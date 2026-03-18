import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

function FloatingShape({ geo, position, color, speed = 1, scale = 1 }) {
  const ref = useRef()

  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.x = state.clock.elapsedTime * 0.12 * speed
    ref.current.rotation.y = state.clock.elapsedTime * 0.08 * speed
  })

  return (
    <Float speed={speed} rotationIntensity={0.2} floatIntensity={0.8}>
      <mesh ref={ref} position={position} scale={scale}>
        {geo}
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.8}
          wireframe
          transparent
          opacity={0.45}
        />
      </mesh>
    </Float>
  )
}

function DustParticles() {
  const ref = useRef()
  const count = 500

  const { positions, sizes } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const sz = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 22
      pos[i * 3 + 1] = (Math.random() - 0.5) * 16
      pos[i * 3 + 2] = (Math.random() - 0.5) * 14
      sz[i] = Math.random() * 0.03 + 0.01
    }
    return { positions: pos, sizes: sz }
  }, [])

  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.006
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.003) * 0.05
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color="#c8956a"
        transparent
        opacity={0.28}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

export function Scene() {
  const shapes = useMemo(() => [
    { geo: <icosahedronGeometry args={[0.9, 0]} />, pos: [-4.5, 1.5, -3], color: '#c8856a', speed: 0.5, scale: 1 },
    { geo: <octahedronGeometry args={[0.7, 0]} />,  pos: [4.8, -0.5, -2.5], color: '#7860a8', speed: 0.7, scale: 1 },
    { geo: <torusKnotGeometry args={[0.45, 0.16, 80, 8]} />, pos: [5.5, 1.8, -4], color: '#3a8e6e', speed: 0.4, scale: 1 },
    { geo: <dodecahedronGeometry args={[0.65, 0]} />, pos: [-5, -1.2, -3.5], color: '#b88030', speed: 0.6, scale: 1 },
    { geo: <torusGeometry args={[0.6, 0.2, 12, 32]} />, pos: [3.5, 2.5, -5], color: '#c8856a', speed: 0.45, scale: 1 },
    { geo: <icosahedronGeometry args={[0.5, 0]} />, pos: [-3.8, -2.5, -2], color: '#3a8e6e', speed: 0.8, scale: 0.8 },
    { geo: <coneGeometry args={[0.5, 1.1, 6]} />, pos: [4.2, -2.2, -4], color: '#7860a8', speed: 0.55, scale: 1 },
    { geo: <octahedronGeometry args={[0.4, 0]} />, pos: [-5.5, 2.2, -4.5], color: '#b88030', speed: 0.65, scale: 0.9 },
  ], [])

  return (
    <>
      <ambientLight intensity={0.15} />
      <directionalLight position={[4, 6, 4]} intensity={0.2} color="#ffe8d6" />
      <pointLight position={[-4, -2, 2]} intensity={0.1} color="#c8856a" />

      <DustParticles />

      {shapes.map((s, i) => (
        <FloatingShape
          key={i}
          geo={s.geo}
          position={s.pos}
          color={s.color}
          speed={s.speed}
          scale={s.scale}
        />
      ))}

      <fog attach="fog" args={['#1e1b18', 12, 30]} />
    </>
  )
}
