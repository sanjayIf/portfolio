import { useRef, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'

function Knot() {
  const mesh = useRef()
  const mx = useRef(0)
  const my = useRef(0)

  useFrame((state, dt) => {
    const target_x = state.mouse.x * 0.18
    const target_y = state.mouse.y * 0.12
    mx.current += (target_x - mx.current) * 0.06
    my.current += (target_y - my.current) * 0.06

    mesh.current.rotation.y += dt * 0.32
    mesh.current.rotation.x += dt * 0.14
    mesh.current.rotation.x += my.current * 0.04
    mesh.current.rotation.y += mx.current * 0.04
  })

  return (
    <mesh ref={mesh}>
      <torusKnotGeometry args={[1.05, 0.30, 220, 22, 2, 3]} />
      <meshStandardMaterial
        color="#001a18"
        emissive="#00c9a7"
        emissiveIntensity={1.6}
        metalness={0.6}
        roughness={0.25}
      />
    </mesh>
  )
}

export function TorusScene() {
  return (
    <div className="orb-wrap">
      <Canvas
        camera={{ position: [0, 0, 4.2], fov: 46 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: false }}
        onCreated={({ gl }) => gl.setClearColor('#06080f')}
        style={{ width: '100%', height: '100%' }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.1} />
          <pointLight position={[3, 2, 3]} color="#00c9a7" intensity={3.5} />
          <pointLight position={[-3, -1, -2]} color="#7c6af5" intensity={2.2} />
          <Knot />
          <EffectComposer>
            <Bloom intensity={2.4} luminanceThreshold={0.08} luminanceSmoothing={0.9} mipmapBlur />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  )
}
