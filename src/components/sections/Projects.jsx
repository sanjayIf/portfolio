import { useState, useEffect } from 'react'
import { setupProjectRowSurprise } from '../../animations/surprises'

export function ProjectsSection() {
  const [openId, setOpenId] = useState(null)

  const featured = [
    {
      id: 1,
      title: 'Real-time Data Pipeline',
      subtitle: 'Go, PostgreSQL, Redis',
      desc: 'Built a distributed data ingestion system handling 100k+ events/sec. Learned a lot about backpressure, buffering, and when premature optimization actually matters.',
      tech: ['Go', 'PostgreSQL', 'Redis', 'gRPC']
    },
    {
      id: 2,
      title: 'VR Collaboration Platform',
      subtitle: 'React, Node.js, WebXR',
      desc: 'Explored WebXR APIs and spatial networking. The VR part is cool, but the hard part was latency-tolerant interaction models. Still iterating on this one.',
      tech: ['React', 'Node.js', 'WebXR', 'WebSockets']
    }
  ]

  const projects = [
    { id: 3, name: 'API Gateway', tech: 'Go, Docker' },
    { id: 4, name: 'CLI Tools', tech: 'TypeScript, Node' },
    { id: 5, name: 'Dashboard', tech: 'React, D3' }
  ]

  useEffect(() => {
    const rows = document.querySelectorAll('.proj-row')
    rows.forEach((row, idx) => {
      if (idx === 0) setupProjectRowSurprise(row)
    })
  }, [])

  return (
    <section className="projects" id="projects">
      <div className="container">
        <h2 className="projects-heading">Recent Work</h2>

        <div style={{ marginBottom: '72px' }}>
          {featured.map(p => (
            <div key={p.id} className="featured-item">
              <div>
                <h3 className="featured-title">{p.title}</h3>
                <div className="featured-subtitle">{p.subtitle}</div>
                <div className="featured-tech">
                  {p.tech.map(t => <span key={t}>{t}</span>)}
                </div>
              </div>
              <p className="featured-desc">{p.desc}</p>
            </div>
          ))}
        </div>

        <div style={{ marginBottom: '24px' }}>
          <div className="proj-filter-label" style={{ fontSize: '11px', color: 'var(--text-3)', marginBottom: '16px' }}>
            Other projects
          </div>
        </div>

        <div>
          {projects.map(p => (
            <div key={p.id} className="proj-row">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="proj-title">{p.name}</span>
                <span style={{ fontSize: '11px', color: 'var(--text-3)' }}>{p.tech}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
