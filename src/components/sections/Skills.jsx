export function SkillsSection() {
  const skills = {
    languages: ['Go', 'TypeScript', 'Python', 'JavaScript', 'SQL'],
    frameworks: ['React', 'Node.js', 'Express', 'PostgreSQL'],
    tools: ['Docker', 'AWS', 'Git', 'Linux'],
    exploring: ['Rust', 'WebAssembly', 'Kubernetes', 'gRPC']
  }

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="skills-label">Skills & Tools</h2>

        <div className="sk-group">
          <div className="sk-category">Languages & Frameworks</div>
          <div className="sk-list">
            {skills.languages.map((skill, i) => (
              <span key={skill} className="sk-item">
                {skill}
                {i < skills.languages.length - 1 && <span className="sk-dot">·</span>}
              </span>
            ))}
          </div>
          <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
            {skills.frameworks.map((fw, i) => (
              <span key={fw} className="sk-item" style={{ fontSize: '12px' }}>
                {fw}
                {i < skills.frameworks.length - 1 && <span className="sk-dot">·</span>}
              </span>
            ))}
          </div>
        </div>

        <div className="sk-group">
          <div className="sk-category">Infrastructure & Tools</div>
          <div className="sk-list">
            {skills.tools.map((tool, i) => (
              <span key={tool} className="sk-item">
                {tool}
                {i < skills.tools.length - 1 && <span className="sk-dot">·</span>}
              </span>
            ))}
          </div>
        </div>

        <div className="sk-tools-section">
          <div className="sk-tools-label">Currently Exploring</div>
          <div className="sk-tools-text">
            {skills.exploring.join(' • ')}. Interested in systems design, distributed computing, and pushing the boundaries of what's possible with modern tooling.
          </div>
        </div>
      </div>
    </section>
  )
}
