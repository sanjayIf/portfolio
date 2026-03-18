import { skillCategories } from '../../data/skills'

function SkillBar({ name, level }) {
  return (
    <div className="skill-row">
      <div className="skill-name">{name}</div>
      <div className="skill-track">
        <div className="skill-fill" style={{ width: `${level * 100}%` }} />
      </div>
    </div>
  )
}

function SkillGroup({ category }) {
  return (
    <div className="skill-group">
      <div className="skill-group-header">
        <span className="skill-dot" style={{ background: category.color }} />
        <h3 className="skill-group-name">{category.name}</h3>
      </div>
      {category.skills.map((skill) => (
        <SkillBar key={skill.name} name={skill.name} level={skill.level} />
      ))}
    </div>
  )
}

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section-inner">
        <div className="section-label">02 — SKILLS</div>
        <h2 className="section-title">Tools & Technologies</h2>
        <div className="skills-grid">
          {skillCategories.map((cat) => (
            <SkillGroup key={cat.name} category={cat} />
          ))}
        </div>
      </div>
    </section>
  )
}
