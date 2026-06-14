import { motion } from 'framer-motion'

const card = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } },
}

function chipFor(p) {
  if (p.status === 'wip') return { label: 'WIP', cls: 'wip' }
  if (p.status === 'discontinued') return { label: 'Archived', cls: '' }
  if (p.status === 'prototype') return { label: 'Prototype', cls: '' }
  if (p.status === 'design') return { label: 'Design', cls: '' }
  return { label: p.category, cls: '' }
}

export function ProjectCard({ project, index, variant = 'lg' }) {
  const chip = chipFor(project)
  const big = variant === 'lg'

  return (
    <motion.article variants={card} className={`tile ${big ? '' : 'tile-sm'}`}>
      <div className="p-top">
        <span className="p-index">{String(index).padStart(2, '0')}</span>
        <span className={`chip ${chip.cls}`}>{chip.label}</span>
      </div>
      <h3 className="p-title">{project.title}</h3>
      <div className="p-sub">{project.subtitle}</div>
      {big && <p className="p-desc">{project.description}</p>}
      <div className="p-tech">
        {project.tech.slice(0, big ? 5 : 3).map((t) => (
          <span key={t} className="p-badge">{t}</span>
        ))}
      </div>
    </motion.article>
  )
}
