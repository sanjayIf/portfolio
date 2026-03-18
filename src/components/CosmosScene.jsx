import { useRef, useMemo, Suspense, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'

const COLORS = ['#7c6af5', '#f59e0b', '#ef4444', '#10b981', '#ec4899', '#3b82f6', '#e879f9', '#06b6d4']
const WARP_COUNT  = 600
const DRIFT_COUNT = 400
const EXPL_COUNT  = 65
const RESTART_DELAY = 2.2

function rnd(min, max) { return min + Math.random() * (max - min) }

let _cursor = 0
function mkPlanet(z) {
  const idx = _cursor++
  return {
    x: rnd(-5, 5), y: rnd(-3, 3),
    z: z !== undefined ? z : rnd(-80, -55),
    r: rnd(0.45, 1.35),
    color:     COLORS[idx % COLORS.length],
    ringColor: COLORS[(idx + 3) % COLORS.length],
    ring:  idx % 2 === 0,
    speed: rnd(7, 16),
  }
}

const shipState = { x: 0, y: 0 }

const GAME = {
  alive: true,
  invincible: false,
  restartTimer: 0,
  onExplode: null,
  overlayEl: null,
}

// ─── Stars ────────────────────────────────────────────────────────────────────

function WarpStars() {
  const ref  = useRef()
  const meta = useRef([])
  const buf  = useMemo(() => {
    const pos = new Float32Array(WARP_COUNT * 6)
    for (let i = 0; i < WARP_COUNT; i++) {
      const x = rnd(-14, 14), y = rnd(-9, 9), z = rnd(-100, 0)
      const len = rnd(0.15, 0.9)
      meta.current[i] = { len, spd: rnd(18, 42) }
      pos[i*6]   = x;  pos[i*6+1] = y;  pos[i*6+2] = z
      pos[i*6+3] = x;  pos[i*6+4] = y;  pos[i*6+5] = z + len
    }
    return pos
  }, [])

  useFrame((_, dt) => {
    const p = ref.current.geometry.attributes.position.array
    for (let i = 0; i < WARP_COUNT; i++) {
      const b = i * 6
      const dz = meta.current[i].spd * dt
      p[b+2] += dz;  p[b+5] += dz
      if (p[b+5] > 10) {
        const x = rnd(-14, 14), y = rnd(-9, 9), z = rnd(-100, -10)
        const nl = rnd(0.15, 0.9)
        meta.current[i] = { len: nl, spd: rnd(18, 42) }
        p[b]   = x;  p[b+1] = y;  p[b+2] = z
        p[b+3] = x;  p[b+4] = y;  p[b+5] = z + nl
      }
    }
    ref.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <lineSegments ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={WARP_COUNT * 2} args={[buf, 3]} />
      </bufferGeometry>
      <lineBasicMaterial color="#c8dcff" transparent opacity={0.42} />
    </lineSegments>
  )
}

function AmbientStars() {
  const ref = useRef()
  const buf = useMemo(() => {
    const pos = new Float32Array(DRIFT_COUNT * 3)
    for (let i = 0; i < DRIFT_COUNT; i++) {
      pos[i*3] = rnd(-20, 20);  pos[i*3+1] = rnd(-12, 12);  pos[i*3+2] = rnd(-100, 0)
    }
    return pos
  }, [])

  useFrame((_, dt) => {
    const p = ref.current.geometry.attributes.position.array
    for (let i = 0; i < p.length; i += 3) {
      p[i+2] += 2.5 * dt
      if (p[i+2] > 8) {
        p[i] = rnd(-20, 20);  p[i+1] = rnd(-12, 12);  p[i+2] = rnd(-100, -40)
      }
    }
    ref.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={DRIFT_COUNT} args={[buf, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#e8f4ff" sizeAttenuation transparent opacity={0.55} depthWrite={false} />
    </points>
  )
}

// ─── Planets ──────────────────────────────────────────────────────────────────

function Planet({ initZ }) {
  const meshRef = useRef()
  const ringRef = useRef()
  const s = useRef(mkPlanet(initZ))

  useFrame((_, dt) => {
    const p = s.current
    p.z += p.speed * dt

    if (p.z > 14) {
      Object.assign(p, mkPlanet())
      if (meshRef.current) {
        meshRef.current.material.color.set(p.color)
        meshRef.current.material.emissive.set(p.color)
        meshRef.current.scale.setScalar(p.r)
      }
      if (ringRef.current) {
        ringRef.current.material.color.set(p.ringColor)
        ringRef.current.material.emissive.set(p.ringColor)
        ringRef.current.scale.setScalar(p.r)
      }
    }

    if (meshRef.current) meshRef.current.position.set(p.x, p.y, p.z)
    if (ringRef.current) { ringRef.current.position.set(p.x, p.y, p.z);  ringRef.current.visible = p.ring }

    if (GAME.alive && !GAME.invincible) {
      const dx = p.x - shipState.x, dy = p.y - shipState.y, dz = p.z - 1.8
      if (Math.sqrt(dx*dx + dy*dy + dz*dz) < p.r * 0.65 + 0.28) {
        GAME.alive = false
        GAME.restartTimer = 0
        GAME.onExplode?.(shipState.x, shipState.y)
        if (GAME.overlayEl) GAME.overlayEl.style.opacity = '1'
      }
    }
  })

  const p = s.current
  return (
    <>
      <mesh ref={meshRef} position={[p.x, p.y, p.z]} scale={p.r}>
        <sphereGeometry args={[1, 28, 18]} />
        <meshStandardMaterial color={p.color} emissive={p.color} emissiveIntensity={0.38} roughness={0.88} metalness={0} />
      </mesh>
      <mesh ref={ringRef} position={[p.x, p.y, p.z]} rotation={[Math.PI * 0.38, 0.2, 0]} scale={p.r} visible={p.ring}>
        <torusGeometry args={[1.75, 0.13, 6, 54]} />
        <meshStandardMaterial color={p.ringColor} emissive={p.ringColor} emissiveIntensity={1.1} transparent opacity={0.52} />
      </mesh>
    </>
  )
}

// ─── Explosion ────────────────────────────────────────────────────────────────

function ExplosionEffect() {
  const ref     = useRef()
  const t       = useRef(0)
  const running = useRef(false)
  const pos = useMemo(() => new Float32Array(EXPL_COUNT * 3), [])
  const vel = useMemo(() => {
    const v = []
    for (let i = 0; i < EXPL_COUNT; i++) {
      const a = (i / EXPL_COUNT) * Math.PI * 2 + rnd(-0.3, 0.3)
      v.push({ x: Math.cos(a) * rnd(1.5, 5), y: Math.sin(a) * rnd(1.5, 5), z: rnd(-1, 1) })
    }
    return v
  }, [])

  useEffect(() => {
    GAME.onExplode = (ox, oy) => {
      running.current = true;  t.current = 0
      for (let i = 0; i < EXPL_COUNT; i++) { pos[i*3] = ox;  pos[i*3+1] = oy;  pos[i*3+2] = 1.8 }
      if (ref.current) { ref.current.visible = true;  ref.current.material.opacity = 1 }
    }
    return () => { GAME.onExplode = null }
  }, [])

  useFrame((_, dt) => {
    if (!running.current || !ref.current) return
    t.current += dt
    const progress = t.current / 1.4
    if (progress >= 1) { running.current = false;  ref.current.visible = false;  return }
    const slow = Math.max(0, 1 - progress * 2)
    const p = ref.current.geometry.attributes.position.array
    for (let i = 0; i < EXPL_COUNT; i++) {
      pos[i*3]   += vel[i].x * slow * dt;  pos[i*3+1] += vel[i].y * slow * dt;  pos[i*3+2] += vel[i].z * slow * dt
      p[i*3] = pos[i*3];  p[i*3+1] = pos[i*3+1];  p[i*3+2] = pos[i*3+2]
    }
    ref.current.geometry.attributes.position.needsUpdate = true
    ref.current.material.opacity = Math.max(0, 1 - progress)
    ref.current.material.size    = 0.12 + progress * 0.1
  })

  return (
    <points ref={ref} visible={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={EXPL_COUNT} args={[pos, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.12} color="#f59e0b" transparent opacity={1} sizeAttenuation depthWrite={false} />
    </points>
  )
}

// ─── Ship ─────────────────────────────────────────────────────────────────────
// Viewed from behind — nose points away from camera (-Z), engines face camera (+Z)
// WASD steers in XY; ship banks on turns, pitches on climbs/dives

function Ship() {
  const groupRef  = useRef()   // world position
  const visualRef = useRef()   // banking + pitching
  const thrustRef = useRef()
  const thrustRef2 = useRef()
  const keys = useRef({})
  const vel  = useRef({ x: 0, y: 0 })
  const pos  = useRef({ x: 0, y: -0.4 })

  useEffect(() => {
    const dn = (e) => { keys.current[e.code] = true }
    const up = (e) => { keys.current[e.code] = false }
    window.addEventListener('keydown', dn)
    window.addEventListener('keyup',   up)
    return () => { window.removeEventListener('keydown', dn);  window.removeEventListener('keyup', up) }
  }, [])

  function respawn() {
    pos.current = { x: 0, y: -0.4 }
    vel.current = { x: 0, y: 0 }
    GAME.alive = true;  GAME.restartTimer = 0;  GAME.invincible = true
    if (groupRef.current)  groupRef.current.visible = true
    if (GAME.overlayEl)    GAME.overlayEl.style.opacity = '0'
    setTimeout(() => { GAME.invincible = false }, 1500)
  }

  useFrame((_, dt) => {
    if (!GAME.alive) {
      if (groupRef.current) groupRef.current.visible = false
      GAME.restartTimer += dt
      if (GAME.restartTimer >= RESTART_DELAY) respawn()
      return
    }

    const k = keys.current

    // flight inputs — responsive acceleration
    if (k.KeyW || k.ArrowUp)    vel.current.y += 9 * dt
    if (k.KeyS || k.ArrowDown)  vel.current.y -= 9 * dt
    if (k.KeyA || k.ArrowLeft)  vel.current.x -= 9 * dt
    if (k.KeyD || k.ArrowRight) vel.current.x += 9 * dt

    const inputting = k.KeyW || k.KeyS || k.KeyA || k.KeyD ||
                      k.ArrowUp || k.ArrowDown || k.ArrowLeft || k.ArrowRight

    // heavier damping when no input — feels like gliding back to level flight
    vel.current.x *= inputting ? 0.88 : 0.80
    vel.current.y *= inputting ? 0.88 : 0.80

    pos.current.x += vel.current.x * dt
    pos.current.y += vel.current.y * dt

    // soft boundary
    if (Math.abs(pos.current.x) > 4.2) vel.current.x -= Math.sign(pos.current.x) * 6 * dt
    if (Math.abs(pos.current.y) > 2.6) vel.current.y -= Math.sign(pos.current.y) * 6 * dt

    // move group in world space
    groupRef.current.position.set(pos.current.x, pos.current.y, 1.8)
    shipState.x = pos.current.x
    shipState.y = pos.current.y

    // bank: roll on lateral movement — right turn = right wing dips
    const targetBank  = -vel.current.x * 0.55
    // pitch: nose up on climb, nose down on dive
    const targetPitch =  vel.current.y * 0.30

    visualRef.current.rotation.z += (targetBank  - visualRef.current.rotation.z) * 0.12
    visualRef.current.rotation.x += (targetPitch - visualRef.current.rotation.x) * 0.10

    // engine glow pulses with input
    const glowTarget = inputting ? 8 + Math.random() * 5 : 4.5
    if (thrustRef.current)  thrustRef.current.emissiveIntensity  += (glowTarget - thrustRef.current.emissiveIntensity)  * 0.3
    if (thrustRef2.current) thrustRef2.current.emissiveIntensity += (glowTarget - thrustRef2.current.emissiveIntensity) * 0.3
  })

  return (
    <group ref={groupRef} position={[0, -0.4, 1.8]}>
      <group ref={visualRef}>
        <mesh scale={[0.5, 0.5, 0.5]}>
          {/* this wrapper just scales everything uniformly */}
        </mesh>

        {/* === Fuselage — nose at -Z (away), tail at +Z (toward camera) === */}
        <mesh>
          <boxGeometry args={[0.2, 0.1, 1.0]} />
          <meshStandardMaterial color="#111827" metalness={0.85} roughness={0.2} />
        </mesh>
        {/* spine ridge */}
        <mesh position={[0, 0.075, 0]}>
          <boxGeometry args={[0.09, 0.09, 0.82]} />
          <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.15} />
        </mesh>

        {/* === Wings — swept back, tip angles toward camera === */}
        <mesh position={[-0.42, -0.01, 0.06]} rotation={[0, -0.12, 0.05]}>
          <boxGeometry args={[0.55, 0.025, 0.44]} />
          <meshStandardMaterial color="#0f172a" metalness={0.95} roughness={0.1} />
        </mesh>
        <mesh position={[0.42, -0.01, 0.06]} rotation={[0, 0.12, -0.05]}>
          <boxGeometry args={[0.55, 0.025, 0.44]} />
          <meshStandardMaterial color="#0f172a" metalness={0.95} roughness={0.1} />
        </mesh>

        {/* wing tip accent glows */}
        <mesh position={[-0.68, -0.01, 0.18]}>
          <boxGeometry args={[0.11, 0.012, 0.03]} />
          <meshStandardMaterial emissive="#7c6af5" emissiveIntensity={4} color="#000" />
        </mesh>
        <mesh position={[0.68, -0.01, 0.18]}>
          <boxGeometry args={[0.11, 0.012, 0.03]} />
          <meshStandardMaterial emissive="#7c6af5" emissiveIntensity={4} color="#000" />
        </mesh>

        {/* === Tail fins === */}
        <mesh position={[-0.14, 0.1, -0.38]} rotation={[0, 0, 0.22]}>
          <boxGeometry args={[0.025, 0.22, 0.3]} />
          <meshStandardMaterial color="#111827" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0.14, 0.1, -0.38]} rotation={[0, 0, -0.22]}>
          <boxGeometry args={[0.025, 0.22, 0.3]} />
          <meshStandardMaterial color="#111827" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* === Engine nacelles — at +Z (tail, facing camera) === */}
        <mesh position={[-0.11, -0.035, 0.46]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.045, 0.06, 0.15, 10]} />
          <meshStandardMaterial color="#060d1a" metalness={0.95} roughness={0.1} />
        </mesh>
        <mesh position={[0.11, -0.035, 0.46]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.045, 0.06, 0.15, 10]} />
          <meshStandardMaterial color="#060d1a" metalness={0.95} roughness={0.1} />
        </mesh>

        {/* Engine exhaust glows — circleGeometry faces +Z = toward camera ✓ */}
        <mesh position={[-0.11, -0.035, 0.545]}>
          <circleGeometry args={[0.044, 14]} />
          <meshStandardMaterial ref={thrustRef} emissive="#00c9a7" emissiveIntensity={5} color="#000" />
        </mesh>
        <mesh position={[0.11, -0.035, 0.545]}>
          <circleGeometry args={[0.044, 14]} />
          <meshStandardMaterial ref={thrustRef2} emissive="#00c9a7" emissiveIntensity={5} color="#000" />
        </mesh>

        <pointLight position={[0, -0.035, 0.65]} color="#00c9a7" intensity={4} distance={1.6} />
      </group>
    </group>
  )
}

// Camera loosely follows ship — stays mostly centered, slight lag
function CameraRig() {
  useFrame((state) => {
    state.camera.position.x += (shipState.x * 0.2  - state.camera.position.x) * 0.04
    state.camera.position.y += (shipState.y * 0.14 + 0.35 - state.camera.position.y) * 0.04
  })
  return null
}

// ─── Scene ────────────────────────────────────────────────────────────────────

export function CosmosScene() {
  const overlayRef = useRef()
  useEffect(() => {
    GAME.overlayEl = overlayRef.current
    return () => { GAME.overlayEl = null }
  }, [])

  return (
    <div className="orb-wrap" style={{ position: 'relative' }}>
      <Canvas
        camera={{ position: [0, 0.35, 4.5], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: false }}
        onCreated={({ gl }) => gl.setClearColor('#03040b')}
        style={{ width: '100%', height: '100%' }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.04} />
          <CameraRig />
          <WarpStars />
          <AmbientStars />
          <Planet initZ={-20} />
          <Planet initZ={-50} />
          <Planet initZ={-76} />
          <Ship />
          <ExplosionEffect />
          <EffectComposer>
            <Bloom intensity={2.3} luminanceThreshold={0.08} luminanceSmoothing={0.88} mipmapBlur />
          </EffectComposer>
        </Suspense>
      </Canvas>

      <div
        ref={overlayRef}
        style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          opacity: 0, transition: 'opacity 0.2s', pointerEvents: 'none',
          background: 'radial-gradient(ellipse at center, rgba(239,68,68,0.15) 0%, transparent 70%)',
        }}
      >
        <span style={{ color: '#ef4444', fontFamily: 'monospace', fontSize: 15, letterSpacing: '0.25em', fontWeight: 700 }}>DESTROYED</span>
        <span style={{ color: 'rgba(255,255,255,0.35)', fontFamily: 'monospace', fontSize: 11, marginTop: 8, letterSpacing: '0.15em' }}>RESTARTING…</span>
      </div>

      <div style={{ position: 'absolute', bottom: 10, left: 14, fontSize: 11, color: 'rgba(255,255,255,0.28)', fontFamily: 'monospace', pointerEvents: 'none', letterSpacing: '0.05em' }}>
        WASD / arrows — dodge the planets
      </div>
    </div>
  )
}
