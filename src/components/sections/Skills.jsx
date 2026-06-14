import { motion } from 'framer-motion'
import { skillCategories } from '../../data/skills'

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } }
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } },
}

export function SkillsSection() {
  return (
    <section className="section skills" id="skills">
      <div className="wrap">
        <div className="section-head">
          <span className="section-index">02 / stack</span>
          <span className="eyebrow">stack</span>
          <h2 className="section-title">Tools I reach for.</h2>
        </div>
        <motion.div
          className="skills-grid"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {skillCategories.map((c, i) => (
            <motion.div className="skill-cat" variants={item} key={c.name}>
              <div className="skill-cat-name">{c.name}<b>0{i + 1}</b></div>
              <div className="skill-pills">
                {c.skills.map((s) => <span className="skill-pill" key={s}>{s}</span>)}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
