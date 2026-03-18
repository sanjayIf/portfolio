import { useReducer, useRef, useMemo, Suspense, useCallback, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'

// ── game logic ─────────────────────────────────────────────────

const CELL_POS = [
  [-1.7, 1.7, 0], [0, 1.7, 0], [1.7, 1.7, 0],
  [-1.7, 0,   0], [0, 0,   0], [1.7, 0,   0],
  [-1.7,-1.7, 0], [0,-1.7, 0], [1.7,-1.7, 0],
]

const WIN_LINES = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6],
]

function checkWin(board) {
  for (const line of WIN_LINES) {
    const [a, b, c] = line
    if (board[a] && board[a] === board[b] && board[a] === board[c])
      return { player: board[a], line }
  }
  return null
}

const init = { board: Array(9).fill(null), turn: 'O', win: null, draw: false }

function reducer(state, action) {
  if (action.type === 'RESET') return init
  if (action.type === 'MOVE') {
    const { idx } = action
    if (state.board[idx] || state.win || state.draw) return state
    const board = [...state.board]
    board[idx] = state.turn
    const win = checkWin(board)
    const draw = !win && !board.includes(null)
    return { board, turn: state.turn === 'O' ? 'X' : 'O', win, draw }
  }
  return state
}

// ── ring piece (O) ─────────────────────────────────────────────

function Ring({ position, winner }) {
  const ref = useRef()
  const scl = useRef(0)

  useFrame((_, dt) => {
    scl.current = Math.min(1, scl.current + dt * 5)
    if (!ref.current) return
    ref.current.scale.setScalar(scl.current)
    ref.current.rotation.x += dt * 0.6
    ref.current.rotation.y += dt * 0.4
  })

  return (
    <mesh ref={ref} position={position} scale={0}>
      <torusGeometry args={[0.44, 0.09, 20, 90]} />
      <meshStandardMaterial
        color="#00c9a7"
        emissive="#00c9a7"
        emissiveIntensity={winner ? 5 : 2.2}
      />
    </mesh>
  )
}

// ── star piece (X) — 3-arm asterisk ───────────────────────────

function Star({ position, winner }) {
  const ref = useRef()
  const scl = useRef(0)
  const arms = [0, Math.PI / 3, (Math.PI * 2) / 3]

  useFrame((_, dt) => {
    scl.current = Math.min(1, scl.current + dt * 5)
    if (!ref.current) return
    ref.current.scale.setScalar(scl.current)
    ref.current.rotation.z += dt * 0.5
  })

  return (
    <group ref={ref} position={position} scale={0}>
      {arms.map((rot, i) => (
        <mesh key={i} rotation={[0, 0, rot]}>
          <cylinderGeometry args={[0.055, 0.055, 0.9, 10]} />
          <meshStandardMaterial
            color="#f5a623"
            emissive="#f5a623"
            emissiveIntensity={winner ? 5 : 2.2}
          />
        </mesh>
      ))}
      <mesh>
        <sphereGeometry args={[0.1, 12, 12]} />
        <meshStandardMaterial color="#f5a623" emissive="#f5a623" emissiveIntensity={winner ? 5 : 2.2} />
      </mesh>
    </group>
  )
}

// ── grid lines ─────────────────────────────────────────────────

function Grid() {
  return (
    <group>
      {[-0.85, 0.85].map((x) => (
        <mesh key={x} position={[x, 0, 0]}>
          <boxGeometry args={[0.028, 5.1, 0.028]} />
          <meshStandardMaterial color="#00c9a7" emissive="#00c9a7" emissiveIntensity={1.2} transparent opacity={0.55} />
        </mesh>
      ))}
      {[-0.85, 0.85].map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <boxGeometry args={[5.1, 0.028, 0.028]} />
          <meshStandardMaterial color="#00c9a7" emissive="#00c9a7" emissiveIntensity={1.2} transparent opacity={0.55} />
        </mesh>
      ))}
    </group>
  )
}

// ── clickable cell hitboxes ────────────────────────────────────

function Cell({ index, position, occupied, onMove }) {
  const ref = useRef()

  function handleClick(e) {
    e.stopPropagation()
    if (!occupied) onMove(index)
  }

  return (
    <mesh
      ref={ref}
      position={position}
      onClick={handleClick}
      onPointerOver={() => { if (!occupied) document.body.style.cursor = 'pointer' }}
      onPointerOut={() => { document.body.style.cursor = 'default' }}
    >
      <planeGeometry args={[1.6, 1.6]} />
      <meshBasicMaterial transparent opacity={0} side={THREE.DoubleSide} />
    </mesh>
  )
}

