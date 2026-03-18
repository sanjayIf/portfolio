import { useEffect } from 'react'
import { useStore } from '../store/useStore'
import { projects } from '../data/projects'

const catColor = { backend: '#00c9a7', fullstack: '#7c6af5', frontend: '#f5a623' }

export function ProjectModal() {
  const selected = useStore((s) => s.selectedProject)
  const close = useStore((s) => s.closeProject)

  useEffect(() => {
    if (!selected) return
    const esc = (e) => { if (e.key === 'Escape') close() }
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [selected, close])

  if (!selected) return null

  const idx = projects.findIndex((p) => p.id === selected.id)
  const color = catColor[selected.category] || '#00c9a7'

  return (
    <div className="modal-overlay" onClick={close}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button className="modal-x" onClick={close}>✕</button>

        <div className="modal-header-row">
          <p className="modal-idx">{String(idx + 1).padStart(2, '0')}</p>
          {selected.status && (
            <span className="proj-row-badge">{selected.status === 'wip' ? 'Work in Progress' : selected.status === 'discontinued' ? 'Discontinued' : selected.status === 'prototype' ? 'Prototype' : 'Design'}</span>
          )}
        </div>
        <h2 className="modal-name">{selected.title}</h2>
        <p className="modal-sub" style={{ color }}>{selected.subtitle}</p>
        <p className="modal-desc">{selected.description}</p>

        <div className="modal-tags">
          {selected.tech.map((t) => (
            <span key={t} className="modal-tag" style={{ borderColor: `${color}44`, color }}>
              {t}
            </span>
          ))}
        </div>

        <p className="modal-cat">{selected.category}</p>
      </div>
    </div>
  )
}
