import { useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'

function Sphere() {
  const mesh = useRef()
  const smooth = useRef({ x: 0, y: 0 })

  useFrame((state) => {
    if (!mesh.current) return
    const t = state.clock.elapsedTime
    const breathe = 1 + Math.sin(t * Math.PI * 0.5) * 0.015
    mesh.current.scale.setScalar(breathe)

    smooth.current.x += (state.pointer.x * 0.4 - smooth.current.x) * 0.02
    smooth.current.y += (state.pointer.y * 0.25 - smooth.current.y) * 0.02

    mesh.current.rotation.y = smooth.current.x * 0.6
    mesh.current.rotation.x = -smooth.current.y * 0.4
  })

  return (
    <mesh ref={mesh}>
      <sphereGeometry args={[1.8, 128, 128]} />
      <meshPhysicalMaterial
        color="#111110"
        metalness={0.95}
        roughness={0.05}
        iridescence={1}
        iridescenceIOR={1.3}
        iridescenceThicknessRange={[100, 800]}
        clearcoat={1}
        clearcoatRoughness={0.1}
        envMapIntensity={1.2}
      />
    </mesh>
  )
}

export function ChromeSphere() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.5], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.03} />
      <directionalLight position={[5, 3, 5]} intensity={0.5} color="#f5f0ea" />
      <directionalLight position={[-4, -2, 3]} intensity={0.25} color="#8090a0" />
      <Sphere />
      <Environment preset="city" environmentIntensity={0.7} />
      <EffectComposer>
        <Bloom intensity={0.5} luminanceThreshold={0.9} mipmapBlur />
      </EffectComposer>
    </Canvas>
  )
}
