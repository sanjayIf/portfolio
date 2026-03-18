import { useRef, useMemo, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'

const COUNT = 110

function Nodes() {
  const ref = useRef()

  const { pts, lines } = useMemo(() => {
    // fibonacci sphere — even distribution
    const phi = Math.PI * (3 - Math.sqrt(5))
    const vecs = []
    for (let i = 0; i < COUNT; i++) {
      const y = 1 - (i / (COUNT - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const t = phi * i
      vecs.push(new THREE.Vector3(Math.cos(t) * r * 2, y * 2, Math.sin(t) * r * 2))
    }

    const ptBuf = new Float32Array(vecs.flatMap((v) => [v.x, v.y, v.z]))

    const lineBuf = []
    for (let i = 0; i < vecs.length; i++) {
      for (let j = i + 1; j < vecs.length; j++) {
        if (vecs[i].distanceTo(vecs[j]) < 0.68) {
          lineBuf.push(vecs[i].x, vecs[i].y, vecs[i].z, vecs[j].x, vecs[j].y, vecs[j].z)
        }
      }
    }
    return { pts: ptBuf, lines: new Float32Array(lineBuf) }
  }, [])

  useFrame((_, dt) => {
    if (!ref.current) return
    ref.current.rotation.y += dt * 0.18
    ref.current.rotation.z += dt * 0.05
  })

  return (
    <group ref={ref}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[pts, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.065}
          color="#00c9a7"
          sizeAttenuation
          transparent
          opacity={0.95}
          depthWrite={false}
        />
      </points>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[lines, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#7c6af5" transparent opacity={0.22} />
      </lineSegments>
    </group>
  )
}

function CamRig() {
  useFrame((state) => {
    state.camera.position.x += (state.mouse.x * 0.8 - state.camera.position.x) * 0.025
    state.camera.position.y += (state.mouse.y * 0.5 - state.camera.position.y) * 0.025
    state.camera.lookAt(0, 0, 0)
  })
  return null
}

export function NetworkOrb() {
  return (
    <div className="orb-wrap">
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 44 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: false }}
        onCreated={({ gl }) => gl.setClearColor('#06080f')}
        style={{ width: '100%', height: '100%' }}
      >
        <Suspense fallback={null}>
          <Nodes />
          <CamRig />
          <EffectComposer>
            <Bloom intensity={1.8} luminanceThreshold={0.1} luminanceSmoothing={0.9} mipmapBlur />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  )
}
