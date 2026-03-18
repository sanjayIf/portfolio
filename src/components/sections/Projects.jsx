import { useState } from 'react'
import { projects } from '../../data/projects'
import { useStore } from '../../store/useStore'

const catColor = { backend: '#00c9a7', fullstack: '#7c6af5', frontend: '#f5a623' }
const catLabel = { backend: 'Backend', fullstack: 'Full-Stack', frontend: 'Frontend' }
const statusLabel = { wip: 'WIP', discontinued: 'Discontinued', prototype: 'Prototype', design: 'Design' }

const FILTERS = [
  { key: 'all',       label: 'All' },
  { key: 'backend',   label: 'Backend' },
  { key: 'fullstack', label: 'Full-Stack' },
  { key: 'frontend',  label: 'Frontend' },
]

function ProjectCard({ project }) {
  const open = useStore((s) => s.openProject)
  const color = catColor[project.category] || '#00c9a7'
  const idx = projects.indexOf(project)

  return (
    <article className="proj-card" style={{ '--cat': color }} onClick={() => open(project)}>
      <div className="proj-card-top">
        <span className="proj-card-num">{String(idx + 1).padStart(2, '0')}</span>
        <span className="proj-card-cat" style={{ color }}>{catLabel[project.category]}</span>
      </div>

      <div className="proj-card-body">
        <h3 className="proj-card-title">{project.title}</h3>
        <p className="proj-card-sub">{project.subtitle}</p>
      </div>

      <div className="proj-card-foot">
        <div className="proj-card-tags">
          {project.tech.slice(0, 3).map((t) => (
            <span key={t} className="proj-tag">{t}</span>
          ))}
          {project.tech.length > 3 && (
            <span className="proj-tag-more">+{project.tech.length - 3}</span>
          )}
        </div>
        <div className="proj-card-right">
          {project.status && (
            <span className="proj-card-badge">{statusLabel[project.status]}</span>
          )}
          <span className="proj-card-arrow">↗</span>
        </div>
      </div>
    </article>
  )
}

export function ProjectsSection() {
  const [active, setActive] = useState('all')
  const filtered = active === 'all' ? projects : projects.filter((p) => p.category === active)

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-label">
          <span className="label-num">03</span>
          <span className="label-text">Projects</span>
        </div>

        <div className="projects-header">
          <h2 className="section-heading">All Work</h2>
          <div className="proj-filters">
            {FILTERS.map((f) => {
              const count = f.key === 'all'
                ? projects.length
                : projects.filter((p) => p.category === f.key).length
              return (
                <button
                  key={f.key}
                  className={`proj-filter-btn ${active === f.key ? 'active' : ''}`}
                  onClick={() => setActive(f.key)}
                >
                  {f.label}
                  <span className="proj-filter-count">{count}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="proj-grid">
          {filtered.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
