import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

function Particles({ count = 300 }) {
  const ref = useRef()

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 40
      arr[i * 3 + 1] = (Math.random() - 0.5) * 40
      arr[i * 3 + 2] = (Math.random() - 0.5) * 20 - 5
    }
    return arr
  }, [count])

  useFrame((state) => {
    ref.current.rotation.y = state.clock.elapsedTime * 0.008
    ref.current.rotation.x = state.clock.elapsedTime * 0.003
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#4fc3f7" transparent opacity={0.35} sizeAttenuation />
    </points>
  )
}

function FloatingGeo() {
  const group = useRef()

  useFrame((state) => {
    group.current.rotation.y = state.clock.elapsedTime * 0.05
  })

  return (
    <group ref={group}>
      <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.6}>
        <mesh position={[-4, 2, -8]}>
          <icosahedronGeometry args={[0.8, 0]} />
          <meshStandardMaterial color="#4fc3f7" wireframe transparent opacity={0.12} />
        </mesh>
      </Float>

      <Float speed={0.8} rotationIntensity={0.3} floatIntensity={0.5}>
        <mesh position={[5, -1, -6]}>
          <octahedronGeometry args={[0.6, 0]} />
          <meshStandardMaterial color="#8b5cf6" wireframe transparent opacity={0.1} />
        </mesh>
      </Float>

      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.4}>
        <mesh position={[3, 3, -10]}>
          <torusGeometry args={[0.5, 0.15, 8, 16]} />
          <meshStandardMaterial color="#2dd4bf" wireframe transparent opacity={0.08} />
        </mesh>
      </Float>

      <Float speed={0.6} rotationIntensity={0.2} floatIntensity={0.3}>
        <mesh position={[-3, -2, -12]}>
          <dodecahedronGeometry args={[0.7, 0]} />
          <meshStandardMaterial color="#b87333" wireframe transparent opacity={0.08} />
        </mesh>
      </Float>
    </group>
  )
}

export function Background() {
  return (
    <div className="canvas-bg">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={['#050508']} />
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={0.3} />
        <Particles />
        <FloatingGeo />
      </Canvas>
    </div>
  )
}