// ── win highlight beam ─────────────────────────────────────────

function WinBeam({ line }) {
  const ref = useRef()
  const scl = useRef(0)

  const [start, end] = useMemo(() => {
    const a = new THREE.Vector3(...CELL_POS[line[0]])
    const b = new THREE.Vector3(...CELL_POS[line[2]])
    return [a, b]
  }, [line])

  const { midpoint, length, quaternion } = useMemo(() => {
    const mid = start.clone().lerp(end, 0.5)
    const len = start.distanceTo(end)
    const dir = end.clone().sub(start).normalize()
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir)
    return { midpoint: mid, length: len, quaternion: q }
  }, [start, end])

  useFrame((_, dt) => {
    scl.current = Math.min(1, scl.current + dt * 4)
    if (ref.current) ref.current.scale.setScalar(scl.current)
  })

  return (
    <mesh ref={ref} position={midpoint} quaternion={quaternion} scale={0}>
      <cylinderGeometry args={[0.04, 0.04, length, 12]} />
      <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={6} transparent opacity={0.9} />
    </mesh>
  )
}

// ── star field ─────────────────────────────────────────────────

function Stars() {
  const ref = useRef()
  const count = 1600

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 12 + Math.random() * 20
      const t = Math.random() * Math.PI * 2
      const p = Math.acos(2 * Math.random() - 1)
      arr[i * 3]     = r * Math.sin(p) * Math.cos(t)
      arr[i * 3 + 1] = r * Math.sin(p) * Math.sin(t)
      arr[i * 3 + 2] = r * Math.cos(p)
    }
    return arr
  }, [])

  useFrame((_, dt) => { if (ref.current) ref.current.rotation.y += dt * 0.005 })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.025} color="#cce8ff" transparent opacity={0.45} sizeAttenuation depthWrite={false} />
    </points>
  )
}

// ── subtle camera drift on mouse ───────────────────────────────

function CameraRig() {
  useFrame((state) => {
    state.camera.position.x += (state.mouse.x * 0.5 - state.camera.position.x) * 0.025
    state.camera.position.y += (state.mouse.y * 0.4 - state.camera.position.y) * 0.025
    state.camera.lookAt(0, 0, 0)
  })
  return null
}

// ── scene ──────────────────────────────────────────────────────

function Scene({ board, win, onMove }) {
  return (
    <>
      <Stars />
      <Grid />
      {CELL_POS.map((pos, i) => (
        <Cell key={i} index={i} position={pos} occupied={!!board[i]} onMove={onMove} />
      ))}
      {board.map((piece, i) => {
        if (!piece) return null
        const isWinner = !!win?.line.includes(i)
        return piece === 'O'
          ? <Ring key={i} position={CELL_POS[i]} winner={isWinner} />
          : <Star key={i} position={CELL_POS[i]} winner={isWinner} />
      })}
      {win && <WinBeam line={win.line} />}
      <CameraRig />
      <EffectComposer>
        <Bloom intensity={1.3} luminanceThreshold={0.4} luminanceSmoothing={0.8} mipmapBlur />
      </EffectComposer>
    </>
  )
}

// ── main export ────────────────────────────────────────────────

export function Hero3D() {
  const [state, dispatch] = useReducer(reducer, init)
  const timer = useRef(null)

  const move = useCallback((idx) => dispatch({ type: 'MOVE', idx }), [])

  useEffect(() => {
    if (state.win || state.draw) {
      timer.current = setTimeout(() => dispatch({ type: 'RESET' }), 2800)
    }
    return () => clearTimeout(timer.current)
  }, [state.win, state.draw])

  const statusText = state.win
    ? `${state.win.player === 'O' ? '⬤ Ring' : '✦ Star'} wins!`
    : state.draw
    ? 'Draw — resetting...'
    : `${state.turn === 'O' ? '⬤ Ring' : '✦ Star'}'s turn`

  return (
    <div className="ttt-wrap">
      <Canvas
        camera={{ position: [0, 0, 9.5], fov: 44 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: false, toneMapping: THREE.ACESFilmicToneMapping }}
        onCreated={({ gl, scene }) => {
          gl.setClearColor('#00040e')
          scene.background = new THREE.Color('#00040e')
        }}
        style={{ width: '100%', height: '100%' }}
      >
        <Suspense fallback={null}>
          <Scene board={state.board} win={state.win} onMove={move} />
        </Suspense>
      </Canvas>

      <div className="ttt-ui">
        <span className="ttt-status">{statusText}</span>
        <button className="ttt-reset" onClick={() => dispatch({ type: 'RESET' })}>
          Reset
        </button>
      </div>
    </div>
  )
}
