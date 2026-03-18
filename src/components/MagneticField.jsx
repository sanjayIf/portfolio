import { useRef, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'

const COUNT = 220

function sampleSK() {
  // render "SK" on an offscreen canvas and collect pixel positions
  const c = document.createElement('canvas')
  c.width = 260
  c.height = 110
  const ctx = c.getContext('2d')
  ctx.fillStyle = '#fff'
  ctx.font = '900 90px Arial, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('SK', 130, 55)

  const data = ctx.getImageData(0, 0, 260, 110).data
  const pts = []
  // large step = very sparse sampling → letters barely suggested
  for (let y = 0; y < 110; y += 9) {
    for (let x = 0; x < 260; x += 9) {
      if (data[(y * 260 + x) * 4 + 3] > 128) {
        pts.push([
          (x / 260 - 0.5) * 4.2,
          -(y / 110 - 0.5) * 2.6,
        ])
      }
    }
  }
  // shuffle so letter particles are distributed across the COUNT range
  for (let i = pts.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[pts[i], pts[j]] = [pts[j], pts[i]]
  }
  return pts
}

function init() {
  const letterPts = sampleSK()
  const pos  = new Float32Array(COUNT * 3)
  const home = new Float32Array(COUNT * 3)
  const vel  = new Float32Array(COUNT * 3)

  for (let i = 0; i < COUNT; i++) {
    let hx, hy
    // only ~40% of particles form SK — rest are pure noise
    if (i < Math.min(letterPts.length, Math.floor(COUNT * 0.4))) {
      ;[hx, hy] = letterPts[i]
      // blur each home position so letters never look crisp
      hx += (Math.random() - 0.5) * 0.9
      hy += (Math.random() - 0.5) * 0.9
    } else {
      const r = Math.sqrt(Math.random()) * 2.3
      const a = Math.random() * Math.PI * 2
      hx = Math.cos(a) * r * 1.3
      hy = Math.sin(a) * r
    }

    // start scattered
    const r = Math.sqrt(Math.random()) * 2.6
    const a = Math.random() * Math.PI * 2
    pos[i*3]   = Math.cos(a) * r * 1.3
    pos[i*3+1] = Math.sin(a) * r

    home[i*3]   = hx
    home[i*3+1] = hy
  }

  return { pos, home, vel }
}

const DATA = init()

function Particles() {
  const ref   = useRef()
  const phase = useRef(new Float32Array(COUNT).map(() => Math.random() * Math.PI * 2))

  useFrame((state) => {
    const { pos, home, vel } = DATA
    const t  = state.clock.elapsedTime
    const mx = state.mouse.x * 2.6
    const my = state.mouse.y * 1.9

    for (let i = 0; i < COUNT; i++) {
      const ix = i*3, iy = ix+1

      // strong drift — letters are always blurry, never settle cleanly
      vel[ix] += Math.sin(t * 0.28 + phase.current[i]) * 0.0009
      vel[iy] += Math.cos(t * 0.24 + phase.current[i] * 1.3) * 0.0009

      // very weak spring — particles barely remember where home is
      vel[ix] += (home[ix] - pos[ix]) * 0.010
      vel[iy] += (home[iy] - pos[iy]) * 0.010

      // cursor repulsion
      const dx = pos[ix] - mx
      const dy = pos[iy] - my
      const d2 = dx*dx + dy*dy
      if (d2 < 1.8) {
        const d    = Math.sqrt(d2) || 0.001
        const push = ((1.8 - d2) / 1.8) * 0.14
        vel[ix] += (dx / d) * push
        vel[iy] += (dy / d) * push
      }

      vel[ix] *= 0.88
      vel[iy] *= 0.88
      pos[ix] += vel[ix]
      pos[iy] += vel[iy]
    }

    ref.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={COUNT} args={[DATA.pos, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        color="#00c9a7"
        sizeAttenuation
        transparent
        opacity={0.95}
        depthWrite={false}
      />
    </points>
  )
}

export function MagneticField() {
  return (
    <div className="orb-wrap">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: false }}
        onCreated={({ gl }) => gl.setClearColor('#07090e')}
        style={{ width: '100%', height: '100%' }}
      >
        <Suspense fallback={null}>
          <Particles />
          <EffectComposer>
            <Bloom intensity={2.2} luminanceThreshold={0.05} luminanceSmoothing={0.85} mipmapBlur />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  )
}
