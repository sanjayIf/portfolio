import { skillCategories } from '../../data/skills'

const tools = [
  'Git', 'Postman', 'REST API', 'JWT', 'Laravel Spatie',
  'Agora.io', 'Figma', 'Vite', 'DICOM', 'Artisan CLI',
  'Docker basics', 'phpMyAdmin', 'Composer', 'Alpine.js', 'Linux',
]

export function SkillsSection() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <div className="section-label">
          <span className="label-num">02</span>
          <span className="label-text">Skills</span>
        </div>

        <div className="sk-header">
          <h2 className="section-heading">Tech Stack</h2>
          <p className="sk-count">{skillCategories.reduce((a, c) => a + c.skills.length, 0)} technologies</p>
        </div>

        <div className="sk-table">
          {skillCategories.map((cat) => (
            <div key={cat.name} className="sk-row">
              <div className="sk-cat">
                <span className="sk-cat-dot" style={{ background: cat.color }} />
                <span className="sk-cat-name" style={{ color: cat.color }}>{cat.name}</span>
              </div>
              <div className="sk-pills">
                {cat.skills.map((s) => (
                  <span
                    key={s.name}
                    className={`sk-pill ${s.level >= 0.8 ? 'sk-pill-primary' : ''}`}
                    style={s.level >= 0.8 ? {
                      background: `${cat.color}14`,
                      borderColor: `${cat.color}55`,
                      color: cat.color,
                    } : {}}
                  >
                    {s.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="sk-tools">
          <span className="sk-tools-label">Tools & Environment</span>
          <div className="sk-tools-list">
            {tools.map((t) => (
              <span key={t} className="sk-tool">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
