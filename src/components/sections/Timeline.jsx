const milestones = [
  { year: '2021', title: 'Started Backend Development', detail: 'Picked up Laravel & PHP, built first production APIs' },
  { year: '2022', title: 'VR/AR Projects', detail: 'Fiction Mech, Fiction OT — backends for Unity and Unreal apps' },
  { year: '2023', title: 'Full-Stack Expansion', detail: 'Added React, Node.js, AWS to the stack. Real-time streaming with Agora' },
  { year: '2024', title: '3D & WebGL', detail: 'React Three Fiber, Unity WebGL integrations, 3D product configurators' },
  { year: 'Now', title: '19 Projects & Counting', detail: 'Backend, full-stack, and 3D — shipping production software' },
]

export function Timeline() {
  return (
    <section id="timeline" className="section">
      <div className="section-inner">
        <div className="section-label">04 — JOURNEY</div>
        <h2 className="section-title">Experience Timeline</h2>
        <div className="timeline">
          {milestones.map((m, i) => (
            <div key={i} className="timeline-item">
              <div className="timeline-marker">
                <div className="timeline-dot" />
                {i < milestones.length - 1 && <div className="timeline-line" />}
              </div>
              <div className="timeline-content">
                <div className="timeline-year">{m.year}</div>
                <h3 className="timeline-title">{m.title}</h3>
                <p className="timeline-detail">{m.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
