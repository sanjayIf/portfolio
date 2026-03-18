import { useState } from 'react'
import { projects } from '../../data/projects'

function ProjectModal({ project, onClose }) {
  return (
    <div className="project-modal-backdrop" onClick={onClose}>
      <div className="project-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        <div className="project-index">0{projects.indexOf(project) + 1}</div>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p className="project-desc">{project.description}</p>
        <div className="project-tech">
          {project.tech.map((t) => (
            <span key={t} className="tech-tag">{t}</span>
          ))}
        </div>
        <div className="project-modal-category">{project.category}</div>
      </div>
    </div>
  )
}

function ProjectCard({ project, index, onClick }) {
  return (
    <div className="project-card" onClick={onClick}>
      <div className="project-index">0{index + 1}</div>
      <h3 className="project-title">{project.title}</h3>
      <p className="project-subtitle">{project.subtitle}</p>
      <div className="project-category">{project.category}</div>
    </div>
  )
}

export function Projects() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="projects" className="section">
      <div className="section-inner">
        <div className="section-label">03 — PROJECTS</div>
        <h2 className="section-title">Selected Work</h2>
        <div className="projects-grid">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onClick={() => setSelected(project)}
            />
          ))}
        </div>
      </div>

      {selected && (
        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  )
}
