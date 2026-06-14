import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../../data/projects'
import { ProjectCard } from '../ProjectCard'
import { ProjectsModal } from '../ProjectsModal'

const featuredIds = [
  'behind-the-wall', 'fiction-ot', 'jadai', 'ezsales',
  'fiction-mech', 'streaming-app', 'tshirt-app', 'react-chat',
]

const container = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } }

export function ProjectsSection() {
  const [open, setOpen] = useState(false)
  const featured = featuredIds.map((id) => projects.find((p) => p.id === id)).filter(Boolean)

  return (
    <section className="section work" id="projects">
      <div className="wrap">
        <div className="section-head">
          <span className="section-index">03 / work</span>
          <span className="eyebrow">work</span>
          <h2 className="section-title">Systems I&rsquo;ve shipped.</h2>
        </div>

        <motion.div
          className="bento"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {featured.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i + 1} variant={i < 4 ? 'lg' : 'sm'} />
          ))}
          <motion.button
            className="tile tile-viewall"
            onClick={() => setOpen(true)}
            variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}
          >
            <span className="va-num">{projects.length}</span>
            <span className="va-txt">View all projects <ArrowUpRight size={14} /></span>
          </motion.button>
        </motion.div>
      </div>

      <ProjectsModal open={open} onClose={() => setOpen(false)} projects={projects} />
    </section>
  )
}
