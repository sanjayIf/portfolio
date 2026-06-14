import { useState, useEffect, useRef } from 'react'
import { Map, Activity, Cog, Stethoscope, Building2, Radio, Phone, Boxes, Gamepad2, Link2, ArrowRight } from 'lucide-react'
import { experienceHub, experienceNodes } from '../data/timeline'
import { useReducedMotion } from '../hooks/useReducedMotion'

const icons = {
  map: Map, activity: Activity, cog: Cog, stethoscope: Stethoscope,
  building: Building2, radio: Radio, phone: Phone, boxes: Boxes, gamepad: Gamepad2,
}

function nodePos(i, total, angle) {
  const a = ((i / total) * 360 + angle) % 360
  const rad = (a * Math.PI) / 180
  const radius = 230
  return {
    x: radius * Math.cos(rad),
    y: radius * Math.sin(rad),
    z: Math.round(100 + 50 * Math.cos(rad)),
    op: Math.max(0.5, 0.5 + 0.5 * ((1 + Math.sin(rad)) / 2)),
  }
}

function relatedSet(active) {
  const set = new Set()
  if (!active) return set
  active.relatedIds.forEach((id) => set.add(id))
  experienceNodes.forEach((n) => { if (n.relatedIds.includes(active.id)) set.add(n.id) })
  return set
}

export function OrbitalTimeline() {
  const reduced = useReducedMotion()
  const wrapRef = useRef(null)
  const [angle, setAngle] = useState(0)
  const [auto, setAuto] = useState(true)
  const [inView, setInView] = useState(false)
  const [activeId, setActiveId] = useState(null)

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const ob = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.05 })
    ob.observe(el)
    return () => ob.disconnect()
  }, [])

  useEffect(() => {
    if (!auto || reduced || !inView) return
    let raf, last
    function tick(t) {
      if (last == null) last = t
      const dt = (t - last) / 1000
      last = t
      setAngle((a) => (a + dt * 6) % 360)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [auto, reduced, inView])

  useEffect(() => {
    if (!activeId) return
    function onKey(e) {
      if (e.key === 'Escape') { setActiveId(null); setAuto(true) }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [activeId])

  function toggle(id) {
    if (activeId === id) { setActiveId(null); setAuto(true) }
    else { setActiveId(id); setAuto(false) }
  }

  function reset() {
    setActiveId(null)
    setAuto(true)
  }

  const active = experienceNodes.find((n) => n.id === activeId)
  const rel = relatedSet(active)

  return (
    <>
      <div className="orbit-wrap" ref={wrapRef} onClick={(e) => { if (e.target === e.currentTarget) reset() }}>
        <div className="orbit-ring" style={{ width: 460, height: 460 }} />
        <div className="orbit-stage" onClick={(e) => { if (e.target === e.currentTarget) reset() }}>
          <div className="orbit-hub">
            <div className="orbit-hub-core"><b /></div>
            <div className="orbit-hub-role">{experienceHub.role}</div>
            <div className="orbit-hub-meta">{experienceHub.company} · since {experienceHub.since}</div>
          </div>

          {experienceNodes.map((n, i) => {
            const p = nodePos(i, experienceNodes.length, angle)
            const Icon = icons[n.icon] || Boxes
            const isActive = activeId === n.id
            const isRel = rel.has(n.id)
            const up = p.y > 0
            return (
              <div
                key={n.id}
                className={`orbit-node ${isActive ? 'active' : ''} ${isRel ? 'related' : ''}`}
                style={{ transform: `translate(${p.x}px, ${p.y}px)`, zIndex: isActive ? 200 : p.z, opacity: isActive ? 1 : p.op }}
              >
                <button
                  className="orbit-node-dot"
                  onClick={(e) => { e.stopPropagation(); toggle(n.id) }}
                  onFocus={() => setAuto(false)}
                  onBlur={() => { if (!activeId) setAuto(true) }}
                  aria-label={n.title}
                  aria-expanded={isActive}
                  aria-controls={`orbit-card-${n.id}`}
                >
                  <Icon size={16} />
                </button>
                <div className="orbit-node-label">{n.title}</div>

                {isActive && (
                  <div className={`orbit-card ${up ? 'up' : ''}`} id={`orbit-card-${n.id}`} onClick={(e) => e.stopPropagation()}>
                    <div className="orbit-card-top">
                      <span className={`chip ${n.status === 'in-progress' ? 'wip' : 'live'}`}>
                        {n.status === 'in-progress' ? 'WIP' : 'Shipped'}
                      </span>
                      <span className="p-index">{n.category}</span>
                    </div>
                    <h3>{n.title}</h3>
                    <p>{n.blurb}</p>
                    <div className="orbit-card-tech">
                      {n.tech.map((t) => <span key={t} className="p-badge">{t}</span>)}
                    </div>
                    {n.relatedIds.length > 0 && (
                      <div className="orbit-card-rel">
                        <span><Link2 size={10} /> Connected</span>
                        <div className="orbit-card-rel-row">
                          {n.relatedIds.map((rid) => {
                            const r = experienceNodes.find((x) => x.id === rid)
                            if (!r) return null
                            return (
                              <button key={rid} onClick={(e) => { e.stopPropagation(); setActiveId(rid); setAuto(false) }}>
                                {r.title} <ArrowRight size={9} />
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
      <div className="exp-hint">click a node to inspect · click empty space to resume orbit</div>

      <div className="exp-list">
        <div className="exp-list-role">
          <b>{experienceHub.role}</b>
          <span>{experienceHub.company} · since {experienceHub.since}</span>
        </div>
        {experienceNodes.map((n) => (
          <div className="exp-item" key={n.id}>
            <div className="exp-item-top">
              <h3>{n.title}</h3>
              <span className={`chip ${n.status === 'in-progress' ? 'wip' : ''}`}>
                {n.status === 'in-progress' ? 'WIP' : 'Shipped'}
              </span>
            </div>
            <div className="cat">{n.category}</div>
            <p>{n.blurb}</p>
            <div className="p-tech">{n.tech.map((t) => <span key={t} className="p-badge">{t}</span>)}</div>
          </div>
        ))}
      </div>
    </>
  )
}
